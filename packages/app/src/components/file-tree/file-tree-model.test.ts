import { buildMarkdownFileTree, buildVisibleFileTreeRows, fileTreeNavigationIndex } from "./file-tree-model";

describe("file tree model", () => {
  it("navigates backwards through file rows on an ES2022 runtime", () => {
    const nodes = buildMarkdownFileTree([
      { path: "/example/drafts/first.md", name: "first.md", relativePath: "drafts/first.md" },
      { path: "/example/drafts/last.md", name: "last.md", relativePath: "drafts/last.md" }
    ]);
    const rows = buildVisibleFileTreeRows(nodes, new Set(["drafts"]), "", true, false, null);
    Object.defineProperty(rows, "findLastIndex", { value: undefined });

    expect(fileTreeNavigationIndex(rows, 1, "End")).toBe(3);
    expect(fileTreeNavigationIndex(rows, 3, "ArrowUp")).toBe(2);
    expect(fileTreeNavigationIndex(rows, 3, "ArrowLeft")).toBe(1);
    expect(fileTreeNavigationIndex(rows, 1, "ArrowUp")).toBe(-1);
    expect(fileTreeNavigationIndex(rows, 1, "ArrowLeft")).toBe(-1);
  });

  it("reuses a collator instead of calling localeCompare for every name sort comparison", () => {
    const localeCompareSpy = vi.spyOn(String.prototype, "localeCompare");

    try {
      buildMarkdownFileTree([
        { path: "/vault/note-10.md", name: "note-10.md", relativePath: "note-10.md" },
        { path: "/vault/note-2.md", name: "note-2.md", relativePath: "note-2.md" },
        { path: "/vault/docs/readme.md", name: "readme.md", relativePath: "docs/readme.md" }
      ]);

      expect(localeCompareSpy).not.toHaveBeenCalled();
    } finally {
      localeCompareSpy.mockRestore();
    }
  });
});
