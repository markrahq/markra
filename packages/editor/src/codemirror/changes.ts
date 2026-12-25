import { syntaxTree } from "@codemirror/language";
import type { EditorState, Transaction } from "@codemirror/state";
import type { ViewUpdate } from "@codemirror/view";

function onlyInsertsPlainText(
  change: Pick<Transaction, "changes" | "docChanged">,
) {
  if (!change.docChanged) return false;

  let plainInsertion = true;
  change.changes.iterChanges((fromA, toA, _fromB, _toB, inserted) => {
    if (
      fromA !== toA ||
      !/^[\p{L}\p{M}\p{N}]+$/u.test(inserted.toString())
    ) {
      plainInsertion = false;
    }
  });
  return plainInsertion;
}

function textBlockAtLine(state: EditorState, from: number, to: number) {
  const tree = syntaxTree(state);
  // A partial parse can gain or lose unrelated blocks in the same transaction.
  if (tree.length !== state.doc.length) return null;
  const line = state.doc.lineAt(from);
  if (to > line.to) return null;
  const block = tree.topNode.childAfter(line.from);
  if (!block || block.from > line.from || block.to < line.to) return null;
  return block.name === "Paragraph" || /^ATXHeading[1-6]$/u.test(block.name) ? block : null;
}

// One line may be part of a multiline paragraph. Reuse positions only if
// both complete trees agree on its type and boundaries after the edit.
export function editedTextLine(
  change: Pick<Transaction, "startState" | "state" | "changes"> & { reconfigured?: boolean },
) {
  if (change.reconfigured) return null;
  let count = 0;
  let position = -1;
  change.changes.iterChangedRanges((fromA, toA, fromB, toB) => {
    count += 1;
    if (count > 1) return;
    const before = textBlockAtLine(change.startState, fromA, toA);
    if (!before) return;
    const after = textBlockAtLine(change.state, fromB, toB);
    if (
      after?.name === before.name &&
      after.from === before.from &&
      after.to - before.to === toB - toA
    ) position = fromB;
  });
  return count === 1 && position >= 0 ? change.state.doc.lineAt(position) : null;
}

export function syntaxTreeChanged(
  startState: EditorState,
  state: EditorState,
) {
  // CodeMirror can advance parsing in a document-neutral transaction. Cached
  // syntax-derived UI must compare tree identity instead of only docChanged.
  return syntaxTree(startState) !== syntaxTree(state);
}

export function updateOnlyInsertsPlainText(update: ViewUpdate) {
  if (
    !update.docChanged ||
    update.focusChanged ||
    update.transactions.some((transaction) => transaction.reconfigured) ||
    update.transactions.some((transaction) =>
      transaction.docChanged && !transaction.isUserEvent("input")
    )
  ) {
    return false;
  }

  return onlyInsertsPlainText(update);
}

function changesStayAfter(
  change: Pick<
    Transaction,
    "changes" | "docChanged" | "startState" | "state"
  >,
  position: number,
  insertedMayAffectSyntax: (source: string) => boolean,
) {
  if (!change.docChanged) return false;
  if (
    [...change.startState.selection.ranges, ...change.state.selection.ranges]
      .some((range) => range.from <= position)
  ) {
    return false;
  }

  let staysAfter = true;
  change.changes.iterChanges((fromA, toA, _fromB, _toB, inserted) => {
    // Removing delimiters can expose syntax that was previously inside code,
    // so both deleted and inserted source participate in invalidation.
    if (
      fromA <= position ||
      insertedMayAffectSyntax(change.startState.sliceDoc(fromA, toA)) ||
      insertedMayAffectSyntax(inserted.toString())
    ) {
      staysAfter = false;
    }
  });
  return staysAfter;
}

export function transactionChangesStayAfter(
  transaction: Transaction,
  position: number,
  insertedMayAffectSyntax: (source: string) => boolean,
) {
  return changesStayAfter(
    transaction,
    position,
    insertedMayAffectSyntax,
  );
}

export function updateChangesStayAfter(
  update: ViewUpdate,
  position: number,
  insertedMayAffectSyntax: (source: string) => boolean,
) {
  return !update.focusChanged && changesStayAfter(
    update,
    position,
    insertedMayAffectSyntax,
  );
}
