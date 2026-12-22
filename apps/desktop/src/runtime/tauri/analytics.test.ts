const currentWindow = vi.hoisted(() => ({ label: "main" }));
vi.mock("@tauri-apps/api/window", () => ({ getCurrentWindow: () => currentWindow }));

describe("desktop analytics", () => {
  const send = vi.fn<typeof fetch>();
  const storage = new Map<string, string>();
  const consentKey = "trackdock_tauri_consent";

  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
    vi.stubEnv("PROD", true);
    vi.stubGlobal("localStorage", {
      get length() { return storage.size; },
      key: (index: number) => [...storage.keys()][index] ?? null,
      removeItem: (key: string) => storage.delete(key),
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value)
    });
    vi.stubGlobal("fetch", send.mockReset().mockResolvedValue(new Response()));
    currentWindow.label = "main";
  });

  afterEach(() => {
    vi.doUnmock("@trackdock/desktop");
    vi.restoreAllMocks();
    storage.clear();
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("skips development, browser previews and prewarmed settings windows", async () => {
    storage.set(consentKey, "enabled");
    const { startAnalytics } = await import("./analytics");
    startAnalytics();
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    vi.stubEnv("PROD", false);
    startAnalytics();
    vi.stubEnv("PROD", true);
    currentWindow.label = "markra-settings";
    startAnalytics();
    expect(storage.size).toBe(1);
    expect(send).not.toHaveBeenCalled();
  });

  it("enables statistics by default and flushes one launch and the export on unload", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    const { analytics, startAnalytics, trackFileExported } = await import("./analytics");
    expect(analytics.isEnabled()).toBe(true);
    startAnalytics();
    startAnalytics();
    trackFileExported("pdf");
    window.dispatchEvent(new Event("beforeunload"));

    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][1]).toMatchObject({ credentials: "omit", referrerPolicy: "no-referrer" });
    const events = JSON.parse(String(send.mock.calls[0][1]?.body));
    expect(events).toEqual([
      { type: "track", payload: expect.objectContaining({ name: "app_launch" }) },
      { type: "track", payload: expect.objectContaining({ name: "file_exported" }) },
      { type: "increment", payload: expect.objectContaining({ property: "exports", value: 1 }) }
    ]);
    expect(events[1].payload.properties).toMatchObject({
      runtime: "Tauri", app_version: __MARKRA_APP_VERSION__, format: "pdf"
    });
  });

  it("shares the installation ID without replaying the main window's offline events in another editor", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    storage.set(consentKey, "enabled");
    send.mockRejectedValue(new Error("Offline"));
    const main = await import("./analytics");
    main.startAnalytics();
    await vi.advanceTimersByTimeAsync(5000);
    const pending = localStorage.getItem("trackdock_tauri_queue");
    expect(pending).toContain("app_launch");

    vi.resetModules();
    currentWindow.label = "markra-editor-1";
    const editor = await import("./analytics");
    editor.startAnalytics();
    editor.trackFileExported("html");
    await vi.advanceTimersByTimeAsync(5000);
    const events = JSON.parse(String(send.mock.calls.at(-1)?.[1]?.body));
    expect(events).toHaveLength(2);
    expect(events[0].payload.name).toBe("file_exported");
    expect(events[0].payload.deviceId).toBe(JSON.parse(pending!)[0].payload.deviceId);
    expect(localStorage.getItem("trackdock_tauri_queue")).toBe(pending);
  });

  it("honors an opt-out across restarts and clears all queues and the installation ID", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    storage.set(consentKey, "disabled");
    const { analytics, startAnalytics, trackFileExported } = await import("./analytics");
    startAnalytics();
    trackFileExported("pdf");
    expect(storage.size).toBe(1);
    expect(analytics.setEnabled(true)).toBe(true);
    analytics.track("search_opened", "workspace");
    analytics.track("ai_request_completed", false);
    analytics.track("editor_mode_changed", "split");
    await vi.advanceTimersByTimeAsync(5000);
    const events = JSON.parse(String(send.mock.calls[0][1]?.body));
    expect(events.map(({ payload }: { payload: { name: string } }) => payload.name))
      .toEqual(["search_opened", "ai_request_completed", "editor_mode_changed"]);
    expect(events[0].payload.properties.scope).toBe("workspace");
    expect(events[1].payload.properties.success).toBe(false);
    expect(events[2].payload.properties.mode).toBe("split");

    storage.set("unrelated", "keep");
    storage.set("trackdock_tauri_queue_markra-editor-2", "[]");
    trackFileExported("html");
    expect(analytics.setEnabled(false)).toBe(false);
    analytics.track("file_created");
    vi.resetModules();
    const restarted = await import("./analytics");
    restarted.startAnalytics();
    expect(restarted.analytics.isEnabled()).toBe(false);
    restarted.trackFileExported("pdf");
    await vi.advanceTimersByTimeAsync(5000);
    expect(storage).toEqual(new Map([[consentKey, "disabled"], ["unrelated", "keep"]]));
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("does not assume the default if the preference cannot be read", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    vi.stubGlobal("localStorage", undefined);
    const { analytics, startAnalytics } = await import("./analytics");
    startAnalytics();
    expect(analytics.isEnabled()).toBe(false);
    await vi.advanceTimersByTimeAsync(5000);
    expect(send).not.toHaveBeenCalled();
  });

  it("honors opt-out even if storage fails to remove an offline queue", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    const { analytics, startAnalytics } = await import("./analytics");
    startAnalytics();
    vi.spyOn(localStorage, "removeItem").mockImplementation(() => { throw new Error("Removal failed"); });
    expect(analytics.setEnabled(false)).toBe(false);
    analytics.track("file_saved");
    await vi.advanceTimersByTimeAsync(5000);
    expect(send).not.toHaveBeenCalled();
  });

  it("blocks pending sends immediately after statistics are disabled in another window", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    storage.set(consentKey, "enabled");
    const { startAnalytics } = await import("./analytics");
    startAnalytics();
    storage.set(consentKey, "disabled");
    const pending = storage.get("trackdock_tauri_queue");
    await vi.advanceTimersByTimeAsync(5000);
    expect(send).not.toHaveBeenCalled();
    expect(storage.get("trackdock_tauri_queue")).toBe(pending);
  });

  it("does not restore a previous queue when an old request fails after re-enabling", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    const { analytics, startAnalytics } = await import("./analytics");
    let rejectRequest!: (error: Error) => unknown;
    send.mockReturnValueOnce(new Promise<Response>((_, reject) => { rejectRequest = reject; }));
    analytics.setEnabled(true);
    startAnalytics();
    await vi.advanceTimersByTimeAsync(5000);
    expect(send).toHaveBeenCalledTimes(1);
    analytics.setEnabled(false);
    analytics.setEnabled(true);
    analytics.track("theme_changed");
    const currentQueue = localStorage.getItem("trackdock_tauri_queue");
    expect(currentQueue).toContain("theme_changed");
    rejectRequest(new Error("Offline"));
    await vi.advanceTimersByTimeAsync(0);
    expect(localStorage.getItem("trackdock_tauri_queue")).toBe(currentQueue);
  });

  it("keeps the desktop entry and exports usable if SDK storage initialization fails", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    const createBrowserStorage = vi.fn(() => { throw new Error("Storage unavailable"); });
    vi.doMock("@trackdock/desktop", () => ({ createBrowserStorage }));
    const { startAnalytics, trackFileExported, analytics } = await import("./analytics");
    expect(startAnalytics).not.toThrow();
    expect(createBrowserStorage).toHaveBeenCalled();
    expect(() => trackFileExported("pdf")).not.toThrow();
    expect(analytics.setEnabled(false)).toBe(false);
    expect(send).not.toHaveBeenCalled();
  });

  it("isolates SDK exceptions in event, unload and opt-out handlers", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});
    const fail = vi.fn(() => { throw new Error("SDK unavailable"); });
    const sdk = { appLaunch: fail, track: fail, flush: fail, setEnabled: fail, shutdown: fail };
    vi.doMock("@trackdock/desktop", () => ({ createBrowserStorage: () => localStorage, createTrackdockDesktop: () => sdk }));
    const listen = vi.spyOn(window, "addEventListener");
    const { analytics, startAnalytics, trackFileExported } = await import("./analytics");
    startAnalytics();
    analytics.track("file_saved");
    trackFileExported("pdf");
    const unload = listen.mock.calls.find(([name]) => name === "beforeunload")?.[1];
    if (typeof unload !== "function") throw new Error("Missing unload handler");
    await unload(new Event("beforeunload"));
    expect(analytics.setEnabled(false)).toBe(false);
    expect(fail).toHaveBeenCalledTimes(6);
  });
});
