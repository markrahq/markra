import { syntaxTree } from "@codemirror/language";
import {
  EditorSelection,
  EditorState,
  Prec,
  type Extension,
  type Line,
  type Range,
  type Text,
  type Transaction,
} from "@codemirror/state";
import {
  Decoration,
  type DecorationSet,
  EditorView,
  keymap,
  ViewPlugin,
  type ViewUpdate,
  WidgetType,
} from "@codemirror/view";
import {
  revealActiveLine,
  selectionChangeAffectsReveal,
  sourceDragSelectionExtension,
  type RevealContext,
  type RevealPolicy,
  type RevealScope,
} from "./policy.ts";
import { codeMirrorVimNormalModeActive } from "./vim.ts";
import {
  getMarkraRenderers,
  markraListDepth,
  type MarkraRenderer,
  type MarkraSyntaxNode,
} from "./renderers.ts";
import {
  isExplicitLinkDestination,
  readMarkdownLinkDestination,
  readMarkdownLinkReferences,
  resolveAutolinkTarget,
  validateLinkTarget,
  type MarkraLinkSourceContext,
} from "./links.ts";
import { getCodeMirrorSearchState } from "./search.ts";
import { unescapeMarkdown } from "./syntax.ts";
import { createTaskDecoration } from "./tasks.ts";
import { isInsidePreformattedBlock } from "./blank-lines.ts";
import { syntaxTreeChanged, updateOnlyInsertsPlainText } from "./changes.ts";
import { blockSpacingExtension } from "./block-spacing.ts";

const HEADING_CLASSES: Readonly<Record<string, string>> = {
  ATXHeading1: "cm-markra-h1",
  ATXHeading2: "cm-markra-h2",
  ATXHeading3: "cm-markra-h3",
  ATXHeading4: "cm-markra-h4",
  ATXHeading5: "cm-markra-h5",
  ATXHeading6: "cm-markra-h6",
  SetextHeading1: "cm-markra-h1",
  SetextHeading2: "cm-markra-h2",
};

const HEADING_LEVELS: Readonly<Record<string, string>> = {
  ATXHeading1: "1",
  ATXHeading2: "2",
  ATXHeading3: "3",
  ATXHeading4: "4",
  ATXHeading5: "5",
  ATXHeading6: "6",
  SetextHeading1: "1",
  SetextHeading2: "2",
};

const INLINE_CLASSES: Readonly<Record<string, string>> = {
  Autolink: "cm-markra-link",
  StrongEmphasis: "cm-markra-strong",
  Emphasis: "cm-markra-emphasis",
  InlineCode: "cm-markra-inline-code",
  Strikethrough: "cm-markra-strikethrough",
  Link: "cm-markra-link",
  Highlight: "cm-markra-highlight",
};

const BLOCK_CLASSES: Readonly<Record<string, string>> = {
  Blockquote: "cm-markra-blockquote",
  Paragraph: "cm-markra-paragraph",
};

const HIDEABLE_MARKS = new Set([
  "HeaderMark",
  "EmphasisMark",
  "CodeMark",
  "StrikethroughMark",
  "QuoteMark",
  "LinkMark",
  "LinkTitle",
  "HighlightMark",
  "ListMark",
]);

const LINK_SYNTAX = new Set(["LinkLabel", "LinkMark", "LinkTitle", "URL"]);
const INLINE_WRAPPER_MARKS = new Set([
  "CodeMark",
  "EmphasisMark",
  "HighlightMark",
  "StrikethroughMark",
]);
const INLINE_WRAPPERS = new Set([
  "Emphasis",
  "Highlight",
  "InlineCode",
  "Strikethrough",
  "StrongEmphasis",
]);
const LIST_ITEM_PATTERN = /^([\t ]*)([-+*]|\d+[.)])[\t ]+(\[[ xX]\](?:[\t ]+|$))?/u;
const EMPTY_TASK_ITEM_PATTERN =
  /^([\t ]*)([-+*]|\d+[.)])([\t ]+)(\[[ xX]\])[\t ]*$/u;

function listLineAttributes(source: string) {
  const match = LIST_ITEM_PATTERN.exec(source);
  if (!match) return null;

  const sourceMarker = match[2] ?? "-";
  const kind = match[3]
    ? "task"
    : /^\d/u.test(sourceMarker)
      ? "ordered"
      : "bullet";

  return {
    kind,
    marker: kind === "ordered" ? sourceMarker : "•",
  };
}

function orderedListMarker(
  state: EditorState,
  item: MarkraSyntaxNode,
  markers: Map<number, string>,
) {
  const list = item.parent;
  if (list?.name !== "OrderedList") return null;

  if (!markers.has(item.from)) {
    const items = list.getChildren("ListItem");
    const firstMark = items[0]?.getChild("ListMark");
    if (!firstMark) return null;

    const sourceMarker = state.sliceDoc(firstMark.from, firstMark.to);
    const start = Number.parseInt(sourceMarker, 10);
    if (!Number.isFinite(start)) return null;
    const delimiter = sourceMarker.at(-1);

    // Count direct siblings, including offscreen items, from the authored start.
    // Nested lists have their own sequence; preview numbering never rewrites source.
    items.forEach((child, index) => {
      markers.set(child.from, `${start + index}${delimiter}`);
    });
  }

  return markers.get(item.from) ?? null;
}

function rangeSelectionIncludesPosition(
  view: EditorView,
  position: number,
) {
  return view.state.selection.ranges.some(
    (selection) =>
      !selection.empty && selection.from <= position && selection.to > position,
  );
}

function buildListMarkerSelectionDecorations(view: EditorView) {
  const ranges: Range<Decoration>[] = [];
  const decoratedLines = new Set<number>();

  for (const visibleRange of view.visibleRanges) {
    const firstLine = view.state.doc.lineAt(visibleRange.from).number;
    const lastLine = view.state.doc.lineAt(visibleRange.to).number;

    for (let lineNumber = firstLine; lineNumber <= lastLine; lineNumber += 1) {
      const line = view.state.doc.line(lineNumber);
      if (
        decoratedLines.has(line.from) ||
        !listLineAttributes(line.text) ||
        !rangeSelectionIncludesPosition(view, line.from)
      ) {
        continue;
      }

      decoratedLines.add(line.from);
      ranges.push(
        Decoration.line({
          attributes: { "data-markra-list-marker-selected": "true" },
        }).range(line.from),
      );
    }
  }

  return Decoration.set(ranges, true);
}

const listMarkerSelectionPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = buildListMarkerSelectionDecorations(view);
    }

    update(update: ViewUpdate) {
      if (
        update.docChanged ||
        update.selectionSet ||
        update.viewportChanged
      ) {
        // Visual list markers are pseudo-elements, so CodeMirror's selection
        // layer cannot paint them. Mirror selection only when source includes
        // the marker, without revealing Markdown or changing line geometry.
        this.decorations = buildListMarkerSelectionDecorations(update.view);
      }
    }
  },
  { decorations: (plugin) => plugin.decorations },
);

function emptyTaskMarkerRange(source: string) {
  const match = EMPTY_TASK_ITEM_PATTERN.exec(source);
  if (!match) return null;

  const markerFrom =
    (match[1]?.length ?? 0) +
    (match[2]?.length ?? 0) +
    (match[3]?.length ?? 0);
  return {
    from: markerFrom,
    to: markerFrom + (match[4]?.length ?? 0),
  };
}

function hasUnclosedInlineDestination(
  state: EditorView["state"],
  node: MarkraSyntaxNode,
) {
  const nodeLine = state.doc.lineAt(node.from);
  const sourceBeforeNode = state.sliceDoc(nodeLine.from, node.from);
  if (
    node.name === "URL" &&
    /(?:!\[(?:\\.|[^\]\\])*\]|\[(?:\\.|[^\]\\])*\])\((?:\\.|[^)\n])*$/u
      .test(sourceBeforeNode) &&
    !state.sliceDoc(node.to, nodeLine.to).includes(")")
  ) {
    return true;
  }

  let container: MarkraSyntaxNode | null = node;
  while (
    container &&
    container.name !== "Image" &&
    container.name !== "Link"
  ) {
    container = container.parent;
  }
  if (!container) return false;

  if (
    container.name === "Image" &&
    !container.getChild("URL") &&
    /^!\[(?:\\.|[^\]\\])*\]$/u.test(
      state.sliceDoc(container.from, container.to),
    )
  ) {
    return true;
  }

  const line = state.doc.lineAt(container.to);
  if (container.to >= line.to) return false;
  return /^\((?:\\.|[^)\n])*$/u.test(
    state.sliceDoc(container.to, line.to),
  );
}

function headingAriaLabel(source: string, setext: boolean) {
  const title = setext
    ? source
    : source
        .replace(/^[\t ]{0,3}#{1,6}[\t ]+/u, "")
        .replace(/[\t ]+#+[\t ]*$/u, "");

  return title
    .replace(/!\[([^\]]*)\]\([^)]*\)/gu, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
    .replace(/[*_~=`]/gu, "")
    .replace(/\\([\\`*{}\[\]()#+\-.!_>])/gu, "$1")
    .trim();
}

export interface LivePreviewConfig {
  resolveLinkTarget?: (context: MarkraLinkSourceContext) => string | null;
  reveal?: RevealPolicy;
  hideHeadingMarkersOnFocus?: boolean;
  paragraphSpacing?: number;
  taskCheckboxes?: boolean;
}

function resolveLinkHref(
  node: MarkraSyntaxNode,
  source: string,
  view: EditorView,
  resolveTarget: LivePreviewConfig["resolveLinkTarget"],
) {
  const explicit = isExplicitLinkDestination(node);
  const candidate = explicit ? source : resolveAutolinkTarget(source);
  if (!candidate) return null;
  if (!resolveTarget) {
    return explicit ? validateLinkTarget(candidate) : candidate;
  }

  let target: string | null;
  try {
    target = resolveTarget({ source: candidate, state: view.state, view });
  } catch {
    return null;
  }
  const normalizedTarget = target?.trim();
  return normalizedTarget ? normalizedTarget : null;
}

class LinkIconWidget extends WidgetType {
  eq(other: LinkIconWidget) {
    return other instanceof LinkIconWidget;
  }

  toDOM(view: EditorView) {
    const icon = view.dom.ownerDocument.createElement("span");
    icon.ariaHidden = "true";
    icon.className = "cm-markra-link-icon";
    icon.contentEditable = "false";
    icon.draggable = false;
    return icon;
  }
}

const linkIconWidget = new LinkIconWidget();

function isLinkDestination(name: string, parentName: string | undefined) {
  return name === "URL" && parentName === "Link";
}

function isFootnoteLinkSyntax(state: EditorView["state"], node: MarkraSyntaxNode) {
  let current: MarkraSyntaxNode | null = node;
  while (current) {
    if (
      (current.name === "Link" || current.name === "LinkReference") &&
      state.sliceDoc(current.from, Math.min(current.to, current.from + 2)) === "[^"
    ) {
      return true;
    }
    current = current.parent;
  }
  return false;
}

function pushHiddenRange(
  ranges: Range<Decoration>[],
  doc: Text,
  from: number,
  to: number,
) {
  let cursor = from;

  // CodeMirror view plugins cannot replace a range that crosses a line break.
  // Splitting here keeps custom Markdown parsers safe to compose with Markra.
  while (cursor < to) {
    const line = doc.lineAt(cursor);
    const segmentEnd = Math.min(to, line.to);
    if (cursor < segmentEnd) {
      ranges.push(Decoration.replace({}).range(cursor, segmentEnd));
    }
    cursor = line.to + 1;
  }
}

interface PreviewDecorations {
  atomicRanges: DecorationSet;
  decorations: DecorationSet;
  hiddenListPrefixes: DecorationSet;
  hiddenTaskPrefixes: DecorationSet;
}

function hiddenPrefixEndAtLine(
  prefixes: DecorationSet,
  lineFrom: number,
): number | null {
  let prefixEnd: number | null = null;
  prefixes.between(lineFrom, lineFrom + 1, (from, to) => {
    if (from === lineFrom && to > lineFrom) {
      prefixEnd = to;
      return false;
    }
    return undefined;
  });
  return prefixEnd;
}

function hiddenTaskPrefixEndForLine(
  state: EditorState,
  startState: EditorState,
  line: Line,
): number | null {
  if (
    isInsidePreformattedBlock(state, line.from) ||
    listLineAttributes(line.text)?.kind !== "task"
  ) {
    return null;
  }

  const leadingWhitespace = /^[\t ]*/u.exec(line.text)?.[0].length ?? 0;
  let listItem: MarkraSyntaxNode | null = syntaxTree(state).resolveInner(
    line.from + leadingWhitespace,
    1,
  ) as MarkraSyntaxNode;
  while (listItem && listItem.name !== "ListItem") {
    listItem = listItem.parent;
  }
  if (!listItem || listItem.from < line.from || listItem.from > line.to) {
    return null;
  }

  // If the user had already revealed the list marker source on this line,
  // respect pointer placement at line.from instead of snapping past it.
  const listMark = listItem.getChild("ListMark");
  if (listMark) {
    const hadSourceCursor = startState.selection.ranges.some(
      (range) =>
        range.empty &&
        range.head >= listMark.from &&
        range.head <= listMark.to,
    );
    if (hadSourceCursor) return null;
  }

  const emptyTask = emptyTaskMarkerRange(line.text);
  let taskTo: number | null = emptyTask ? line.from + emptyTask.to : null;
  if (taskTo === null) {
    const taskMarker = listItem.getChild("Task")?.getChild("TaskMarker");
    if (taskMarker && taskMarker.from >= line.from && taskMarker.to <= line.to) {
      taskTo = taskMarker.to;
    }
  }
  if (taskTo === null) return null;

  const trailingSpace = state.doc.sliceString(taskTo, taskTo + 1) === " ";
  return trailingSpace ? taskTo + 1 : taskTo;
}

function buildDecorations(
  view: EditorView,
  reveal: RevealPolicy,
  hideHeadingMarkersOnFocus: boolean,
  taskCheckboxes: boolean,
  resolveLinkTarget: LivePreviewConfig["resolveLinkTarget"],
  typedBoundary: number | null,
): PreviewDecorations {
  const { state } = view;
  const ranges: Range<Decoration>[] = [];
  const atomicRanges: Range<Decoration>[] = [];
  const hiddenListPrefixes: Range<Decoration>[] = [];
  const hiddenTaskPrefixes: Range<Decoration>[] = [];
  let references: Map<string, string> | undefined;
  const referenceTargets = () => references ??= readMarkdownLinkReferences(state);
  const decoratedHeadingLines = new Set<number>();
  const decoratedBlockLines = new Set<string>();
  const decoratedEmptyLines = new Set<number>();
  const decoratedListLines = new Set<number>();
  const unifiedTaskLines = new Set<number>();
  const orderedListMarkers = new Map<number, string>();
  const decoratedNodes = new Set<string>();
  const rendererClaimedNodes = new Set<string>();
  const tree = syntaxTree(state);
  const isRevealed = (context: RevealContext) =>
    reveal(context) ||
    (
      context.scope === "node-boundary" &&
      typedBoundary === context.to &&
      view.hasFocus &&
      state.selection.ranges.some(
        (selection) => selection.empty && selection.head === typedBoundary,
      )
    );
  // Lines after an item's first line belong to its paragraphs. Without a
  // decoration they render at the paper edge with their source indentation.
  const decorateListContinuationLines = (
    item: MarkraSyntaxNode,
    firstLineNumber: number,
    task: boolean,
  ) => {
    const depth = String(markraListDepth(item));
    // A task item's first paragraph is parsed as a Task node, not a Paragraph.
    const paragraphs = [...item.getChildren("Task"), ...item.getChildren("Paragraph")];
    // The ListItem is decorated once, but a long item can reach far beyond the
    // viewport, so only its visible lines are walked.
    for (const paragraph of paragraphs) {
      for (const visibleRange of view.visibleRanges) {
        const from = Math.max(paragraph.from, visibleRange.from);
        const to = Math.min(paragraph.to, visibleRange.to);
        if (from > to) continue;

        const startLine = Math.max(state.doc.lineAt(from).number, firstLineNumber + 1);
        const endLine = state.doc.lineAt(to).number;
        for (let lineNumber = startLine; lineNumber <= endLine; lineNumber += 1) {
          decorateListContinuationLine(state.doc.line(lineNumber), depth, task);
        }
      }
    }
  };
  const decorateListContinuationLine = (
    line: { from: number; text: string },
    depth: string,
    task: boolean,
  ) => {
    if (decoratedListLines.has(line.from)) return;

    decoratedListLines.add(line.from);
    const indentEnd =
      line.from + (/^[\t ]*/u.exec(line.text)?.[0].length ?? 0);
    const sourceVisible = isRevealed({
      view,
      state,
      from: line.from,
      to: indentEnd,
      nodeName: "ListMark",
      scope: "line",
    });
    ranges.push(
      Decoration.line({
        attributes: {
          "data-list-depth": depth,
          ...(task ? { "data-list-kind": "task" } : {}),
          "data-markra-list-source": sourceVisible ? "visible" : "hidden",
        },
        class: "cm-markra-list-continuation",
      }).range(line.from),
    );
    if (!sourceVisible) {
      pushHiddenRange(ranges, state.doc, line.from, indentEnd);
    }
  };
  type SyntaxNode = Parameters<
    NonNullable<Parameters<typeof tree.iterate>[0]["enter"]>
  >[0];

  const addNodeDecorations = (
    node: SyntaxNode,
    visibleRange: { from: number; to: number },
  ) => {
    // Block nodes may span multiple disjoint visible ranges around folds. They
    // must be revisited per range, but only the actually drawn lines are styled.
    const visibleNodeFrom = Math.max(node.from, visibleRange.from);
    const visibleNodeTo = Math.min(node.to, visibleRange.to);
    if (visibleNodeFrom < visibleNodeTo) {
      const blockClass = BLOCK_CLASSES[node.name];
      if (blockClass) {
        const firstLine = state.doc.lineAt(visibleNodeFrom).number;
        const lastLine = state.doc.lineAt(visibleNodeTo - 1).number;
        let paragraphEndLine: number | null = null;
        if (
          node.name === "Paragraph" &&
          markraListDepth(node.node as MarkraSyntaxNode) === 0
        ) {
          const endLine = state.doc.lineAt(node.to - 1).number;
          let nextContentLine = endLine + 1;
          while (
            nextContentLine <= state.doc.lines &&
            state.doc.line(nextContentLine).text.trim().length === 0
          ) {
            nextContentLine += 1;
          }
          // Authored blank lines stay full-height and editable. Add semantic
          // paragraph rhythm to the content line only when another block follows.
          if (nextContentLine <= state.doc.lines) {
            paragraphEndLine = endLine;
          }
        }
        for (let lineNumber = firstLine; lineNumber <= lastLine; lineNumber += 1) {
          const line = state.doc.line(lineNumber);
          const key = `${blockClass}:${line.from}`;
          if (!decoratedBlockLines.has(key)) {
            decoratedBlockLines.add(key);
            const className = lineNumber === paragraphEndLine
              ? `${blockClass} cm-markra-paragraph-end`
              : blockClass;
            ranges.push(Decoration.line({ class: className }).range(line.from));
          }
        }
      }
    }

    const nodeKey = `${node.name}:${node.from}:${node.to}`;
    const renderers = getMarkraRenderers(state, node.name);
    const runRenderer = (renderer: MarkraRenderer) =>
      renderer.render({
        add(range) {
          ranges.push(range);
        },
        node: node.node as MarkraSyntaxNode,
        revealed(scope = "node") {
          return isRevealed({
            view,
            state,
            from: node.from,
            to: node.to,
            nodeName: node.name,
            scope,
          });
        },
        state,
        view,
        visibleRange,
      });

    for (const renderer of renderers) {
      if (renderer.scope !== "visible-range") continue;
      if (runRenderer(renderer) === false) {
        rendererClaimedNodes.add(nodeKey);
        return false;
      }
    }

    if (decoratedNodes.has(nodeKey)) {
      return rendererClaimedNodes.has(nodeKey) ? false : undefined;
    }
    decoratedNodes.add(nodeKey);

    for (const renderer of renderers) {
      if (renderer.scope === "visible-range") continue;
      if (runRenderer(renderer) === false) {
        // A renderer that replaces a whole syntax node must claim its children
        // so base marker decorations cannot overlap the replacement range.
        rendererClaimedNodes.add(nodeKey);
        return false;
      }
    }

    if (node.name === "Escape" && node.from < node.to) {
      // Visual mode renders the escaped character literally; the backslash remains available in
      // source mode and in the document model, so pasted plain text stays portable Markdown.
      pushHiddenRange(
        ranges,
        state.doc,
        node.from,
        Math.min(node.from + 1, node.to),
      );
      return false;
    }

    if (node.name === "ListItem") {
      const line = state.doc.lineAt(node.from);
      const listAttributes = listLineAttributes(line.text);
      const listMark = node.node.getChild("ListMark");
      const sourceVisible = isRevealed({
        view,
        state,
        from: listMark?.from ?? line.from,
        to: listMark?.to ?? line.from,
        nodeName: "ListMark",
        scope: "line",
      });
      if (listAttributes && !decoratedListLines.has(line.from)) {
        decoratedListLines.add(line.from);
        ranges.push(
          Decoration.line({
            attributes: {
              "data-list-depth": String(
                markraListDepth(node.node as MarkraSyntaxNode),
              ),
              "data-list-kind": listAttributes.kind,
              "data-list-marker": listAttributes.kind === "ordered"
                ? orderedListMarker(
                  state,
                  node.node as MarkraSyntaxNode,
                  orderedListMarkers,
                ) ?? listAttributes.marker
                : listAttributes.marker,
              "data-markra-list-source": sourceVisible ? "visible" : "hidden",
            },
            class: "cm-markra-list-item",
          }).range(line.from),
        );
      }

      if (listAttributes) {
        decorateListContinuationLines(
          node.node as MarkraSyntaxNode,
          line.number,
          taskCheckboxes && listAttributes.kind === "task",
        );
      }

      const emptyTask = emptyTaskMarkerRange(line.text);
      if (emptyTask) {
        if (taskCheckboxes) {
          const taskFrom = line.from + emptyTask.from;
          const taskTo = line.from + emptyTask.to;
          // Merge hidden list indentation/marker and `[ ] ` into one replace
          // decoration so no intermediate caret boundary exists before `[ ]`.
          const taskDecoration = createTaskDecoration(
            state,
            taskFrom,
            taskTo,
            sourceVisible ? taskFrom : line.from,
          );
          if (taskDecoration) {
            ranges.push(taskDecoration);
            atomicRanges.push(taskDecoration);
            if (!sourceVisible) {
              hiddenListPrefixes.push(taskDecoration);
              hiddenTaskPrefixes.push(taskDecoration);
            }
          }
        }

        // Lezer treats an empty task marker as a paragraph or link. Claim the
        // item so those fallback nodes cannot hide its source or overlap the
        // checkbox replacement.
        return false;
      }

      if (
        taskCheckboxes &&
        !sourceVisible &&
        listAttributes?.kind === "task"
      ) {
        const taskMarker = node.node.getChild("Task")?.getChild("TaskMarker");
        if (
          taskMarker &&
          taskMarker.from >= line.from &&
          taskMarker.to <= line.to
        ) {
          const taskDecoration = createTaskDecoration(
            state,
            taskMarker.from,
            taskMarker.to,
            line.from,
          );
          if (taskDecoration) {
            ranges.push(taskDecoration);
            atomicRanges.push(taskDecoration);
            hiddenListPrefixes.push(taskDecoration);
            hiddenTaskPrefixes.push(taskDecoration);
            unifiedTaskLines.add(line.from);
          }
        }
      }
    }

    if (
      taskCheckboxes &&
      node.name === "TaskMarker" &&
      !unifiedTaskLines.has(state.doc.lineAt(node.from).from)
    ) {
      const taskDecoration = createTaskDecoration(
        state,
        node.from,
        node.to,
      );
      if (taskDecoration) {
        ranges.push(taskDecoration);
        atomicRanges.push(taskDecoration);
      }
    }

    const headingClass = HEADING_CLASSES[node.name];
    if (headingClass) {
      const line = state.doc.lineAt(node.from);
      if (!decoratedHeadingLines.has(line.from)) {
        decoratedHeadingLines.add(line.from);
        ranges.push(
          Decoration.line({
            attributes: {
              "aria-label": headingAriaLabel(
                line.text,
                node.name.startsWith("Setext"),
              ),
              "aria-level": HEADING_LEVELS[node.name] ?? "1",
              role: "heading",
            },
            class: headingClass,
          }).range(line.from),
        );
      }
    }

    const parentName = node.node.parent?.name;
    const unfinishedInlineDestination = hasUnclosedInlineDestination(
      state,
      node.node as MarkraSyntaxNode,
    );
    const link = node.name === "Link"
      ? node.node
      : LINK_SYNTAX.has(node.name) && parentName === "Link"
        ? node.node.parent
        : null;
    // Lezer also emits Link nodes for ordinary brackets; only resolved references hide their markers.
    if (
      link &&
      link.getChildren("LinkMark").length === 2 &&
      readMarkdownLinkDestination(state, link, referenceTargets) === null
    ) {
      // Keep visiting children so formatting inside literal brackets still renders.
      return;
    }
    const standaloneUrl =
      node.name === "URL" &&
      parentName !== "Autolink" &&
      parentName !== "Image" &&
      parentName !== "Link";
    const linkLike =
      (node.name === "Link" && !unfinishedInlineDestination) ||
      node.name === "Autolink" || standaloneUrl;
    const inlineClass = unfinishedInlineDestination
      ? undefined
      : INLINE_CLASSES[node.name] ??
        (standaloneUrl ? "cm-markra-link" : undefined);
    if (inlineClass && node.from < node.to) {
      const linkUrl = node.name === "URL"
        ? node.node
        : linkLike
          ? node.node.getChild("URL")
          : null;
      const linkSource = linkLike
        ? readMarkdownLinkDestination(state, node.node, referenceTargets)
        : null;
      const linkHref = linkSource
        ? resolveLinkHref(node.node, linkSource, view, resolveLinkTarget)
        : null;
      const linkRevealed = linkLike && isRevealed({
        view,
        state,
        from: node.from,
        to: node.to,
        nodeName: node.name,
        scope: "node-boundary",
      });

      if (linkLike && linkRevealed) {
        const marks = node.name === "Link"
          ? node.node.getChildren("LinkMark")
          : [];
        const labelFrom = marks[0]?.to ?? linkUrl?.from;
        const labelTo = marks[1]?.from ?? linkUrl?.to;
        if (
          labelFrom !== undefined &&
          labelTo !== undefined &&
          labelFrom < labelTo
        ) {
          if (node.from < labelFrom) {
            ranges.push(
              Decoration.mark({
                class: "cm-markra-link-source",
              }).range(node.from, labelFrom),
            );
          }
          ranges.push(
            Decoration.mark({
              class: "cm-markra-link-source-label",
            }).range(labelFrom, labelTo),
          );
          if (labelTo < node.to) {
            ranges.push(
              Decoration.mark({
                class: "cm-markra-link-source",
              }).range(labelTo, node.to),
            );
          }
        }
      } else {
        ranges.push(
          Decoration.mark({
            class: inlineClass,
            ...(linkHref
              ? {
                  attributes: {
                    draggable: "false",
                    href: linkHref,
                  },
                  tagName: "a",
                }
              : {}),
          }).range(node.from, node.to),
        );

        if (linkLike) {
          const iconPosition = node.name === "Link"
            ? node.node.getChildren("LinkMark")[1]?.from
            : linkUrl?.to;
          if (iconPosition !== undefined) {
            ranges.push(
              Decoration.widget({
                side: 1,
                widget: linkIconWidget,
              }).range(iconPosition),
            );
          }
        }
      }
    }

    const taskSourceRemainsVisible =
      node.name === "ListMark" &&
      !taskCheckboxes &&
      listLineAttributes(state.doc.lineAt(node.from).text)?.kind === "task";
    const isReferenceLinkLabel =
      node.name === "LinkLabel" && parentName === "Link";
    const isReferenceDefinitionMark =
      node.name === "LinkMark" && parentName === "LinkReference";
    const isUncommittedSetextMark =
      node.name === "HeaderMark" && parentName === "Paragraph";
    const isHideable =
      !unfinishedInlineDestination &&
      !isFootnoteLinkSyntax(state, node.node as MarkraSyntaxNode) &&
      !taskSourceRemainsVisible &&
      !isReferenceDefinitionMark &&
      !isUncommittedSetextMark &&
      (HIDEABLE_MARKS.has(node.name) ||
        isReferenceLinkLabel ||
        isLinkDestination(node.name, parentName));

    let revealFrom = node.from;
    let revealTo = node.to;
    let revealScope: RevealScope = "line";

    if (LINK_SYNTAX.has(node.name)) {
      let parent = node.node.parent;
      while (
        parent &&
        parent.name !== "Autolink" &&
        parent.name !== "Link" &&
        parent.name !== "Image"
      ) {
        parent = parent.parent;
      }
      if (
        parent?.name === "Autolink" ||
        parent?.name === "Link" ||
        parent?.name === "Image"
      ) {
        revealFrom = parent.from;
        revealTo = parent.to;
        revealScope = "node-boundary";
      }
    } else if (node.name === "HeaderMark") {
      const heading = node.node.parent;
      if (
        !hideHeadingMarkersOnFocus &&
        heading &&
        HEADING_CLASSES[heading.name]
      ) {
        // When automatic hiding is disabled, entering the rendered heading
        // reveals its complete source marker for direct editing.
        revealFrom = heading.from;
        revealTo = heading.to;
        revealScope = "heading";
      }
    } else if (INLINE_WRAPPER_MARKS.has(node.name)) {
      const wrapper = node.node.parent;
      if (
        wrapper &&
        INLINE_WRAPPERS.has(wrapper.name)
      ) {
        // Paired delimiters must reveal as one unit. Revealing each mark by
        // itself leaves an orphan closing marker when the text is active.
        revealFrom = wrapper.from;
        revealTo = wrapper.to;
        revealScope = "node";
      }
    }

    if (
      isHideable &&
      node.from < node.to &&
      !isRevealed({
        view,
        state,
        from: revealFrom,
        to: revealTo,
        nodeName: node.name,
        scope: revealScope,
      })
    ) {
      let hideTo = node.to;
      if (
        node.name === "HeaderMark" ||
        node.name === "QuoteMark" ||
        node.name === "ListMark"
      ) {
        while (
          hideTo < state.doc.length &&
          state.doc.sliceString(hideTo, hideTo + 1) === " "
        ) {
          hideTo += 1;
        }
      }
      // Nested list indentation belongs to Markdown source. Hide it together
      // with the marker so preview layout is driven only by semantic depth.
      if (
        node.name === "ListMark" &&
        unifiedTaskLines.has(state.doc.lineAt(node.from).from)
      ) {
        return;
      }
      const hideFrom = node.name === "ListMark"
        ? state.doc.lineAt(node.from).from
        : node.from;
      pushHiddenRange(ranges, state.doc, hideFrom, hideTo);
      if (node.name === "ListMark" && hideFrom < hideTo) {
        const listPrefix = Decoration.replace({}).range(hideFrom, hideTo);
        atomicRanges.push(listPrefix);
        hiddenListPrefixes.push(listPrefix);
      }
    }
  };

  for (const visibleRange of view.visibleRanges) {
    const firstVisibleLine = state.doc.lineAt(visibleRange.from).number;
    const lastVisibleLine = state.doc.lineAt(visibleRange.to).number;
    for (
      let lineNumber = firstVisibleLine;
      lineNumber <= lastVisibleLine;
      lineNumber += 1
    ) {
      const line = state.doc.line(lineNumber);
      if (
        line.length === 0 &&
        !decoratedEmptyLines.has(line.from) &&
        !isInsidePreformattedBlock(state, line.from)
      ) {
        // Keep every authored blank as a normal CodeMirror row. Folding one
        // based on surrounding text makes its height change while typing.
        decoratedEmptyLines.add(line.from);
        ranges.push(
          Decoration.line({
            class: "cm-markra-empty-line",
          }).range(line.from),
        );
      }
    }

    tree.iterate({
      from: visibleRange.from,
      to: visibleRange.to,
      enter(node) {
        return addNodeDecorations(node, visibleRange);
      },
    });
  }

  return {
    atomicRanges: Decoration.set(atomicRanges, true),
    decorations: Decoration.set(ranges, true),
    hiddenListPrefixes: Decoration.set(hiddenListPrefixes, true),
    hiddenTaskPrefixes: Decoration.set(hiddenTaskPrefixes, true),
  };
}

function previewPlugin(config: LivePreviewConfig): Extension {
  const reveal = config.reveal ?? revealActiveLine;
  const hideHeadingMarkersOnFocus =
    config.hideHeadingMarkersOnFocus ?? false;
  const taskCheckboxes = config.taskCheckboxes ?? true;
  const resolveLinkTarget = config.resolveLinkTarget;

  function syncCompositionUi(view: EditorView, composing: boolean) {
    if (composing) {
      view.dom.dataset.markraComposing = "true";
    } else {
      delete view.dom.dataset.markraComposing;
    }
  }

  function cursorInTopLevelParagraph(
    state: ViewUpdate["state"],
    position: number,
  ) {
    const node = syntaxTree(state).resolveInner(position, -1);
    return node.parent?.name === "Document" && node.name === "Paragraph";
  }

  function plainTextInputCanMapDecorations(update: ViewUpdate) {
    const before = update.startState.selection.main;
    const after = update.state.selection.main;
    if (
      !updateOnlyInsertsPlainText(update) ||
      update.startState.selection.ranges.length !== 1 ||
      update.state.selection.ranges.length !== 1 ||
      !before.empty ||
      !after.empty ||
      getMarkraRenderers(update.state, "Paragraph").length > 0
    ) {
      return false;
    }

    return cursorInTopLevelParagraph(update.startState, before.head) &&
      cursorInTopLevelParagraph(update.state, after.head);
  }

  const plugin = ViewPlugin.fromClass(
    class {
      atomicRanges: DecorationSet;
      decorations: DecorationSet;
      hiddenListPrefixes: DecorationSet;
      hiddenTaskPrefixes: DecorationSet;
      composing: boolean;
      typedBoundary: number | null;

      constructor(view: EditorView) {
        this.typedBoundary = null;
        const built = buildDecorations(
          view,
          reveal,
          hideHeadingMarkersOnFocus,
          taskCheckboxes,
          resolveLinkTarget,
          this.typedBoundary,
        );
        this.atomicRanges = built.atomicRanges;
        this.decorations = built.decorations;
        this.hiddenListPrefixes = built.hiddenListPrefixes;
        this.hiddenTaskPrefixes = built.hiddenTaskPrefixes;
        this.composing = view.composing;
      }

      update(update: ViewUpdate) {
        const typedInput = update.transactions.some(
          (transaction) =>
            transaction.docChanged && transaction.isUserEvent("input"),
        );
        if (typedInput && update.state.selection.main.empty) {
          // Only the node completed by this keyboard transaction keeps its
          // closing delimiter visible. Existing content at the same cursor
          // boundary must still render normally when a document is opened.
          this.typedBoundary = update.state.selection.main.head;
        } else if (
          update.docChanged ||
          update.selectionSet ||
          update.focusChanged
        ) {
          this.typedBoundary = null;
        }

        const compositionEnded = this.composing && !update.view.composing;
        this.composing = update.view.composing;
        syncCompositionUi(update.view, this.composing);

        if (this.composing) {
          // Mapping preserves the current DOM while the platform owns the
          // composition range. A full rebuild at this point can cancel IME.
          this.atomicRanges = this.atomicRanges.map(update.changes);
          this.decorations = this.decorations.map(update.changes);
          this.hiddenListPrefixes = this.hiddenListPrefixes.map(update.changes);
          this.hiddenTaskPrefixes = this.hiddenTaskPrefixes.map(update.changes);
          return;
        }

        const searchChanged =
          getCodeMirrorSearchState(update.startState) !==
          getCodeMirrorSearchState(update.state);
        if (!searchChanged && plainTextInputCanMapDecorations(update)) {
          // Plain letters and numbers cannot create Markdown structure in a
          // top-level paragraph. Mapping retains every unchanged preview DOM
          // instead of walking the full visible syntax tree per keystroke.
          this.atomicRanges = this.atomicRanges.map(update.changes);
          this.decorations = this.decorations.map(update.changes);
          this.hiddenListPrefixes = this.hiddenListPrefixes.map(update.changes);
          this.hiddenTaskPrefixes = this.hiddenTaskPrefixes.map(update.changes);
          return;
        }

        const reconfigured = update.transactions.some(
          (transaction) => transaction.reconfigured,
        );
        const treeChanged =
          !update.selectionSet &&
          update.transactions.length > 0 &&
          syntaxTreeChanged(update.startState, update.state);

        if (
          compositionEnded ||
          searchChanged ||
          update.docChanged ||
          selectionChangeAffectsReveal(update) ||
          update.focusChanged ||
          update.viewportChanged ||
          reconfigured ||
          treeChanged
        ) {
          const built = buildDecorations(
            update.view,
            reveal,
            hideHeadingMarkersOnFocus,
            taskCheckboxes,
            resolveLinkTarget,
            this.typedBoundary,
          );
          this.atomicRanges = built.atomicRanges;
          this.decorations = built.decorations;
          this.hiddenListPrefixes = built.hiddenListPrefixes;
          this.hiddenTaskPrefixes = built.hiddenTaskPrefixes;
        }
      }
    },
    {
      decorations: (instance) => instance.decorations,
      eventHandlers: {
        compositionstart(_event, view) {
          syncCompositionUi(view, true);
        },
        compositionend(_event, view) {
          syncCompositionUi(view, false);
          // CodeMirror updates its composition state before plugin handlers.
          // An empty transaction gives the plugin an immediate rebuild point.
          view.dispatch({});
        },
        blur(_event, view) {
          syncCompositionUi(view, false);
        },
      },
    },
  );

  function moveToHiddenListStart(respectWrap: boolean, extend: boolean) {
    return (view: EditorView) => {
      if (codeMirrorVimNormalModeActive(view)) return false;
      const prefixes = view.plugin(plugin)?.hiddenListPrefixes;
      if (!prefixes) return false;

      let matched = false;
      const ranges = view.state.selection.ranges.map((range) => {
        const line = view.state.doc.lineAt(range.head);
        const prefixEnd = hiddenPrefixEndAtLine(prefixes, line.from);
        if (prefixEnd === null) {
          if (extend) {
            const target = respectWrap
              ? view.moveToLineBoundary(range, false).head
              : view.lineBlockAt(range.head).from;
            return EditorSelection.range(range.anchor, target);
          }
          return respectWrap
            ? view.moveToLineBoundary(range, false)
            : EditorSelection.cursor(view.lineBlockAt(range.head).from, 1);
        }

        if (extend) {
          if (range.head <= prefixEnd) return range;
          matched = true;
          const wrappedHead = respectWrap
            ? view.moveToLineBoundary(range, false).head
            : line.from;
          const targetHead = wrappedHead > prefixEnd ? wrappedHead : prefixEnd;
          return EditorSelection.range(range.anchor, targetHead);
        }

        matched = true;
        if (respectWrap) {
          const moved = view.moveToLineBoundary(range, false);
          if (moved.head > prefixEnd) return moved;
        }
        return EditorSelection.cursor(prefixEnd, 1);
      });

      if (!matched) return false;

      view.dispatch({
        selection: EditorSelection.create(ranges, view.state.selection.mainIndex),
        scrollIntoView: true,
        userEvent: "select",
      });
      return true;
    };
  }

  function redirectInputBeforeHiddenTask(
    view: EditorView,
    from: number,
    to: number,
    text: string,
  ) {
    if (
      from !== to ||
      text.length === 0 ||
      view.state.facet(EditorState.readOnly) ||
      codeMirrorVimNormalModeActive(view)
    ) {
      return false;
    }

    const prefixes = view.plugin(plugin)?.hiddenTaskPrefixes;
    if (!prefixes) return false;

    const line = view.state.doc.lineAt(from);
    const taskEnd = hiddenPrefixEndAtLine(prefixes, line.from);
    if (taskEnd === null || from >= taskEnd) return false;

    // WebKit can occasionally place the native caret before a leading task
    // checkbox on an empty line; route collapsed typing to the content start
    // instead of inserting before or inside the hidden task syntax.
    view.dispatch({
      changes: { from: taskEnd, to: taskEnd, insert: text },
      selection: EditorSelection.create([
        EditorSelection.cursor(taskEnd + text.length, 1),
      ]),
      scrollIntoView: true,
      userEvent: "input.type",
    });
    return true;
  }

  function snapPointerClickAtHiddenTaskStart(transaction: Transaction) {
    if (
      !taskCheckboxes ||
      transaction.docChanged ||
      !transaction.selection ||
      !transaction.isUserEvent("select.pointer")
    ) {
      return transaction;
    }

    let snapped = false;
    const ranges = transaction.newSelection.ranges.map((range) => {
      if (!range.empty) return range;
      const line = transaction.state.doc.lineAt(range.head);
      if (range.head !== line.from) return range;
      const taskEnd = hiddenTaskPrefixEndForLine(
        transaction.state,
        transaction.startState,
        line,
      );
      if (taskEnd === null || taskEnd <= line.from) return range;
      snapped = true;
      return EditorSelection.cursor(taskEnd, 1);
    });

    if (!snapped) return transaction;

    return [
      transaction,
      {
        selection: EditorSelection.create(
          ranges,
          transaction.newSelection.mainIndex,
        ),
        sequential: true,
      },
    ];
  }

  return [
    plugin,
    EditorView.atomicRanges.of(
      (view) => view.plugin(plugin)?.atomicRanges ?? Decoration.none,
    ),
    EditorView.inputHandler.of(redirectInputBeforeHiddenTask),
    EditorState.transactionFilter.of(snapPointerClickAtHiddenTaskStart),
    Prec.high(keymap.of([
      {
        key: "Home",
        run: moveToHiddenListStart(true, false),
        shift: moveToHiddenListStart(true, true),
      },
      {
        mac: "Cmd-ArrowLeft",
        run: moveToHiddenListStart(false, false),
        shift: moveToHiddenListStart(false, true),
      },
      {
        mac: "Ctrl-a",
        run: moveToHiddenListStart(false, false),
        shift: moveToHiddenListStart(false, true),
      },
    ])),
  ];
}

export function livePreview(config: LivePreviewConfig = {}): Extension {
  return [
    sourceDragSelectionExtension,
    blockSpacingExtension(config.paragraphSpacing),
    previewPlugin(config),
    listMarkerSelectionPlugin,
  ];
}
