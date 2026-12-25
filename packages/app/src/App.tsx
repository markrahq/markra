import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent as ReactDragEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type UIEvent as ReactUIEvent
} from "react";
import { flushSync } from "react-dom";
import { AppToaster } from "./components/AppToaster";
import { AssetCleanupDialog } from "./components/AssetCleanupDialog";
import { AiCommandBar } from "./components/AiCommandBar";
import { AiSelectionToolbar } from "./components/AiSelectionToolbar";
import { DocumentHistoryDialog } from "./components/DocumentHistoryDialog";
import { DocumentSearchBar } from "./components/DocumentSearchBar";
import { GlobalSearchPanel } from "./components/GlobalSearchPanel";
import { ImagePreview } from "./components/ImagePreview";
import { LargeMarkdownNotice } from "./components/LargeMarkdownNotice";
import {
  MarkdownExportDocument,
  type RenderedMarkdownExport,
  type MarkdownExportSnapshot
} from "./components/MarkdownExportDocument";
import { MarkdownPaper } from "./components/MarkdownPaper";
import {
  LazyMarkdownSourceEditor,
  scheduleMarkdownSourceEditorPreload
} from "./components/LazyMarkdownSourceEditor";
import {
  MarkdownTabsBar,
  markdownTabDragDataType,
  type MarkdownTabsBarDocumentItem
} from "./components/MarkdownTabsBar";
import { NativeTitleBar } from "./components/NativeTitleBar";
import { QuietStatus } from "./components/QuietStatus";
import { QuickOpenPanel } from "./components/QuickOpenPanel";
import { SideDocumentPane } from "./components/SideDocumentPane";
import { WorkspaceLayout } from "./components/WorkspaceLayout";
import { WorkspaceOperationOverlay } from "./components/WorkspaceOperationOverlay";
import { useAppLanguage } from "./hooks/useAppLanguage";
import { useAppLogLevel } from "./hooks/useAppLogLevel";
import { useAppTheme } from "./hooks/useAppTheme";
import { useUiZoom } from "./hooks/useUiZoom";
import { useAiCommandUi } from "./hooks/useAiCommandUi";
import {
  shouldHideAiCommandForAiAgentPanel,
  shouldHideSelectionToolbarForAiAgentPanel
} from "./hooks/ai-agent-panel-visibility";
import {
  aiAgentPanelMaxWidth,
  aiAgentPanelMinWidth,
  useAiAgentPanelState
} from "./hooks/useAiAgentPanelState";
import { useAiAgentSessionList } from "./hooks/useAiAgentSessionList";
import { useAiAgentSession } from "./hooks/useAiAgentSession";
import { useAcpAgentSettings } from "./hooks/useAcpAgentSettings";
import { useAiSettings } from "./hooks/useAiSettings";
import { useDocumentSearchState } from "./hooks/useDocumentSearchState";
import { useEditorContentWidthState } from "./hooks/useEditorContentWidthState";
import { useEditorPreferences } from "./hooks/useEditorPreferences";
import { useDeferredAiSelectionReveal } from "./hooks/ai-selection-reveal";
import { useExportSettings } from "./hooks/useExportSettings";
import { useFileIgnoreSettings } from "./hooks/useFileIgnoreSettings";
import { selectCodeMirrorOutlineItem, useCodeMirrorEditorController } from "./hooks/useCodeMirrorEditorController";
import { shouldFocusEditorOnReady } from "./lib/editor-focus";
import { editableTextControlFromTarget } from "./lib/editable-target";
import {
  pasteCodeMirrorPlainText,
  readAppClipboardText,
} from "./lib/plain-text-paste";
import { useMarkdownDocument, useMarkdownSummary, type ActiveDiskFileContentChange } from "./hooks/useMarkdownDocument";
import { useMarkdownFileTree } from "./hooks/useMarkdownFileTree";
import { useSelectionToolbarAnchorRefresh } from "./hooks/useSelectionToolbarAnchorRefresh";
import { useSharedEditorHistory } from "./hooks/useSharedEditorHistory";
import { routeMarkdownChangeToTab } from "./hooks/markdown-document/editor-sync";
import { useSideBySideTabs } from "./hooks/useSideBySideTabs";
import { useAutoUpdater } from "./hooks/useAutoUpdater";
import { useBackupSettings } from "./hooks/useBackupSettings";
import { useDefaultContextMenuBlocker } from "./hooks/useDefaultContextMenuBlocker";
import { useSyncSettings } from "./hooks/useSyncSettings";
import { useWorkspaceLinkIndex } from "./hooks/useWorkspaceLinkIndex";
import { useWebSearchSettings } from "./hooks/useWebSearchSettings";
import { useSettingsWindowRoute } from "./hooks/useSettingsWindowRoute";
import { useRuntimeLogCapture } from "./hooks/useRuntimeLogCapture";
import { useStartupWindowReveal } from "./hooks/useStartupWindowReveal";
import { useWorkspaceBackupSync } from "./hooks/useWorkspaceBackupSync";
import { useWorkspaceSearch } from "./hooks/useWorkspaceSearch";
import { useWorkspaceAssetCleanup } from "./hooks/useWorkspaceAssetCleanup";
import {
  useApplicationShortcuts,
  useNativeMarkdownDrop,
  useNativeMenuHandlers,
  useNativeMenus,
  useSettingsWindowShortcut
} from "./hooks/useNativeBindings";
import { EditorView } from "@codemirror/view";
import { EditorSelection } from "@codemirror/state";
import {
  aiTranslationLanguageName,
  clampNumber,
  debug,
  markdownImageDragPayloadForFile,
  markdownImageDragSrcForDocument,
  pathNameFromPath,
  t,
  type AppLanguage,
  type I18nKey
} from "@markra/shared";
import { dismissAppToast, showAppToast } from "./lib/app-toast";
import { appVersion } from "./lib/app-version";
import {
  createMarkdownImageSrcResolver,
  getWordCount,
  parseMarkdownLocalResourceReferences,
  type MarkdownOutlineItem
} from "@markra/markdown";
import { buildMarkdownHtmlDocument, exportDocumentFileName, localFileUrlFromPath } from "./lib/document-export";
import {
  generateCrashDiagnosticsReport,
  generateDiagnosticsIssueUrl
} from "./lib/diagnostics/diagnostics-report";
import { resolveMarkdownDocumentLinkFile, resolveMarkdownDocumentLinkPath } from "./lib/document-links";
import { saveEditorImage, saveLocalEditorImage } from "./lib/image-upload";
import { aiCommandSelection, automaticAiSelection } from "./lib/ai-selection";
import { createWorkspaceChangePlanOperations } from "./lib/workspace-plan-apply";
import {
  workspaceOperationEventsFromPlanEvents,
  workspaceOperationRevealPaths as revealPathsForWorkspaceOperation
} from "./lib/workspace-operation-animation";
import { shouldBlockLargeMarkdownVisual } from "./lib/large-markdown";
import { markAppPerformance } from "./lib/performance-marks";
import {
  moveMarkdownTreeFileWithLinks,
  type MarkdownTreeMoveDocumentUpdate
} from "./lib/markdown-tree-move";
import { replaceMovedPath, sameNativePath } from "./lib/path-move";
import { createAppSpellcheckerForLanguage } from "./lib/spellcheck";
import { editorContentWidthPixels, shouldShowEditorWidthResizer } from "./lib/editor-width";
import { resolveViewModeChrome, type ViewMode } from "./lib/view-mode";
import {
  resolveDesktopOsVersion,
  resolveDesktopPlatform,
  webKitScrollWorkaroundForPlatform
} from "./lib/platform";
import { selectionAnchorFromDomSelection, type SelectionAnchor } from "./lib/selection-anchor";
import { runEditorLinkCommand } from "./app/editor-link-command";
import { isPandocSetupError, runPandocSetupAction } from "./app/pandoc-setup";
import type {
  WorkspaceSearchContentResult,
  WorkspaceSearchFile
} from "./lib/workspace-search";
import type {
  SelectionHeadingLevel,
  SelectionFormattingAction,
  SelectionFormattingToolbarAction
} from "./lib/selection-formatting";
import {
  closeNativeWindow,
  hideSettingsWindow,
  openBlankEditorWindow,
  openNativeExternalUrl,
  openSettingsWindow,
  requestNativeAppExit,
  prewarmSettingsWindow,
  showNativeAppAbout,
  toggleNativeWindowFullscreen,
  toggleNativeWindowMaximized
} from "./lib/tauri";
import {
  aiAgentWebSearchAvailable,
  applyWorkspaceChangePlan,
  type AiDiffResult,
  type AiEditIntent,
  type AiSelectionContext,
  type WorkspaceChangePlanArgs,
  type WorkspacePlanVisualEvent
} from "@markra/ai";
import {
  AI_EDITOR_PREVIEW_APPLIED_EVENT,
  AI_EDITOR_PREVIEW_ACTION_EVENT,
  AI_EDITOR_PREVIEW_RESTORE_EVENT,
  type AiEditorPreviewAppliedDetail,
  type AiEditorPreviewActionDetail,
  type AiEditorPreviewRestoreDetail,
  type RemoteClipboardImage
} from "@markra/editor";
import { showCodeMirrorLocationCue } from "@markra/editor/codemirror";
import {
  createAiAgentSessionId,
  defaultSplitVisualPanePercent,
  deleteStoredAiAgentSession,
  getStoredWorkspaceState,
  initializeStoredAiAgentSession,
  normalizeSpellcheckIgnoredWords,
  splitVisualPanePercentMax,
  splitVisualPanePercentMin,
  saveStoredEditorPreferences,
  saveStoredAiAgentSessionTitle,
  saveStoredWorkspaceState,
  setStoredAiAgentSessionArchived,
  type EditorPreferences,
  type RecentMarkdownFile,
  type RecentMarkdownFolder,
  type StoredWorkspaceSideBySideGroup,
  type TitlebarActionPreference
} from "./lib/settings/app-settings";
import {
  notifyAppEditorPreferencesChanged
} from "./lib/settings/settings-events";
import { getAppRuntime, trackUsage } from "./runtime";
import {
  confirmNativeMarkdownFileDelete,
  confirmNativeUnsavedMarkdownDocumentDiscard,
  downloadNativeWebImage,
  importNativeLocalFile,
  openNativeContainingFolder,
  openNativeMarkdownAttachment,
  openNativeLocalFiles,
  openNativeLocalImages,
  readNativeLocalImageFile,
  readNativeMarkdownImageFile,
  readNativeMarkdownFile,
  readNativeMarkdownTemplateFile,
  saveNativeClipboardAttachment,
  saveNativeHtmlFile,
  saveNativeMarkdownBundleFile,
  saveNativeMarkdownFile,
  saveNativePandocFile,
  saveNativePdfFile,
  showNativePandocSetup,
  writeNativeMarkdownTemplateFile,
  type NativeMarkdownDroppedTarget,
  type NativeMarkdownFolderFile,
  type NativeLocalFile,
  type NativePandocExportFormat
} from "./lib/tauri";
import {
  createCustomMarkdownTemplateFromFile,
  loadMarkdownTemplatesFromEntries,
  markdownTemplateEntryFromTemplate,
  type MarkdownTemplate
} from "./lib/templates";
import {
  aiPreviewActionKey,
  aiResultSignature,
  createImageDocumentTab,
  defaultSaveDirectoryFromFileTree,
  documentTabAsFolderFile,
  imageDocumentTabId,
  replaceTextRange,
  replaceTextRanges,
  restoreElementScrollTop,
  selectionAnchorsEqual,
  unsavedMarkdownFileNameFromTreeInput,
  type ImageDocumentTab
} from "./app/workspace-model";

const splitPaneKeyboardStepPercent = 5;
const aiSelectionCopySuccessMs = 1600;
const sideDocumentPaneKeyboardStepPercent = 5;
const sideDocumentMainPanePercentMin = 35;
const sideDocumentMainPanePercentMax = 70;
const defaultSideDocumentMainPanePercent = 50;
const documentSaveErrorToastId = "document-save-error";

function persistSideDocumentGroup(group: StoredWorkspaceSideBySideGroup | null) {
  saveStoredWorkspaceState({ sideBySideGroup: group }).catch(() => {});
}

function editorBottomOverlayInset(aiCommandActive: boolean, aiCommandInset: number) {
  return aiCommandActive ? aiCommandInset : 0;
}

function nativeFileOperationFailureDescription(error: unknown) {
  return error instanceof Error
    ? error.message.trim()
    : typeof error === "string"
      ? error.trim()
      : "";
}

function nativeFileOperationFailureMessage(message: string, error: unknown) {
  const detail = nativeFileOperationFailureDescription(error);

  return detail ? `${message} ${detail}` : message;
}

export function clipboardImageSaveFailureDescription(error: unknown) {
  return nativeFileOperationFailureDescription(error);
}

export function clipboardImageSaveFailureMessage(message: string, error: unknown) {
  return nativeFileOperationFailureMessage(message, error);
}

export async function refreshImportedAttachmentTree(refreshTree: () => Promise<unknown>) {
  await refreshTree().catch(() => {});
}

type AiQuickActionIntent = Exclude<AiEditIntent, "custom">;
type EditorMode = "source" | "split" | "visual";
type EditorSurface = "source" | "visual";
type EditorSelectionSnapshot = {
  mainIndex: number;
  ranges: Array<{
    anchor: number;
    head: number;
  }>;
};
type DocumentTabViewState = {
  selection?: EditorSelectionSnapshot;
  sourceScrollTop?: number;
  visualScrollTop?: number;
};
type PendingEditorModeScroll = {
  progress: number;
  tabId: string;
  targetSurface: EditorSurface;
};
type PendingEditorModeSelection = {
  selection: EditorSelectionSnapshot;
  showLocationCue: boolean;
  tabId: string;
  targetSurface: EditorSurface;
};
type PendingWorkspaceSearchSelection = {
  path: string;
  selection: EditorSelectionSnapshot;
};

function boundedEditorSelection(selection: EditorSelectionSnapshot, documentLength: number) {
  const ranges = selection.ranges.length > 0
    ? selection.ranges.map((range) => EditorSelection.range(
        Math.max(0, Math.min(documentLength, range.anchor)),
        Math.max(0, Math.min(documentLength, range.head))
      ))
    : [EditorSelection.cursor(0)];

  return EditorSelection.create(ranges, Math.max(0, Math.min(ranges.length - 1, selection.mainIndex)));
}

function editorSelectionSnapshot(selection: EditorSelection): EditorSelectionSnapshot {
  return {
    mainIndex: selection.mainIndex,
    ranges: selection.ranges.map(({ anchor, head }) => ({ anchor, head }))
  };
}

export { runEditorLinkCommand } from "./app/editor-link-command";
export { globalSearchDebounceMs } from "./hooks/useWorkspaceSearch";

const AiAgentPanel = lazy(async () => {
  const module = await import("./components/AiAgentPanel");

  return { default: module.AiAgentPanel };
});
const SettingsWindow = lazy(async () => {
  const module = await import("./components/SettingsWindow");

  return { default: module.SettingsWindow };
});
const workspaceLinkIndexDeferMs = 320;
const settingsWindowPrewarmDelayMs = 600;
const runtimeErrorDiagnosticsToastId = "runtime-error-diagnostics";

export function shouldTriggerDevMockRuntimeError(search: string, dev = import.meta.env.DEV) {
  if (!dev) return false;

  return new URLSearchParams(search).get("mockError") === "1";
}

export default function App() {
  const isSettingsRoute = useSettingsWindowRoute();

  return isSettingsRoute ? <SettingsRouteApp /> : <WorkspaceApp />;
}

function runtimeErrorFromEvent(event: ErrorEvent | PromiseRejectionEvent) {
  if ("error" in event) return event.error ?? event.message;

  return event.reason;
}

function createRuntimeDiagnosticsReport(error: unknown, language: AppLanguage) {
  return generateCrashDiagnosticsReport({
    appVersion,
    componentStack: null,
    error,
    generatedAt: new Date(),
    language,
    osVersion: resolveDesktopOsVersion(),
    platform: resolveDesktopPlatform()
  });
}

function showRuntimeErrorDiagnosticsToast(error: unknown, language: AppLanguage) {
  showAppToast({
    action: {
      label: t(language, "app.errorToast.submitIssue"),
      onClick: () => {
        openNativeExternalUrl(
          generateDiagnosticsIssueUrl(createRuntimeDiagnosticsReport(error, language), {
            title: "Runtime error report"
          })
        ).catch(() => {
          showAppToast({
            id: `${runtimeErrorDiagnosticsToastId}-action`,
            message: t(language, "app.errorBoundary.issueFailed"),
            status: "error"
          });
        });
      }
    },
    description: t(language, "app.errorToast.description"),
    id: runtimeErrorDiagnosticsToastId,
    message: t(language, "app.errorToast.title"),
    status: "error",
    surface: "notice"
  });
}

function useRuntimeErrorDiagnostics(language: AppLanguage) {
  const mockErrorShownRef = useRef(false);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      trackUsage("app_error");
      showRuntimeErrorDiagnosticsToast(runtimeErrorFromEvent(event), language);
    };
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      trackUsage("app_error");
      showRuntimeErrorDiagnosticsToast(runtimeErrorFromEvent(event), language);
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, [language]);

  useEffect(() => {
    if (mockErrorShownRef.current || !shouldTriggerDevMockRuntimeError(window.location.search)) return;

    mockErrorShownRef.current = true;
    showRuntimeErrorDiagnosticsToast(new Error("Mock runtime error preview"), language);
  }, [language]);
}

function SettingsRouteApp() {
  const handleCloseSettings = useCallback(() => {
    hideSettingsWindow().catch(() => {});
  }, []);

  useSettingsWindowShortcut(handleCloseSettings);

  return (
    <Suspense fallback={null}>
      <SettingsWindow />
    </Suspense>
  );
}

function WorkspaceApp() {
  const desktopPlatform = resolveDesktopPlatform();
  const desktopOsVersion = resolveDesktopOsVersion();
  const webKitScrollWorkaround = webKitScrollWorkaroundForPlatform(desktopPlatform, desktopOsVersion);
  const nativeRuntimeAvailable = getAppRuntime().events.isAvailable();
  const appFeatures = getAppRuntime().features;
  const appFiles = getAppRuntime().files;
  const assetCleanupAvailable = Boolean(
    appFiles.listMarkdownReferenceFilesForPath && appFiles.trashMarkdownAssets
  );
  const aiFeatureEnabled = appFeatures.ai;
  const exportFeatureEnabled = appFeatures.export;
  const markdownBundleFeatureEnabled = exportFeatureEnabled && appFeatures.markdownBundle === true;
  const nativeWindowChromeEnabled = appFeatures.nativeWindowChrome;
  const windowsSelfDrawnChromeEnabled = nativeWindowChromeEnabled && (desktopPlatform === "windows" || desktopPlatform === "linux");
  const pandocFeatureEnabled = appFeatures.pandoc;
  const s3ImageUploadFeatureEnabled = appFeatures.s3ImageUpload;
  const spellcheckFeatureEnabled = appFeatures.spellcheck;
  const updaterFeatureEnabled = appFeatures.updater;
  const appTheme = useAppTheme();
  useUiZoom({
    onUiZoomPercentChange: appTheme.selectUiZoomPercent,
    uiZoomPercent: appTheme.uiZoomPercent
  });
  const appLanguage = useAppLanguage();
  useAppLogLevel();
  useRuntimeLogCapture();
  useRuntimeErrorDiagnostics(appLanguage.language);
  const acpAgentSettings = useAcpAgentSettings();
  const aiSettings = useAiSettings();
  const backupSettings = useBackupSettings();
  const syncSettings = useSyncSettings();
  const editorPreferences = useEditorPreferences();
  const fileIgnoreSettings = useFileIgnoreSettings();
  const appSpellchecker = useMemo(
    () =>
      spellcheckFeatureEnabled
        ? createAppSpellcheckerForLanguage(editorPreferences.preferences.spellcheckLanguage)
        : undefined,
    [editorPreferences.preferences.spellcheckLanguage, spellcheckFeatureEnabled]
  );
  const exportSettings = useExportSettings();
  const webSearchSettings = useWebSearchSettings();
  const [markdownTemplates, setMarkdownTemplates] = useState<MarkdownTemplate[]>([]);
  const [aiAgentSessionId, setAiAgentSessionId] = useState<string | null>(null);
  const [aiResults, setAiResults] = useState<AiDiffResult[]>([]);
  const [activeImageFile, setActiveImageFile] = useState<NativeMarkdownFolderFile | null>(null);
  const [imagePreviewObjectUrl, setImagePreviewObjectUrl] = useState<string | null>(null);
  const [imageTabs, setImageTabs] = useState<ImageDocumentTab[]>([]);
  const [activeAiSelection, setActiveAiSelection] = useState<AiSelectionContext | null>(null);
  const [selectedWordCount, setSelectedWordCount] = useState<number | null>(null);
  const [aiCommandOverlayInset, setAiCommandOverlayInset] = useState(0);
  const [aiSelectionToolbarAnchor, setAiSelectionToolbarAnchor] = useState<SelectionAnchor | null>(null);
  const [aiSelectionToolbarActiveActions, setAiSelectionToolbarActiveActions] = useState<SelectionFormattingAction[]>([]);
  const [aiSelectionToolbarHeadingLevel, setAiSelectionToolbarHeadingLevel] = useState<SelectionHeadingLevel | null>(null);
  const [aiSelectionToolbarCopySucceeded, setAiSelectionToolbarCopySucceeded] = useState(false);
  const [aiContextMenuActionPending, setAiContextMenuActionPending] = useState(false);
  const [activeOutlineIndex, setActiveOutlineIndex] = useState<number | null>(null);
  const [sideOutlineIndex, setSideOutlineIndex] = useState<number | null>(null);
  const sideVisualEditorRef = useRef<EditorView | null>(null);
  const setAiSelectionToolbarAnchorIfChanged = useCallback((nextAnchor: SelectionAnchor | null) => {
    setAiSelectionToolbarAnchor((currentAnchor) =>
      selectionAnchorsEqual(currentAnchor, nextAnchor) ? currentAnchor : nextAnchor
    );
  }, []);
  const [editorMode, setEditorMode] = useState<EditorMode>("visual");
  const [activeEditorSurface, setActiveEditorSurface] = useState<EditorSurface>("visual");
  const [readOnlyMode, setReadOnlyMode] = useState(false);
  const [quickOpenOpen, setQuickOpenOpen] = useState(false);
  const [documentHistoryOpen, setDocumentHistoryOpen] = useState(false);
  const [documentHistoryRefreshKey, setDocumentHistoryRefreshKey] = useState(0);
  const [splitVisualPanePercent, setSplitVisualPanePercent] = useState(defaultSplitVisualPanePercent);
  const [sideDocumentMainPanePercent, setSideDocumentMainPanePercent] = useState(defaultSideDocumentMainPanePercent);
  const [editorTabDropTargetActive, setEditorTabDropTargetActive] = useState(false);
  const [sourceEditorReadySequence, setSourceEditorReadySequence] = useState(0);
  const [visualEditorReadySequence, setVisualEditorReadySequence] = useState(0);
  const [exportSnapshot, setExportSnapshot] = useState<MarkdownExportSnapshot | null>(null);
  const sourceMode = editorMode === "source";
  const splitMode = editorMode === "split";
  const sourceSurfaceActive = sourceMode || (splitMode && activeEditorSurface === "source");
  const aiResultsRef = useRef<AiDiffResult[]>([]);
  const appliedAiPreviewKeysRef = useRef(new Set<string>());
  const activeAiSelectionRef = useRef<AiSelectionContext | null>(null);
  const selectedAcpModelIdRef = useRef<string | null>(null);
  const aiContextMenuActionIdRef = useRef(0);
  const aiSelectionCopySuccessTimerRef = useRef<number | null>(null);
  const exportRequestIdRef = useRef(0);
  const pendingSplitVisualPanePercentRef = useRef(defaultSplitVisualPanePercent);
  const pendingSideDocumentMainPanePercentRef = useRef(defaultSideDocumentMainPanePercent);
  const lastDocumentSearchRevealRevisionRef = useRef(0);
  const documentRevisionRef = useRef(0);
  const visualEditorReadyRevisionRef = useRef<number | null>(null);
  const visualEditorReadyDetailRef = useRef({
    chars: 0,
    path: null as string | null,
    sizeBytes: null as number | null
  });
  const largeMarkdownVisualBlockedRef = useRef(false);
  const mainDocumentPaneRef = useRef<HTMLDivElement | null>(null);
  const sourceEditorRef = useRef<EditorView | null>(null);
  const sourceScrollRef = useRef<HTMLElement | null>(null);
  const visualScrollRef = useRef<HTMLElement | null>(null);
  const mainVisualEditorsRef = useRef(new Map<string, EditorView>());
  const lastFocusedEditorContentRef = useRef<HTMLElement | null>(null);
  const documentTabViewStatesRef = useRef(new Map<string, DocumentTabViewState>());
  const pendingEditorModeSelectionRef = useRef<PendingEditorModeSelection | null>(null);
  const pendingWorkspaceSearchSelectionRef = useRef<PendingWorkspaceSearchSelection | null>(null);
  const pendingEditorModeScrollRef = useRef<PendingEditorModeScroll | null>(null);
  const splitSurfaceRef = useRef<HTMLDivElement | null>(null);
  const sideDocumentSurfaceRef = useRef<HTMLDivElement | null>(null);
  const documentFocusTimerRef = useRef<number | null>(null);
  const splitScrollSyncTargetRef = useRef<EditorSurface | null>(null);
  const splitScrollSyncFrameRef = useRef<number | null>(null);
  const splitPaneResizeCleanupRef = useRef<(() => unknown) | null>(null);
  const sideDocumentPaneResizeCleanupRef = useRef<(() => unknown) | null>(null);
  // Late visual-editor updates may arrive after focus moves to source; source edits after that focus win.
  const sourceEditSequenceRef = useRef(0);
  const sourceFocusSourceEditSequenceRef = useRef(0);
  const syncingExternalDocumentHistoryRef = useRef(false);
  const exportContextRef = useRef({
    activeImageFile: false,
    content: "",
    hasOpenDocument: false,
    name: "Untitled.md",
    path: null as string | null
  });
  const reconciledAiWorkspaceKeyRef = useRef<string | null | undefined>(undefined);
  const aiAgentInitialSessionOptionsRef = useRef({
    agentModelId: null as string | null,
    agentProviderId: null as string | null,
    thinkingEnabled: false,
    webSearchEnabled: false
  });

  useEffect(() => {
    const root = globalThis.document?.documentElement;
    if (!root) return;

    if (webKitScrollWorkaround) {
      root.dataset.webkitScrollWorkaround = webKitScrollWorkaround;
      return () => {
        if (root.dataset.webkitScrollWorkaround === webKitScrollWorkaround) {
          delete root.dataset.webkitScrollWorkaround;
        }
      };
    }

    delete root.dataset.webkitScrollWorkaround;
  }, [webKitScrollWorkaround]);

  useEffect(() => {
    const root = globalThis.document?.documentElement;
    if (!root) return;

    root.dataset.desktopPlatform = desktopPlatform;
    return () => {
      delete root.dataset.desktopPlatform;
    };
  }, [desktopPlatform]);

  useEffect(() => {
    const rememberFocusedEditor = (event: FocusEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const content = target?.closest<HTMLElement>(".cm-content") ?? null;
      if (content) lastFocusedEditorContentRef.current = content;
    };

    globalThis.document.addEventListener("focusin", rememberFocusedEditor, true);
    return () => {
      globalThis.document.removeEventListener("focusin", rememberFocusedEditor, true);
    };
  }, []);

  const translate = useCallback((key: I18nKey) => t(appLanguage.language, key), [appLanguage.language]);
  const clearAiSelectionToolbarCopySuccess = useCallback(() => {
    if (aiSelectionCopySuccessTimerRef.current !== null) {
      window.clearTimeout(aiSelectionCopySuccessTimerRef.current);
      aiSelectionCopySuccessTimerRef.current = null;
    }

    setAiSelectionToolbarCopySucceeded(false);
  }, []);
  useEffect(() => {
    return () => {
      if (aiSelectionCopySuccessTimerRef.current !== null) {
        window.clearTimeout(aiSelectionCopySuccessTimerRef.current);
        aiSelectionCopySuccessTimerRef.current = null;
      }
    };
  }, []);
  useEffect(() => {
    let cancelled = false;

    loadMarkdownTemplatesFromEntries(
      editorPreferences.preferences.markdownTemplates,
      readNativeMarkdownTemplateFile
    ).then((templates) => {
      if (!cancelled) setMarkdownTemplates(templates);
    }).catch(() => {
      if (!cancelled) setMarkdownTemplates([]);
    });

    return () => {
      cancelled = true;
    };
  }, [editorPreferences.preferences.markdownTemplates]);

  const editor = useCodeMirrorEditorController();
  const findEditorSearchMatches = editor.findSearchMatches;
  const getEditorCurrentMarkdown = editor.getCurrentMarkdown;
  const handleCodeMirrorEditorReady = editor.handleEditorReady;
  const insertEditorMarkdownImage = editor.insertMarkdownImage;
  const insertEditorMarkdownImages = editor.insertMarkdownImages;
  const insertEditorMarkdownImagesAtPoint = editor.insertMarkdownImagesAtPoint;
  const insertEditorMarkdownLink = editor.insertMarkdownLink;
  const insertEditorMarkdownLinks = editor.insertMarkdownLinks;
  const insertEditorMarkdownSnippet = editor.insertMarkdownSnippet;
  const insertEditorMarkdownTable = editor.insertMarkdownTable;
  const isEditorCurrentMarkdownEquivalent = editor.isCurrentMarkdownEquivalent;
  const replaceAllEditorSearchMatches = editor.replaceAllSearchMatches;
  const replaceEditorMarkdown = editor.replaceMarkdown;
  const replaceEditorSearchMatch = editor.replaceSearchMatch;
  const revealEditorSearchMatch = editor.revealSearchMatch;
  const runEditorShortcut = editor.runEditorShortcut;
  const runEditorSelectionFormattingAction = editor.runSelectionFormattingAction;
  const getEditorSelectionAnchor = editor.getSelectionAnchor;
  const getEditorSelectionFormattingState = editor.getSelectionFormattingState;
  const getMarkdownFromEditor = editor.getMarkdownFromEditor;
  const setEditorSelectionHeadingLevel = editor.setSelectionHeadingLevel;
  const showEditorSearchMatches = editor.showSearchMatches;
  const syncAiSelectionToolbarFormattingState = useCallback(() => {
    const formattingState = getEditorSelectionFormattingState();

    setAiSelectionToolbarActiveActions(formattingState.actions);
    setAiSelectionToolbarHeadingLevel(formattingState.headingLevel);
  }, [getEditorSelectionFormattingState]);
  const readCurrentMarkdownForDocument = useCallback((fallbackContent: string) => {
    if (sourceSurfaceActive || largeMarkdownVisualBlockedRef.current) return fallbackContent;

    return getEditorCurrentMarkdown(fallbackContent);
  }, [getEditorCurrentMarkdown, sourceSurfaceActive]);
  const isCurrentMarkdownEquivalentForDocument = useCallback((markdown: string) => {
    if (sourceSurfaceActive || largeMarkdownVisualBlockedRef.current) return undefined;

    return isEditorCurrentMarkdownEquivalent(markdown);
  }, [isEditorCurrentMarkdownEquivalent, sourceSurfaceActive]);
  const isDocumentEditorReady = useCallback(() => {
    if (sourceSurfaceActive || largeMarkdownVisualBlockedRef.current) return true;

    return visualEditorReadyRevisionRef.current === documentRevisionRef.current;
  }, [sourceSurfaceActive]);
  const handleVisualEditorReady = useCallback((...args: Parameters<typeof handleCodeMirrorEditorReady>) => {
    const [readyEditor] = args;
    handleCodeMirrorEditorReady(...args);
    if (readyEditor) {
      markAppPerformance("markdown-visual-ready", {
        ...visualEditorReadyDetailRef.current,
        revision: documentRevisionRef.current
      });
      visualEditorReadyRevisionRef.current = documentRevisionRef.current;
      setVisualEditorReadySequence((current) => current + 1);
    } else if (visualEditorReadyRevisionRef.current === documentRevisionRef.current) {
      visualEditorReadyRevisionRef.current = null;
    }
  }, [handleCodeMirrorEditorReady]);
  const handleActiveDiskFileContentChange = useCallback((change: ActiveDiskFileContentChange) => {
    if (largeMarkdownVisualBlockedRef.current) return false;

    syncingExternalDocumentHistoryRef.current = true;
    try {
      return replaceEditorMarkdown(change.content, {
        addToHistory: true,
        historyBaselineMarkdown: change.previousContent
      });
    } finally {
      syncingExternalDocumentHistoryRef.current = false;
    }
  }, [replaceEditorMarkdown]);
  const handleActiveOutlineIndexChange = useCallback((index: number | null) => {
    setActiveOutlineIndex((current) => current === index ? current : index);
  }, []);
  useDefaultContextMenuBlocker();
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const fileTree = useMarkdownFileTree({
    globalIgnoreRules: fileIgnoreSettings.settings.rules,
    managedAttachmentFolder: editorPreferences.preferences.clipboardImageFolder,
    onWorkspaceSessionChange: setAiAgentSessionId
  });
  useEffect(() => {
    const handleViewportResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleViewportResize);

    return () => {
      window.removeEventListener("resize", handleViewportResize);
    };
  }, []);
  const {
    files: fileTreeFiles,
    createFile: createMarkdownTreeFile,
    createFolder: createMarkdownTreeFolder,
    deleteFile: deleteMarkdownTreeFile,
    fileTreeAssetsVisible,
    fileTreeSort,
    moveFile: moveMarkdownTreeFile,
    open: fileTreeOpen,
    openFolderPath,
    openMarkdownFolder,
    openRecentFolder,
    removeRecentFolder,
    renameFile: renameMarkdownTreeFile,
    recentFoldersOpen: recentMarkdownFoldersOpen,
    recentFolders: recentMarkdownFolders,
    refresh: refreshMarkdownFileTree,
    resizing: fileTreeResizing,
    resize: resizeFileTree,
    endResize: endFileTreeResize,
    sourcePath: fileTreeSourcePath,
    rootNameForDocument,
    setRootFromMarkdownFilePath,
    setFileTreeSort,
    setFileTreeAssetsVisible,
    setRecentFoldersOpen: setRecentMarkdownFoldersOpen,
    startResize: startFileTreeResize,
    toggle: toggleFileTree,
    width: fileTreeWidth,
    maxWidth: fileTreeMaxWidth,
    minWidth: fileTreeMinWidth,
    workspaceLayoutClassName,
    workspaceLayoutStyle
  } = fileTree;
  const defaultMarkdownSaveDirectory = useMemo(
    () => defaultSaveDirectoryFromFileTree(fileTreeSourcePath),
    [fileTreeSourcePath]
  );
  const confirmDiscardUnsavedChanges = useCallback((currentDocument: { name: string }) => {
    return confirmNativeUnsavedMarkdownDocumentDiscard(currentDocument.name, {
      cancelLabel: translate("app.cancelDiscardUnsavedMarkdownDocument"),
      message: translate("app.confirmDiscardUnsavedMarkdownDocument"),
      okLabel: translate("app.confirmDiscardUnsavedMarkdownDocumentAction")
    });
  }, [translate]);
  const {
    backupStatusLabel,
    beforeNativeAppExitBackup,
    runWorkspaceSync,
    setSourcePath: setWorkspaceBackupSyncSourcePath,
    syncStatusLabel
  } = useWorkspaceBackupSync({
    backupSettings,
    editorPreferences,
    syncSettings,
    translate
  });
  const markdownDocument = useMarkdownDocument({
    autoSaveEnabled: editorPreferences.preferences.autoSaveEnabled,
    autoSaveIntervalMinutes: editorPreferences.preferences.autoSaveIntervalMinutes,
    beforeNativeAppExit: beforeNativeAppExitBackup,
    confirmDiscardUnsavedChanges,
    defaultSaveDirectory: defaultMarkdownSaveDirectory,
    documentTabsEnabled: editorPreferences.preferences.showDocumentTabs,
    editorReady: isDocumentEditorReady,
    getCurrentMarkdown: readCurrentMarkdownForDocument,
    globalIgnoreRules: fileIgnoreSettings.settings.rules,
    isCurrentMarkdownEquivalent: isCurrentMarkdownEquivalentForDocument,
    onActiveDiskFileContentChange: handleActiveDiskFileContentChange,
    onMarkdownTreeChange: refreshMarkdownFileTree,
    onTreeRootFromFolderPath: openFolderPath,
    onTreeRootFromFilePath: setRootFromMarkdownFilePath,
    onWorkspaceSessionChange: setAiAgentSessionId,
    openDroppedFilesInTabs: editorPreferences.preferences.openDroppedFilesInTabs,
    preferencesReady: !editorPreferences.loading,
    restoreWorkspaceOnStartup: editorPreferences.preferences.restoreWorkspaceOnStartup,
    workspaceSourcePath: fileTreeSourcePath
  });
  const {
    clearRecentMarkdownFiles,
    clearOpenDocument,
    createBlankDocument,
    confirmCanDiscardCurrentDocument,
    detachDeletedDocumentFile,
    document,
    tabs: documentTabs,
    activeTabId,
    closeMarkdownTab,
    getDirtyMarkdownFileContent,
    handleDroppedMarkdownPath,
    handleMarkdownChange,
    handleMarkdownTabChange,
    openMarkdownFile,
    openRecentMarkdownFile,
    openTreeMarkdownFileInBackground,
    openTreeMarkdownFile,
    outlineItems,
    visualBlocked,
    replaceOpenDocumentFile,
    replaceMovedOpenDocumentFile,
    recentFiles: recentMarkdownFiles,
    rememberMarkdownTabVisualBaseline,
    restoreDocumentContent,
    saveCurrentDocumentContent,
    saveCurrentDocument,
    saveDirtyMarkdownFiles,
    saveMarkdownTab,
    selectMarkdownTab,
    selectWorkspaceSession,
    workspaceSessionId,
    wordCount
  } = markdownDocument;
  const getDirtyAssetCleanupDocuments = useCallback(
    () => documentTabs.flatMap((tab) => {
      if (!tab.path || !tab.dirty) return [];

      return [{
        content: getDirtyMarkdownFileContent(tab.path) ?? tab.content,
        path: tab.path
      }];
    }),
    [documentTabs, getDirtyMarkdownFileContent]
  );
  const assetCleanup = useWorkspaceAssetCleanup({
    getDirtyDocuments: getDirtyAssetCleanupDocuments,
    globalIgnoreRules: fileIgnoreSettings.settings.rules,
    managedFolder: editorPreferences.preferences.clipboardImageFolder,
    onTreeRefresh: refreshMarkdownFileTree,
    rootPath: fileTreeSourcePath
  });
  documentRevisionRef.current = document.revision;
  const activeDocumentOutlineIndex =
    !sourceSurfaceActive &&
    activeOutlineIndex !== null &&
    activeOutlineIndex >= 0 &&
    activeOutlineIndex < outlineItems.length
      ? activeOutlineIndex
      : null;
  visualEditorReadyDetailRef.current = {
    chars: document.content.length,
    path: document.path,
    sizeBytes: document.sizeBytes ?? null
  };
  const viewModeChrome = useMemo(
    () => resolveViewModeChrome(
      editorPreferences.preferences.viewMode,
      editorPreferences.preferences.viewModeCustomizations
    ),
    [
      editorPreferences.preferences.viewMode,
      editorPreferences.preferences.viewModeCustomizations
    ]
  );
  const documentLinksOpen = editorPreferences.preferences.documentLinksOpen;
  // View mode is a visibility filter: feature availability and existing user
  // preferences still win, and view mode can only hide what they allow.
  const documentLinksVisible = viewModeChrome.documentLinks && editorPreferences.preferences.documentLinksVisible;
  const fileTreeContentVisible =
    viewModeChrome.recentFolders ||
    viewModeChrome.fileList ||
    viewModeChrome.outline ||
    documentLinksVisible;
  const visibleFileTreeOpen = viewModeChrome.fileTree && fileTreeContentVisible && fileTreeOpen;
  // Browser runtimes also provide events; native chrome determines the desktop layout.
  const compactViewport = !nativeWindowChromeEnabled && viewportWidth <= 900;
  const visibleWorkspaceLayoutStyle = {
    ...workspaceLayoutStyle,
    gridTemplateColumns: visibleFileTreeOpen && !compactViewport
      ? `${fileTreeWidth}px minmax(0,1fr)`
      : "0px minmax(0,1fr)"
  } satisfies CSSProperties;
  const sidebarLayoutMode = editorPreferences.preferences.sidebarLayoutMode;
  const documentLinksIndexEnabled = viewModeChrome.fileTree && documentLinksVisible === true && (
    sidebarLayoutMode === "tabs" || documentLinksOpen === true
  );
  const workspaceLinkIndex = useWorkspaceLinkIndex({
    deferMs: workspaceLinkIndexDeferMs,
    documentContent: document.content,
    documentPath: document.path,
    enabled: documentLinksIndexEnabled,
    fileTreeFiles
  });
  const handleDocumentLinksOpenChange = useCallback((openDocumentLinks: boolean) => {
    if (openDocumentLinks === editorPreferences.preferences.documentLinksOpen) return;

    const nextPreferences = {
      ...editorPreferences.preferences,
      documentLinksOpen: openDocumentLinks
    };

    saveStoredEditorPreferences(nextPreferences)
      .then(() => notifyAppEditorPreferencesChanged(nextPreferences))
      .catch(() => {});
  }, [editorPreferences.preferences]);
  useEffect(() => {
    setSelectedWordCount(null);
  }, [activeImageFile?.path, activeTabId, editorMode]);
  const handleMainVisualEditorReady = useCallback((
    tabId: string,
    readyEditor: EditorView | null,
    disposedEditor?: EditorView,
    options?: Parameters<typeof handleCodeMirrorEditorReady>[1]
  ) => {
    if (readyEditor) {
      mainVisualEditorsRef.current.set(tabId, readyEditor);
    } else if (mainVisualEditorsRef.current.get(tabId) === disposedEditor) {
      mainVisualEditorsRef.current.delete(tabId);
    } else {
      return;
    }

    const tab = readyEditor ? documentTabs.find((candidate) => candidate.id === tabId) : null;
    if (readyEditor && tab && !tab.dirty) {
      rememberMarkdownTabVisualBaseline(tabId, getMarkdownFromEditor(readyEditor, tab.content));
    }

    if (tabId === activeTabId) {
      handleVisualEditorReady(readyEditor, options);
    }
  }, [
    activeTabId,
    documentTabs,
    getMarkdownFromEditor,
    handleVisualEditorReady,
    rememberMarkdownTabVisualBaseline
  ]);
  const handleSourceEditorReady = useCallback((readyEditor: EditorView | null, disposedEditor?: EditorView) => {
    if (readyEditor) {
      sourceEditorRef.current = readyEditor;
      setSourceEditorReadySequence((current) => current + 1);
    } else if (sourceEditorRef.current === disposedEditor) {
      sourceEditorRef.current = null;
    }
  }, []);
  useEffect(() => {
    if (!activeTabId) {
      handleVisualEditorReady(null);
      return;
    }

    const activeEditor = mainVisualEditorsRef.current.get(activeTabId);
    if (!activeEditor) return;

    handleVisualEditorReady(activeEditor, { autoFocus: false });
  }, [activeTabId, document.revision, handleVisualEditorReady]);
  const workspaceKey = document.path ?? fileTree.sourcePath ?? null;
  setWorkspaceBackupSyncSourcePath(fileTreeSourcePath ?? document.path);
  const workspaceSearch = useWorkspaceSearch({
    activeImageFile,
    documentContent: document.content,
    documentPath: document.path,
    fileTreeFiles,
    fileTreeSourcePath,
    globalIgnoreRules: fileIgnoreSettings.settings.rules
  });
  const {
    caseSensitive: globalSearchCaseSensitive,
    closeSearch: closeGlobalSearch,
    hideSearch: hideGlobalSearch,
    loading: globalSearchLoading,
    open: globalSearchOpen,
    openSearch: openGlobalSearch,
    query: globalSearchQuery,
    recentQueries: globalSearchRecentQueries,
    response: globalSearchResponse,
    selectRecentQuery: selectGlobalSearchRecentQuery,
    setCaseSensitive: setGlobalSearchCaseSensitive,
    setQuery: setGlobalSearchQuery
  } = workspaceSearch;
  const [globalSearchPresentation, setGlobalSearchPresentation] = useState<"dialog" | "sidebar">("dialog");
  const hasOpenDocument = document.open;
  const largeMarkdownVisualBlocked = hasOpenDocument && !activeImageFile && visualBlocked;
  largeMarkdownVisualBlockedRef.current = largeMarkdownVisualBlocked;
  const startupSettingsReady =
    appLanguage.ready &&
    appTheme.ready &&
    !editorPreferences.loading &&
    !fileIgnoreSettings.loading;
  const startupWindowReady =
    startupSettingsReady &&
    (
      Boolean(activeImageFile) ||
      !hasOpenDocument ||
      sourceSurfaceActive ||
      largeMarkdownVisualBlocked ||
      visualEditorReadyRevisionRef.current === documentRevisionRef.current
    );
  useStartupWindowReveal({ ready: startupWindowReady });
  useEffect(() => {
    if (!startupWindowReady) return;

    const timeout = window.setTimeout(() => {
      prewarmSettingsWindow().catch(() => {});
    }, settingsWindowPrewarmDelayMs);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [startupWindowReady]);
  const documentHistoryAvailable = hasOpenDocument && document.path !== null && !activeImageFile && !readOnlyMode;
  const documentSearchAvailable = hasOpenDocument && !activeImageFile;
  const documentSearchSurface: EditorSurface =
    sourceSurfaceActive || largeMarkdownVisualBlocked ? "source" : "visual";
  const {
    activeIndex: normalizedDocumentSearchActiveIndex,
    activeMatch: activeDocumentSearchMatch,
    caseSensitive: documentSearchCaseSensitive,
    close: closeDocumentSearch,
    hide: hideDocumentSearch,
    matchCount: documentSearchMatchCount,
    matches: documentSearchMatches,
    navigate: navigateDocumentSearch,
    open: documentSearchOpen,
    openReplace: openDocumentReplace,
    openSearch: openDocumentSearch,
    query: documentSearchQuery,
    replacement: documentSearchReplacement,
    replaceOpen: documentSearchReplaceOpen,
    resetActiveIndex: resetDocumentSearchActiveIndex,
    revealRevision: documentSearchRevealRevision,
    setCaseSensitive: setDocumentSearchCaseSensitive,
    setReplacement: setDocumentSearchReplacement,
    setReplaceOpen: setDocumentSearchReplaceOpen,
    setQuery: setDocumentSearchQuery,
    setVisualMatches: setVisualDocumentSearchMatches,
    visibleSourceMatches: visibleSourceDocumentSearchMatches,
    visualMatches: visualDocumentSearchMatches
  } = useDocumentSearchState({
    available: documentSearchAvailable,
    sourceContent: document.content,
    surface: documentSearchSurface
  });
  const {
    isApplyingSourceToVisualSync,
    markSourceEditForHistory,
    syncSourceEditsToVisualHistory
  } = useSharedEditorHistory({
    documentContent: document.content,
    documentKey: activeTabId,
    documentRevision: document.revision,
    largeMarkdownVisualBlocked,
    replaceEditorMarkdown,
    sourceSurfaceActive,
    syncSourceToVisual: splitMode && activeEditorSurface === "source",
    visualEditorReadySequence
  });
  const activeAiAgentSessionId = workspaceSessionId ?? aiAgentSessionId;
  const aiResult = aiResults.at(-1) ?? null;
  const commitEditorContentWidth = useCallback((nextWidth: {
    contentWidth: typeof editorPreferences.preferences.contentWidth;
    contentWidthPx: number;
  }) => {
    const nextPreferences = {
      ...editorPreferences.preferences,
      contentWidth: nextWidth.contentWidth,
      contentWidthPx: nextWidth.contentWidthPx
    };

    saveStoredEditorPreferences(nextPreferences)
      .then(() => notifyAppEditorPreferencesChanged(nextPreferences))
      .catch(() => {});
  }, [editorPreferences.preferences]);
  const handleAddSpellcheckIgnoredWord = useCallback((word: string) => {
    const nextIgnoredWords = normalizeSpellcheckIgnoredWords([
      ...editorPreferences.preferences.spellcheckIgnoredWords,
      word
    ]);
    if (nextIgnoredWords.join("\n") === editorPreferences.preferences.spellcheckIgnoredWords.join("\n")) return;

    const nextPreferences = {
      ...editorPreferences.preferences,
      spellcheckIgnoredWords: nextIgnoredWords
    };

    saveStoredEditorPreferences(nextPreferences)
      .then(() => notifyAppEditorPreferencesChanged(nextPreferences))
      .catch(() => {});
  }, [editorPreferences.preferences]);
  const {
    activeWidth: activeEditorContentWidth,
    activeWidthPx: activeEditorContentWidthPx,
    onResizeEnd: handleEditorContentWidthResizeEnd,
    onWidthChange: handleEditorContentWidthChange
  } = useEditorContentWidthState({
    contentWidth: editorPreferences.preferences.contentWidth,
    contentWidthPx: editorPreferences.preferences.contentWidthPx ?? null,
    onCommit: commitEditorContentWidth
  });
  const resolvedSplitVisualPanePercent =
    clampNumber(splitVisualPanePercent, splitVisualPanePercentMin, splitVisualPanePercentMax) ?? defaultSplitVisualPanePercent;
  const resolvedSideDocumentMainPanePercent =
    clampNumber(
      sideDocumentMainPanePercent,
      sideDocumentMainPanePercentMin,
      sideDocumentMainPanePercentMax
    ) ?? defaultSideDocumentMainPanePercent;
  const splitSurfaceStyle = useMemo(() => ({
    "--split-visual-pane": `${resolvedSplitVisualPanePercent}fr`,
    "--split-source-pane": `${100 - resolvedSplitVisualPanePercent}fr`
  } as CSSProperties), [resolvedSplitVisualPanePercent]);
  const sideDocumentSurfaceStyle = useMemo(() => ({
    "--side-document-main-pane": `${resolvedSideDocumentMainPanePercent}fr`,
    "--side-document-secondary-pane": `${100 - resolvedSideDocumentMainPanePercent}fr`
  } as CSSProperties), [resolvedSideDocumentMainPanePercent]);
  const resolveExportImageSrc = useMemo(
    () => createMarkdownImageSrcResolver(document.path, { convertFileSrc: localFileUrlFromPath }),
    [document.path]
  );
  const fallbackImagePreviewSrc = useMemo(() => {
    if (!activeImageFile) return "";

    return createMarkdownImageSrcResolver(activeImageFile.path)(activeImageFile.path);
  }, [activeImageFile]);
  const imagePreviewSrc = imagePreviewObjectUrl ?? fallbackImagePreviewSrc;
  useEffect(() => {
    if (!activeImageFile) {
      setImagePreviewObjectUrl(null);
      return;
    }

    let disposed = false;
    let objectUrl: string | null = null;
    setImagePreviewObjectUrl(null);

    readNativeLocalImageFile(activeImageFile.path)
      .then((file) => {
        if (disposed) return;

        objectUrl = URL.createObjectURL(file);
        setImagePreviewObjectUrl(objectUrl);
      })
      .catch(() => {
        if (!disposed) setImagePreviewObjectUrl(null);
      });

    return () => {
      disposed = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [activeImageFile?.path]);
  const titlebarTabs = useMemo<MarkdownTabsBarDocumentItem[]>(() => [
    ...documentTabs,
    ...imageTabs.map((tab) => ({
      dirty: false,
      displayKind: "image" as const,
      id: tab.id,
      name: tab.name,
      path: tab.path
    }))
  ], [documentTabs, imageTabs]);
  const closeWindowAfterLastTab = useCallback((closedTabId: string) => {
    if (!editorPreferences.preferences.closeWindowOnLastTabClose) return;
    // Callers run this only after a successful close; this render still holds the pre-close tab list.
    if (titlebarTabs.length !== 1 || titlebarTabs[0]?.id !== closedTabId) return;

    closeNativeWindow().catch(() => {});
  }, [editorPreferences.preferences.closeWindowOnLastTabClose, titlebarTabs]);
  const activeTitlebarTabId = activeImageFile ? imageDocumentTabId(activeImageFile.path) : activeTabId;
  const {
    clearSideDocumentGroup,
    documentOperationTarget,
    focusedSideDocumentTabId,
    openSideDocumentGroup,
    persistSideDocumentGroupPathUpdate,
    persistSideDocumentGroupSavedTabPath,
    setDocumentOperationTarget,
    sideDocumentGroup,
    sideDocumentOpen,
    sideDocumentTab,
    titlebarItems
  } = useSideBySideTabs({
    activeImageFileOpen: Boolean(activeImageFile),
    activeTabId,
    documentTabs,
    documentTabsEnabled: editorPreferences.preferences.showDocumentTabs,
    hasOpenDocument,
    loadStoredWorkspaceState: getStoredWorkspaceState,
    persistSideDocumentGroup,
    restoreReady: !editorPreferences.loading,
    restoreWorkspaceOnStartup: editorPreferences.preferences.restoreWorkspaceOnStartup,
    titlebarTabs
  });
  const applyRenamedTreeFile = useCallback((previousPath: string, renamedFile: NativeMarkdownFolderFile) => {
    replaceOpenDocumentFile(previousPath, renamedFile);
    persistSideDocumentGroupPathUpdate({
      nextPath: renamedFile.path,
      previousPath
    });
    setImageTabs((currentTabs) => currentTabs.map((tab) =>
      tab.path === previousPath ? createImageDocumentTab(renamedFile) : tab
    ));
    setActiveImageFile((currentFile) => currentFile?.path === previousPath ? renamedFile : currentFile);
  }, [persistSideDocumentGroupPathUpdate, replaceOpenDocumentFile]);
  const applyMovedTreeFile = useCallback((
    previousFile: NativeMarkdownFolderFile,
    movedFile: NativeMarkdownFolderFile,
    documentUpdate?: MarkdownTreeMoveDocumentUpdate
  ) => {
    const moveFolderFile = (file: NativeMarkdownFolderFile): NativeMarkdownFolderFile => {
      const nextPath = replaceMovedPath(file.path, previousFile.path, movedFile.path);
      if (nextPath === file.path) return file;

      return {
        ...file,
        name: file.path === previousFile.path ? movedFile.name : file.name,
        path: nextPath,
        relativePath: replaceMovedPath(file.relativePath, previousFile.relativePath, movedFile.relativePath)
      };
    };

    replaceMovedOpenDocumentFile(previousFile.path, movedFile, documentUpdate);
    persistSideDocumentGroupPathUpdate({
      nextPath: movedFile.path,
      previousPath: previousFile.path
    });
    setImageTabs((currentTabs) => currentTabs.map((tab) => {
      const movedTab = moveFolderFile(tab);
      return movedTab === tab ? tab : createImageDocumentTab(movedTab);
    }));
    setActiveImageFile((currentFile) => currentFile ? moveFolderFile(currentFile) : currentFile);
  }, [persistSideDocumentGroupPathUpdate, replaceMovedOpenDocumentFile]);
  const moveTreeFileWithLinks = useCallback(async (
    file: NativeMarkdownFolderFile,
    targetParentPath: string | null
  ) => {
    const result = await moveMarkdownTreeFileWithLinks(file, targetParentPath, {
      dirtyContent: file.kind ? null : getDirtyMarkdownFileContent(file.path),
      moveFile: moveMarkdownTreeFile,
      readFile: readNativeMarkdownFile,
      saveFile: saveNativeMarkdownFile
    });
    if (result) applyMovedTreeFile(file, result.file, result.document);

    return result?.file ?? null;
  }, [applyMovedTreeFile, getDirtyMarkdownFileContent, moveMarkdownTreeFile]);
  const getAiDocumentContent = useCallback(
    () => (document.open ? readCurrentMarkdownForDocument(document.content) : document.content),
    [document.content, document.open, readCurrentMarkdownForDocument]
  );
  const readAiWorkspaceFile = useCallback(async (path: string) => {
    const file = await readNativeMarkdownFile(path);

    return file.content;
  }, []);
  const readAiDocumentImage = useCallback(async (src: string) => {
    if (!document.path) return null;

    return readNativeMarkdownImageFile({
      documentPath: document.path,
      src
    });
  }, [document.path]);
  const applyAiWorkspacePlan = useCallback(async (
    plan: WorkspaceChangePlanArgs,
    options: { onVisualEvent: (event: WorkspacePlanVisualEvent) => unknown }
  ) => {
    if (!fileTreeSourcePath) {
      throw new Error("Open a folder workspace before applying workspace changes.");
    }

    await saveDirtyMarkdownFiles();

    const result = await applyWorkspaceChangePlan(plan, {
      onVisualEvent: options.onVisualEvent,
      operations: createWorkspaceChangePlanOperations({
        createFile: createMarkdownTreeFile,
        createFolder: createMarkdownTreeFolder,
        moveFile: moveTreeFileWithLinks,
        readFile: readAiWorkspaceFile,
        renameFile: async (file, fileName) => {
          const renamedFile = await renameMarkdownTreeFile(file, fileName);
          if (renamedFile) applyRenamedTreeFile(file.path, renamedFile);

          return renamedFile;
        },
        workspaceFiles: fileTreeFiles,
        writeFile: async (file, content) => {
          const savedFile = await saveNativeMarkdownFile({
            contents: content,
            path: file.path,
            suggestedName: file.name
          });
          if (!savedFile) {
            throw new Error(`Workspace change could not write "${file.relativePath}".`);
          }
        }
      }),
      workspaceFiles: fileTreeFiles
    });

    await refreshMarkdownFileTree(document.path);
    return result;
  }, [
    applyRenamedTreeFile,
    createMarkdownTreeFile,
    createMarkdownTreeFolder,
    document.path,
    fileTreeFiles,
    fileTreeSourcePath,
    moveTreeFileWithLinks,
    readAiWorkspaceFile,
    refreshMarkdownFileTree,
    renameMarkdownTreeFile,
    saveDirtyMarkdownFiles
  ]);
  const saveDocumentTabViewState = useCallback((tabId: string | null | undefined, patch: DocumentTabViewState) => {
    if (!tabId) return;

    const current = documentTabViewStatesRef.current.get(tabId) ?? {};
    documentTabViewStatesRef.current.set(tabId, {
      ...current,
      ...patch
    });
  }, []);
  const captureActiveDocumentViewState = useCallback(() => {
    if (activeImageFile || !activeTabId) return;

    const nextState: DocumentTabViewState = {};
    const activeEditor = editorMode === "source"
      ? sourceEditorRef.current
      : editorMode === "visual"
        ? mainVisualEditorsRef.current.get(activeTabId) ?? null
        : activeEditorSurface === "source"
          ? sourceEditorRef.current
          : mainVisualEditorsRef.current.get(activeTabId) ?? null;
    if (activeEditor) {
      nextState.selection = editorSelectionSnapshot(activeEditor.state.selection);
    }
    if (editorMode === "visual" && visualScrollRef.current) {
      nextState.visualScrollTop = visualScrollRef.current.scrollTop;
    } else if (editorMode === "source" && sourceScrollRef.current) {
      nextState.sourceScrollTop = sourceScrollRef.current.scrollTop;
    } else if (editorMode === "split") {
      if (activeEditorSurface === "visual" && visualScrollRef.current) {
        nextState.visualScrollTop = visualScrollRef.current.scrollTop;
      } else if (activeEditorSurface === "source" && sourceScrollRef.current) {
        nextState.sourceScrollTop = sourceScrollRef.current.scrollTop;
      }
    }
    if (Object.keys(nextState).length > 0) saveDocumentTabViewState(activeTabId, nextState);
    return nextState.selection;
  }, [activeEditorSurface, activeImageFile, activeTabId, editorMode, saveDocumentTabViewState]);
  const queueEditorModeSelection = useCallback((
    targetSurface: EditorSurface,
    selection: EditorSelectionSnapshot | undefined,
    showLocationCue = false
  ) => {
    if (!activeTabId || !selection) {
      pendingEditorModeSelectionRef.current = null;
      return;
    }

    pendingEditorModeSelectionRef.current = {
      selection,
      showLocationCue,
      tabId: activeTabId,
      targetSurface
    };
  }, [activeTabId]);
  useEffect(() => {
    const pendingSelection = pendingEditorModeSelectionRef.current;
    if (!pendingSelection) return;

    // A mode-switch restore belongs to the document that queued it. Keeping it
    // after leaving that context can replay an old selection and cue on return.
    if (activeImageFile || pendingSelection.tabId !== activeTabId) {
      pendingEditorModeSelectionRef.current = null;
    }
  }, [activeImageFile, activeTabId]);
  const queueEditorModeScroll = useCallback((targetSurface: EditorSurface) => {
    if (!activeTabId) return;

    const sourceElement = targetSurface === "source" ? visualScrollRef.current : sourceScrollRef.current;
    if (!sourceElement) return;

    const maxScrollTop = Math.max(0, sourceElement.scrollHeight - sourceElement.clientHeight);
    pendingEditorModeScrollRef.current = {
      progress: maxScrollTop <= 0 ? 0 : Math.min(1, Math.max(0, sourceElement.scrollTop / maxScrollTop)),
      tabId: activeTabId,
      targetSurface
    };
  }, [activeTabId]);
  const handleOpenEditorLink = useCallback(async (href: string) => {
    const linkedFile = resolveMarkdownDocumentLinkFile(href, document.path, fileTreeFiles);
    const linkedPath = linkedFile?.path ?? resolveMarkdownDocumentLinkPath(href, document.path);
    if (linkedPath) {
      const fallbackFileName = pathNameFromPath(linkedPath);
      captureActiveDocumentViewState();
      setActiveImageFile(null);
      await openTreeMarkdownFile(linkedFile ?? {
        name: fallbackFileName,
        path: linkedPath,
        relativePath: fallbackFileName
      });
      return;
    }

    await openNativeExternalUrl(href);
  }, [captureActiveDocumentViewState, document.path, fileTreeFiles, openTreeMarkdownFile]);
  const getActiveAiSelection = useCallback(() => activeAiSelectionRef.current, []);
  const updateSelectedWordCount = useCallback((selectedText: string | null | undefined) => {
    const count = selectedText?.trim() ? getWordCount(selectedText) : 0;
    setSelectedWordCount(count > 0 ? count : null);
  }, []);
  const updateActiveAiSelection = useCallback((selection: AiSelectionContext | null) => {
    activeAiSelectionRef.current = selection;
    setActiveAiSelection(selection);
  }, []);
  const updateAiResults = useCallback((results: AiDiffResult[]) => {
    aiResultsRef.current = results;
    setAiResults(results);
  }, []);
  const getPendingAiResult = useCallback(() => aiResultsRef.current.at(-1) ?? null, []);
  const hasAiCommandContext = aiFeatureEnabled && !sourceSurfaceActive && Boolean(activeAiSelection?.text.trim());
  const selectedInlineAiModel =
    aiSettings.availableTextModels.find(
      (model) => model.providerId === aiSettings.inlineProvider?.id && model.id === aiSettings.inlineModelId
    ) ?? aiSettings.availableTextModels[0];
  const selectedAiAgentModel =
    aiSettings.availableTextModels.find(
      (model) => model.providerId === aiSettings.agentProvider?.id && model.id === aiSettings.agentModelId
    ) ?? aiSettings.availableTextModels[0];
  const aiAgentProviderName = selectedAiAgentModel?.providerName ?? aiSettings.agentProvider?.name ?? null;
  const aiAgentModelName = selectedAiAgentModel?.name ?? aiSettings.agentModelId ?? null;
  const webSearchAvailable = aiFeatureEnabled && aiAgentWebSearchAvailable({
    model: selectedAiAgentModel,
    provider: aiSettings.agentProvider,
    settings: webSearchSettings.settings,
    settingsLoading: webSearchSettings.loading
  });
  const handleAiResult = useCallback(
    (result: AiDiffResult, previewId?: string) => {
      editor.clearAiSelection();
      appliedAiPreviewKeysRef.current.clear();
      editor.previewAiResult(result, {
        append: translate("app.aiAppend"),
        apply: translate("app.aiApply"),
        chars: translate("app.aiPreviewChars"),
        copied: translate("app.aiCopied"),
        copy: translate("app.aiCopy"),
        insertScope: translate("app.aiPreviewInsert"),
        reject: translate("app.aiReject"),
        replaceDocumentScope: translate("app.aiPreviewReplaceDocument"),
        replaceRegionScope: translate("app.aiPreviewReplaceRegion"),
        replaceSelectionScope: translate("app.aiPreviewReplaceSelection")
      }, {
        previewId
      });
      updateAiResults(editor.listAiPreviews());
    },
    [editor, translate, updateAiResults]
  );
  const handleAiPreviewReady = useCallback((result: AiDiffResult, previewId?: string) => {
    editor.scrollToAiPreview(result, { previewId });
  }, [editor]);
  const handleAiAgentSessionModelRestore = useCallback((selection: { agentModelId: string | null; agentProviderId: string | null }) => {
    if (!selection.agentProviderId || !selection.agentModelId) return;
    if (selection.agentProviderId === aiSettings.agentProviderId && selection.agentModelId === aiSettings.agentModelId) return;

    aiSettings.selectAgentModel(selection.agentProviderId, selection.agentModelId).catch(() => {});
  }, [aiSettings.agentModelId, aiSettings.agentProviderId, aiSettings.selectAgentModel]);
  const aiCommand = useAiCommandUi({
    acpAgentSettings: acpAgentSettings.settings,
    documentPath: document.path,
    getDocumentContent: getAiDocumentContent,
    getPendingResult: getPendingAiResult,
    getSelectedAcpModelId: () => selectedAcpModelIdRef.current,
    getSelection: getActiveAiSelection,
    model: aiSettings.inlineModelId,
    onAiResult: handleAiResult,
    provider: aiSettings.inlineProvider,
    settingsLoading: aiSettings.loading,
    translate,
    translationTargetLanguage: aiTranslationLanguageName(appLanguage.ready ? appLanguage.language : "en"),
    workspaceKey,
    workspaceFiles: fileTreeFiles
  });
  const aiCommandVisible = aiCommand.open && (hasAiCommandContext || Boolean(aiResult) || aiContextMenuActionPending);
  const [aiCommandFocusRequestId, setAiCommandFocusRequestId] = useState(0);
  const [aiAgentFocusRequestId, setAiAgentFocusRequestId] = useState(0);
  const aiAgentFocusSequenceRef = useRef(0);
  const requestAiAgentFocus = useCallback(() => {
    aiAgentFocusSequenceRef.current += 1;
    setAiAgentFocusRequestId(aiAgentFocusSequenceRef.current);
  }, []);
  const closeAiCommand = aiCommand.closeAiCommand;
  const restoreAiCommand = aiCommand.restoreAiCommand;
  const closeInlineAiCommandForAgentPanel = useCallback(() => {
    aiContextMenuActionIdRef.current += 1;
    setAiContextMenuActionPending(false);
    closeAiCommand();
    editor.clearAiSelection();
  }, [closeAiCommand, editor]);
  const {
    closePanel: closeAiAgentPanel,
    enabledOpen: aiAgentPanelEnabledOpen,
    endResize: endAiAgentPanelResize,
    open: aiAgentOpen,
    openPanel: openAiAgentPanel,
    resizing: aiAgentPanelResizing,
    restoreSession: restoreAiAgentPanelSession,
    setWidth: setAiAgentPanelWidth,
    startResize: startAiAgentPanelResize,
    togglePanel: toggleAiAgentPanel,
    width: aiAgentPanelWidth
  } = useAiAgentPanelState({
    closeAiCommandOnAgentPanelOpen: editorPreferences.preferences.closeAiCommandOnAgentPanelOpen,
    enabled: aiFeatureEnabled,
    onCloseInlineAiCommand: closeInlineAiCommandForAgentPanel
  });
  const handleAiAgentSessionRestore = useCallback((session: { panelOpen: boolean; panelWidth: number | null }) => {
    restoreAiAgentPanelSession(session);
  }, [restoreAiAgentPanelSession]);
  const visibleAiAgentOpen = viewModeChrome.aiPanel && aiFeatureEnabled && aiAgentOpen;
  useEffect(() => {
    // AiAgentPanel unmounts while closed; clear the pending token so a later session restore does not steal focus.
    if (!visibleAiAgentOpen && aiAgentFocusRequestId !== 0) {
      setAiAgentFocusRequestId(0);
    }
  }, [aiAgentFocusRequestId, visibleAiAgentOpen]);
  const aiAgentInset = visibleAiAgentOpen ? `${aiAgentPanelWidth}px` : "0px";
  const editorAreaWidth = Math.max(0, viewportWidth -
    (visibleFileTreeOpen && !compactViewport ? fileTreeWidth : 0) -
    (visibleAiAgentOpen ? aiAgentPanelWidth : 0));
  const activeEditorContentWidthValue = activeEditorContentWidthPx ?? editorContentWidthPixels[activeEditorContentWidth];
  const editorWidthResizerVisible = shouldShowEditorWidthResizer({
    aiAgentOpen: visibleAiAgentOpen,
    editorAreaWidth,
    editorContentWidth: activeEditorContentWidthValue
  });
  const editorAgentLayoutClassName = `editor-agent-layout grid min-h-0 ${
    aiAgentPanelResizing
      ? "transition-none"
      : "transition-[grid-template-columns] duration-220 ease-out motion-reduce:transition-none"
  }`;
  const aiAgent = useAiAgentSession({
    applyWorkspacePlan: applyAiWorkspacePlan,
    documentPath: document.path,
    getDocumentContent: getAiDocumentContent,
    getDocumentEndPosition: editor.getDocumentEndPosition,
    getHeadingAnchors: editor.getHeadingAnchors,
    getSectionAnchors: editor.getSectionAnchors,
    getSelection: getActiveAiSelection,
    getTableAnchors: editor.getTableAnchors,
    model: aiSettings.agentModelId,
    onAiPreviewReady: handleAiPreviewReady,
    onAiResult: handleAiResult,
    onSessionModelRestore: handleAiAgentSessionModelRestore,
    onSessionRestore: handleAiAgentSessionRestore,
    panelOpen: aiAgentPanelEnabledOpen,
    panelWidth: aiAgentPanelWidth,
    provider: aiSettings.agentProvider,
    readDocumentImage: readAiDocumentImage,
    readWorkspaceFile: readAiWorkspaceFile,
    sessionId: activeAiAgentSessionId,
    settingsLoading: aiSettings.loading,
    translate,
    webSearchSettings: webSearchSettings.settings,
    workspaceKey,
    workspaceFiles: fileTreeFiles
  });
  selectedAcpModelIdRef.current = aiAgent.selectedAcpModelId;
  aiAgentInitialSessionOptionsRef.current = {
    agentModelId: aiSettings.agentModelId,
    agentProviderId: aiSettings.agentProviderId,
    thinkingEnabled: aiAgent.thinkingEnabled,
    webSearchEnabled: aiAgent.webSearchEnabled
  };
  const createAiAgentInitialSessionOptions = useCallback(() => ({
    ...aiAgentInitialSessionOptionsRef.current
  }), []);
  const createInitializedAiAgentSession = useCallback(async () => {
    const sessionId = createAiAgentSessionId();

    await initializeStoredAiAgentSession(sessionId, workspaceKey, createAiAgentInitialSessionOptions());
    selectWorkspaceSession(sessionId);
    return sessionId;
  }, [createAiAgentInitialSessionOptions, selectWorkspaceSession, workspaceKey]);
  const aiAgentSessionRefreshKey = [
    activeAiAgentSessionId ?? "none",
    workspaceKey ?? "none",
    aiAgent.messages.length,
    aiAgent.draft.trim().slice(0, 24),
    aiAgent.titleVersion
  ].join(":");
  const aiAgentSessions = useAiAgentSessionList(workspaceKey, aiAgentSessionRefreshKey, aiAgentPanelEnabledOpen);
  useEffect(() => {
    if (!aiFeatureEnabled) return;
    if (!workspaceKey || !activeAiAgentSessionId || !aiAgentSessions.ready) return;

    const activeSessions = aiAgentSessions.sessions.filter((session) => session.archivedAt === null);
    const activeSessionBelongsToWorkspace = activeSessions.some((session) => session.id === activeAiAgentSessionId);
    if (activeSessionBelongsToWorkspace) {
      reconciledAiWorkspaceKeyRef.current = workspaceKey;
      return;
    }

    const previousWorkspaceKey = reconciledAiWorkspaceKeyRef.current;
    if (previousWorkspaceKey === workspaceKey) return;

    reconciledAiWorkspaceKeyRef.current = workspaceKey;

    const newestSession = activeSessions[0];
    if (newestSession) {
      selectWorkspaceSession(newestSession.id);
      return;
    }

    if (previousWorkspaceKey === undefined) {
      initializeStoredAiAgentSession(activeAiAgentSessionId, workspaceKey, createAiAgentInitialSessionOptions()).then(() => {
        aiAgentSessions.refresh().catch(() => {});
      }).catch(() => {});
      return;
    }

    createInitializedAiAgentSession().then(() => {
      aiAgentSessions.refresh().catch(() => {});
    }).catch(() => {});
  }, [
    activeAiAgentSessionId,
    aiAgentSessions,
    aiFeatureEnabled,
    createAiAgentInitialSessionOptions,
    createInitializedAiAgentSession,
    selectWorkspaceSession,
    workspaceKey
  ]);
  const handleAiCommandClose = useCallback(() => {
    aiContextMenuActionIdRef.current += 1;
    setAiContextMenuActionPending(false);
    setAiSelectionToolbarAnchor(null);
    closeAiCommand();
    editor.clearAiSelection();
  }, [closeAiCommand, editor]);
  const handleReadOnlyModeToggle = useCallback(() => {
    const nextReadOnlyMode = !readOnlyMode;
    setReadOnlyMode(nextReadOnlyMode);
    trackUsage("read_only_changed", nextReadOnlyMode);

    if (nextReadOnlyMode) handleAiCommandClose();
  }, [handleAiCommandClose, readOnlyMode]);
  const persistEditorModePreferenceToggle = useCallback((
    preference: "typewriterModeEnabled" | "vimModeEnabled"
  ) => {
    const previousValue = editorPreferences.preferences[preference];
    const nextPreferences = {
      ...editorPreferences.preferences,
      [preference]: !previousValue
    };

    editorPreferences.updatePreferences(nextPreferences);
    saveStoredEditorPreferences(nextPreferences)
      .then(() => {
        trackUsage(preference === "vimModeEnabled" ? "vim_mode_changed" : "typewriter_mode_changed", !previousValue);
        return notifyAppEditorPreferencesChanged(nextPreferences);
      })
      .catch(() => {
        editorPreferences.updatePreferences((currentPreferences) => {
          // Do not overwrite state that has already moved past this optimistic value.
          if (currentPreferences[preference] !== nextPreferences[preference]) {
            return currentPreferences;
          }

          return {
            ...currentPreferences,
            [preference]: previousValue
          } satisfies EditorPreferences;
        });
        showAppToast({
          message: translate("app.editorPreferencesSaveFailed"),
          status: "error"
        });
      });
  }, [editorPreferences.preferences, editorPreferences.updatePreferences, translate]);
  const handleTypewriterModeToggle = useCallback(() => {
    persistEditorModePreferenceToggle("typewriterModeEnabled");
  }, [persistEditorModePreferenceToggle]);
  const handleVimModeToggle = useCallback(() => {
    persistEditorModePreferenceToggle("vimModeEnabled");
  }, [persistEditorModePreferenceToggle]);
  useEffect(() => {
    if (!shouldHideAiCommandForAiAgentPanel({
      aiAgentOpen: visibleAiAgentOpen,
      closeAiCommandOnAgentPanelOpen: editorPreferences.preferences.closeAiCommandOnAgentPanelOpen
    })) {
      return;
    }

    aiCommand.closeAiCommand();
  }, [aiCommand.closeAiCommand, editorPreferences.preferences.closeAiCommandOnAgentPanelOpen, visibleAiAgentOpen]);
  const handleCreateAiAgentSession = useCallback(() => {
    openAiAgentPanel();
    createInitializedAiAgentSession().then(() => {
      aiAgentSessions.refresh().catch(() => {});
    }).catch(() => {});
  }, [aiAgentSessions, createInitializedAiAgentSession, openAiAgentPanel]);
  const handleSelectAiAgentSession = useCallback((sessionId: string) => {
    selectWorkspaceSession(sessionId);
    openAiAgentPanel();
  }, [openAiAgentPanel, selectWorkspaceSession]);
  const handleRenameAiAgentSession = useCallback(async (sessionId: string, title: string) => {
    await saveStoredAiAgentSessionTitle(sessionId, title, {
      source: "manual",
      workspaceKey
    });
    await aiAgentSessions.refresh();
  }, [aiAgentSessions, workspaceKey]);
  const handleDeleteAiAgentSession = useCallback(async (sessionId: string) => {
    const remainingSessions = aiAgentSessions.sessions.filter(
      (session) => session.id !== sessionId && session.archivedAt === null
    );

    await deleteStoredAiAgentSession(sessionId);

    if (sessionId === activeAiAgentSessionId) {
      if (remainingSessions[0]) {
        selectWorkspaceSession(remainingSessions[0].id);
      } else {
        await createInitializedAiAgentSession();
      }
    }

    await aiAgentSessions.refresh();
    openAiAgentPanel();
  }, [activeAiAgentSessionId, aiAgentSessions, createInitializedAiAgentSession, openAiAgentPanel, selectWorkspaceSession]);
  const handleArchiveAiAgentSession = useCallback(async (sessionId: string, archived: boolean) => {
    const remainingSessions = aiAgentSessions.sessions.filter(
      (session) => session.id !== sessionId && session.archivedAt === null
    );

    await setStoredAiAgentSessionArchived(sessionId, archived);

    if (archived && sessionId === activeAiAgentSessionId) {
      if (remainingSessions[0]) {
        selectWorkspaceSession(remainingSessions[0].id);
      } else {
        await createInitializedAiAgentSession();
      }
    }

    await aiAgentSessions.refresh();
    openAiAgentPanel();
  }, [activeAiAgentSessionId, aiAgentSessions, createInitializedAiAgentSession, openAiAgentPanel, selectWorkspaceSession]);
  const holdAiSelection = editor.holdAiSelection;
  const handleTextSelectionChange = useCallback((selection: AiSelectionContext | null) => {
    const automaticSelection = automaticAiSelection(selection);
    const holdNativeFullSelection = Boolean(
      automaticSelection?.source === "selection" &&
      automaticSelection.fullDocument &&
      desktopPlatform === "macos" &&
      nativeRuntimeAvailable
    );

    updateSelectedWordCount(selection?.source === "selection" ? selection.text : null);
    updateActiveAiSelection(automaticSelection);
    clearAiSelectionToolbarCopySuccess();
    setAiSelectionToolbarActiveActions([]);
    setAiSelectionToolbarHeadingLevel(null);

    if (!selection?.text.trim()) {
      setAiSelectionToolbarAnchor(null);
      editor.clearAiSelection();
      if (aiResultsRef.current.length === 0) aiCommand.closeAiCommand();
      return;
    }

    if (!automaticSelection) {
      setAiSelectionToolbarAnchor(null);
      editor.clearAiSelection();
      if (aiResultsRef.current.length === 0) aiCommand.closeAiCommand();
      return;
    }

    // Windows and browsers already paint native selections; this fallback covers the macOS Tauri full-selection paint gap.
    if (holdNativeFullSelection) {
      holdAiSelection(automaticSelection);
    } else {
      editor.clearAiSelection();
    }

    if (readOnlyMode) {
      setAiSelectionToolbarAnchor(null);
      return;
    }

    const hideInlineAiCommandForAgentPanel = shouldHideAiCommandForAiAgentPanel({
      aiAgentOpen,
      closeAiCommandOnAgentPanelOpen: editorPreferences.preferences.closeAiCommandOnAgentPanelOpen
    });
    const hideSelectionToolbarForAgentPanel = shouldHideSelectionToolbarForAiAgentPanel({
      aiAgentOpen,
      closeAiCommandOnAgentPanelOpen: editorPreferences.preferences.closeAiCommandOnAgentPanelOpen
    });

    if (hideInlineAiCommandForAgentPanel) {
      aiCommand.closeAiCommand();
      if (hideSelectionToolbarForAgentPanel) {
        setAiSelectionToolbarAnchor(null);
        return;
      }
    }

    const showQuickInput = aiFeatureEnabled && editorPreferences.preferences.showAiQuickInputOnSelection;
    // Keep a useful selection helper when this runtime cannot provide the AI quick input.
    const showSelectionToolbar = editorPreferences.preferences.showAiSelectionToolbarOnSelection ||
      (!aiFeatureEnabled && editorPreferences.preferences.showAiQuickInputOnSelection);
    // Only suppress selection helpers for an open AI command bar when quick input
    // does not auto-open on selection; otherwise the first drag-selection update
    // opens the command bar and clears the floating toolbar on the next update.
    const blockSelectionHelperForOpenAiCommand =
      aiCommand.open && !hideInlineAiCommandForAgentPanel && !showQuickInput;

    if (
      (!showQuickInput && !showSelectionToolbar)
      || blockSelectionHelperForOpenAiCommand
      || aiCommand.submitting
    ) {
      setAiSelectionToolbarAnchor(null);
      return;
    }

    if (showSelectionToolbar) {
      syncAiSelectionToolbarFormattingState();
      setAiSelectionToolbarAnchorIfChanged(
        getEditorSelectionAnchor() ?? selectionAnchorFromDomSelection(window.getSelection())
      );
    } else if (!hideInlineAiCommandForAgentPanel) {
      if (!aiCommand.open) aiCommand.openAiCommand(automaticSelection);
      return;
    } else {
      setAiSelectionToolbarAnchor(null);
      return;
    }

    if (showQuickInput && !hideInlineAiCommandForAgentPanel && !aiCommand.open) {
      aiCommand.openAiCommand(automaticSelection);
    }
  }, [
    aiAgentOpen,
    aiCommand,
    aiFeatureEnabled,
    editor,
    editorPreferences.preferences.closeAiCommandOnAgentPanelOpen,
    editorPreferences.preferences.showAiQuickInputOnSelection,
    editorPreferences.preferences.showAiSelectionToolbarOnSelection,
    getEditorSelectionAnchor,
    holdAiSelection,
    nativeRuntimeAvailable,
    syncAiSelectionToolbarFormattingState,
    clearAiSelectionToolbarCopySuccess,
    desktopPlatform,
    readOnlyMode,
    setAiSelectionToolbarAnchorIfChanged,
    updateSelectedWordCount,
    updateActiveAiSelection
  ]);
  const getEditorSelection = editor.getSelection;
  const scrollAiSelectionAboveCommand = editor.scrollAiSelectionAboveCommand;
  const interruptAiCommandPrompt = aiCommand.interruptPrompt;
  const openAiCommand = aiCommand.openAiCommand;
  const submitAiCommandPrompt = aiCommand.submitPrompt;
  const updateAiCommandPrompt = aiCommand.updatePrompt;
  const aiContextMenuActionRef = useRef<((intent: AiQuickActionIntent, prompt: string) => unknown) | null>(null);
  useEffect(() => {
    aiContextMenuActionRef.current = (intent: AiQuickActionIntent, prompt: string) => {
      if (!aiFeatureEnabled || sourceSurfaceActive || readOnlyMode) return;

      const selection = automaticAiSelection(getActiveAiSelection()) ?? automaticAiSelection(getEditorSelection());
      if (!selection) return;

      holdAiSelection(selection);
      const actionId = aiContextMenuActionIdRef.current + 1;
      let opened = false;
      aiContextMenuActionIdRef.current = actionId;
      setAiSelectionToolbarAnchor(null);

      flushSync(() => {
        updateActiveAiSelection(selection);
        setAiContextMenuActionPending(true);
        opened = openAiCommand(selection);
        updateAiCommandPrompt(prompt);
      });

      if (!opened) {
        setAiContextMenuActionPending(false);
        return;
      }

      window.setTimeout(() => {
        if (aiContextMenuActionIdRef.current !== actionId) return;

        Promise.resolve(submitAiCommandPrompt(prompt, intent)).finally(() => {
          if (aiContextMenuActionIdRef.current !== actionId) return;

          setAiContextMenuActionPending(false);
        });
      }, 0);
    };
  }, [
    getEditorSelection,
    getActiveAiSelection,
    aiFeatureEnabled,
    holdAiSelection,
    openAiCommand,
    readOnlyMode,
    sourceSurfaceActive,
    submitAiCommandPrompt,
    updateActiveAiSelection,
    updateAiCommandPrompt
  ]);
  const handleAiContextMenuAction = useCallback((intent: AiQuickActionIntent, prompt: string) => {
    return aiContextMenuActionRef.current?.(intent, prompt);
  }, []);
  const getAiContextMenuAvailable = useCallback(() => {
    if (!aiFeatureEnabled) return false;
    if (sourceSurfaceActive || readOnlyMode) return false;

    const selection = automaticAiSelection(getActiveAiSelection()) ?? automaticAiSelection(getEditorSelection());

    return Boolean(selection);
  }, [aiFeatureEnabled, getActiveAiSelection, getEditorSelection, readOnlyMode, sourceSurfaceActive]);
  const handleAiCommandToggle = useCallback(() => {
    if (!aiFeatureEnabled) return;

    setAiSelectionToolbarAnchor(null);

    if (aiCommand.open) {
      // When text selection auto-opened the bar unfocused, the shortcut focuses it instead of immediately closing it.
      if (
        aiCommandVisible &&
        !aiCommand.submitting &&
        !aiContextMenuActionPending &&
        !globalThis.document.activeElement?.closest(".ai-command-layer")
      ) {
        setAiCommandFocusRequestId((current) => current + 1);
        return;
      }

      handleAiCommandClose();
      return;
    }

    if (sourceSurfaceActive || readOnlyMode) return;

    const selection = aiCommandSelection(getActiveAiSelection()) ?? aiCommandSelection(getEditorSelection());
    if (!selection) return;

    updateActiveAiSelection(selection);
    if (openAiCommand(selection)) {
      setAiCommandFocusRequestId((current) => current + 1);
    }
  }, [
    aiCommand.open,
    aiCommand.submitting,
    aiCommandVisible,
    aiContextMenuActionPending,
    aiFeatureEnabled,
    getActiveAiSelection,
    getEditorSelection,
    handleAiCommandClose,
    openAiCommand,
    readOnlyMode,
    sourceSurfaceActive,
    updateActiveAiSelection
  ]);
  const handleAiCommandSelectionContextFocus = useCallback(() => {
    const selection = aiCommandSelection(getActiveAiSelection()) ?? aiCommandSelection(getEditorSelection());
    if (!selection) return;

    holdAiSelection(selection);
    updateActiveAiSelection(selection);
  }, [getActiveAiSelection, getEditorSelection, holdAiSelection, updateActiveAiSelection]);
  const handleAiAgentComposerFocus = useCallback(() => {
    const selection = automaticAiSelection(getActiveAiSelection()) ?? automaticAiSelection(getEditorSelection());
    if (!selection) return;

    holdAiSelection(selection);
    updateActiveAiSelection(selection);
  }, [getActiveAiSelection, getEditorSelection, holdAiSelection, updateActiveAiSelection]);
  const handleAiCommandInterrupt = useCallback(() => {
    aiContextMenuActionIdRef.current += 1;
    setAiContextMenuActionPending(false);
    setAiSelectionToolbarAnchor(null);
    interruptAiCommandPrompt();
  }, [interruptAiCommandPrompt]);
  const aiSelectionToolbarVisible =
    !sourceSurfaceActive &&
    !readOnlyMode &&
    Boolean(aiSelectionToolbarAnchor) &&
    activeAiSelection?.source === "selection" &&
    Boolean(activeAiSelection.text.trim()) &&
    !aiCommand.submitting &&
    !aiContextMenuActionPending &&
    !aiResult;
  const aiSelectionToolbarLayoutSignature = useMemo(() => [
    visibleFileTreeOpen ? fileTreeWidth : "file-tree-closed",
    fileTreeResizing ? "file-tree-resizing" : "file-tree-idle",
    visibleAiAgentOpen ? aiAgentPanelWidth : "agent-closed",
    aiAgentPanelResizing ? "agent-resizing" : "agent-idle",
    sideDocumentOpen ? resolvedSideDocumentMainPanePercent : "side-document-closed",
    splitMode ? resolvedSplitVisualPanePercent : "split-closed",
    activeEditorSurface,
    activeEditorContentWidth,
    activeEditorContentWidthPx ?? "auto",
    documentSearchOpen && documentSearchAvailable ? "search-open" : "search-closed",
    documentSearchReplaceOpen ? "replace-open" : "replace-closed",
    editorPreferences.preferences.showDocumentTabs ? "tabs-open" : "tabs-closed"
  ].join(":"), [
    activeEditorContentWidth,
    activeEditorContentWidthPx,
    activeEditorSurface,
    aiAgentPanelResizing,
    aiAgentPanelWidth,
    documentSearchAvailable,
    documentSearchOpen,
    documentSearchReplaceOpen,
    editorPreferences.preferences.showDocumentTabs,
    fileTreeResizing,
    fileTreeWidth,
    resolvedSideDocumentMainPanePercent,
    resolvedSplitVisualPanePercent,
    sideDocumentOpen,
    splitMode,
    visibleAiAgentOpen,
    visibleFileTreeOpen
  ]);
  const refreshAiSelectionToolbarAnchor = useCallback(() => {
    if (sourceSurfaceActive || readOnlyMode) return;
    if (activeAiSelection?.source !== "selection" || !activeAiSelection.text.trim()) return;
    if (aiCommand.submitting || aiContextMenuActionPending || aiResult) return;

    const nextAnchor = getEditorSelectionAnchor() ?? selectionAnchorFromDomSelection(window.getSelection());
    if (!nextAnchor) return;

    syncAiSelectionToolbarFormattingState();
    setAiSelectionToolbarAnchorIfChanged(nextAnchor);
  }, [
    activeAiSelection,
    aiCommand.submitting,
    aiContextMenuActionPending,
    aiResult,
    getEditorSelectionAnchor,
    readOnlyMode,
    setAiSelectionToolbarAnchorIfChanged,
    sourceSurfaceActive,
    syncAiSelectionToolbarFormattingState
  ]);
  useSelectionToolbarAnchorRefresh({
    active: aiSelectionToolbarVisible,
    layoutSignature: aiSelectionToolbarLayoutSignature,
    refresh: refreshAiSelectionToolbarAnchor
  });
  const handleAiSelectionToolbarDismiss = useCallback(() => {
    setAiSelectionToolbarAnchor(null);
    clearAiSelectionToolbarCopySuccess();
  }, [clearAiSelectionToolbarCopySuccess]);
  const handleAiSelectionToolbarOpenCommand = useCallback(() => {
    setAiSelectionToolbarAnchor(null);
    if (aiCommandVisible) {
      setAiCommandFocusRequestId((current) => current + 1);
      return;
    }
    handleAiCommandToggle();
  }, [aiCommandVisible, handleAiCommandToggle]);
  const handleAiSelectionToolbarAction = useCallback((intent: AiQuickActionIntent, prompt: string) => {
    if (readOnlyMode) return;

    setAiSelectionToolbarAnchor(null);
    handleAiContextMenuAction(intent, prompt);
  }, [handleAiContextMenuAction, readOnlyMode]);
  useDeferredAiSelectionReveal({
    active: aiCommandVisible,
    bottomInset: aiCommandOverlayInset,
    reveal: scrollAiSelectionAboveCommand,
    selection: activeAiSelection
  });
  const handleApplyAiResult = useCallback((
    restoredResult?: AiDiffResult | null,
    previewId?: string,
    mode: "append" | "replace" = "replace"
  ) => {
    if (readOnlyMode) return;

    const result = restoredResult ?? aiResults.at(-1) ?? null;
    if (!result) {
      console.warn("[markra-ai-preview] apply ignored: no pending result", {
        aiResults,
        previewId,
        restoredResult
      });
      return;
    }

    debug(() => ["[markra-ai-preview] app handle apply", {
      from: result.type === "error" ? null : result.from,
      mode,
      replacementLength: result.type === "error" ? null : result.replacement.length,
      to: result.type === "error" ? null : result.to,
      type: result.type
    }]);

    const actionKey = aiPreviewActionKey(result, previewId);
    if (appliedAiPreviewKeysRef.current.has(actionKey)) {
      debug(() => ["[markra-ai-preview] apply ignored: duplicate result", {
        previewId,
        type: result.type
      }]);
      editor.confirmAiResultApplied(result, { previewId });
      return;
    }

    appliedAiPreviewKeysRef.current.add(actionKey);
    const applied = editor.applyAiResult(result, { mode, previewId });
    debug(() => ["[markra-ai-preview] app apply result", { applied }]);

    if (!applied) {
      appliedAiPreviewKeysRef.current.delete(actionKey);
      return;
    }

    trackUsage("ai_edit_applied");
    const remainingPreviews = editor.listAiPreviews();
    updateAiResults(remainingPreviews);
    if (remainingPreviews.length === 0) {
      editor.clearAiSelection();
      handleAiCommandClose();
    }
  }, [aiResults, editor, handleAiCommandClose, readOnlyMode, updateAiResults]);
  const handleRejectAiResult = useCallback((result?: AiDiffResult | null, previewId?: string) => {
    editor.clearAiSelection();
    editor.clearAiPreview(result ?? undefined, { previewId });
    const remainingPreviews = editor.listAiPreviews();
    updateAiResults(remainingPreviews);
    if (remainingPreviews.length === 0) handleAiCommandClose();
  }, [editor, handleAiCommandClose, updateAiResults]);
  const handleCopyAiResult = useCallback((restoredResult?: AiDiffResult | null) => {
    const result = restoredResult ?? aiResults.at(-1) ?? null;
    if (!result || result.type === "error") return;
    navigator.clipboard?.writeText(result.replacement);
  }, [aiResults]);
  const handleSaveClipboardImage = useCallback(async (image: File) => {
    if (readOnlyMode) return null;

    let result: Awaited<ReturnType<typeof saveEditorImage>>;
    try {
      result = await saveEditorImage({
        documentPath: document.path,
        image,
        preferences: editorPreferences.preferences,
        s3ImageUploadEnabled: s3ImageUploadFeatureEnabled
      });
    } catch (error) {
      const description = clipboardImageSaveFailureDescription(error);
      showAppToast({
        ...(description ? { description } : {}),
        message: translate("app.clipboardImageSaveFailed"),
        status: "error"
      });
      return null;
    }

    if (result.status === "skipped") {
      const messageKey = result.reason === "s3-not-configured"
        ? "app.clipboardImageS3UploadNotConfigured"
        : result.reason === "picgo-not-configured"
          ? "app.clipboardImagePicGoUploadNotConfigured"
        : result.reason === "webdav-not-configured"
          ? "app.clipboardImageUploadNotConfigured"
          : "app.clipboardImageRequiresSavedDocument";

      showAppToast({
        message: translate(messageKey),
        status: "error"
      });
      return null;
    }

    try {
      if (result.refreshTree && document.path) {
        await refreshMarkdownFileTree(document.path);
      }
    } catch {
      showAppToast({
        message: translate("app.clipboardImageSaveFailed"),
        status: "error"
      });
      return null;
    }

    trackUsage("image_saved");
    return result.image;
  }, [
    document.path,
    editorPreferences.preferences,
    readOnlyMode,
    refreshMarkdownFileTree,
    s3ImageUploadFeatureEnabled,
    translate
  ]);

  const handleSaveRemoteClipboardImage = useCallback(async (image: RemoteClipboardImage) => {
    if (readOnlyMode) return null;

    if (!editorPreferences.preferences.copyExternalFilesToStorage) {
      return {
        alt: image.alt || "image",
        src: image.src
      };
    }

    const downloadedImage = await downloadNativeWebImage({ src: image.src }).catch(() => null);
    if (!downloadedImage) {
      showAppToast({
        message: translate("app.clipboardImageSaveFailed"),
        status: "error"
      });
      return null;
    }

    return handleSaveClipboardImage(downloadedImage);
  }, [editorPreferences.preferences.copyExternalFilesToStorage, handleSaveClipboardImage, readOnlyMode, translate]);

  const handleSaveClipboardAttachment = useCallback(async (
    attachment: File,
    targetDocumentPath: string | null | undefined = document.path
  ) => {
    if (readOnlyMode) return null;

    const copyToStorage = editorPreferences.preferences.copyExternalFilesToStorage;
    if (copyToStorage && !targetDocumentPath) {
      showAppToast({
        message: translate("app.clipboardAttachmentRequiresSavedDocument"),
        status: "error"
      });
      return null;
    }

    const savedAttachment = await saveNativeClipboardAttachment({
      attachment,
      copyToStorage,
      documentPath: targetDocumentPath ?? null,
      folder: editorPreferences.preferences.clipboardImageFolder
    }).catch(() => null);
    if (!savedAttachment) {
      showAppToast({
        message: translate("app.clipboardAttachmentSaveFailed"),
        status: "error"
      });
      return null;
    }

    if (copyToStorage && targetDocumentPath) {
      await refreshMarkdownFileTree(targetDocumentPath).catch(() => {});
    }

    return savedAttachment;
  }, [
    document.path,
    editorPreferences.preferences.copyExternalFilesToStorage,
    editorPreferences.preferences.clipboardImageFolder,
    readOnlyMode,
    refreshMarkdownFileTree,
    translate
  ]);

  const handleOpenLocalAttachment = useCallback(async (src: string, documentPath: string | null | undefined = document.path) => {
    const rootPath = fileTree.sourcePath ?? documentPath ?? null;
    if (!rootPath && !src.toLowerCase().startsWith("file://")) return;

    await openNativeMarkdownAttachment({
      documentPath: documentPath ?? null,
      rootPath,
      src
    }).catch((error) => {
      const description = nativeFileOperationFailureDescription(error);
      showAppToast({
        ...(description ? { description } : {}),
        message: translate("app.markdownAttachmentOpenFailed"),
        status: "error"
      });
    });
  }, [document.path, fileTree.sourcePath, translate]);

  useEffect(() => {
    setSplitVisualPanePercent(editorPreferences.preferences.splitVisualPanePercent);
    pendingSplitVisualPanePercentRef.current = editorPreferences.preferences.splitVisualPanePercent;
  }, [editorPreferences.preferences.splitVisualPanePercent]);

  useEffect(() => {
    return () => {
      splitPaneResizeCleanupRef.current?.();
      splitPaneResizeCleanupRef.current = null;
      sideDocumentPaneResizeCleanupRef.current?.();
      sideDocumentPaneResizeCleanupRef.current = null;
      if (splitScrollSyncFrameRef.current !== null) {
        window.cancelAnimationFrame(splitScrollSyncFrameRef.current);
        splitScrollSyncFrameRef.current = null;
      }
    };
  }, []);

  const resizeSplitVisualPane = useCallback((nextPercent: number | null) => {
    if (nextPercent === null) return;

    const roundedPercent = Math.round(nextPercent);
    pendingSplitVisualPanePercentRef.current = roundedPercent;
    setSplitVisualPanePercent(roundedPercent);
  }, []);
  const handleSplitPaneResizeEnd = useCallback(() => {
    const nextPercent = pendingSplitVisualPanePercentRef.current;
    if (nextPercent === editorPreferences.preferences.splitVisualPanePercent) return;

    const nextPreferences = {
      ...editorPreferences.preferences,
      splitVisualPanePercent: nextPercent
    };

    saveStoredEditorPreferences(nextPreferences)
      .then(() => notifyAppEditorPreferencesChanged(nextPreferences))
      .catch(() => {});
  }, [editorPreferences.preferences]);
  const handleSplitPaneResizePointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const splitSurface = splitSurfaceRef.current;
    if (!splitSurface) return;

    const surfaceRect = splitSurface.getBoundingClientRect();
    if (surfaceRect.width <= 0) return;

    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);

    const startX = event.clientX;
    const startPercent = pendingSplitVisualPanePercentRef.current;
    const previousCursor = window.document.body.style.cursor;
    const previousUserSelect = window.document.body.style.userSelect;

    window.document.body.style.cursor = "col-resize";
    window.document.body.style.userSelect = "none";

    const handlePointerMove = (moveEvent: PointerEvent) => {
      resizeSplitVisualPane(clampNumber(
        startPercent + ((moveEvent.clientX - startX) / surfaceRect.width) * 100,
        splitVisualPanePercentMin,
        splitVisualPanePercentMax
      ));
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.document.body.style.cursor = previousCursor;
      window.document.body.style.userSelect = previousUserSelect;
      splitPaneResizeCleanupRef.current = null;
      handleSplitPaneResizeEnd();
    };

    const handlePointerUp = () => {
      cleanup();
    };

    splitPaneResizeCleanupRef.current?.();
    splitPaneResizeCleanupRef.current = cleanup;
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
  }, [handleSplitPaneResizeEnd, resizeSplitVisualPane]);
  const handleSplitPaneResizeKeyDown = useCallback((event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      resizeSplitVisualPane(clampNumber(
        splitVisualPanePercent - splitPaneKeyboardStepPercent,
        splitVisualPanePercentMin,
        splitVisualPanePercentMax
      ));
      handleSplitPaneResizeEnd();
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      resizeSplitVisualPane(clampNumber(
        splitVisualPanePercent + splitPaneKeyboardStepPercent,
        splitVisualPanePercentMin,
        splitVisualPanePercentMax
      ));
      handleSplitPaneResizeEnd();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      resizeSplitVisualPane(splitVisualPanePercentMin);
      handleSplitPaneResizeEnd();
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      resizeSplitVisualPane(splitVisualPanePercentMax);
      handleSplitPaneResizeEnd();
    }
  }, [handleSplitPaneResizeEnd, resizeSplitVisualPane, splitVisualPanePercent]);
  const resizeSideDocumentMainPane = useCallback((nextPercent: number | null) => {
    if (nextPercent === null) return;

    const roundedPercent = Math.round(nextPercent);
    pendingSideDocumentMainPanePercentRef.current = roundedPercent;
    setSideDocumentMainPanePercent(roundedPercent);
  }, []);
  const handleSideDocumentPaneResizePointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const sideDocumentSurface = sideDocumentSurfaceRef.current;
    if (!sideDocumentSurface) return;

    const surfaceRect = sideDocumentSurface.getBoundingClientRect();
    if (surfaceRect.width <= 0) return;

    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);

    const startX = event.clientX;
    const startPercent = pendingSideDocumentMainPanePercentRef.current;
    const previousCursor = window.document.body.style.cursor;
    const previousUserSelect = window.document.body.style.userSelect;

    window.document.body.style.cursor = "col-resize";
    window.document.body.style.userSelect = "none";

    const handlePointerMove = (moveEvent: PointerEvent) => {
      resizeSideDocumentMainPane(clampNumber(
        startPercent + ((moveEvent.clientX - startX) / surfaceRect.width) * 100,
        sideDocumentMainPanePercentMin,
        sideDocumentMainPanePercentMax
      ));
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.document.body.style.cursor = previousCursor;
      window.document.body.style.userSelect = previousUserSelect;
      sideDocumentPaneResizeCleanupRef.current = null;
    };

    const handlePointerUp = () => {
      cleanup();
    };

    sideDocumentPaneResizeCleanupRef.current?.();
    sideDocumentPaneResizeCleanupRef.current = cleanup;
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
  }, [resizeSideDocumentMainPane]);
  const handleSideDocumentPaneResizeKeyDown = useCallback((event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      resizeSideDocumentMainPane(clampNumber(
        sideDocumentMainPanePercent - sideDocumentPaneKeyboardStepPercent,
        sideDocumentMainPanePercentMin,
        sideDocumentMainPanePercentMax
      ));
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      resizeSideDocumentMainPane(clampNumber(
        sideDocumentMainPanePercent + sideDocumentPaneKeyboardStepPercent,
        sideDocumentMainPanePercentMin,
        sideDocumentMainPanePercentMax
      ));
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      resizeSideDocumentMainPane(sideDocumentMainPanePercentMin);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      resizeSideDocumentMainPane(sideDocumentMainPanePercentMax);
    }
  }, [resizeSideDocumentMainPane, sideDocumentMainPanePercent]);
  const handleTitlebarActionsChange = useCallback((titlebarActions: TitlebarActionPreference[]) => {
    const nextPreferences = {
      ...editorPreferences.preferences,
      titlebarActions
    };

    saveStoredEditorPreferences(nextPreferences)
      .then(() => notifyAppEditorPreferencesChanged(nextPreferences))
      .catch(() => {});
  }, [editorPreferences.preferences]);
  const handleViewModeSelect = useCallback((viewMode: ViewMode) => {
    if (viewMode === editorPreferences.preferences.viewMode) return;
    trackUsage("view_mode_changed", viewMode);

    const nextPreferences = {
      ...editorPreferences.preferences,
      viewMode
    };

    editorPreferences.updatePreferences(nextPreferences);
    saveStoredEditorPreferences(nextPreferences)
      .then(() => notifyAppEditorPreferencesChanged(nextPreferences))
      .catch(() => {});
  }, [editorPreferences.preferences, editorPreferences.updatePreferences]);
  useEffect(() => {
    if (editorPreferences.preferences.viewMode !== "immersive") return;

    const handleImmersiveEscape = (event: KeyboardEvent) => {
      if (
        event.key !== "Escape" ||
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      // Let the first Escape close transient UI before it exits immersive mode.
      const transientUiOpen = window.document.querySelector(
        '[aria-modal="true"], [role="dialog"], [role="listbox"], [role="menu"], [role="toolbar"]'
      );
      if (transientUiOpen) return;

      event.preventDefault();
      handleViewModeSelect("full");
    };

    window.addEventListener("keydown", handleImmersiveEscape);
    return () => window.removeEventListener("keydown", handleImmersiveEscape);
  }, [editorPreferences.preferences.viewMode, handleViewModeSelect]);
  const handleCreateMarkdownTreeFile = useCallback(async (
    fileName: string,
    parentPath: string | null = null,
    contents?: string
  ) => {
    try {
      if (!fileTree.sourcePath) {
        captureActiveDocumentViewState();
        setActiveImageFile(null);
        await createBlankDocument({
          content: contents ?? "",
          name: unsavedMarkdownFileNameFromTreeInput(fileName)
        });
        return;
      }

      const file = await createMarkdownTreeFile(fileName, parentPath, contents);
      if (file) {
        trackUsage("file_created");
        captureActiveDocumentViewState();
        setActiveImageFile(null);
        await openTreeMarkdownFile(file);
      }
    } catch (error) {
      showAppToast({
        message: nativeFileOperationFailureMessage(translate("app.markdownFileCreateFailed"), error),
        status: "error"
      });
    }
  }, [captureActiveDocumentViewState, createBlankDocument, createMarkdownTreeFile, fileTree.sourcePath, openTreeMarkdownFile, translate]);
  const handleQuickCreateMarkdownTreeFile = useCallback(() => {
    captureActiveDocumentViewState();
    setActiveImageFile(null);
    createBlankDocument().catch(() => {});
  }, [captureActiveDocumentViewState, createBlankDocument]);
  const openImageTab = useCallback((file: NativeMarkdownFolderFile) => {
    const tab = createImageDocumentTab(file);
    setImageTabs((currentTabs) =>
      currentTabs.some((currentTab) => currentTab.id === tab.id)
        ? currentTabs.map((currentTab) => currentTab.id === tab.id ? tab : currentTab)
        : [...currentTabs, tab]
    );
    setActiveImageFile(file);
  }, []);
  const handleCreateMarkdownTreeFolder = useCallback(async (folderName: string, parentPath: string | null = null) => {
    try {
      await createMarkdownTreeFolder(folderName, parentPath);
    } catch (error) {
      showAppToast({
        message: nativeFileOperationFailureMessage(translate("app.markdownFolderCreateFailed"), error),
        status: "error"
      });
    }
  }, [createMarkdownTreeFolder, translate]);
  const handleRenameMarkdownTreeFile = useCallback(async (file: NativeMarkdownFolderFile, fileName: string) => {
    try {
      const renamedFile = await renameMarkdownTreeFile(file, fileName);
      if (renamedFile) applyRenamedTreeFile(file.path, renamedFile);
    } catch (error) {
      showAppToast({
        message: nativeFileOperationFailureMessage(translate("app.markdownFileRenameFailed"), error),
        status: "error"
      });
    }
  }, [applyRenamedTreeFile, renameMarkdownTreeFile, translate]);
  const handleMoveMarkdownTreeFile = useCallback(async (
    file: NativeMarkdownFolderFile,
    targetParentPath: string | null
  ) => {
    try {
      await moveTreeFileWithLinks(file, targetParentPath);
    } catch {
      // Keep the existing tree state if the native move fails.
    }
  }, [moveTreeFileWithLinks]);
  const handleDeleteMarkdownTreeFile = useCallback(async (
    file: NativeMarkdownFolderFile,
    context?: { files: readonly NativeMarkdownFolderFile[] }
  ) => {
    const deleteTargets = context?.files?.length ? context.files : [file];
    const uniqueDeleteTargets = deleteTargets.filter((target, index, targets) =>
      targets.findIndex((candidate) => sameNativePath(candidate.path, target.path)) === index
    );
    const deletingMultipleFiles = uniqueDeleteTargets.length > 1;
    const fileIsFolder = file.kind === "folder";
    const deleteCount = String(uniqueDeleteTargets.length);
    const deleteCountLabel = translate("app.workspaceSearch.fileCountPlural").replace("{count}", deleteCount);
    const confirmed = await confirmNativeMarkdownFileDelete(deletingMultipleFiles ? deleteCountLabel : file.name, {
      cancelLabel: translate(fileIsFolder ? "app.cancelDeleteMarkdownFolder" : "app.cancelDeleteMarkdownFile"),
      message: deletingMultipleFiles
        ? translate("app.confirmDeleteSelectedMarkdownFiles").replace("{count}", deleteCount)
        : translate(fileIsFolder ? "app.confirmDeleteMarkdownFolder" : "app.confirmDeleteMarkdownFile"),
      okLabel: translate(fileIsFolder ? "app.confirmDeleteMarkdownFolderAction" : "app.confirmDeleteMarkdownFileAction")
    });
    if (!confirmed) return;

    for (const targetFile of uniqueDeleteTargets) {
      try {
        const deleted = await deleteMarkdownTreeFile(targetFile);
        if (deleted) detachDeletedDocumentFile(targetFile.path);
      } catch {
        // Leave the file visible when native deletion fails.
      }
    }
  }, [deleteMarkdownTreeFile, detachDeletedDocumentFile, translate]);
  const handleSaveMarkdownFileAsTemplate = useCallback(async (file: NativeMarkdownFolderFile) => {
    if (file.kind === "asset" || file.kind === "attachment" || file.kind === "folder") return;

    try {
      const markdownFile = await readNativeMarkdownFile(file.path);
      if (!markdownFile.content.trim()) {
        showAppToast({
          message: translate("app.markdownTemplateSaveFailed"),
          status: "error"
        });
        return;
      }

      const template = createCustomMarkdownTemplateFromFile(markdownFile, [
        ...editorPreferences.preferences.markdownTemplates,
        ...markdownTemplates
      ]);
      const templateEntry = markdownTemplateEntryFromTemplate(template);
      const storedMarkdownTemplates = [
        ...editorPreferences.preferences.markdownTemplates,
        templateEntry
      ];
      const nextPreferences = {
        ...editorPreferences.preferences,
        markdownTemplates: storedMarkdownTemplates
      };

      await writeNativeMarkdownTemplateFile(templateEntry.fileName, template.content);
      await saveStoredEditorPreferences(nextPreferences);
      notifyAppEditorPreferencesChanged(nextPreferences).catch(() => {});
      setMarkdownTemplates((currentTemplates) => [
        ...currentTemplates,
        {
          ...template,
          fileName: templateEntry.fileName
        }
      ]);
      showAppToast({
        message: translate("app.markdownTemplateSaved"),
        status: "success"
      });
    } catch {
      showAppToast({
        message: translate("app.markdownTemplateSaveFailed"),
        status: "error"
      });
    }
  }, [editorPreferences.preferences, markdownTemplates, translate]);
  const focusEditorInDocumentPane = useCallback((target: "main" | "side") => {
    if (documentFocusTimerRef.current !== null) {
      window.clearTimeout(documentFocusTimerRef.current);
      documentFocusTimerRef.current = null;
    }

    documentFocusTimerRef.current = window.setTimeout(() => {
      documentFocusTimerRef.current = null;

      const pane =
        target === "side"
          ? sideDocumentSurfaceRef.current?.querySelector<HTMLElement>(".side-document-pane") ?? null
          : mainDocumentPaneRef.current;
      if (!pane) return;

      const sourceEditorSelector = ".markdown-source-editor [role='textbox']";
      const visualEditorSelector = ".markdown-paper [role='textbox']";
      const preferredSelector =
        target === "side"
          ? sourceMode ? sourceEditorSelector : visualEditorSelector
          : sourceMode || (splitMode && activeEditorSurface === "source") ? sourceEditorSelector : visualEditorSelector;
      // Inactive visual tabs stay mounted inside [hidden] wrappers to preserve undo history,
      // so a plain querySelector would always hit the first tab's hidden editor.
      const findVisibleTextbox = (selector: string) =>
        Array.from(pane.querySelectorAll<HTMLElement>(selector)).find(
          (element) => !element.closest("[hidden], [aria-hidden='true']")
        ) ?? null;
      const editor =
        findVisibleTextbox(preferredSelector) ??
        findVisibleTextbox("[role='textbox']");

      editor?.focus({ preventScroll: true });
    }, 0);
  }, [activeEditorSurface, sourceMode, splitMode]);

  useEffect(() => () => {
    if (documentFocusTimerRef.current !== null) {
      window.clearTimeout(documentFocusTimerRef.current);
      documentFocusTimerRef.current = null;
    }
  }, []);

  const handleOpenTreeFile = useCallback(async (file: NativeMarkdownFolderFile) => {
    captureActiveDocumentViewState();

    if (file.kind === "asset") {
      openImageTab(file);
      return true;
    }

    if (file.kind === "attachment") {
      await handleOpenLocalAttachment(file.relativePath, null);
      return true;
    }

    setActiveImageFile(null);
    return openTreeMarkdownFile(file);
  }, [captureActiveDocumentViewState, handleOpenLocalAttachment, openImageTab, openTreeMarkdownFile]);
  const handleOpenTreeFileAndFocus = useCallback(async (file: NativeMarkdownFolderFile) => {
    const opened = await handleOpenTreeFile(file);
    if (opened && file.kind !== "asset" && file.kind !== "attachment") {
      setDocumentOperationTarget("main");
      focusEditorInDocumentPane("main");
    }
    return opened;
  }, [focusEditorInDocumentPane, handleOpenTreeFile, setDocumentOperationTarget]);
  const handleQuickOpenOpen = useCallback(() => {
    trackUsage("quick_open_used");
    hideGlobalSearch();
    hideDocumentSearch();
    setQuickOpenOpen(true);
  }, [hideDocumentSearch, hideGlobalSearch]);
  const handleQuickOpenClose = useCallback(() => {
    setQuickOpenOpen(false);
  }, []);
  const handleGlobalSearchOpen = useCallback(() => {
    trackUsage("search_opened", "workspace");
    setQuickOpenOpen(false);
    setGlobalSearchPresentation("dialog");
    openGlobalSearch();
  }, [openGlobalSearch]);
  const handleSidebarWorkspaceSearchOpen = useCallback(() => {
    trackUsage("search_opened", "workspace");
    setQuickOpenOpen(false);
    setGlobalSearchPresentation("sidebar");
    openGlobalSearch();
  }, [openGlobalSearch]);
  const handleGlobalSearchClose = closeGlobalSearch;
  const handleGlobalSearchQueryChange = useCallback((query: string) => {
    setGlobalSearchQuery(query);
  }, [setGlobalSearchQuery]);
  const handleGlobalSearchCaseSensitiveChange = useCallback((caseSensitive: boolean) => {
    setGlobalSearchCaseSensitive(caseSensitive);
  }, [setGlobalSearchCaseSensitive]);
  const handleGlobalSearchRecentQuerySelect = useCallback((query: string) => {
    selectGlobalSearchRecentQuery(query);
  }, [selectGlobalSearchRecentQuery]);
  const handleGlobalSearchFileOpen = useCallback(async (file: WorkspaceSearchFile) => {
    hideGlobalSearch();
    await handleOpenTreeFile(file);
  }, [handleOpenTreeFile, hideGlobalSearch]);
  const handleGlobalSearchResultOpen = useCallback(async (result: WorkspaceSearchContentResult) => {
    // The destination editor is created after the file-open state commits, so preserve the source range until then.
    const pendingSelection: PendingWorkspaceSearchSelection = {
      path: result.file.path,
      selection: {
        mainIndex: 0,
        ranges: [{ anchor: result.match.from, head: result.match.to }]
      }
    };
    pendingWorkspaceSearchSelectionRef.current = pendingSelection;
    hideGlobalSearch();
    const opened = await handleOpenTreeFile(result.file);
    if (!opened && pendingWorkspaceSearchSelectionRef.current === pendingSelection) {
      pendingWorkspaceSearchSelectionRef.current = null;
    }
  }, [
    handleOpenTreeFile,
    hideGlobalSearch
  ]);
  const handleOpenTreeFileToSide = useCallback(async (file: NativeMarkdownFolderFile) => {
    captureActiveDocumentViewState();

    if (file.kind === "asset") {
      openImageTab(file);
      return;
    }

    if (file.kind === "attachment") {
      await handleOpenLocalAttachment(file.relativePath, null);
      return;
    }

    if (!editorPreferences.preferences.showDocumentTabs || activeImageFile || !hasOpenDocument) {
      setActiveImageFile(null);
      return await openTreeMarkdownFile(file) ? "main" as const : undefined;
    }

    const tabId = await openTreeMarkdownFileInBackground(file);
    if (!activeTabId || !tabId) return;
    if (tabId === activeTabId) return "main" as const;

    updateActiveAiSelection(null);
    handleAiCommandClose();
    if (splitMode) {
      setEditorMode("visual");
      setActiveEditorSurface("visual");
    }
    const primaryFilePath = documentTabs.find((tab) => tab.id === activeTabId)?.path ?? document.path;
    openSideDocumentGroup({
      primaryFilePath,
      primaryTabId: activeTabId,
      sideFilePath: file.path,
      sideTabId: tabId
    });
    if (primaryFilePath) return "side" as const;
  }, [
    activeImageFile,
    activeTabId,
    captureActiveDocumentViewState,
    handleAiCommandClose,
    handleOpenLocalAttachment,
    hasOpenDocument,
    document.path,
    documentTabs,
    editorPreferences.preferences.showDocumentTabs,
    openSideDocumentGroup,
    openImageTab,
    openTreeMarkdownFile,
    openTreeMarkdownFileInBackground,
    splitMode,
    updateActiveAiSelection
  ]);
  const handleQuickOpenFileOpen = useCallback(async (
    file: NativeMarkdownFolderFile,
    options: { toSide: boolean }
  ) => {
    setQuickOpenOpen(false);

    if (options.toSide) {
      const pane = await handleOpenTreeFileToSide(file);
      if (pane) {
        setDocumentOperationTarget(pane);
        focusEditorInDocumentPane(pane);
      }
      return;
    }

    await handleOpenTreeFileAndFocus(file);
  }, [focusEditorInDocumentPane, handleOpenTreeFileAndFocus, handleOpenTreeFileToSide, setDocumentOperationTarget]);
  const handleOpenMarkdownFile = useCallback(async () => {
    captureActiveDocumentViewState();
    setActiveImageFile(null);
    await openMarkdownFile({
      pickerTitle: translate("app.openMarkdownOrFolder")
    });
  }, [captureActiveDocumentViewState, openMarkdownFile, translate]);
  const handleOpenRecentMarkdownFile = useCallback(async (file: RecentMarkdownFile) => {
    captureActiveDocumentViewState();
    setActiveImageFile(null);
    await openRecentMarkdownFile(file);
  }, [captureActiveDocumentViewState, openRecentMarkdownFile]);
  const handleCloseCurrentFile = useCallback(async () => {
    if (nativeWindowChromeEnabled && desktopPlatform === "macos" && titlebarTabs.length === 0) {
      await closeNativeWindow().catch(() => {});
      return;
    }

    captureActiveDocumentViewState();

    const focusedSideCloseTabId =
      documentOperationTarget === "side" &&
      !activeImageFile &&
      sideDocumentGroup?.primaryTabId === activeTabId
        ? sideDocumentGroup.sideTabId
        : null;

    if (focusedSideCloseTabId) {
      const closed = await closeMarkdownTab(focusedSideCloseTabId);
      if (!closed) return;

      clearSideDocumentGroup();
      updateActiveAiSelection(null);
      handleAiCommandClose();
      closeWindowAfterLastTab(focusedSideCloseTabId);
      return;
    }

    if (activeImageFile) {
      const closingTabId = imageDocumentTabId(activeImageFile.path);
      setImageTabs((currentTabs) => currentTabs.filter((tab) => tab.id !== closingTabId));
      setActiveImageFile(null);
      closeWindowAfterLastTab(closingTabId);
      return;
    }

    if (activeTabId) {
      const closed = await closeMarkdownTab(activeTabId);
      if (!closed) return;

      if (sideDocumentGroup?.primaryTabId === activeTabId || sideDocumentGroup?.sideTabId === activeTabId) {
        clearSideDocumentGroup();
      }
      updateActiveAiSelection(null);
      handleAiCommandClose();
      closeWindowAfterLastTab(activeTabId);
      return;
    }

    const canDiscard = await confirmCanDiscardCurrentDocument();
    if (!canDiscard) return;

    updateActiveAiSelection(null);
    handleAiCommandClose();
    clearOpenDocument();
  }, [
    activeImageFile,
    activeTabId,
    captureActiveDocumentViewState,
    clearSideDocumentGroup,
    clearOpenDocument,
    closeMarkdownTab,
    closeWindowAfterLastTab,
    confirmCanDiscardCurrentDocument,
    desktopPlatform,
    documentOperationTarget,
    handleAiCommandClose,
    nativeWindowChromeEnabled,
    sideDocumentGroup,
    titlebarTabs.length,
    updateActiveAiSelection
  ]);
  const handleFileTreeToggle = useCallback(() => toggleFileTree(document.path), [document.path, toggleFileTree]);
  const [fileTreeFocusRequest, setFileTreeFocusRequest] = useState(0);
  const handleFocusFileSidebar = useCallback(() => {
    if (documentFocusTimerRef.current !== null) {
      window.clearTimeout(documentFocusTimerRef.current);
      documentFocusTimerRef.current = null;
    }
    hideGlobalSearch();
    if (!fileTreeOpen) toggleFileTree(document.path);
    setFileTreeFocusRequest((request) => request + 1);
  }, [document.path, fileTreeOpen, hideGlobalSearch, toggleFileTree]);
  const [fileTreeRevealPathRequest, setFileTreeRevealPathRequest] = useState<{ id: number; path: string } | null>(null);
  const fileTreeRevealPathRequestIdRef = useRef(0);
  const handleRevealPathInFileTree = useCallback((path: string | null | undefined) => {
    const targetPath = path?.trim();
    if (!targetPath) return;

    if (!fileTreeOpen) toggleFileTree(targetPath);

    fileTreeRevealPathRequestIdRef.current += 1;
    setFileTreeRevealPathRequest({
      id: fileTreeRevealPathRequestIdRef.current,
      path: targetPath
    });
  }, [fileTreeOpen, toggleFileTree]);
  const handleDocumentHistoryOpen = useCallback(() => {
    if (!documentHistoryAvailable) return;

    setDocumentHistoryOpen((current) => !current);
  }, [documentHistoryAvailable]);
  const handleDocumentHistoryRestore = useCallback(async (contents: string, historyId: string) => {
    debug(() => ["[markra-history] app restore requested", {
      contentsChars: contents.length,
      currentDirty: document.dirty,
      currentPath: document.path,
      currentRevision: document.revision,
      historyId
    }]);

    if (document.dirty) {
      const savedCurrent = await saveCurrentDocument();
      if (!savedCurrent) {
        debug(() => ["[markra-history] app restore canceled", {
          historyId,
          reason: "current document was not saved"
        }]);
        return false;
      }
    }

    const restored = restoreDocumentContent(contents);
    debug(() => ["[markra-history] app restore state result", {
      restored
    }]);
    if (!restored) return false;

    const editorReplaced = replaceEditorMarkdown(contents);
    debug(() => ["[markra-history] editor replace requested", {
      editorReplaced
    }]);
    try {
      // A normal save snapshots the version that was current immediately before this restore.
      const savedFile = await saveCurrentDocumentContent(contents);
      debug(() => ["[markra-history] save restored document success", {
        savedPath: savedFile?.path ?? null
      }]);
      return savedFile !== null;
    } catch (error: unknown) {
      debug(() => ["[markra-history] save restored document failed", {
        error: error instanceof Error ? error.message : String(error)
      }]);
      return false;
    }
  }, [
    document.dirty,
    document.path,
    document.revision,
    replaceEditorMarkdown,
    restoreDocumentContent,
    saveCurrentDocument,
    saveCurrentDocumentContent
  ]);
  useEffect(() => {
    if (documentHistoryAvailable) return;

    setDocumentHistoryOpen(false);
  }, [documentHistoryAvailable]);
  const refreshOpenDocumentHistory = useCallback((savedPath: string | null) => {
    if (!documentHistoryOpen || savedPath === null || savedPath !== document.path) return;

    setDocumentHistoryRefreshKey((current) => current + 1);
  }, [document.path, documentHistoryOpen]);
  const handleAiAgentToggle = useCallback(() => {
    if (!aiAgentOpen && viewModeChrome.aiPanel && aiFeatureEnabled) {
      requestAiAgentFocus();
    }
    toggleAiAgentPanel();
  }, [aiAgentOpen, aiFeatureEnabled, requestAiAgentFocus, toggleAiAgentPanel, viewModeChrome.aiPanel]);
  const handleAiCommandTransferToAgentPanel = useCallback((promptValue: string) => {
    const draft = promptValue.trim();
    if (draft) aiAgent.setDraft(draft);
    if (viewModeChrome.aiPanel && aiFeatureEnabled) {
      requestAiAgentFocus();
    }
    openAiAgentPanel();
    aiCommand.closeAiCommand();
  }, [
    aiAgent.setDraft,
    aiCommand.closeAiCommand,
    aiFeatureEnabled,
    openAiAgentPanel,
    requestAiAgentFocus,
    viewModeChrome.aiPanel
  ]);
  const handleOpenSettings = useCallback(() => {
    openSettingsWindow().then(() => trackUsage("settings_opened")).catch(() => {});
  }, []);
  const handleOpenBlankEditorWindow = useCallback(() => {
    openBlankEditorWindow().catch(() => {});
  }, []);
  const handleShowAbout = useCallback(() => {
    showNativeAppAbout().catch(() => {});
  }, []);
  const handleExitApp = useCallback(() => {
    requestNativeAppExit().catch(() => {});
  }, []);
  const rawFileTreeRootName = rootNameForDocument(document.path);
  const fileTreeRootName =
    rawFileTreeRootName === "No folder"
      ? translate("app.noFolder")
      : rawFileTreeRootName === "Files"
        ? translate("app.files")
        : rawFileTreeRootName;
  const saveDocument = useCallback(async (saveAs = false) => {
    let savedFile;
    try {
      savedFile = focusedSideDocumentTabId
        ? await saveMarkdownTab(focusedSideDocumentTabId, saveAs)
        : await saveCurrentDocument(saveAs);
    } catch (error) {
      showAppToast({
        description: error instanceof DOMException && error.name === "NotAllowedError"
          ? translate("app.markdownFileWriteDenied")
          : nativeFileOperationFailureDescription(error),
        id: documentSaveErrorToastId,
        message: translate("app.markdownFileSaveFailed"),
        status: "error",
        surface: "notice"
      });
      return null;
    }
    if (!savedFile) return null;

    trackUsage("file_saved");
    dismissAppToast(documentSaveErrorToastId);
    const savedTabId = focusedSideDocumentTabId ?? activeTabId;
    if (savedTabId) persistSideDocumentGroupSavedTabPath(savedTabId, savedFile.path);
    if (!focusedSideDocumentTabId) refreshOpenDocumentHistory(savedFile.path);
    if (syncSettings.settings.autoSyncOnSave) {
      runWorkspaceSync({ silent: true, sourcePath: savedFile.path }).catch(() => {});
    }
    return savedFile;
  }, [
    activeTabId,
    focusedSideDocumentTabId,
    persistSideDocumentGroupSavedTabPath,
    refreshOpenDocumentHistory,
    runWorkspaceSync,
    saveCurrentDocument,
    saveMarkdownTab,
    syncSettings.settings.autoSyncOnSave,
    translate
  ]);
  const handleSaveDocument = useCallback(() => saveDocument(false), [saveDocument]);
  const saveDocumentAs = useCallback(() => saveDocument(true), [saveDocument]);
  const resolveSideDocumentImageSrc = useMemo(
    () => createMarkdownImageSrcResolver(sideDocumentTab?.path ?? null),
    [sideDocumentTab?.path]
  );
  const sideSummary = useMarkdownSummary(sideDocumentOpen ? sideDocumentTab : null, sideDocumentTab?.id ?? null);
  const sideOutlineItems = focusedSideDocumentTabId ? sideSummary.outlineItems : null;
  const handleSideVisualEditorReady = useCallback((readyEditor: EditorView | null, disposedEditor?: EditorView) => {
    if (readyEditor || sideVisualEditorRef.current === disposedEditor) {
      sideVisualEditorRef.current = readyEditor;
    }
  }, []);
  const { selectOutlineItem } = editor;
  const handleSelectOutlineItem = useCallback((_item: MarkdownOutlineItem, index: number) => {
    if (!sideOutlineItems) {
      selectOutlineItem(outlineItems, index);
    } else if (sideVisualEditorRef.current) {
      selectCodeMirrorOutlineItem(sideVisualEditorRef.current, sideOutlineItems, index);
    }
  }, [outlineItems, selectOutlineItem, sideOutlineItems]);
  const documentTabsVisible =
    viewModeChrome.documentTabs &&
    editorPreferences.preferences.showDocumentTabs &&
    (hasOpenDocument || Boolean(activeImageFile)) &&
    titlebarTabs.some((tab) => titlebarTabs.length > 1 || tab.path !== null || tab.dirty);
  const currentFileTreePath = activeImageFile?.path ?? (
    focusedSideDocumentTabId && sideDocumentTab?.path
      ? sideDocumentTab.path
      : hasOpenDocument ? document.path : null
  );
  const titleDocumentName = activeImageFile ? activeImageFile.name : hasOpenDocument ? document.name : fileTreeRootName;
  const titleDocumentKind = activeImageFile ? "image" : hasOpenDocument ? "file" : "folder";
  const sourceModeAvailable = hasOpenDocument && !activeImageFile;
  const supportsAiThinking = selectedInlineAiModel?.capabilities.includes("reasoning") ?? false;
  useEffect(() => {
    if (editorMode !== "visual" || !sourceModeAvailable || !activeTabId) return;
    // Keep visual editor setup on the startup path; warm the source chunk only after it is usable.
    if (!mainVisualEditorsRef.current.has(activeTabId)) return;

    return scheduleMarkdownSourceEditorPreload();
  }, [activeTabId, editorMode, sourceModeAvailable, visualEditorReadySequence]);
  useEffect(() => {
    if (activeEditorSurface !== "source") return;

    sourceFocusSourceEditSequenceRef.current = sourceEditSequenceRef.current;
  }, [activeEditorSurface, activeTabId, document.path, document.revision]);
  const handleMainDocumentPaneFocus = useCallback(() => {
    setDocumentOperationTarget("main");
  }, []);
  const handleVisualPaneFocus = useCallback(() => {
    setDocumentOperationTarget("main");
    setActiveEditorSurface("visual");
  }, []);
  const handleSourcePaneFocus = useCallback(() => {
    setDocumentOperationTarget("main");
    sourceFocusSourceEditSequenceRef.current = sourceEditSequenceRef.current;
    setActiveEditorSurface("source");
    updateActiveAiSelection(null);
  }, [updateActiveAiSelection]);
  const handleSideDocumentPaneFocus = useCallback(() => {
    setDocumentOperationTarget("side");
  }, []);
  const handleVisualMarkdownTabChange = useCallback((
    tabId: string,
    content: string,
    options?: { documentRevision?: number }
  ) => {
    if (isApplyingSourceToVisualSync()) return;
    if (syncingExternalDocumentHistoryRef.current) return;
    if (sourceMode) return;
    if (readOnlyMode) return;
    if (
      splitMode &&
      activeEditorSurface === "source" &&
      sourceEditSequenceRef.current !== sourceFocusSourceEditSequenceRef.current
    ) {
      return;
    }

    if (splitMode && activeEditorSurface !== "source") setActiveEditorSurface("visual");
    // IME completion can publish after another tab becomes active, so preserve the
    // originating tab identity instead of writing through the current-document path.
    routeMarkdownChangeToTab({
      content,
      documentRevision: options?.documentRevision,
      handleMarkdownTabChange,
      surface: "visual",
      tabId
    });
  }, [
    activeEditorSurface,
    handleMarkdownTabChange,
    isApplyingSourceToVisualSync,
    readOnlyMode,
    sourceMode,
    splitMode
  ]);
  const handleSourceMarkdownTabChange = useCallback((
    tabId: string,
    content: string,
    options?: { documentRevision?: number }
  ) => {
    if (readOnlyMode) return;
    if (
      content !== document.content &&
      (options?.documentRevision === undefined || options.documentRevision === document.revision)
    ) {
      sourceEditSequenceRef.current += 1;
    }

    markSourceEditForHistory(content, options);
    if (splitMode) setActiveEditorSurface("source");
    routeMarkdownChangeToTab({
      content,
      documentRevision: options?.documentRevision,
      handleMarkdownTabChange,
      surface: "source",
      tabId
    });
  }, [
    document.content,
    document.revision,
    handleMarkdownTabChange,
    markSourceEditForHistory,
    readOnlyMode,
    splitMode
  ]);
  const handleSourceMarkdownChange = useCallback((
    content: string,
    options?: { documentRevision?: number }
  ) => {
    if (!activeTabId) return;

    handleSourceMarkdownTabChange(activeTabId, content, options);
  }, [activeTabId, handleSourceMarkdownTabChange]);
  const syncSplitPaneScrollPosition = useCallback((sourceSurface: EditorSurface, sourceElement: HTMLElement) => {
    if (!splitMode) return false;

    if (splitScrollSyncTargetRef.current === sourceSurface) {
      splitScrollSyncTargetRef.current = null;
      return false;
    }

    const targetSurface: EditorSurface = sourceSurface === "source" ? "visual" : "source";
    const targetElement = targetSurface === "visual" ? visualScrollRef.current : sourceScrollRef.current;
    if (!targetElement) return false;

    const sourceMaxScrollTop = Math.max(0, sourceElement.scrollHeight - sourceElement.clientHeight);
    const targetMaxScrollTop = Math.max(0, targetElement.scrollHeight - targetElement.clientHeight);
    if (targetMaxScrollTop <= 0) return true;

    const nextScrollTop =
      sourceMaxScrollTop <= 0
        ? 0
        : Math.round((sourceElement.scrollTop / sourceMaxScrollTop) * targetMaxScrollTop);
    if (Math.abs(targetElement.scrollTop - nextScrollTop) >= 1) {
      splitScrollSyncTargetRef.current = targetSurface;
      targetElement.scrollTop = nextScrollTop;
      window.setTimeout(() => {
        if (splitScrollSyncTargetRef.current === targetSurface) {
          splitScrollSyncTargetRef.current = null;
        }
      }, 0);
    }

    return true;
  }, [splitMode]);
  const scheduleSplitPaneScrollResync = useCallback((sourceSurface: EditorSurface, sourceElement: HTMLElement) => {
    if (!splitMode) return;

    if (splitScrollSyncFrameRef.current !== null) {
      window.cancelAnimationFrame(splitScrollSyncFrameRef.current);
    }

    splitScrollSyncFrameRef.current = window.requestAnimationFrame(() => {
      splitScrollSyncFrameRef.current = null;
      if (!sourceElement.isConnected) return;

      syncSplitPaneScrollPosition(sourceSurface, sourceElement);
    });
  }, [splitMode, syncSplitPaneScrollPosition]);
  const syncSplitPaneScroll = useCallback((sourceSurface: EditorSurface, event: ReactUIEvent<HTMLElement>) => {
    const sourceElement = event.currentTarget;
    if (!syncSplitPaneScrollPosition(sourceSurface, sourceElement)) return;

    scheduleSplitPaneScrollResync(sourceSurface, sourceElement);
  }, [scheduleSplitPaneScrollResync, syncSplitPaneScrollPosition]);
  const handleSourcePaneScroll = useCallback((event: ReactUIEvent<HTMLElement>) => {
    saveDocumentTabViewState(activeTabId, { sourceScrollTop: event.currentTarget.scrollTop });
    syncSplitPaneScroll("source", event);
  }, [activeTabId, saveDocumentTabViewState, syncSplitPaneScroll]);
  const handleVisualPaneScroll = useCallback((event: ReactUIEvent<HTMLElement>) => {
    saveDocumentTabViewState(activeTabId, { visualScrollTop: event.currentTarget.scrollTop });
    syncSplitPaneScroll("visual", event);
  }, [activeTabId, saveDocumentTabViewState, syncSplitPaneScroll]);
  const syncVisualMarkdownAfterEditorCommand = useCallback(() => {
    if (readOnlyMode || !splitMode) return;

    const content = getEditorCurrentMarkdown(document.content);
    setActiveEditorSurface("visual");
    handleMarkdownChange(content, {
      documentRevision: document.revision,
      surface: "visual"
    });
  }, [document.content, document.revision, getEditorCurrentMarkdown, handleMarkdownChange, readOnlyMode, splitMode]);
  const saveLocalEditorImageFiles = useCallback(async (images: File[]) => {
    const copyToStorage = editorPreferences.preferences.copyExternalFilesToStorage;
    if (copyToStorage && !document.path) {
      showAppToast({
        message: translate("app.clipboardImageRequiresSavedDocument"),
        status: "error"
      });
      return [];
    }
    if (images.length === 0) return [];

    const savedImages: Array<{ alt: string; src: string }> = [];
    let refreshTree = false;

    for (const image of images) {
      const result = await saveLocalEditorImage({
        documentPath: document.path,
        image,
        preferences: editorPreferences.preferences
      }).catch(() => null);

      if (!result) {
        showAppToast({
          message: translate("app.clipboardImageSaveFailed"),
          status: "error"
        });
        continue;
      }

      if (result.status === "skipped") {
        showAppToast({
          message: translate("app.clipboardImageRequiresSavedDocument"),
          status: "error"
        });
        continue;
      }

      savedImages.push(result.image);
      refreshTree = refreshTree || result.refreshTree;
    }

    if (savedImages.length === 0) return [];

    try {
      if (refreshTree && document.path) {
        await refreshMarkdownFileTree(document.path);
      }
    } catch {
      showAppToast({
        message: translate("app.clipboardImageSaveFailed"),
        status: "error"
      });
      return [];
    }

    return savedImages;
  }, [
    document.path,
    editorPreferences.preferences,
    refreshMarkdownFileTree,
    translate
  ]);
  const saveLocalEditorAttachmentFiles = useCallback(async (attachments: NativeLocalFile[]) => {
    if (attachments.length === 0) return [];

    const copyToStorage = editorPreferences.preferences.copyExternalFilesToStorage;
    const savedAttachments: Array<{ href: string; label: string }> = [];

    for (const attachment of attachments) {
      const savedAttachment = await importNativeLocalFile({
        copyToStorage,
        documentPath: document.path,
        file: attachment,
        folder: editorPreferences.preferences.clipboardImageFolder
      }).catch(() => null);
      if (savedAttachment) {
        savedAttachments.push({
          href: savedAttachment.src,
          label: savedAttachment.label
        });
        continue;
      }

      showAppToast({
        message: translate("app.clipboardAttachmentSaveFailed"),
        status: "error"
      });
    }

    if (!savedAttachments.length) return [];

    if (copyToStorage && document.path) {
      await refreshImportedAttachmentTree(() => refreshMarkdownFileTree(document.path));
    }

    return savedAttachments;
  }, [
    document.path,
    editorPreferences.preferences.clipboardImageFolder,
    editorPreferences.preferences.copyExternalFilesToStorage,
    refreshMarkdownFileTree,
    translate
  ]);
  const handleImportLocalImages = useCallback(async () => {
    if (readOnlyMode || !hasOpenDocument || activeImageFile || sourceMode) return;

    if (editorPreferences.preferences.copyExternalFilesToStorage && !document.path) {
      showAppToast({
        message: translate("app.clipboardImageRequiresSavedDocument"),
        status: "error"
      });
      return;
    }

    const images = await openNativeLocalImages({
      title: translate("menu.importLocalImages")
    }).catch(() => null);
    if (!images) {
      showAppToast({
        message: translate("app.clipboardImageSaveFailed"),
        status: "error"
      });
      return;
    }

    const savedImages = await saveLocalEditorImageFiles(images);
    if (savedImages.length === 0) return;

    insertEditorMarkdownImages(savedImages);
    syncVisualMarkdownAfterEditorCommand();
  }, [
    document.path,
    activeImageFile,
    editorPreferences.preferences.copyExternalFilesToStorage,
    hasOpenDocument,
    insertEditorMarkdownImages,
    readOnlyMode,
    saveLocalEditorImageFiles,
    sourceMode,
    syncVisualMarkdownAfterEditorCommand,
    translate
  ]);
  const handleImportLocalFiles = useCallback(async () => {
    if (readOnlyMode || !hasOpenDocument || activeImageFile || sourceMode) return;

    if (editorPreferences.preferences.copyExternalFilesToStorage && !document.path) {
      showAppToast({
        message: translate("app.clipboardAttachmentRequiresSavedDocument"),
        status: "error"
      });
      return;
    }

    const files = await openNativeLocalFiles({
      title: translate("menu.importLocalFiles")
    }).catch(() => null);
    if (!files) {
      showAppToast({
        message: translate("app.clipboardAttachmentSaveFailed"),
        status: "error"
      });
      return;
    }

    const savedAttachments = await saveLocalEditorAttachmentFiles(files);
    if (savedAttachments.length === 0) return;

    insertEditorMarkdownLinks(savedAttachments);
    syncVisualMarkdownAfterEditorCommand();
  }, [
    activeImageFile,
    document.path,
    editorPreferences.preferences.copyExternalFilesToStorage,
    hasOpenDocument,
    insertEditorMarkdownLinks,
    readOnlyMode,
    saveLocalEditorAttachmentFiles,
    sourceMode,
    syncVisualMarkdownAfterEditorCommand,
    translate
  ]);
  const handleDroppedLocalImage = useCallback(async (target: Extract<NativeMarkdownDroppedTarget, { kind: "image" }>) => {
    if (readOnlyMode || activeImageFile || !document.path) return;

    const payload = markdownImageDragPayloadForFile({
      name: target.name,
      path: target.path,
      relativePath: target.path
    });
    const imageReference = {
      alt: payload.alt,
      src: markdownImageDragSrcForDocument(payload, document.path)
    };

    const insertedAtDropPoint = target.point
      ? insertEditorMarkdownImagesAtPoint([imageReference], target.point)
      : false;
    if (!insertedAtDropPoint) {
      insertEditorMarkdownImages([imageReference]);
    }

    syncVisualMarkdownAfterEditorCommand();
  }, [
    activeImageFile,
    document.path,
    insertEditorMarkdownImages,
    insertEditorMarkdownImagesAtPoint,
    readOnlyMode,
    syncVisualMarkdownAfterEditorCommand
  ]);
  const handleInsertFileTreeImageAsset = useCallback((
    file: NativeMarkdownFolderFile,
    point: { left: number; top: number }
  ) => {
    if (readOnlyMode || activeImageFile || !document.path || file.kind !== "asset") return;

    const payload = markdownImageDragPayloadForFile(file);
    const inserted = insertEditorMarkdownImagesAtPoint(
      [{
        alt: payload.alt,
        src: markdownImageDragSrcForDocument(payload, document.path)
      }],
      point
    );
    if (inserted) syncVisualMarkdownAfterEditorCommand();
  }, [
    activeImageFile,
    document.path,
    insertEditorMarkdownImagesAtPoint,
    readOnlyMode,
    syncVisualMarkdownAfterEditorCommand
  ]);
  const handleNativeMarkdownDrop = useCallback(async (target: NativeMarkdownDroppedTarget) => {
    if (target.kind === "image") {
      await handleDroppedLocalImage(target);
      return;
    }

    await handleDroppedMarkdownPath(target);
  }, [handleDroppedLocalImage, handleDroppedMarkdownPath]);
  const handleInsertMarkdownSnippet = useCallback((...args: Parameters<typeof insertEditorMarkdownSnippet>) => {
    if (readOnlyMode) return;

    insertEditorMarkdownSnippet(...args);
    syncVisualMarkdownAfterEditorCommand();
  }, [insertEditorMarkdownSnippet, readOnlyMode, syncVisualMarkdownAfterEditorCommand]);
  const handleInsertMarkdownImage = useCallback(() => {
    if (readOnlyMode) return;

    insertEditorMarkdownImage();
    syncVisualMarkdownAfterEditorCommand();
  }, [insertEditorMarkdownImage, readOnlyMode, syncVisualMarkdownAfterEditorCommand]);
  const handleInsertMarkdownLink = useCallback(() => {
    runEditorLinkCommand({
      insertMarkdownLink: insertEditorMarkdownLink,
      readOnlyMode,
      syncAiSelectionToolbarFormattingState,
      syncVisualMarkdownAfterEditorCommand
    });
  }, [
    insertEditorMarkdownLink,
    readOnlyMode,
    syncAiSelectionToolbarFormattingState,
    syncVisualMarkdownAfterEditorCommand
  ]);
  const handleInsertMarkdownTable = useCallback(() => {
    if (readOnlyMode) return;

    insertEditorMarkdownTable();
    syncVisualMarkdownAfterEditorCommand();
  }, [insertEditorMarkdownTable, readOnlyMode, syncVisualMarkdownAfterEditorCommand]);
  const handleRunEditorShortcut = useCallback((...args: Parameters<typeof runEditorShortcut>) => {
    if (readOnlyMode) return false;

    const handled = runEditorShortcut(...args);
    syncVisualMarkdownAfterEditorCommand();
    return handled;
  }, [readOnlyMode, runEditorShortcut, syncVisualMarkdownAfterEditorCommand]);
  const handlePastePlainText = useCallback((target?: EventTarget | null) => {
    if (readOnlyMode) return false;

    const requestedElement = target instanceof Element
      ? target
      : globalThis.document.activeElement;
    const activeContent = requestedElement instanceof HTMLElement
      ? requestedElement.closest<HTMLElement>(".cm-content")
      : null;
    const editableTarget = editableTextControlFromTarget(requestedElement);
    if (editableTarget && !activeContent) return false;
    const selectionNode = globalThis.document.getSelection()?.anchorNode;
    const selectionElement = selectionNode instanceof Element
      ? selectionNode
      : selectionNode?.parentElement;
    const selectionContent = selectionElement?.closest<HTMLElement>(".cm-content") ?? null;
    const lastFocusedContent = lastFocusedEditorContentRef.current?.isConnected &&
      !lastFocusedEditorContentRef.current.closest("[hidden]")
      ? lastFocusedEditorContentRef.current
      : null;
    // Native menus temporarily move DOM focus out of the WebView. Preserve the last focused
    // CodeMirror surface before falling back to the active main editor.
    const content = activeContent ?? globalThis.document.querySelector<HTMLElement>(
      ".cm-editor.cm-focused .cm-content",
    ) ?? lastFocusedContent ?? selectionContent;
    const view = (content ? EditorView.findFromDOM(content) : null) ??
      (sourceSurfaceActive
        ? sourceEditorRef.current
        : activeTabId
          ? mainVisualEditorsRef.current.get(activeTabId) ?? null
          : null);
    if (!view) return false;

    return pasteCodeMirrorPlainText(
      view,
      readAppClipboardText,
      editorPreferences.preferences.markdownShortcuts.pastePlainText,
      {
        suppressNextNativePaste: false,
        target: requestedElement,
      },
    );
  }, [
    activeTabId,
    editorPreferences.preferences.markdownShortcuts.pastePlainText,
    readOnlyMode,
    sourceSurfaceActive,
  ]);
  const handleAiSelectionToolbarFormattingAction = useCallback((action: SelectionFormattingToolbarAction) => {
    if (readOnlyMode) return;

    if (!runEditorSelectionFormattingAction(action)) return;

    syncVisualMarkdownAfterEditorCommand();
    syncAiSelectionToolbarFormattingState();
  }, [
    readOnlyMode,
    runEditorSelectionFormattingAction,
    syncAiSelectionToolbarFormattingState,
    syncVisualMarkdownAfterEditorCommand
  ]);
  const handleAiSelectionToolbarHeadingLevelAction = useCallback((level: SelectionHeadingLevel) => {
    if (readOnlyMode) return;
    if (!setEditorSelectionHeadingLevel(level)) return;

    syncVisualMarkdownAfterEditorCommand();
    syncAiSelectionToolbarFormattingState();
  }, [
    readOnlyMode,
    setEditorSelectionHeadingLevel,
    syncAiSelectionToolbarFormattingState,
    syncVisualMarkdownAfterEditorCommand
  ]);
  const handleAiSelectionToolbarInsertLink = useCallback(() => {
    if (readOnlyMode) return;

    setAiSelectionToolbarAnchor(null);
    handleInsertMarkdownLink();
  }, [handleInsertMarkdownLink, readOnlyMode]);
  const handleAiSelectionToolbarCopySelection = useCallback(() => {
    const selectedText = activeAiSelection?.source === "selection" ? activeAiSelection.text : "";
    if (!selectedText.trim() || !navigator.clipboard) return;

    navigator.clipboard.writeText(selectedText)
      .then(() => {
        if (aiSelectionCopySuccessTimerRef.current !== null) {
          window.clearTimeout(aiSelectionCopySuccessTimerRef.current);
        }

        setAiSelectionToolbarCopySucceeded(true);
        aiSelectionCopySuccessTimerRef.current = window.setTimeout(() => {
          aiSelectionCopySuccessTimerRef.current = null;
          setAiSelectionToolbarCopySucceeded(false);
        }, aiSelectionCopySuccessMs);
      })
      .catch(() => {});
  }, [activeAiSelection]);
  const handleDocumentSearchOpen = useCallback(() => {
    if (documentSearchAvailable) trackUsage("search_opened", "document");
    openDocumentSearch();
  }, [documentSearchAvailable, openDocumentSearch]);
  const handleDocumentReplaceOpen = useCallback(() => {
    if (documentSearchAvailable) trackUsage("search_opened", "replace");
    openDocumentReplace();
  }, [documentSearchAvailable, openDocumentReplace]);
  const handleDocumentSearchClose = useCallback(() => {
    closeDocumentSearch();
  }, [closeDocumentSearch]);
  const handleDocumentSearchQueryChange = useCallback((query: string) => {
    setDocumentSearchQuery(query);
  }, [setDocumentSearchQuery]);
  const handleDocumentSearchCaseSensitiveChange = useCallback((caseSensitive: boolean) => {
    setDocumentSearchCaseSensitive(caseSensitive);
  }, [setDocumentSearchCaseSensitive]);
  const handleDocumentSearchNext = useCallback(() => {
    navigateDocumentSearch(1);
  }, [navigateDocumentSearch]);
  const handleDocumentSearchPrevious = useCallback(() => {
    navigateDocumentSearch(-1);
  }, [navigateDocumentSearch]);
  const handleDocumentReplace = useCallback(() => {
    if (readOnlyMode || !activeDocumentSearchMatch) return;

    if (documentSearchSurface === "source") {
      handleSourceMarkdownChange(replaceTextRange(document.content, activeDocumentSearchMatch, documentSearchReplacement));
      return;
    }

    replaceEditorSearchMatch(activeDocumentSearchMatch, documentSearchReplacement);
  }, [
    activeDocumentSearchMatch,
    document.content,
    documentSearchReplacement,
    documentSearchSurface,
    handleSourceMarkdownChange,
    replaceEditorSearchMatch,
    readOnlyMode
  ]);
  const handleDocumentReplaceAll = useCallback(() => {
    if (readOnlyMode || documentSearchMatches.length === 0) return;

    if (documentSearchSurface === "source") {
      handleSourceMarkdownChange(replaceTextRanges(document.content, documentSearchMatches, documentSearchReplacement));
      resetDocumentSearchActiveIndex();
      return;
    }

    replaceAllEditorSearchMatches(documentSearchMatches, documentSearchReplacement);
    resetDocumentSearchActiveIndex();
  }, [
    document.content,
    documentSearchMatches,
    documentSearchReplacement,
    documentSearchSurface,
    handleSourceMarkdownChange,
    replaceAllEditorSearchMatches,
    readOnlyMode,
    resetDocumentSearchActiveIndex
  ]);
  useEffect(() => {
    if (!documentSearchOpen || !documentSearchAvailable || documentSearchSurface !== "visual") {
      setVisualDocumentSearchMatches([]);
      return;
    }

    setVisualDocumentSearchMatches(
      findEditorSearchMatches(documentSearchQuery, {
        caseSensitive: documentSearchCaseSensitive
      })
    );
  }, [
    document.content,
    document.revision,
    documentSearchAvailable,
    documentSearchCaseSensitive,
    documentSearchOpen,
    documentSearchQuery,
    documentSearchSurface,
    findEditorSearchMatches,
    visualEditorReadySequence
  ]);
  useEffect(() => {
    if (!documentSearchOpen || documentSearchSurface !== "visual") {
      showEditorSearchMatches([], -1, { suppressEditorChrome: false });
      return;
    }

    showEditorSearchMatches(visualDocumentSearchMatches, normalizedDocumentSearchActiveIndex, {
      suppressEditorChrome: true
    });
  }, [
    documentSearchOpen,
    documentSearchSurface,
    normalizedDocumentSearchActiveIndex,
    showEditorSearchMatches,
    visualDocumentSearchMatches
  ]);
  useEffect(() => {
    if (!documentSearchOpen || documentSearchSurface !== "visual") return;
    if (documentSearchRevealRevision === lastDocumentSearchRevealRevisionRef.current) return;

    lastDocumentSearchRevealRevisionRef.current = documentSearchRevealRevision;
    revealEditorSearchMatch(activeDocumentSearchMatch);
  }, [
    activeDocumentSearchMatch,
    documentSearchOpen,
    documentSearchRevealRevision,
    documentSearchSurface,
    revealEditorSearchMatch
  ]);
  useEffect(() => {
    exportContextRef.current = {
      activeImageFile: Boolean(activeImageFile),
      content: document.content,
      hasOpenDocument,
      name: document.name || "Untitled.md",
      path: document.path
    };
  }, [activeImageFile, document.content, document.name, document.path, hasOpenDocument]);
  const commitActiveVisualMarkdown = useCallback(() => {
    if (!activeTabId) return;
    if (editorMode === "source") return;
    if (editorMode === "split" && activeEditorSurface === "source") return;

    const activeVisualEditor = mainVisualEditorsRef.current.get(activeTabId);
    if (!activeVisualEditor) return;

    handleVisualMarkdownTabChange(
      activeTabId,
      getMarkdownFromEditor(activeVisualEditor, document.content),
      { documentRevision: document.revision }
    );
  }, [
    activeEditorSurface,
    activeTabId,
    document.content,
    document.revision,
    editorMode,
    getMarkdownFromEditor,
    handleVisualMarkdownTabChange
  ]);
  const handleEditorModeSelect = useCallback((nextMode: EditorMode) => {
    if (!sourceModeAvailable) return;
    if (nextMode === editorMode) return;
    trackUsage("editor_mode_changed", nextMode);

    const selection = captureActiveDocumentViewState();
    // Expanding the active editor into split view keeps the same surface visible;
    // only crossing between visual and source needs a location cue.
    const currentSurface = editorMode === "split" ? activeEditorSurface : editorMode;
    // IME changes can still be pending in the visual surface when source mode
    // mounts, so snapshot the originating editor before changing surfaces.
    commitActiveVisualMarkdown();

    if (nextMode === "visual") {
      if (sourceMode) syncSourceEditsToVisualHistory();
      queueEditorModeScroll("visual");
      queueEditorModeSelection("visual", selection, currentSurface !== "visual");
      setEditorMode("visual");
      setActiveEditorSurface("visual");
      return;
    }

    if (nextMode === "source") {
      updateActiveAiSelection(null);
      handleAiCommandClose();
      queueEditorModeScroll("source");
      queueEditorModeSelection("source", selection, currentSurface !== "source");
      setEditorMode("source");
      setActiveEditorSurface("source");
      return;
    }

    updateActiveAiSelection(null);
    handleAiCommandClose();
    if (sideDocumentGroup) clearSideDocumentGroup();
    queueEditorModeSelection(sourceMode ? "source" : "visual", selection);
    setEditorMode("split");
    setActiveEditorSurface(sourceMode ? "source" : "visual");
  }, [
    activeEditorSurface,
    captureActiveDocumentViewState,
    clearSideDocumentGroup,
    commitActiveVisualMarkdown,
    editorMode,
    handleAiCommandClose,
    queueEditorModeScroll,
    queueEditorModeSelection,
    sideDocumentGroup,
    sourceMode,
    sourceModeAvailable,
    syncSourceEditsToVisualHistory,
    updateActiveAiSelection
  ]);
  const handleEditorModeToggle = useCallback(() => {
    handleEditorModeSelect(sourceMode ? "visual" : "source");
  }, [handleEditorModeSelect, sourceMode]);
  const handleEditorSplitToggle = useCallback(() => {
    handleEditorModeSelect(splitMode ? "visual" : "split");
  }, [handleEditorModeSelect, splitMode]);
  const handleOpenMarkdownFolder = useCallback(async () => {
    captureActiveDocumentViewState();
    const openedFolder = await openMarkdownFolder({
      beforeOpenFolder: () => {
        const canDiscard = confirmCanDiscardCurrentDocument();
        if (typeof canDiscard !== "boolean") {
          return canDiscard.then((confirmed) => {
            if (!confirmed) return false;

            setActiveImageFile(null);
            clearOpenDocument({ persistWorkspace: false });

            return true;
          });
        }
        if (!canDiscard) return false;

        setActiveImageFile(null);
        clearOpenDocument({ persistWorkspace: false });

        return true;
      },
      pickerTitle: translate("app.openFolder")
    });
    if (openedFolder) trackUsage("folder_opened");
  }, [captureActiveDocumentViewState, clearOpenDocument, confirmCanDiscardCurrentDocument, openMarkdownFolder, translate]);
  const handleOpenRecentMarkdownFolder = useCallback(async (folder: RecentMarkdownFolder) => {
    captureActiveDocumentViewState();
    const canDiscard = await confirmCanDiscardCurrentDocument();
    if (!canDiscard) return;

    const openedFolder = await openRecentFolder(folder);
    if (!openedFolder) return;
    trackUsage("folder_opened");

    setActiveImageFile(null);
    clearOpenDocument({ persistWorkspace: false });
  }, [captureActiveDocumentViewState, clearOpenDocument, confirmCanDiscardCurrentDocument, openRecentFolder]);
  const handleOpenContainingFolder = useCallback((path: string) => {
    openNativeContainingFolder(path).catch(() => {});
  }, []);
  const clearExportSnapshot = useCallback((id: number) => {
    setExportSnapshot((current) => current?.id === id ? null : current);
  }, []);
  const beginDocumentExport = useCallback((kind: MarkdownExportSnapshot["kind"]) => {
    if (!exportFeatureEnabled) return;

    const context = exportContextRef.current;
    if (!context.hasOpenDocument || context.activeImageFile) return;

    exportRequestIdRef.current += 1;
    setExportSnapshot({
      id: exportRequestIdRef.current,
      kind,
      markdown: readCurrentMarkdownForDocument(context.content),
      title: context.name
    });
  }, [exportFeatureEnabled, readCurrentMarkdownForDocument]);
  const notifyExportSaved = useCallback((file: { name: string; path: string } | null) => {
    if (!file) return;
    // Browser download/print requests do not confirm that a local file was saved.
    if (file.path.startsWith("web-download://") || file.path.startsWith("web-print://")) return;

    showAppToast({
      action: {
        label: translate("app.exportShowInFolder"),
        onClick: () => {
          openNativeContainingFolder(file.path).catch(() => {
            showAppToast({
              message: translate("app.exportRevealFailed"),
              status: "error",
              surface: "notice"
            });
          });
        }
      },
      description: file.name,
      duration: 10000,
      id: `document-export:${file.path}`,
      message: translate("app.exportSucceeded"),
      status: "success",
      surface: "notice"
    });
  }, [translate]);
  const notifyExportFailed = useCallback((exported: RenderedMarkdownExport, error: unknown) => {
    // Tauri rejects with the exact string returned by export_pdf_file when no renderer is found.
    const missingPdfBrowser = exported.kind === "pdf"
      && error === "PDF export requires Google Chrome, Chromium, or Microsoft Edge";
    showAppToast({
      // A retry must not reuse a notice that is still playing its dismissal animation.
      id: `document-export-error:${exported.id}`,
      message: translate(missingPdfBrowser ? "app.pdfExportBrowserRequired" : "app.exportFailed"),
      status: "error",
      surface: "notice"
    });
  }, [translate]);
  const handleRenderedExport = useCallback((exported: RenderedMarkdownExport) => {
    if (!exportFeatureEnabled || exportSnapshot?.id !== exported.id) return;

    const pdfSettings = exported.kind === "pdf" ? exportSettings.settings : null;
    const contents = buildMarkdownHtmlDocument({
      bodyHtml: exported.bodyHtml,
      fontFamily: exportSettings.settings.fontFamily,
      language: appLanguage.language,
      pdfAuthor: pdfSettings?.pdfAuthor,
      pdfFooter: pdfSettings?.pdfFooter,
      pdfHeader: pdfSettings?.pdfHeader,
      pdfHeightMm: pdfSettings?.pdfHeightMm,
      pdfMarginMm: pdfSettings?.pdfMarginMm,
      pdfPageBreakOnH1: pdfSettings?.pdfPageBreakOnH1,
      pdfWidthMm: pdfSettings?.pdfWidthMm,
      title: exported.title
    });
    const suggestedName = exportDocumentFileName(exported.title, exported.kind);

    const saveFile = exported.kind === "html" ? saveNativeHtmlFile : saveNativePdfFile;
    saveFile({ contents, suggestedName })
      .then(notifyExportSaved)
      .catch((error: unknown) => notifyExportFailed(exported, error))
      .finally(() => {
        clearExportSnapshot(exported.id);
      });
  }, [appLanguage.language, clearExportSnapshot, exportFeatureEnabled, exportSettings.settings, exportSnapshot?.id, notifyExportFailed, notifyExportSaved]);
  const exportHtmlDocument = useCallback(() => beginDocumentExport("html"), [beginDocumentExport]);
  const exportPdfDocument = useCallback(() => beginDocumentExport("pdf"), [beginDocumentExport]);
  const exportMarkdownDocument = useCallback(() => {
    if (!markdownBundleFeatureEnabled) return;

    const context = exportContextRef.current;
    if (!context.hasOpenDocument || context.activeImageFile) return;
    if (!context.path) {
      showAppToast({
        message: translate("app.markdownExportRequiresSavedDocument"),
        status: "error"
      });
      return;
    }

    const markdown = readCurrentMarkdownForDocument(context.content);
    const references = parseMarkdownLocalResourceReferences(markdown).map(({ from, href, to }) => ({
      from,
      href,
      rawHref: markdown.slice(from, to),
      to
    }));
    saveNativeMarkdownBundleFile({
      documentPath: context.path,
      folder: editorPreferences.preferences.clipboardImageFolder,
      markdown,
      references,
      rootPath: fileTree.sourcePath ?? context.path,
      suggestedName: exportDocumentFileName(context.name, "markdown")
    }).then(notifyExportSaved).catch(() => {
      showAppToast({
        message: translate("app.markdownExportFailed"),
        status: "error",
        surface: "notice"
      });
    });
  }, [
    editorPreferences.preferences.clipboardImageFolder,
    fileTree.sourcePath,
    markdownBundleFeatureEnabled,
    notifyExportSaved,
    readCurrentMarkdownForDocument,
    translate
  ]);
  const exportPandocDocument = useCallback((format: NativePandocExportFormat) => {
    if (!exportFeatureEnabled || !pandocFeatureEnabled) return;

    const context = exportContextRef.current;
    if (!context.hasOpenDocument || context.activeImageFile) return;

    saveNativePandocFile({
      documentPath: context.path,
      format,
      markdown: readCurrentMarkdownForDocument(context.content),
      pandocArgs: exportSettings.settings.pandocArgs,
      pandocPath: exportSettings.settings.pandocPath,
      suggestedName: exportDocumentFileName(context.name, format)
    }).then(notifyExportSaved).catch((error: unknown) => {
      if (!isPandocSetupError(error)) {
        showAppToast({
          message: translate("app.pandocExportFailed"),
          status: "error",
          surface: "notice"
        });
        return;
      }

      showNativePandocSetup({
        cancelLabel: translate("app.cancelPandocSetup"),
        installLabel: translate("app.installPandoc"),
        message: translate("app.pandocRequiredMessage"),
        setPathLabel: translate("app.setPandocPath"),
        title: translate("app.pandocRequiredTitle")
      })
        .then(runPandocSetupAction)
        .catch(() => {});
    });
  }, [
    exportFeatureEnabled,
    exportSettings.settings.pandocArgs,
    exportSettings.settings.pandocPath,
    pandocFeatureEnabled,
    notifyExportSaved,
    readCurrentMarkdownForDocument,
    translate
  ]);
  const exportDocxDocument = useCallback(() => exportPandocDocument("docx"), [exportPandocDocument]);
  const exportEpubDocument = useCallback(() => exportPandocDocument("epub"), [exportPandocDocument]);
  const exportLatexDocument = useCallback(() => exportPandocDocument("latex"), [exportPandocDocument]);
  useEffect(() => {
    if (sourceModeAvailable) return;

    setEditorMode("visual");
    setActiveEditorSurface("visual");
  }, [sourceModeAvailable]);
  useEffect(() => {
    if (activeImageFile || !activeTabId || !hasOpenDocument) return;

    const viewState = documentTabViewStatesRef.current.get(activeTabId);
    const restoreFrame = window.requestAnimationFrame(() => {
      if ((editorMode === "visual" || editorMode === "split") && visualScrollRef.current) {
        const pendingScroll = pendingEditorModeScrollRef.current;
        const visualScrollTop = pendingScroll?.tabId === activeTabId && pendingScroll.targetSurface === "visual"
          ? pendingScroll.progress * Math.max(0, visualScrollRef.current.scrollHeight - visualScrollRef.current.clientHeight)
          : viewState?.visualScrollTop ?? 0;
        restoreElementScrollTop(visualScrollRef.current, visualScrollTop);
        saveDocumentTabViewState(activeTabId, { visualScrollTop });
      }

      if ((editorMode === "source" || editorMode === "split") && sourceScrollRef.current) {
        const pendingScroll = pendingEditorModeScrollRef.current;
        const sourceScrollTop = pendingScroll?.tabId === activeTabId && pendingScroll.targetSurface === "source"
          ? pendingScroll.progress * Math.max(0, sourceScrollRef.current.scrollHeight - sourceScrollRef.current.clientHeight)
          : viewState?.sourceScrollTop ?? 0;
        restoreElementScrollTop(sourceScrollRef.current, sourceScrollTop);
        saveDocumentTabViewState(activeTabId, { sourceScrollTop });
      }

      const pendingScroll = pendingEditorModeScrollRef.current;
      if (pendingScroll?.tabId === activeTabId && (
        pendingScroll.targetSurface === editorMode
        || editorMode === "split"
      )) {
        pendingEditorModeScrollRef.current = null;
      }

      const pendingSelection = pendingEditorModeSelectionRef.current;
      const targetSurface = editorMode === "split" ? activeEditorSurface : editorMode;
      if (pendingSelection?.tabId === activeTabId && pendingSelection.targetSurface === targetSurface) {
        const targetEditor = targetSurface === "source"
          ? sourceEditorRef.current
          : mainVisualEditorsRef.current.get(activeTabId) ?? null;
        if (targetEditor) {
          const selection = boundedEditorSelection(pendingSelection.selection, targetEditor.state.doc.length);
          // CodeMirror may measure while its visual surface is hidden; refresh it only after React reveals the target.
          targetEditor.requestMeasure();
          targetEditor.dispatch({ selection, scrollIntoView: true });
          targetEditor.focus();
          if (
            pendingSelection.showLocationCue &&
            editorPreferences.preferences.modeSwitchHighlightEnabled
          ) {
            showCodeMirrorLocationCue(targetEditor, selection.main.head);
          }
          saveDocumentTabViewState(activeTabId, { selection: editorSelectionSnapshot(selection) });
          pendingEditorModeSelectionRef.current = null;
        }
      }

      const pendingWorkspaceSelection = pendingWorkspaceSearchSelectionRef.current;
      if (
        pendingWorkspaceSelection &&
        document.path &&
        sameNativePath(pendingWorkspaceSelection.path, document.path)
      ) {
        const workspaceTargetSurface = largeMarkdownVisualBlocked ? "source" : targetSurface;
        const targetEditor = workspaceTargetSurface === "source"
          ? sourceEditorRef.current
          : mainVisualEditorsRef.current.get(activeTabId) ?? null;
        if (targetEditor) {
          const selection = boundedEditorSelection(
            pendingWorkspaceSelection.selection,
            targetEditor.state.doc.length
          );
          targetEditor.requestMeasure();
          targetEditor.dispatch({ selection, scrollIntoView: true });
          targetEditor.focus();
          showCodeMirrorLocationCue(targetEditor, selection.main.head);
          saveDocumentTabViewState(activeTabId, { selection: editorSelectionSnapshot(selection) });
          pendingWorkspaceSearchSelectionRef.current = null;
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(restoreFrame);
    };
  }, [
    activeImageFile,
    activeEditorSurface,
    activeTabId,
    document.path,
    document.revision,
    editorMode,
    editorPreferences.preferences.modeSwitchHighlightEnabled,
    hasOpenDocument,
    largeMarkdownVisualBlocked,
    saveDocumentTabViewState,
    sourceEditorReadySequence,
    visualEditorReadySequence
  ]);
  const aiAgentContext = useMemo(() => ({
    documentName: titleDocumentName,
    headingCount: outlineItems.length,
    messageCount: aiAgent.messages.length,
    sectionCount: outlineItems.length,
    selectionChars: activeAiSelection?.text.trim().length ?? 0,
    sessionId: activeAiAgentSessionId,
    tableCount: visibleAiAgentOpen ? editor.getTableAnchors().length : 0
  }), [
    activeAiAgentSessionId,
    activeAiSelection,
    aiAgent.messages.length,
    document.content,
    titleDocumentName,
    document.revision,
    editor,
    outlineItems.length,
    visibleAiAgentOpen
  ]);
  const appUpdater = useAutoUpdater(appLanguage.language, updaterFeatureEnabled && appLanguage.ready && !editorPreferences.loading, {
    autoCheck: updaterFeatureEnabled && editorPreferences.preferences.autoUpdateEnabled,
    beforeRestart: saveDirtyMarkdownFiles,
    confirmRestart: confirmCanDiscardCurrentDocument,
    currentVersion: appVersion
  });
  const nativeMenuHandlers = useNativeMenuHandlers({
    checkForUpdates: updaterFeatureEnabled ? appUpdater.checkForUpdates : undefined,
    closeDocument: handleCloseCurrentFile,
    exportDocx: exportFeatureEnabled && pandocFeatureEnabled ? exportDocxDocument : undefined,
    exportEpub: exportFeatureEnabled && pandocFeatureEnabled ? exportEpubDocument : undefined,
    exportHtml: exportFeatureEnabled ? exportHtmlDocument : undefined,
    exportLatex: exportFeatureEnabled && pandocFeatureEnabled ? exportLatexDocument : undefined,
    exportMarkdown: markdownBundleFeatureEnabled ? exportMarkdownDocument : undefined,
    exportPdf: exportFeatureEnabled ? exportPdfDocument : undefined,
    importLocalFiles: handleImportLocalFiles,
    importLocalImages: handleImportLocalImages,
    insertMarkdownImage: handleInsertMarkdownImage,
    insertMarkdownLink: handleInsertMarkdownLink,
    insertMarkdownSnippet: handleInsertMarkdownSnippet,
    insertMarkdownTable: handleInsertMarkdownTable,
    language: appLanguage.language,
    markdownShortcuts: editorPreferences.preferences.markdownShortcuts,
    openDocument: handleOpenMarkdownFile,
    openRecentFile: handleOpenRecentMarkdownFile,
    clearRecentFiles: clearRecentMarkdownFiles,
    openFolder: handleOpenMarkdownFolder,
    openQuickOpen: handleQuickOpenOpen,
    pastePlainText: handlePastePlainText,
    runAiQuickAction: aiFeatureEnabled ? handleAiContextMenuAction : undefined,
    runEditorShortcut: handleRunEditorShortcut,
    saveDocument: handleSaveDocument,
    saveDocumentAs,
    syncNow: runWorkspaceSync,
    toggleAiAgent: aiFeatureEnabled ? handleAiAgentToggle : undefined,
    toggleAiCommand: aiFeatureEnabled ? handleAiCommandToggle : undefined,
    toggleDocumentHistory: handleDocumentHistoryOpen,
    toggleFullscreen: toggleNativeWindowFullscreen,
    toggleMarkdownFiles: handleFileTreeToggle,
    toggleReadOnlyMode: handleReadOnlyModeToggle,
    toggleSourceMode: handleEditorModeToggle
  });

  useNativeMarkdownDrop(handleNativeMarkdownDrop);
  useNativeMenus(nativeMenuHandlers, appLanguage.ready ? appLanguage.language : null, {
    getAiCommandsAvailable: aiFeatureEnabled ? getAiContextMenuAvailable : () => false,
    markdownShortcuts: editorPreferences.preferences.markdownShortcuts,
    recentFiles: recentMarkdownFiles
  });
  const handleSelectTitlebarTab = useCallback((tabId: string) => {
    captureActiveDocumentViewState();
    setDocumentOperationTarget("main");

    const imageTab = imageTabs.find((tab) => tab.id === tabId);
    if (imageTab) {
      setActiveImageFile(imageTab);
      updateActiveAiSelection(null);
      handleAiCommandClose();
      return;
    }

    setActiveImageFile(null);
    updateActiveAiSelection(null);
    handleAiCommandClose();
    selectMarkdownTab(tabId);
  }, [
    captureActiveDocumentViewState,
    handleAiCommandClose,
    imageTabs,
    selectMarkdownTab,
    updateActiveAiSelection
  ]);
  const handleFocusTitlebarTab = useCallback((tabId: string) => {
    const target = sideDocumentGroup?.sideTabId === tabId ? "side" : "main";
    setDocumentOperationTarget(target);
    focusEditorInDocumentPane(target);
  }, [focusEditorInDocumentPane, sideDocumentGroup?.sideTabId]);
  const handleCycleTab = useCallback((direction: -1 | 1) => {
    const tabs = titlebarItems.flatMap((item) => Array.isArray(item)
      ? item.map((tab) => ({ tab, selectId: item[0]!.id }))
      : [{ tab: item, selectId: item.id }]);
    if (tabs.length < 2) return;

    const currentId = focusedSideDocumentTabId ?? activeTitlebarTabId;
    const currentIndex = tabs.findIndex(({ tab }) => tab.id === currentId);
    const nextIndex = currentIndex < 0
      ? direction === 1 ? 0 : tabs.length - 1
      : (currentIndex + direction + tabs.length) % tabs.length;
    const next = tabs[nextIndex]!;
    handleSelectTitlebarTab(next.selectId);
    if (next.tab.displayKind !== "image") handleFocusTitlebarTab(next.tab.id);
  }, [activeTitlebarTabId, focusedSideDocumentTabId, handleFocusTitlebarTab, handleSelectTitlebarTab, titlebarItems]);
  const handleFocusEditor = useCallback(() => {
    if (!activeImageFile) focusEditorInDocumentPane(documentOperationTarget);
  }, [activeImageFile, documentOperationTarget, focusEditorInDocumentPane]);
  const navigationShortcutsAvailable = !quickOpenOpen && (!globalSearchOpen || globalSearchPresentation === "sidebar");
  useApplicationShortcuts({
    closeDocument: handleCloseCurrentFile,
    exportHtml: exportFeatureEnabled ? exportHtmlDocument : undefined,
    exportPdf: exportFeatureEnabled ? exportPdfDocument : undefined,
    focusEditor: navigationShortcutsAvailable ? handleFocusEditor : undefined,
    focusFileSidebar: navigationShortcutsAvailable ? handleFocusFileSidebar : undefined,
    markdownShortcuts: editorPreferences.preferences.markdownShortcuts,
    nextTab: navigationShortcutsAvailable && documentTabsVisible ? () => handleCycleTab(1) : undefined,
    openBlankEditorWindow: windowsSelfDrawnChromeEnabled ? handleOpenBlankEditorWindow : undefined,
    openDocument: handleOpenMarkdownFile,
    openDocumentReplace: handleDocumentReplaceOpen,
    openDocumentSearch: handleDocumentSearchOpen,
    openSettings: handleOpenSettings,
    openWorkspaceSearch: handleGlobalSearchOpen,
    openFolder: handleOpenMarkdownFolder,
    openQuickOpen: handleQuickOpenOpen,
    pastePlainText: handlePastePlainText,
    platform: desktopPlatform,
    previousTab: navigationShortcutsAvailable && documentTabsVisible ? () => handleCycleTab(-1) : undefined,
    saveDocument: handleSaveDocument,
    saveDocumentAs,
    syncNow: runWorkspaceSync,
    toggleAiAgent: aiFeatureEnabled ? handleAiAgentToggle : undefined,
    toggleAiCommand: aiFeatureEnabled ? handleAiCommandToggle : undefined,
    toggleDocumentHistory: handleDocumentHistoryOpen,
    toggleMarkdownFiles: handleFileTreeToggle,
    toggleReadOnlyMode: handleReadOnlyModeToggle,
    toggleSourceMode: handleEditorModeToggle,
    toggleTypewriterMode: handleTypewriterModeToggle,
    toggleVimMode: handleVimModeToggle
  });

  const quickOpenFilePaths = useMemo(
    () => [
      ...documentTabs.flatMap((tab) => tab.path ? [tab.path] : []),
      ...imageTabs.map((tab) => tab.path)
    ],
    [documentTabs, imageTabs]
  );

  useEffect(() => {
    const handlePreviewAction = (event: Event) => {
      const detail = (event as CustomEvent<Partial<AiEditorPreviewActionDetail>>).detail;
      const action = detail?.action;
      debug(() => ["[markra-ai-preview] app received action event", detail]);

      if (action === "apply") {
        handleApplyAiResult(detail.result, detail.previewId);
        return;
      }

      if (action === "append") {
        handleApplyAiResult(detail.result, detail.previewId, "append");
        return;
      }

      if (action === "copy") {
        handleCopyAiResult(detail.result);
        return;
      }

      if (action === "reject") {
        handleRejectAiResult(detail.result, detail.previewId);
      }
    };

    window.addEventListener(AI_EDITOR_PREVIEW_ACTION_EVENT, handlePreviewAction);
    return () => {
      window.removeEventListener(AI_EDITOR_PREVIEW_ACTION_EVENT, handlePreviewAction);
    };
  }, [handleApplyAiResult, handleCopyAiResult, handleRejectAiResult]);

  useEffect(() => {
    const handlePreviewApplied = (event: Event) => {
      const detail = (event as CustomEvent<Partial<AiEditorPreviewAppliedDetail>>).detail;
      const result = detail?.result;
      if (!result || (result.type !== "insert" && result.type !== "replace")) return;

      const actionKey = aiPreviewActionKey(result, detail?.previewId);
      if (!appliedAiPreviewKeysRef.current.has(actionKey)) return;

      debug(() => ["[markra-ai-preview] app observed preview applied", {
        actionKey,
        pendingPreviewCount: detail?.previews?.length ?? 0,
        previewId: detail?.previewId,
        resultSignature: aiResultSignature(result)
      }]);
      editor.confirmAiResultApplied(result, { previewId: detail?.previewId });
      const remainingPreviews = editor.listAiPreviews();
      updateAiResults(remainingPreviews);
      if (remainingPreviews.length === 0) {
        editor.clearAiSelection();
        handleAiCommandClose();
      }
    };

    window.addEventListener(AI_EDITOR_PREVIEW_APPLIED_EVENT, handlePreviewApplied);
    return () => {
      window.removeEventListener(AI_EDITOR_PREVIEW_APPLIED_EVENT, handlePreviewApplied);
    };
  }, [editor, handleAiCommandClose, updateAiResults]);

  useEffect(() => {
    const handlePreviewRestore = (event: Event) => {
      const detail = (event as CustomEvent<Partial<AiEditorPreviewRestoreDetail>>).detail;
      const result = detail?.result;
      if (!result || (result.type !== "insert" && result.type !== "replace")) return;

      debug(() => ["[markra-ai-preview] app observed preview restore", {
        pendingPreviewCount: detail?.previews?.length ?? 0,
        previewId: detail?.previewId,
        resultSignature: aiResultSignature(result)
      }]);
      appliedAiPreviewKeysRef.current.delete(aiPreviewActionKey(result, detail?.previewId));
      updateAiResults(editor.listAiPreviews());
      restoreAiCommand({ reopen: false });
    };

    window.addEventListener(AI_EDITOR_PREVIEW_RESTORE_EVENT, handlePreviewRestore);
    return () => {
      window.removeEventListener(AI_EDITOR_PREVIEW_RESTORE_EVENT, handlePreviewRestore);
    };
  }, [editor, restoreAiCommand, updateAiResults]);

  const handleOpenTitlebarTabToSide = useCallback((tabId: string, primaryTabId = activeTabId ?? undefined) => {
    if (!primaryTabId || tabId === primaryTabId) return;
    const tab = documentTabs.find((candidate) => candidate.id === tabId);
    const primaryTab = documentTabs.find((candidate) => candidate.id === primaryTabId);
    if (!tab?.path || !primaryTab?.path) return;

    captureActiveDocumentViewState();
    setActiveImageFile(null);
    updateActiveAiSelection(null);
    handleAiCommandClose();
    if (splitMode) {
      setEditorMode("visual");
      setActiveEditorSurface("visual");
    }
    if (primaryTabId !== activeTabId) selectMarkdownTab(primaryTabId);
    openSideDocumentGroup({
      primaryFilePath: primaryTab.path,
      primaryTabId,
      sideFilePath: tab.path,
      sideTabId: tabId
    });
  }, [
    activeTabId,
    captureActiveDocumentViewState,
    documentTabs,
    handleAiCommandClose,
    openSideDocumentGroup,
    selectMarkdownTab,
    splitMode,
    updateActiveAiSelection
  ]);
  const handleCancelTitlebarSideBySide = useCallback((tabId: string) => {
    if (!sideDocumentGroup) return;
    if (sideDocumentGroup.primaryTabId !== tabId && sideDocumentGroup.sideTabId !== tabId) return;

    clearSideDocumentGroup();
  }, [clearSideDocumentGroup, sideDocumentGroup]);
  const draggedMarkdownTabIdFromEvent = useCallback((event: ReactDragEvent<HTMLElement>) => {
    return event.dataTransfer.getData(markdownTabDragDataType);
  }, []);
  const canDropMarkdownTabOnEditor = useCallback((tabId: string) => {
    if (!editorPreferences.preferences.showDocumentTabs || activeImageFile || !hasOpenDocument || !activeTabId) return false;
    if (!tabId || tabId === activeTabId || tabId === sideDocumentGroup?.sideTabId) return false;

    const draggedTab = documentTabs.find((tab) => tab.id === tabId);
    const activeTab = documentTabs.find((tab) => tab.id === activeTabId);
    return Boolean(draggedTab?.path && activeTab?.path);
  }, [
    activeImageFile,
    activeTabId,
    documentTabs,
    editorPreferences.preferences.showDocumentTabs,
    hasOpenDocument,
    sideDocumentGroup?.sideTabId
  ]);
  const handleEditorContentDragOver = useCallback((event: ReactDragEvent<HTMLDivElement>) => {
    const draggedTabId = draggedMarkdownTabIdFromEvent(event);
    if (!canDropMarkdownTabOnEditor(draggedTabId)) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setEditorTabDropTargetActive(true);
  }, [canDropMarkdownTabOnEditor, draggedMarkdownTabIdFromEvent]);
  const handleEditorContentDragLeave = useCallback(() => {
    setEditorTabDropTargetActive(false);
  }, []);
  const handleEditorContentDrop = useCallback((event: ReactDragEvent<HTMLDivElement>) => {
    const draggedTabId = draggedMarkdownTabIdFromEvent(event);
    if (!canDropMarkdownTabOnEditor(draggedTabId)) {
      setEditorTabDropTargetActive(false);
      return;
    }

    event.preventDefault();
    setEditorTabDropTargetActive(false);
    handleOpenTitlebarTabToSide(draggedTabId);
  }, [
    canDropMarkdownTabOnEditor,
    draggedMarkdownTabIdFromEvent,
    handleOpenTitlebarTabToSide
  ]);
  const handleSideDocumentChange = useCallback((content: string) => {
    if (!sideDocumentGroup || readOnlyMode) return;

    handleMarkdownTabChange(sideDocumentGroup.sideTabId, content);
  }, [handleMarkdownTabChange, readOnlyMode, sideDocumentGroup]);

  const handleCloseTitlebarTab = useCallback(async (tabId: string) => {
    captureActiveDocumentViewState();

    const imageTab = imageTabs.find((tab) => tab.id === tabId);
    if (imageTab) {
      const closingActiveImage = activeImageFile ? imageDocumentTabId(activeImageFile.path) === tabId : false;
      setImageTabs((currentTabs) => currentTabs.filter((tab) => tab.id !== tabId));
      if (closingActiveImage) setActiveImageFile(null);
      updateActiveAiSelection(null);
      handleAiCommandClose();
      closeWindowAfterLastTab(tabId);
      return true;
    }

    const closed = await closeMarkdownTab(tabId);
    if (!closed) return false;

    if (sideDocumentGroup?.primaryTabId === tabId || sideDocumentGroup?.sideTabId === tabId) {
      clearSideDocumentGroup();
    }
    updateActiveAiSelection(null);
    handleAiCommandClose();
    closeWindowAfterLastTab(tabId);
    return true;
  }, [
    activeImageFile,
    captureActiveDocumentViewState,
    clearSideDocumentGroup,
    closeMarkdownTab,
    closeWindowAfterLastTab,
    handleAiCommandClose,
    imageTabs,
    sideDocumentGroup,
    updateActiveAiSelection
  ]);

  const handleRenameTitlebarTab = useCallback(async (tab: MarkdownTabsBarDocumentItem, fileName: string) => {
    const file = documentTabAsFolderFile(tab);
    if (!file) return;

    try {
      const renamedFile = await renameMarkdownTreeFile(file, fileName);
      if (renamedFile) applyRenamedTreeFile(file.path, renamedFile);
    } catch (error) {
      showAppToast({
        message: nativeFileOperationFailureMessage(translate("app.markdownFileRenameFailed"), error),
        status: "error"
      });
    }
  }, [applyRenamedTreeFile, renameMarkdownTreeFile, translate]);

  const titlebarDocumentTabs = documentTabsVisible ? (
    <MarkdownTabsBar
      activeTabId={activeTitlebarTabId}
      focusedTabId={focusedSideDocumentTabId ?? activeTitlebarTabId}
      items={titlebarItems}
      language={appLanguage.language}
      nativeDragRegionEnabled={nativeWindowChromeEnabled}
      placement="titlebar"
      onCancelSideBySide={handleCancelTitlebarSideBySide}
      onCloseTab={handleCloseTitlebarTab}
      onFocusTab={handleFocusTitlebarTab}
      onNewTab={() => {
        captureActiveDocumentViewState();
        setActiveImageFile(null);
        createBlankDocument().catch(() => {});
      }}
      onOpenTabToSide={handleOpenTitlebarTabToSide}
      onRevealTabInFileTree={handleRevealPathInFileTree}
      onRenameTab={handleRenameTitlebarTab}
      onSelectTab={handleSelectTitlebarTab}
      rootPath={fileTree.workspacePath}
    />
  ) : null;
  const appTitlebarActions = useMemo(
    () => {
      const availableActions = aiFeatureEnabled
        ? editorPreferences.preferences.titlebarActions
        : editorPreferences.preferences.titlebarActions.filter((action) => action.id !== "aiAgent");

      if (!viewModeChrome.titlebarActions) {
        return editorPreferences.preferences.viewMode === "immersive" && viewModeChrome.viewModeToggle
          ? availableActions.filter((action) => action.id === "viewMode")
          : [];
      }

      return viewModeChrome.viewModeToggle
        ? availableActions
        : availableActions.filter((action) => action.id !== "viewMode");
    },
    [
      aiFeatureEnabled,
      editorPreferences.preferences.viewMode,
      editorPreferences.preferences.titlebarActions,
      viewModeChrome.titlebarActions,
      viewModeChrome.viewModeToggle
    ]
  );
  const mainVisualEditorTabs = documentTabs.filter((tab) => tab.open);
  const pendingSourceSelection = pendingEditorModeSelectionRef.current;
  const activeSourceInitialSelection = pendingSourceSelection?.tabId === activeTabId
    && pendingSourceSelection.targetSurface === "source"
    ? pendingSourceSelection.selection
    : activeTabId
      ? documentTabViewStatesRef.current.get(activeTabId)?.selection
      : undefined;
  const mainVisualEditors = (
    <>
      {mainVisualEditorTabs.map((tab) => {
        const tabActive = tab.id === activeTabId;
        const tabVisualBlocked = tabActive
          ? visualBlocked
          : shouldBlockLargeMarkdownVisual(tab.content, { sizeBytes: tab.sizeBytes });
        if (tabVisualBlocked) {
          if (!tabActive || sourceMode) return null;

          return (
            <LargeMarkdownNotice
              key={`${tab.id}:large-visual-notice`}
              language={appLanguage.language}
              onOpenSourceMode={handleEditorModeToggle}
            />
          );
        }

        const visualHidden = !tabActive || sourceMode;

        return (
          <div
            key={tab.id}
            aria-hidden={visualHidden ? "true" : undefined}
            className="h-full min-h-0 overflow-hidden"
            hidden={visualHidden}
          >
            <MarkdownPaper
              autoFocus={
                tabActive &&
                !sourceMode &&
                (splitMode ? activeEditorSurface === "visual" : shouldFocusEditorOnReady(tab.content))
              }
              bottomOverlayInset={
                tabActive && !sourceMode
                  ? editorBottomOverlayInset(
                      aiCommandVisible && (!splitMode || activeEditorSurface === "visual"),
                      aiCommandOverlayInset
                    )
                  : 0
              }
              bodyFontSize={editorPreferences.preferences.bodyFontSize}
              contentWidth={activeEditorContentWidth}
              contentWidthPx={activeEditorContentWidthPx}
              documentKey={tab.id}
              documentPath={tab.path}
              editorFontFamily={editorPreferences.preferences.editorFontFamily}
              editorTheme={appTheme.editorTheme}
              extendedSyntax={editorPreferences.preferences.extendedSyntax}
              initialContent={tab.content}
              language={appLanguage.language}
              lineHeight={editorPreferences.preferences.lineHeight}
              markdownShortcuts={editorPreferences.preferences.markdownShortcuts}
              paragraphSpacingPx={editorPreferences.preferences.paragraphSpacingPx}
              onActiveOutlineIndexChange={tabActive ? handleActiveOutlineIndexChange : undefined}
              onEditorReady={(readyEditor, disposedEditor) =>
                handleMainVisualEditorReady(tab.id, readyEditor, disposedEditor)
              }
              onMarkdownChange={(content) => handleVisualMarkdownTabChange(
                tab.id,
                content,
                { documentRevision: tab.revision }
              )}
              onContentWidthChange={editorWidthResizerVisible ? handleEditorContentWidthChange : undefined}
              onContentWidthResizeEnd={editorWidthResizerVisible ? handleEditorContentWidthResizeEnd : undefined}
              onSaveClipboardAttachment={handleSaveClipboardAttachment}
              onSaveClipboardImage={handleSaveClipboardImage}
              onSaveRemoteClipboardImage={handleSaveRemoteClipboardImage}
              openLocalAttachment={(src) => handleOpenLocalAttachment(src, tab.path)}
              openExternalUrl={handleOpenEditorLink}
              readOnly={readOnlyMode}
              onTextSelectionChange={tabActive ? handleTextSelectionChange : undefined}
              resolveImageSrc={createMarkdownImageSrcResolver(tab.path)}
              revision={tab.revision}
              onScroll={tabActive ? handleVisualPaneScroll : undefined}
              scrollRef={tabActive ? visualScrollRef : undefined}
              hideHeadingMarkersOnFocus={editorPreferences.preferences.hideHeadingMarkersOnFocus}
              showCodeBlockLineNumbers={editorPreferences.preferences.showCodeBlockLineNumbers}
              spellcheckEnabled={spellcheckFeatureEnabled && editorPreferences.preferences.spellcheckEnabled}
              spellcheckIgnoredWords={editorPreferences.preferences.spellcheckIgnoredWords}
              spellchecker={appSpellchecker}
              tableColumnWidthMode={editorPreferences.preferences.tableColumnWidthMode}
              onAddSpellcheckIgnoredWord={handleAddSpellcheckIgnoredWord}
              topInset="titlebar"
              typewriterModeEnabled={editorPreferences.preferences.typewriterModeEnabled}
              vimModeEnabled={editorPreferences.preferences.vimModeEnabled}
              workspaceFiles={fileTreeFiles}
              wrapCodeBlocks={editorPreferences.preferences.wrapCodeBlocks}
            />
          </div>
        );
      })}
    </>
  );
  const aiAgentPanel = visibleAiAgentOpen ? (
    <Suspense fallback={null}>
      <AiAgentPanel
        activeSessionId={activeAiAgentSessionId}
        acpAgentEnabled={acpAgentSettings.configured}
        acpAgentName={acpAgentSettings.displayName}
        acpModels={aiAgent.acpModels}
        availableModels={aiSettings.availableTextModels}
        context={aiAgentContext}
        documentAvailable={hasOpenDocument && !activeImageFile}
        attachmentError={aiAgent.attachmentError}
        draft={aiAgent.draft}
        draftAttachments={aiAgent.draftAttachments}
        focusRequestId={aiAgentFocusRequestId}
        language={appLanguage.language}
        messages={aiAgent.messages}
        modelName={aiAgentModelName}
        open={visibleAiAgentOpen}
        pendingAcpPermission={aiAgent.pendingAcpPermission}
        providerName={aiAgentProviderName}
        sessions={aiAgentSessions.sessions}
        selectedAcpModelId={aiAgent.selectedAcpModelId}
        selectedModelId={aiSettings.agentModelId}
        selectedProviderId={aiSettings.agentProviderId}
        status={aiAgent.status}
        thinkingEnabled={aiAgent.thinkingEnabled}
        webSearchAvailable={webSearchAvailable}
        webSearchEnabled={aiAgent.webSearchEnabled}
        visionAvailable={acpAgentSettings.configured || selectedAiAgentModel?.capabilities.includes("vision") === true}
        workspaceAvailable={Boolean(fileTree.sourcePath)}
        workspacePlanApplyError={aiAgent.workspacePlanApplyError}
        workspacePlanApplyStatus={aiAgent.workspacePlanApplyStatus}
        workspacePlanEvents={aiAgent.workspacePlanEvents}
        maxWidth={aiAgentPanelMaxWidth}
        minWidth={aiAgentPanelMinWidth}
        width={aiAgentPanelWidth}
        onArchiveSession={(sessionId, archived) => {
          handleArchiveAiAgentSession(sessionId, archived).catch(() => {});
        }}
        onApplyWorkspacePlan={() => {
          aiAgent.applyWorkspacePlan().catch(() => {});
        }}
        onAddAttachments={(files) => {
          aiAgent.addAttachments(files).catch(() => {});
        }}
        onClose={closeAiAgentPanel}
        onComposerFocus={handleAiAgentComposerFocus}
        onCreateSession={handleCreateAiAgentSession}
        onDeleteSession={(sessionId) => {
          handleDeleteAiAgentSession(sessionId).catch(() => {});
        }}
        onDisableThinking={() => aiAgent.setSessionThinkingEnabled(false)}
        onDraftChange={aiAgent.setDraft}
        onInterrupt={aiAgent.interrupt}
        onRenameSession={(sessionId, title) => {
          handleRenameAiAgentSession(sessionId, title).catch(() => {});
        }}
        onRemoveAttachment={aiAgent.removeAttachment}
        onResize={setAiAgentPanelWidth}
        onResizeEnd={endAiAgentPanelResize}
        onResizeStart={startAiAgentPanelResize}
        onRetryMessage={aiAgent.retryMessage}
        onResolveAcpPermission={aiAgent.resolveAcpPermission}
        onSelectAcpModel={aiAgent.selectAcpModel}
        onSelectSession={handleSelectAiAgentSession}
        onSelectModel={aiSettings.selectAgentModel}
        onSubmit={aiAgent.submit}
        onSubmitEditedMessage={aiAgent.submitEditedMessage}
        onToggleThinking={() => aiAgent.setThinkingEnabled((enabled) => !enabled)}
        onToggleWebSearch={() => aiAgent.setWebSearchEnabled((enabled) => !enabled)}
      />
    </Suspense>
  ) : null;
  const workspaceOperationEvents = useMemo(
    () => workspaceOperationEventsFromPlanEvents(aiAgent.workspacePlanEvents),
    [aiAgent.workspacePlanEvents]
  );
  const workspaceOperationRevealPaths = useMemo(
    () => (
      aiFeatureEnabled && editorPreferences.preferences.aiWorkspaceAnimationEnabled
        ? revealPathsForWorkspaceOperation(workspaceOperationEvents, aiAgent.workspacePlanApplyStatus)
        : []
    ),
    [
      aiAgent.workspacePlanApplyStatus,
      aiFeatureEnabled,
      editorPreferences.preferences.aiWorkspaceAnimationEnabled,
      workspaceOperationEvents
    ]
  );
  const workspaceOperationOverlay = aiFeatureEnabled ? (
    <WorkspaceOperationOverlay
      enabled={editorPreferences.preferences.aiWorkspaceAnimationEnabled}
      events={workspaceOperationEvents}
      status={aiAgent.workspacePlanApplyStatus}
    />
  ) : null;

  return (
    <>
      <AppToaster language={appLanguage.language} />
      <main className="app-shell group/app relative grid h-full w-full grid-rows-[minmax(0,1fr)] overflow-hidden overscroll-none bg-(--bg-primary) text-(--text-primary)">
        <NativeTitleBar
          aiAgentOpen={visibleAiAgentOpen}
          aiAgentResizing={aiAgentPanelResizing}
          aiAgentWidth={aiAgentPanelWidth}
          compactLayout={compactViewport}
          dirty={!activeImageFile && hasOpenDocument && document.dirty}
          documentKind={titleDocumentKind}
          documentName={titleDocumentName}
          language={appLanguage.language}
          markdownFilesButtonVisible={viewModeChrome.fileTreeButton && viewModeChrome.fileTree && fileTreeContentVisible}
          markdownFilesOpen={visibleFileTreeOpen}
          markdownFilesResizing={fileTreeResizing}
          markdownFilesWidth={fileTreeWidth}
          menuHandlers={nativeMenuHandlers}
          syncNowShortcut={editorPreferences.preferences.markdownShortcuts.syncNow}
          nativeWindowChrome={nativeWindowChromeEnabled}
          openMarkdownButtonVisible={viewModeChrome.openButton}
          quickCreateMarkdownFileVisible={viewModeChrome.quickCreateButton && !visibleFileTreeOpen}
          historyDisabled={!documentHistoryAvailable}
          saveDisabled={!hasOpenDocument || Boolean(activeImageFile)}
          splitMode={splitMode}
          sourceMode={sourceMode}
          sourceModeDisabled={!sourceModeAvailable}
          theme={appTheme.resolvedTheme}
          titlebarActions={appTitlebarActions}
          titleContent={titlebarDocumentTabs}
          viewMode={editorPreferences.preferences.viewMode}
          onSelectViewMode={handleViewModeSelect}
          onCreateMarkdownFile={handleQuickCreateMarkdownTreeFile}
          onExitApp={handleExitApp}
          onOpenBlankEditorWindow={windowsSelfDrawnChromeEnabled ? handleOpenBlankEditorWindow : undefined}
          onOpenMarkdown={handleOpenMarkdownFile}
          onOpenMarkdownFolder={handleOpenMarkdownFolder}
          onOpenSettings={handleOpenSettings}
          onSaveMarkdown={handleSaveDocument}
          onSelectEditorMode={handleEditorModeSelect}
          onShowDocumentHistory={handleDocumentHistoryOpen}
          onShowAbout={handleShowAbout}
          onTitlebarActionsChange={handleTitlebarActionsChange}
          onToggleAiAgent={handleAiAgentToggle}
          onToggleMarkdownFiles={handleFileTreeToggle}
          onToggleSplitMode={handleEditorSplitToggle}
          onToggleSourceMode={handleEditorModeToggle}
          onToggleTheme={appTheme.toggleTheme}
          onToggleWindowMaximized={toggleNativeWindowMaximized}
          workspaceName={fileTree.sourcePath ? fileTreeRootName : undefined}
        />

        {documentHistoryOpen && document.path ? (
          <DocumentHistoryDialog
            documentPath={document.path}
            language={appLanguage.language}
            onClose={() => setDocumentHistoryOpen(false)}
            onRestore={handleDocumentHistoryRestore}
            refreshKey={documentHistoryRefreshKey}
            rightInsetPx={visibleAiAgentOpen ? aiAgentPanelWidth : 0}
            windowsSelfDrawnChrome={windowsSelfDrawnChromeEnabled}
          />
        ) : null}

        {assetCleanup.dialogOpen ? (
          <AssetCleanupDialog
            error={assetCleanup.error}
            index={assetCleanup.index}
            key={assetCleanup.revision}
            language={appLanguage.language}
            loading={assetCleanup.loading}
            trashing={assetCleanup.trashing}
            onClose={assetCleanup.closeDialog}
            onRefresh={assetCleanup.refresh}
            onTrash={assetCleanup.trashAssets}
          />
        ) : null}

        <span className="screen-reader-title sr-only">{titleDocumentName}</span>

        <WorkspaceLayout
          aiAgentPanel={aiAgentPanel}
          compactFileTreeOverlay={compactViewport}
          documentSearchAvailable={documentSearchAvailable}
          documentSearchOpen={documentSearchOpen}
          editorAgentLayoutClassName={editorAgentLayoutClassName}
          editorAgentLayoutStyle={{ gridTemplateColumns: `minmax(0,1fr) ${aiAgentInset}` }}
          editorDropTargetActive={editorTabDropTargetActive}
          fileTree={{
            activeOutlineIndex: sideOutlineItems ? sideOutlineIndex : activeDocumentOutlineIndex,
            autoRevealActiveFile: editorPreferences.preferences.autoRevealActiveFile,
            currentPath: currentFileTreePath,
            customTemplates: markdownTemplates,
            documentLinksOpen,
            documentLinksVisible,
            fileListVisible: viewModeChrome.fileList,
            fileTreeAssetsVisible,
            fileTreeSort,
            files: fileTreeFiles,
            focusRequestId: fileTreeFocusRequest,
            folderOpen: Boolean(fileTree.sourcePath),
            language: appLanguage.language,
            linkIndex: workspaceLinkIndex.index,
            linkIndexLoading: workspaceLinkIndex.loading,
            maxWidth: compactViewport
              ? Math.max(fileTreeMinWidth, viewportWidth - 48)
              : fileTreeMaxWidth,
            minWidth: compactViewport
              ? Math.min(fileTreeMinWidth, Math.max(0, viewportWidth - 48))
              : fileTreeMinWidth,
            open: visibleFileTreeOpen,
            operationRevealPaths: workspaceOperationRevealPaths,
            outlineItems: sideOutlineItems ?? outlineItems,
            outlineVisible: viewModeChrome.outline,
            recentFolders: recentMarkdownFolders,
            recentFoldersOpen: recentMarkdownFoldersOpen,
            recentFoldersVisible: viewModeChrome.recentFolders,
            revealPathRequest: fileTreeRevealPathRequest,
            resizing: fileTreeResizing,
            rootPath: fileTree.sourcePath,
            rootName: fileTreeRootName,
            sidebarLayoutMode,
            updateAvailable: Boolean(appUpdater.availableUpdate),
            width: compactViewport
              ? Math.min(fileTreeWidth, Math.max(0, viewportWidth - 48))
              : fileTreeWidth,
            workspaceSearchOpen: globalSearchOpen && globalSearchPresentation === "sidebar",
            workspaceSearchPanel: globalSearchOpen
              && globalSearchPresentation === "sidebar"
              && visibleFileTreeOpen ? (
                <GlobalSearchPanel
                  caseSensitive={globalSearchCaseSensitive}
                  language={appLanguage.language}
                  loading={globalSearchLoading}
                  placement="sidebar"
                  query={globalSearchQuery}
                  recentQueries={globalSearchRecentQueries}
                  results={globalSearchResponse.results}
                  searchedFileCount={globalSearchResponse.searchedFileCount}
                  truncated={globalSearchResponse.truncated}
                  unreadableFileCount={globalSearchResponse.unreadableFileCount}
                  onCaseSensitiveChange={handleGlobalSearchCaseSensitiveChange}
                  onClose={handleGlobalSearchClose}
                  onOpenFile={handleGlobalSearchFileOpen}
                  onOpenResult={handleGlobalSearchResultOpen}
                  onQueryChange={handleGlobalSearchQueryChange}
                  onRecentQuerySelect={handleGlobalSearchRecentQuerySelect}
                />
              ) : null,
            onCleanUnusedImages: assetCleanupAvailable ? assetCleanup.openDialog : undefined,
            onCreateFile: handleCreateMarkdownTreeFile,
            onCreateFolder: handleCreateMarkdownTreeFolder,
            onDeleteFile: handleDeleteMarkdownTreeFile,
            onDocumentLinksOpenChange: handleDocumentLinksOpenChange,
            onFileTreeAssetsVisibleChange: setFileTreeAssetsVisible,
            onFileTreeSortChange: setFileTreeSort,
            onInsertImageAsset: handleInsertFileTreeImageAsset,
            onMoveFile: handleMoveMarkdownTreeFile,
            onOpenContainingFolder: handleOpenContainingFolder,
            onOpenFile: handleOpenTreeFileAndFocus,
            onOpenFileToSide: editorPreferences.preferences.showDocumentTabs
              ? handleOpenTreeFileToSide
              : undefined,
            onOpenFolder: handleOpenMarkdownFolder,
            onOpenRecentFolder: handleOpenRecentMarkdownFolder,
            onOpenSettings: handleOpenSettings,
            onInstallAvailableUpdate: appUpdater.installAvailableUpdate,
            onRecentFoldersOpenChange: setRecentMarkdownFoldersOpen,
            onRemoveRecentFolder: removeRecentFolder,
            onRenameFile: handleRenameMarkdownTreeFile,
            onResize: compactViewport ? undefined : resizeFileTree,
            onResizeEnd: compactViewport ? undefined : endFileTreeResize,
            onResizeStart: compactViewport ? undefined : startFileTreeResize,
            onSaveFileAsTemplate: handleSaveMarkdownFileAsTemplate,
            onSelectOutlineItem: handleSelectOutlineItem,
            onToggleMarkdownFiles: handleFileTreeToggle,
            onWorkspaceSearchOpen: handleSidebarWorkspaceSearchOpen,
            platform: windowsSelfDrawnChromeEnabled ? "windows" : desktopPlatform
          }}
          windowsSelfDrawnChrome={windowsSelfDrawnChromeEnabled}
          workspaceOperationOverlay={workspaceOperationOverlay}
          workspaceLayoutClassName={workspaceLayoutClassName}
          workspaceLayoutStyle={visibleWorkspaceLayoutStyle}
          onEditorContentDragLeave={handleEditorContentDragLeave}
          onEditorContentDragOver={handleEditorContentDragOver}
          onEditorContentDrop={handleEditorContentDrop}
        >
              {globalSearchOpen && (
                globalSearchPresentation === "dialog" || !visibleFileTreeOpen
              ) ? (
                <GlobalSearchPanel
                  caseSensitive={globalSearchCaseSensitive}
                  language={appLanguage.language}
                  loading={globalSearchLoading}
                  query={globalSearchQuery}
                  recentQueries={globalSearchRecentQueries}
                  results={globalSearchResponse.results}
                  searchedFileCount={globalSearchResponse.searchedFileCount}
                  truncated={globalSearchResponse.truncated}
                  unreadableFileCount={globalSearchResponse.unreadableFileCount}
                  onCaseSensitiveChange={handleGlobalSearchCaseSensitiveChange}
                  onClose={handleGlobalSearchClose}
                  onOpenFile={handleGlobalSearchFileOpen}
                  onOpenResult={handleGlobalSearchResultOpen}
                  onQueryChange={handleGlobalSearchQueryChange}
                  onRecentQuerySelect={handleGlobalSearchRecentQuerySelect}
                />
              ) : null}
              {quickOpenOpen ? (
                <QuickOpenPanel
                  currentPath={currentFileTreePath}
                  files={fileTreeFiles}
                  language={appLanguage.language}
                  openFilePaths={quickOpenFilePaths}
                  onClose={handleQuickOpenClose}
                  onOpenFile={handleQuickOpenFileOpen}
                />
              ) : null}
              {documentSearchOpen && documentSearchAvailable ? (
                <DocumentSearchBar
                  activeIndex={normalizedDocumentSearchActiveIndex}
                  caseSensitive={documentSearchCaseSensitive}
                  language={appLanguage.language}
                  matchCount={documentSearchMatchCount}
                  query={documentSearchQuery}
                  readOnly={readOnlyMode}
                  replaceOpen={documentSearchReplaceOpen}
                  replacement={documentSearchReplacement}
                  onCaseSensitiveChange={handleDocumentSearchCaseSensitiveChange}
                  onClose={handleDocumentSearchClose}
                  onNext={handleDocumentSearchNext}
                  onPrevious={handleDocumentSearchPrevious}
                  onQueryChange={handleDocumentSearchQueryChange}
                  onReplace={handleDocumentReplace}
                  onReplaceAll={handleDocumentReplaceAll}
                  onReplaceOpenChange={setDocumentSearchReplaceOpen}
                  onReplacementChange={setDocumentSearchReplacement}
                />
              ) : null}
              {activeImageFile ? (
                <ImagePreview
                  alt={activeImageFile.name}
                  language={appLanguage.language}
                  src={imagePreviewSrc}
                />
              ) : hasOpenDocument ? (
                <div
                  className={
                    sideDocumentOpen
                      ? "editor-side-by-side-surface grid h-full min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] divide-y divide-(--border-default) min-[960px]:grid-cols-[minmax(0,var(--side-document-main-pane))_8px_minmax(0,var(--side-document-secondary-pane))] min-[960px]:grid-rows-[minmax(0,1fr)] min-[960px]:divide-y-0"
                      : "relative h-full min-h-0"
                  }
                  ref={sideDocumentOpen ? sideDocumentSurfaceRef : undefined}
                  style={sideDocumentOpen ? sideDocumentSurfaceStyle : undefined}
                >
                  <div
                    className="relative grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] overflow-hidden"
                    ref={mainDocumentPaneRef}
                    onFocusCapture={handleMainDocumentPaneFocus}
                  >
                    {splitMode ? (
                    <div
                      className="editor-split-surface grid h-full min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] divide-y divide-(--border-default) min-[900px]:grid-cols-[minmax(0,var(--split-visual-pane))_8px_minmax(0,var(--split-source-pane))] min-[900px]:grid-rows-[minmax(0,1fr)] min-[900px]:divide-y-0"
                      ref={splitSurfaceRef}
                      style={splitSurfaceStyle}
                    >
                      <div className="min-h-0 overflow-hidden" onFocusCapture={handleVisualPaneFocus}>
                        {mainVisualEditors}
                      </div>
                      <div
                        className="group/split-resizer relative z-20 hidden cursor-col-resize touch-none outline-none min-[900px]:block"
                        role="separator"
                        tabIndex={0}
                        aria-label={translate("app.resizeSplitPanes")}
                        aria-orientation="vertical"
                        aria-valuemin={splitVisualPanePercentMin}
                        aria-valuemax={splitVisualPanePercentMax}
                        aria-valuenow={resolvedSplitVisualPanePercent}
                        onKeyDown={handleSplitPaneResizeKeyDown}
                        onPointerDown={handleSplitPaneResizePointerDown}
                      >
                        <span className="pointer-events-none absolute top-10 bottom-5 left-1/2 w-px -translate-x-1/2 bg-(--border-default) transition-colors duration-150 ease-out group-hover/split-resizer:bg-(--accent) group-focus/split-resizer:bg-(--accent)" />
                      </div>
                      <div className="min-h-0 overflow-hidden" onFocusCapture={handleSourcePaneFocus}>
                        <LazyMarkdownSourceEditor
                          key={activeTabId ?? "untitled:0"}
                          autoFocus={activeEditorSurface === "source"}
                          bottomOverlayInset={editorBottomOverlayInset(
                            aiCommandVisible && activeEditorSurface === "source",
                            aiCommandOverlayInset
                          )}
                          bodyFontSize={editorPreferences.preferences.bodyFontSize}
                          content={document.content}
                          contentWidth={activeEditorContentWidth}
                          contentWidthPx={activeEditorContentWidthPx}
                          editorFontFamily={editorPreferences.preferences.editorFontFamily}
                          extendedSyntax={editorPreferences.preferences.extendedSyntax}
                          initialSelection={activeSourceInitialSelection}
                          language={appLanguage.language}
                          lineHeight={editorPreferences.preferences.lineHeight}
                          markdownShortcuts={editorPreferences.preferences.markdownShortcuts}
                          onChange={(content) => handleSourceMarkdownTabChange(
                            activeTabId ?? "untitled:0",
                            content,
                            {
                              documentRevision: document.revision
                            }
                          )}
                          onContentWidthChange={editorWidthResizerVisible ? handleEditorContentWidthChange : undefined}
                          onContentWidthResizeEnd={editorWidthResizerVisible ? handleEditorContentWidthResizeEnd : undefined}
                          onEditorReady={handleSourceEditorReady}
                          onScroll={handleSourcePaneScroll}
                          onSelectionTextChange={updateSelectedWordCount}
                          readOnly={readOnlyMode}
                          searchActiveIndex={normalizedDocumentSearchActiveIndex}
                          searchMatches={visibleSourceDocumentSearchMatches}
                          showLineNumbers={editorPreferences.preferences.showLineNumbers}
                          scrollRef={sourceScrollRef}
                          topInset="titlebar"
                          typewriterModeEnabled={editorPreferences.preferences.typewriterModeEnabled}
                          vimModeEnabled={editorPreferences.preferences.vimModeEnabled}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-full min-h-0 overflow-hidden">
                      {mainVisualEditors}
                      {sourceMode ? (
                        <LazyMarkdownSourceEditor
                          key={activeTabId ?? "untitled:0"}
                          autoFocus
                          bottomOverlayInset={editorBottomOverlayInset(aiCommandVisible, aiCommandOverlayInset)}
                          bodyFontSize={editorPreferences.preferences.bodyFontSize}
                          content={document.content}
                          contentWidth={activeEditorContentWidth}
                          contentWidthPx={activeEditorContentWidthPx}
                          editorFontFamily={editorPreferences.preferences.editorFontFamily}
                          extendedSyntax={editorPreferences.preferences.extendedSyntax}
                          initialSelection={activeSourceInitialSelection}
                          language={appLanguage.language}
                          lineHeight={editorPreferences.preferences.lineHeight}
                          markdownShortcuts={editorPreferences.preferences.markdownShortcuts}
                          onChange={(content) => handleSourceMarkdownTabChange(
                            activeTabId ?? "untitled:0",
                            content,
                            {
                              documentRevision: document.revision
                            }
                          )}
                          onContentWidthChange={editorWidthResizerVisible ? handleEditorContentWidthChange : undefined}
                          onContentWidthResizeEnd={editorWidthResizerVisible ? handleEditorContentWidthResizeEnd : undefined}
                          onEditorReady={handleSourceEditorReady}
                          onScroll={handleSourcePaneScroll}
                          onSelectionTextChange={updateSelectedWordCount}
                          readOnly={readOnlyMode}
                          searchActiveIndex={normalizedDocumentSearchActiveIndex}
                          searchMatches={visibleSourceDocumentSearchMatches}
                          showLineNumbers={editorPreferences.preferences.showLineNumbers}
                          scrollRef={sourceScrollRef}
                          topInset="titlebar"
                          typewriterModeEnabled={editorPreferences.preferences.typewriterModeEnabled}
                          vimModeEnabled={editorPreferences.preferences.vimModeEnabled}
                        />
                      ) : null}
                    </div>
                  )}
                  {viewModeChrome.statusBar ? (
                    <QuietStatus
                      backupLabel={backupStatusLabel}
                      dirty={document.dirty}
                      language={appLanguage.language}
                      readOnly={readOnlyMode}
                      selectedWordCount={selectedWordCount}
                      showWordCount={viewModeChrome.wordCount && editorPreferences.preferences.showWordCount}
                      syncLabel={syncStatusLabel}
                      wordCount={wordCount}
                    />
                  ) : null}
                  </div>
                  {sideDocumentOpen && sideDocumentTab ? (
                    <>
                      <div
                        className="group/side-resizer relative z-20 hidden cursor-col-resize touch-none outline-none min-[960px]:block"
                        role="separator"
                        tabIndex={0}
                        aria-label={translate("app.resizeSideBySideDocuments")}
                        aria-orientation="vertical"
                        aria-valuemin={sideDocumentMainPanePercentMin}
                        aria-valuemax={sideDocumentMainPanePercentMax}
                        aria-valuenow={resolvedSideDocumentMainPanePercent}
                        onKeyDown={handleSideDocumentPaneResizeKeyDown}
                        onPointerDown={handleSideDocumentPaneResizePointerDown}
                      >
                        <span className="pointer-events-none absolute top-10 bottom-5 left-1/2 w-px -translate-x-1/2 bg-(--border-default) transition-colors duration-150 ease-out group-hover/side-resizer:bg-(--accent) group-focus/side-resizer:bg-(--accent)" />
                      </div>
                      <SideDocumentPane
                        bodyFontSize={editorPreferences.preferences.bodyFontSize}
                        content={sideDocumentTab.content}
                        contentWidth={activeEditorContentWidth}
                        contentWidthPx={activeEditorContentWidthPx}
                        documentKey={sideDocumentTab.id}
                        documentPath={sideDocumentTab.path}
                        editorFontFamily={editorPreferences.preferences.editorFontFamily}
                        editorTheme={appTheme.editorTheme}
                        extendedSyntax={editorPreferences.preferences.extendedSyntax}
                        language={appLanguage.language}
                        lineHeight={editorPreferences.preferences.lineHeight}
                        markdownShortcuts={editorPreferences.preferences.markdownShortcuts}
                        paragraphSpacingPx={editorPreferences.preferences.paragraphSpacingPx}
                        mode={sourceMode ? "source" : "visual"}
                        onActiveOutlineIndexChange={setSideOutlineIndex}
                        onEditorReady={handleSideVisualEditorReady}
                        onSaveClipboardAttachment={(attachment) => handleSaveClipboardAttachment(attachment, sideDocumentTab.path)}
                        openLocalAttachment={(src) => handleOpenLocalAttachment(src, sideDocumentTab.path)}
                        openExternalUrl={handleOpenEditorLink}
                        readOnly={readOnlyMode}
                        resolveImageSrc={resolveSideDocumentImageSrc}
                        revision={sideDocumentTab.revision}
                        visualBlocked={sideSummary.visualBlocked}
                        hideHeadingMarkersOnFocus={editorPreferences.preferences.hideHeadingMarkersOnFocus}
                        showCodeBlockLineNumbers={editorPreferences.preferences.showCodeBlockLineNumbers}
                        showLineNumbers={editorPreferences.preferences.showLineNumbers}
                        spellcheckEnabled={spellcheckFeatureEnabled && editorPreferences.preferences.spellcheckEnabled}
                        spellcheckIgnoredWords={editorPreferences.preferences.spellcheckIgnoredWords}
                        spellchecker={appSpellchecker}
                        status={viewModeChrome.statusBar ? (
                          <QuietStatus
                            dirty={sideDocumentTab.dirty}
                            language={appLanguage.language}
                            readOnly={readOnlyMode}
                            showWordCount={viewModeChrome.wordCount && editorPreferences.preferences.showWordCount}
                            wordCount={sideSummary.wordCount}
                          />
                        ) : null}
                        tableColumnWidthMode={editorPreferences.preferences.tableColumnWidthMode}
                        typewriterModeEnabled={editorPreferences.preferences.typewriterModeEnabled}
                        vimModeEnabled={editorPreferences.preferences.vimModeEnabled}
                        onAddSpellcheckIgnoredWord={handleAddSpellcheckIgnoredWord}
                        workspaceFiles={fileTreeFiles}
                        onChange={handleSideDocumentChange}
                        onContentWidthChange={editorWidthResizerVisible ? handleEditorContentWidthChange : undefined}
                        onContentWidthResizeEnd={editorWidthResizerVisible ? handleEditorContentWidthResizeEnd : undefined}
                        onFocus={handleSideDocumentPaneFocus}
                        wrapCodeBlocks={editorPreferences.preferences.wrapCodeBlocks}
                      />
                    </>
                  ) : null}
                </div>
              ) : null}
        </WorkspaceLayout>

        <AiSelectionToolbar
          aiEnabled={aiFeatureEnabled}
          activeFormattingActions={aiSelectionToolbarActiveActions}
          activeHeadingLevel={aiSelectionToolbarHeadingLevel}
          anchor={aiSelectionToolbarAnchor}
          busy={aiCommand.submitting || aiContextMenuActionPending}
          compactLayout={compactViewport}
          copySucceeded={aiSelectionToolbarCopySucceeded}
          language={appLanguage.language}
          open={aiSelectionToolbarVisible}
          quickActionPrompts={editorPreferences.preferences.aiQuickActionPrompts}
          onCopySelection={handleAiSelectionToolbarCopySelection}
          onDismiss={handleAiSelectionToolbarDismiss}
          onInsertLink={handleAiSelectionToolbarInsertLink}
          onOpenCommand={handleAiSelectionToolbarOpenCommand}
          onRunFormattingAction={handleAiSelectionToolbarFormattingAction}
          onRunAction={handleAiSelectionToolbarAction}
          onSetHeadingLevel={handleAiSelectionToolbarHeadingLevelAction}
        />

        {aiFeatureEnabled ? (
          <AiCommandBar
          aiResult={aiResult}
          availableModels={aiSettings.availableTextModels}
          editorLeftInset={visibleFileTreeOpen && !compactViewport ? `${fileTreeWidth}px` : "0px"}
          editorRightInset={aiAgentInset}
          externalActionPending={aiContextMenuActionPending}
          focusRequestId={aiCommandFocusRequestId}
          language={appLanguage.language}
          open={aiCommandVisible}
          prompt={aiCommand.prompt}
          quickActionPrompts={editorPreferences.preferences.aiQuickActionPrompts}
          selectedModelId={aiSettings.inlineModelId}
          selectedProviderId={aiSettings.inlineProviderId}
          selectedText={activeAiSelection?.text ?? ""}
          submitting={aiCommand.submitting}
          supportsThinking={supportsAiThinking}
          onClose={handleAiCommandClose}
          onInterrupt={handleAiCommandInterrupt}
          onOverlayInsetChange={setAiCommandOverlayInset}
          onPromptChange={aiCommand.updatePrompt}
          onSelectionContextFocus={handleAiCommandSelectionContextFocus}
          onSelectModel={aiSettings.selectInlineModel}
          onSubmit={aiCommand.submitPrompt}
          onTransferToAiPanel={
            editorPreferences.preferences.suggestAiPanelForComplexInlinePrompts && viewModeChrome.aiPanel
              ? handleAiCommandTransferToAgentPanel
              : undefined
          }
        />
        ) : null}
      </main>
      {exportFeatureEnabled ? (
        <MarkdownExportDocument
          snapshot={exportSnapshot}
          extendedSyntax={editorPreferences.preferences.extendedSyntax}
          resolveImageSrc={resolveExportImageSrc}
          onRendered={handleRenderedExport}
        />
      ) : null}
    </>
  );
}
