import { syntaxTree } from "@codemirror/language";
import { EditorSelection, EditorState } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import { frontmatterForState } from "./frontmatter-preview.ts";

const PREFORMATTED_BLOCKS = new Set([
  "BlockMath",
  "CodeBlock",
  "FencedCode",
  "Frontmatter",
  "HTMLBlock",
]);

export function isInsidePreformattedBlock(
  state: EditorState,
  position: number,
) {
  const frontmatter = frontmatterForState(state);
  if (
    frontmatter &&
    position >= frontmatter.contentFrom &&
    position <= frontmatter.contentTo
  ) {
    return true;
  }

  let node: ReturnType<ReturnType<typeof syntaxTree>["resolveInner"]> | null =
    syntaxTree(state).resolveInner(position, 1);
  while (node) {
    if (PREFORMATTED_BLOCKS.has(node.name)) return true;
    node = node.parent;
  }
  return false;
}

export function moveToEditableLine(view: EditorView, position: number) {
  const boundedPosition = Math.max(0, Math.min(position, view.state.doc.length));
  view.dispatch({
    selection: EditorSelection.cursor(boundedPosition, 1),
  });
}
