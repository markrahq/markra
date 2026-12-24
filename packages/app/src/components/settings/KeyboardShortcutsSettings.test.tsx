import { fireEvent, render, screen, within } from "@testing-library/react";
import { defaultMarkdownShortcuts } from "@markra/editor";
import { translate } from "../../test/settings-components";
import { showAppToast } from "../../lib/app-toast";
import { defaultEditorPreferences, type EditorPreferences } from "../../lib/settings/app-settings";
import { KeyboardShortcutsSettings } from "./KeyboardShortcutsSettings";

vi.mock("../../lib/app-toast", () => ({
  showAppToast: vi.fn()
}));

const mockedShowAppToast = vi.mocked(showAppToast);

describe("KeyboardShortcutsSettings", () => {
  beforeEach(() => {
    mockedShowAppToast.mockReset();
  });

  it("records and resets custom markdown shortcuts", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    expect(screen.getByRole("heading", { name: "Keyboard shortcuts" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Application" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Editor" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Formatting" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Insert" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sync now shortcut" })).toHaveTextContent("⌘+⌥+R");
    expect(screen.getByRole("button", { name: "Toggle Markra AI shortcut" })).toHaveTextContent("⌘+⌥+J");
    expect(screen.getByRole("button", { name: "AI writing command shortcut" })).toHaveTextContent("⌘+⇧+J");
    expect(screen.getByRole("button", { name: "History versions shortcut" })).toHaveTextContent("⌘+⇧+H");
    expect(screen.getByRole("button", { name: "Switch to source mode shortcut" })).toHaveTextContent("⌘+⌥+S");
    expect(screen.getByRole("button", { name: "Toggle read-only mode shortcut" })).toHaveTextContent("⌘+⌥+L");
    expect(screen.getByRole("button", { name: "Typewriter mode shortcut" })).toHaveTextContent("⌘+⇧+Y");
    expect(screen.getByRole("button", { name: "Vim mode shortcut" })).toHaveTextContent("⌘+⌥+V");
    expect(screen.getByRole("button", { name: "Spelling suggestions shortcut" })).toHaveTextContent("⌘+.");
    expect(screen.getByRole("button", { name: "Paste as Plain Text shortcut" })).toHaveTextContent("⌘+⇧+V");
    expect(screen.getByRole("button", { name: "Link shortcut" })).toHaveTextContent("⌘+K");
    expect(screen.getByRole("button", { name: "Bold shortcut" })).toHaveTextContent("⌘+B");
    expect(screen.queryByText("Mod+B")).not.toBeInTheDocument();

    const boldShortcut = screen.getByRole("button", { name: "Bold shortcut" });
    fireEvent.click(boldShortcut);
    fireEvent.keyDown(boldShortcut, {
      key: "b",
      altKey: true,
      metaKey: true
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        bold: "Mod+Alt+B"
      }
    });

    fireEvent.click(screen.getByRole("button", { name: "Reset keyboard shortcuts" }));

    expect(onUpdatePreferences).toHaveBeenLastCalledWith({
      ...preferences,
      markdownShortcuts: defaultMarkdownShortcuts
    });
  });

  it("records a custom plain text paste shortcut", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    const pasteShortcut = screen.getByRole("button", { name: "Paste as Plain Text shortcut" });
    fireEvent.click(pasteShortcut);
    fireEvent.keyDown(window, {
      altKey: true,
      code: "KeyG",
      key: "g",
      metaKey: true
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        pastePlainText: "Mod+Alt+G"
      }
    });
  });

  it("records a custom typewriter mode shortcut", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    const typewriterShortcut = screen.getByRole("button", { name: "Typewriter mode shortcut" });
    fireEvent.click(typewriterShortcut);
    fireEvent.keyDown(window, {
      altKey: true,
      code: "KeyG",
      key: "©",
      metaKey: true,
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        toggleTypewriterMode: "Mod+Alt+G"
      }
    });
  });

  it("records an Option-only digit shortcut and warns about text input conflicts", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    const boldShortcut = screen.getByRole("button", { name: "Bold shortcut" });
    fireEvent.click(boldShortcut);
    fireEvent.keyDown(window, {
      altKey: true,
      code: "Digit1",
      key: "¡"
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        bold: "Alt+1"
      }
    });
    expect(mockedShowAppToast).toHaveBeenCalledWith({
      duration: 4500,
      id: "keyboard-shortcut-alt-only-warning",
      message: "This shortcut may replace Option/Alt text input or system behavior.",
      status: "warning"
    });
  });

  it("shows Alt-only shortcuts without a primary modifier label", () => {
    render(
      <KeyboardShortcutsSettings
        preferences={{
          ...defaultEditorPreferences,
          markdownShortcuts: {
            ...defaultMarkdownShortcuts,
            bold: "Alt+1"
          }
        }}
        translate={translate}
        onUpdatePreferences={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Bold shortcut" })).toHaveTextContent("⌥+1");
    expect(screen.getByRole("button", { name: "Bold shortcut" })).not.toHaveTextContent("⌘");
  });

  it("shows a toast when the recorded shortcut is unsupported", () => {
    const onUpdatePreferences = vi.fn();

    render(
      <KeyboardShortcutsSettings
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    const boldShortcut = screen.getByRole("button", { name: "Bold shortcut" });
    fireEvent.click(boldShortcut);
    fireEvent.keyDown(window, {
      code: "Digit1",
      key: "1"
    });

    expect(mockedShowAppToast).toHaveBeenCalledWith({
      duration: 4500,
      id: "keyboard-shortcut-unsupported",
      message: "This shortcut is not supported. Use a modifier with a letter, number, punctuation key, or arrow key. Ctrl+Tab is also supported.",
      status: "error"
    });
    expect(onUpdatePreferences).not.toHaveBeenCalled();
    expect(boldShortcut).toHaveTextContent("⌘+B");
  });

  it("keeps recording while preventing a modifier key from activating native UI", () => {
    render(
      <KeyboardShortcutsSettings
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={vi.fn()}
      />
    );

    const shortcutButton = screen.getByRole("button", { name: "Bold shortcut" });
    fireEvent.click(shortcutButton);
    const handled = fireEvent.keyDown(window, {
      altKey: true,
      key: "Alt"
    });

    expect(handled).toBe(false);
    expect(shortcutButton).toHaveTextContent("Press keys");
    expect(mockedShowAppToast).not.toHaveBeenCalled();
  });

  it("records shortcuts from the active window while capture is active", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Bold shortcut" }));
    fireEvent.keyDown(window, {
      key: "b",
      altKey: true,
      metaKey: true
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        bold: "Mod+Alt+B"
      }
    });
  });

  it("records shifted digit and punctuation shortcuts from physical keys", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Bullet List shortcut" }));
    fireEvent.keyDown(window, {
      code: "Digit8",
      key: "*",
      metaKey: true,
      shiftKey: true
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        bulletList: "Mod+Shift+8"
      }
    });

    fireEvent.click(screen.getByRole("button", { name: "Link shortcut" }));
    fireEvent.keyDown(window, {
      code: "Slash",
      key: "?",
      metaKey: true,
      shiftKey: true
    });

    expect(onUpdatePreferences).toHaveBeenLastCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        link: "Mod+Shift+/"
      }
    });
  });

  it("swaps existing shortcuts when recording a chord already used by another action", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Link shortcut" }));
    fireEvent.keyDown(window, {
      code: "Digit8",
      key: "*",
      metaKey: true,
      shiftKey: true
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        bulletList: "Mod+K",
        link: "Mod+Shift+8"
      }
    });
  });

  it.each(["m", "w"])("reserves the macOS window shortcut for %s", (key) => {
    const onUpdatePreferences = vi.fn();
    render(
      <KeyboardShortcutsSettings
        platform="macos"
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Quick open shortcut" }));
    fireEvent.keyDown(window, { key, metaKey: true, shiftKey: key === "w" });
    expect(onUpdatePreferences).not.toHaveBeenCalled();
    expect(mockedShowAppToast).toHaveBeenCalledWith(expect.objectContaining({ id: "keyboard-shortcut-conflict" }));
    expect(screen.getByText("⌘+M")).toBeInTheDocument();
    expect(screen.getByText("⌘+⇧+W")).toBeInTheDocument();
  });

  it("warns when recording a reserved application shortcut", () => {
    const onUpdatePreferences = vi.fn();

    render(
      <KeyboardShortcutsSettings
        platform="windows"
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    const quickOpenShortcut = screen.getByRole("button", { name: "Quick open shortcut" });
    fireEvent.click(quickOpenShortcut);
    fireEvent.keyDown(window, {
      code: "KeyO",
      ctrlKey: true,
      key: "o"
    });

    expect(mockedShowAppToast).toHaveBeenCalledWith({
      duration: 4500,
      id: "keyboard-shortcut-conflict",
      message: "This shortcut is reserved or already in use.",
      status: "error"
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(quickOpenShortcut).toHaveTextContent("Ctrl+P");
    expect(onUpdatePreferences).not.toHaveBeenCalled();
  });

  it("uses Ctrl labels for markdown shortcuts on Windows and Linux", () => {
    render(
      <KeyboardShortcutsSettings
        platform="windows"
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Bold shortcut" })).toHaveTextContent("Ctrl+B");
    expect(screen.getByRole("button", { name: "Sync now shortcut" })).toHaveTextContent("Ctrl+Alt+R");
    expect(screen.getByRole("button", { name: "Toggle Markra AI shortcut" })).toHaveTextContent("Ctrl+Alt+J");
    expect(screen.getByRole("button", { name: "AI writing command shortcut" })).toHaveTextContent("Ctrl+Shift+J");
    expect(screen.getByRole("button", { name: "History versions shortcut" })).toHaveTextContent("Ctrl+Shift+H");
    expect(screen.getByRole("button", { name: "Switch to source mode shortcut" })).toHaveTextContent("Ctrl+Alt+S");
    expect(screen.getByRole("button", { name: "Toggle read-only mode shortcut" })).toHaveTextContent("Ctrl+Alt+L");
    expect(screen.getByRole("button", { name: "Typewriter mode shortcut" })).toHaveTextContent("Ctrl+Shift+Y");
    expect(screen.getByRole("button", { name: "Spelling suggestions shortcut" })).toHaveTextContent("Ctrl+.");
    expect(screen.getByRole("button", { name: "Link shortcut" })).toHaveTextContent("Ctrl+K");
    expect(screen.getByRole("button", { name: "Strikethrough shortcut" })).toHaveTextContent("Ctrl+Shift+X");
  });

  it("lists fixed application shortcuts as read-only keycaps", () => {
    render(
      <KeyboardShortcutsSettings
        platform="windows"
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={vi.fn()}
      />
    );

    const fixedShortcuts = screen.getByRole("heading", { name: "Fixed shortcuts" }).parentElement;
    expect(fixedShortcuts).not.toBeNull();
    if (!fixedShortcuts) return;

    expect(within(fixedShortcuts).getByText("New")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+N")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Open...")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+O")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Save")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+S")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Search document")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+F")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Replace in document")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+Alt+F · Ctrl+H")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Search workspace")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+Shift+F")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Settings...")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+,")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Zoom in")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+=")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Zoom out")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+-")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Reset zoom")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+0")).toBeInTheDocument();
    expect(within(fixedShortcuts).queryByRole("button")).not.toBeInTheDocument();
  });

  it("omits the desktop-only new document shortcut when it is unavailable", () => {
    render(
      <KeyboardShortcutsSettings
        desktopShortcutsAvailable={false}
        platform="windows"
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={vi.fn()}
      />
    );

    const fixedShortcuts = screen.getByRole("heading", { name: "Fixed shortcuts" }).parentElement;
    expect(fixedShortcuts).not.toBeNull();
    if (!fixedShortcuts) return;

    expect(within(fixedShortcuts).queryByText("New")).not.toBeInTheDocument();
    expect(within(fixedShortcuts).queryByText("Ctrl+N")).not.toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Open...")).toBeInTheDocument();
    expect(within(fixedShortcuts).getByText("Ctrl+O")).toBeInTheDocument();
  });

  it("records the spelling suggestions shortcut from the keyboard shortcuts tab", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Spelling suggestions shortcut" }));
    fireEvent.keyDown(window, {
      code: "Period",
      key: ".",
      altKey: true,
      metaKey: true
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        openSpellcheckSuggestions: "Mod+Alt+."
      }
    });
  });

  it("records app-level shortcuts from the keyboard shortcuts tab", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Toggle Markra AI shortcut" }));
    fireEvent.keyDown(window, {
      key: "j",
      altKey: true,
      metaKey: true,
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        toggleAiAgent: "Mod+Alt+J"
      }
    });
  });

  it("exposes the document navigation shortcuts and records Control+Tab on macOS", () => {
    const onUpdatePreferences = vi.fn();
    render(
      <KeyboardShortcutsSettings
        platform="macos"
        preferences={defaultEditorPreferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    expect(screen.getByRole("button", { name: "Previous tab shortcut" })).toHaveTextContent("⌘+⌥+←");
    expect(screen.getByRole("button", { name: "Focus file sidebar shortcut" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Focus editor shortcut" })).toBeEnabled();
    const nextTab = screen.getByRole("button", { name: "Next tab shortcut" });
    expect(nextTab).toHaveTextContent("⌘+⌥+→");
    fireEvent.click(nextTab);
    fireEvent.keyDown(window, { key: "Tab", ctrlKey: true });

    expect(onUpdatePreferences).toHaveBeenCalledWith(expect.objectContaining({
      markdownShortcuts: expect.objectContaining({ nextTab: "Ctrl+Tab" })
    }));
    expect(mockedShowAppToast).not.toHaveBeenCalled();
  });

  it("records the document history shortcut from the keyboard shortcuts tab", () => {
    const onUpdatePreferences = vi.fn();
    const preferences: EditorPreferences = {
      ...defaultEditorPreferences,
      markdownShortcuts: defaultMarkdownShortcuts
    };

    render(
      <KeyboardShortcutsSettings
        preferences={preferences}
        translate={translate}
        onUpdatePreferences={onUpdatePreferences}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "History versions shortcut" }));
    fireEvent.keyDown(window, {
      key: "h",
      altKey: true,
      metaKey: true,
    });

    expect(onUpdatePreferences).toHaveBeenCalledWith({
      ...preferences,
      markdownShortcuts: {
        ...defaultMarkdownShortcuts,
        toggleDocumentHistory: "Mod+Alt+H"
      }
    });
  });

  it("leaves recording mode when shortcuts are reset", () => {
    render(
      <KeyboardShortcutsSettings
        preferences={{
          ...defaultEditorPreferences,
          markdownShortcuts: {
            ...defaultMarkdownShortcuts,
            bold: "Mod+Alt+B"
          }
        }}
        translate={translate}
        onUpdatePreferences={vi.fn()}
      />
    );

    const boldShortcut = screen.getByRole("button", { name: "Bold shortcut" });
    fireEvent.click(boldShortcut);

    expect(boldShortcut).toHaveTextContent("Press keys");

    fireEvent.click(screen.getByRole("button", { name: "Reset keyboard shortcuts" }));

    expect(boldShortcut).toHaveTextContent("⌘+⌥+B");
  });
});
