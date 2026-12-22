import type { MarkdownShortcutMap } from "@markra/editor";
import type { AppLanguage } from "@markra/shared";
import { getAppRuntime } from "../../runtime";
import type { RecentMarkdownFile } from "../settings/app-settings";
import type { NativeMarkdownFolderFile } from "./file";

export type NativeMenuHandlers = Partial<Record<NativeStaticMenuCommand, () => unknown | Promise<unknown>>> & {
  clearRecentFiles?: () => unknown | Promise<unknown>;
  openRecentFile?: (file: RecentMarkdownFile) => unknown | Promise<unknown>;
};

export type NativeMarkdownFileTreeContextMenuHandlers = {
  canOpenFileToSide?: (file: NativeMarkdownFolderFile) => boolean;
  createFile?: () => unknown | Promise<unknown>;
  createFileFromTemplates?: Array<{
    create: () => unknown | Promise<unknown>;
    id: string;
    name: string;
  }>;
  copyPath?: (path: string) => unknown | Promise<unknown>;
  createFolder?: () => unknown | Promise<unknown>;
  deleteFile?: (file: NativeMarkdownFolderFile) => unknown | Promise<unknown>;
  openContainingFolder?: (file?: NativeMarkdownFolderFile) => unknown | Promise<unknown>;
  openFileToSide?: (file: NativeMarkdownFolderFile) => unknown | Promise<unknown>;
  multiSelect?: boolean;
  renameFile?: (file: NativeMarkdownFolderFile) => unknown | Promise<unknown>;
  saveFileAsTemplate?: (file: NativeMarkdownFolderFile) => unknown | Promise<unknown>;
};

export type NativeClipboardTextReader = () => string | null | undefined | Promise<string | null | undefined>;

export type NativeClipboardContent = {
  html?: string | null;
  text?: string | null;
};

export type NativeClipboardContentReader = () =>
  | NativeClipboardContent
  | null
  | undefined
  | Promise<NativeClipboardContent | null | undefined>;

export type NativeEditorContextMenuOptions = {
  getAiCommandsAvailable?: () => boolean;
  markdownShortcuts?: MarkdownShortcutMap;
  readClipboardContent?: NativeClipboardContentReader;
  readClipboardText?: NativeClipboardTextReader;
};

export type NativeEditorContextMenuEntryOptions = {
  aiCommandsAvailable?: boolean;
  markdownShortcuts?: MarkdownShortcutMap;
  readClipboardContent?: NativeClipboardContentReader;
  readClipboardText?: NativeClipboardTextReader;
};

export type NativeStaticMenuCommand =
  | "checkForUpdates"
  | "editUndo"
  | "editRedo"
  | "openDocument"
  | "openFolder"
  | "openQuickOpen"
  | "pastePlainText"
  | "closeDocument"
  | "closeWindow"
  | "saveDocument"
  | "saveDocumentAs"
  | "syncNow"
  | "exportPdf"
  | "exportHtml"
  | "exportMarkdown"
  | "exportDocx"
  | "exportEpub"
  | "exportLatex"
  | "formatBold"
  | "formatItalic"
  | "formatStrikethrough"
  | "formatInlineCode"
  | "formatParagraph"
  | "formatHeading1"
  | "formatHeading2"
  | "formatHeading3"
  | "formatBulletList"
  | "formatOrderedList"
  | "formatQuote"
  | "formatCodeBlock"
  | "insertLink"
  | "insertImage"
  | "importLocalImages"
  | "importLocalFiles"
  | "insertTable"
  | "aiPolish"
  | "aiRewrite"
  | "aiContinueWriting"
  | "aiSummarize"
  | "aiTranslate"
  | "toggleFullscreen"
  | "toggleMarkdownFiles"
  | "toggleDocumentHistory"
  | "toggleAiAgent"
  | "toggleAiCommand"
  | "toggleAllFolds"
  | "toggleReadOnlyMode"
  | "toggleSourceMode";

export type NativeMenuCommand =
  | NativeStaticMenuCommand
  | "clearRecentFiles"
  | "openRecentFile";

export function listenNativeApplicationMenuCommands(handlers: NativeMenuHandlers) {
  return getAppRuntime().menu.listenApplicationMenuCommands(handlers);
}

export function readNativeClipboardText() {
  return getAppRuntime().menu.readClipboardText();
}

export function installNativeApplicationMenu(
  handlers: NativeMenuHandlers,
  language: AppLanguage = "en",
  markdownShortcuts?: MarkdownShortcutMap,
  recentFiles?: readonly RecentMarkdownFile[]
) {
  return getAppRuntime().menu.installApplicationMenu(handlers, language, markdownShortcuts, recentFiles);
}

export function createNativeEditorContextMenuItems(
  handlers: NativeMenuHandlers,
  language: AppLanguage = "en",
  options: NativeEditorContextMenuEntryOptions = {}
) {
  return getAppRuntime().menu.createEditorContextMenuItems(handlers, language, options);
}

export function installNativeEditorContextMenu(
  target: Pick<EventTarget, "addEventListener" | "removeEventListener">,
  handlers: NativeMenuHandlers,
  language: AppLanguage = "en",
  options: NativeEditorContextMenuOptions = {}
) {
  return getAppRuntime().menu.installEditorContextMenu(target, handlers, language, options);
}

export function createNativeMarkdownFileTreeContextMenuItems(
  handlers: NativeMarkdownFileTreeContextMenuHandlers,
  language: AppLanguage = "en",
  file?: NativeMarkdownFolderFile
) {
  return getAppRuntime().menu.createMarkdownFileTreeContextMenuItems(handlers, language, file);
}

export function showNativeMarkdownFileTreeContextMenu(
  handlers: NativeMarkdownFileTreeContextMenuHandlers,
  language: AppLanguage = "en",
  file?: NativeMarkdownFolderFile
) {
  return getAppRuntime().menu.showMarkdownFileTreeContextMenu(handlers, language, file);
}
