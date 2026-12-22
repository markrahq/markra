import type { AppAnalytics, UsageEvent } from "@markra/app/runtime";
import { hasTauriRuntime } from "@markra/shared";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { createBrowserStorage, createTrackdockDesktop, type TrackdockDesktopClient } from "@trackdock/desktop";
import type { NativePandocExportFormat } from "./file";

const prefix = "trackdock_tauri";
const consentKey = `${prefix}_consent`;
let client: TrackdockDesktopClient | undefined;
let started = false;

async function runAnalytics(action: () => unknown) {
  try {
    await action();
  } catch {
    // Reporting an SDK failure through the app error handler would generate another event.
  }
}

function isEnabled() {
  if (!import.meta.env.PROD || !hasTauriRuntime()) return false;
  try {
    // The SDK adapter returns null for both missing keys and read failures. Only default on for a missing key.
    const preference = localStorage.getItem(consentKey);
    return preference === null || preference === "enabled";
  } catch {
    return false;
  }
}

function stopClient() {
  const previous = client;
  client = undefined;
  if (!previous) return;
  // shutdown() flushes by default. Detach and disable first, even if SDK cleanup fails.
  runAnalytics(() => previous.setEnabled(false));
  runAnalytics(() => previous.shutdown());
}

function setEnabled(enabled: boolean) {
  // Store the preference independently of cleanup, which can fail or free up storage quota.
  if (!enabled) {
    stopClient();
    runAnalytics(() => {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key !== consentKey && key?.startsWith(`${prefix}_`)) localStorage.removeItem(key);
      }
    });
  }
  try {
    localStorage.setItem(consentKey, enabled ? "enabled" : "disabled");
  } catch {
    // WebView storage can be unavailable; read back the effective preference below.
  }
  return isEnabled();
}

function getClient() {
  if (!isEnabled()) return;
  if (client) return client;
  const { label } = getCurrentWindow();
  if (label !== "main" && label !== "markra-settings" && !label.startsWith("markra-editor-")) return;

  const storage = createBrowserStorage();
  // Each WebView rewrites its whole queue. Share the install ID but isolate pending batches.
  const storageKey = (key: string) => label !== "main" && key.endsWith("_queue") ? `${key}_${label}` : key;
  // An in-flight flush may settle after a user opts out and then opts back in.
  const ownsQueue = () => client === td && isEnabled() && storage.getItem(`${prefix}_device_id`) === td.getDeviceId();
  const td: TrackdockDesktopClient = createTrackdockDesktop({
    clientId: "td_pub_182b0154c07f4d28",
    apiUrl: "https://analytics.trackdock.dev",
    appContext: { runtime: "Tauri", appVersion: __MARKRA_APP_VERSION__ },
    storagePrefix: prefix,
    storage: {
      getItem: (key) => storage.getItem(storageKey(key)),
      setItem: (key, value) => {
        // The SDK writes its installation ID synchronously during construction.
        if (key.endsWith("_queue") ? ownsQueue() : isEnabled()) storage.setItem(storageKey(key), value);
      }
    },
    // The preference can change in another window before its storage event reaches this one.
    fetchImpl: async (url, init) => {
      if (!ownsQueue()) throw new Error("Usage statistics disabled");
      return fetch(url, { ...init, credentials: "omit", referrerPolicy: "no-referrer" });
    }
  });
  client = td;
  return td;
}

export function startAnalytics() {
  if (!import.meta.env.PROD || !hasTauriRuntime() || started) return;
  started = true;
  runAnalytics(() => {
    window.addEventListener("storage", ({ key }) => {
      if (key === consentKey || key === null) stopClient();
    });
    window.addEventListener("beforeunload", () => runAnalytics(() => client?.flush()));
    const { label } = getCurrentWindow();
    if (label === "main") return getClient()?.appLaunch();
    if (label.startsWith("markra-editor-")) getClient();
  });
}

function track(...[name, value]: UsageEvent) {
  return runAnalytics(() => {
    const td = getClient();
    if (!td) return;
    if (value === undefined) return td.track(name);
    if (name === "search_opened") return td.track(name, { scope: value });
    if (name === "editor_mode_changed" || name === "view_mode_changed") return td.track(name, { mode: value });
    if (name === "update_checked") return td.track(name, { available: value });
    if (name.endsWith("_completed")) return td.track(name, { success: value });
    return td.track(name, { enabled: value });
  });
}

export const analytics = { isEnabled, setEnabled, track } satisfies AppAnalytics;

export function trackFileExported(format: "html" | "pdf" | "markdown" | NativePandocExportFormat) {
  runAnalytics(() => {
    const td = getClient();
    td?.track("file_exported", { format });
    td?.increment("exports");
  });
}
