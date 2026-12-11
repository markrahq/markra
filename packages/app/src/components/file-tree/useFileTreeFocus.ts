import { useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { sameNativePath } from "../../lib/path-move";
import type { FileTreeRenderItem } from "./file-tree-model";

export function useFileTreeFocus(
  rows: readonly FileTreeRenderItem[],
  currentPath: string | null,
  scrollRef: RefObject<HTMLDivElement | null>,
  scrollToVirtualRow: ((index: number) => unknown) | undefined
) {
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const pendingFocusKey = useRef<string | null>(null);
  const defaultIndex = useMemo(() => {
    const currentFileIndex = currentPath ? rows.findIndex((row) =>
      row.type === "node" && row.node.type === "file" && sameNativePath(row.node.file.path, currentPath)
    ) : -1;
    return currentFileIndex < 0 ? rows.findIndex((row) => row.type === "node") : currentFileIndex;
  }, [currentPath, rows]);
  const focusedIndex = useMemo(
    () => focusedKey === null ? -1 : rows.findIndex((row) => row.key === focusedKey),
    [focusedKey, rows]
  );
  const tabStopIndex = focusedIndex < 0 ? defaultIndex : focusedIndex;

  const focusMountedRow = (key: string) => {
    const element = Array.from(scrollRef.current?.querySelectorAll<HTMLElement>("[data-file-tree-node]") ?? [])
      .find((row) => row.dataset.fileTreeNode === key);
    if (!element) return false;

    element.focus({ preventScroll: true });
    if (!scrollToVirtualRow) {
      const rowButton = element.querySelector(":scope > button") ?? element;
      rowButton.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }
    return true;
  };

  const focusRow = (index: number, options?: { afterRender: boolean }) => {
    const row = rows[index];
    if (row?.type !== "node") return;

    scrollToVirtualRow?.(index);
    setFocusedKey(row.key);
    // Expanding or collapsing can replace the focused row when the tree crosses the virtualization threshold.
    pendingFocusKey.current = !options?.afterRender && focusMountedRow(row.key) ? null : row.key;
  };

  useLayoutEffect(() => {
    const key = pendingFocusKey.current;
    if (key && (focusMountedRow(key) || !rows.some((row) => row.key === key))) {
      pendingFocusKey.current = null;
    }
  });

  return {
    defaultIndex,
    focusRow,
    setFocusedKey,
    tabStopIndex
  };
}
