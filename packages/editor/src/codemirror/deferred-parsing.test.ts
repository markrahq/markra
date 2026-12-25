import { forceParsing } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  blocksPlugin,
  codeMirrorBlockDragPlugin,
  codeMirrorSpellcheckPlugin,
  foldTogglePlugin,
  footnotePreviewPlugin,
  getCodeMirrorSpellcheckState,
  liveMarkdown,
  markraLanguage,
  mathPreviewPlugin,
  rawHtmlPreviewPlugin,
  readCodeMirrorBlockRanges,
  tableFragmentMergePlugin,
  type MarkraPlugin,
} from "./index.ts";
import "./dom.test-support.ts";

const views: EditorView[] = [];
const prefix = Array.from(
  { length: 400 },
  (_, index) => `Synthetic paragraph ${index}.`,
).join("\n\n");

function createView(doc: string, plugin: MarkraPlugin, anchor = doc.length) {
  const parent = document.createElement("div");
  document.body.append(parent);
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [liveMarkdown({ plugins: [plugin] })],
      selection: { anchor },
    }),
  });
  view.focus();
  view.dispatch({ selection: view.state.selection });
  views.push(view);
  return view;
}

function decorationWidgetNames(view: EditorView) {
  const names: string[] = [];
  for (const source of view.state.facet(EditorView.decorations)) {
    const decorations = typeof source === "function" ? source(view) : source;
    decorations.between(0, view.state.doc.length, (_from, _to, decoration) => {
      const name = decoration.spec.widget?.constructor.name;
      if (name) names.push(name);
    });
  }
  return names;
}

function widgetCount(view: EditorView, name: string) {
  return decorationWidgetNames(view).filter((candidate) => candidate === name)
    .length;
}

afterEach(() => {
  for (const view of views.splice(0)) view.destroy();
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe("deferred Markdown parsing", () => {
  it("renders raw HTML when background parsing catches up", () => {
    const source = `${prefix}\n\n<div>Synthetic HTML</div>\n\nEdit`;
    const view = createView(source, rawHtmlPreviewPlugin());

    expect(decorationWidgetNames(view)).not.toContain("RawHtmlWidget");
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(decorationWidgetNames(view)).toContain("RawHtmlWidget");
  });

  it("removes math preview from a deferred code fence", () => {
    const source = `${prefix}\n\n\`\`\`text\n$synthetic$\n\`\`\`\n\nEdit`;
    const view = createView(source, mathPreviewPlugin());

    expect(decorationWidgetNames(view)).toContain("MathWidget");
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(decorationWidgetNames(view)).not.toContain("MathWidget");
  });

  it("removes footnote preview from a deferred code fence", () => {
    const source = `${prefix}\n\n\`\`\`text\nAlpha[^one]\n\n[^one]: Synthetic detail.\n\`\`\`\n\nEdit`;
    const view = createView(source, footnotePreviewPlugin());

    expect(decorationWidgetNames(view)).toContain("FootnoteReferenceWidget");
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(decorationWidgetNames(view)).not.toContain(
      "FootnoteReferenceWidget",
    );
  });

  it("limits block toolbars to the viewport while keeping all drag targets", () => {
    const source = `First\n\n${prefix}`;
    const view = createView(source, codeMirrorBlockDragPlugin(), 3);
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    vi.spyOn(view, "viewport", "get").mockReturnValue({ from: 0, to: 6 });
    view.dispatch({ changes: { from: 3, insert: "x" }, userEvent: "input.type" });
    expect(widgetCount(view, "BlockToolbarWidget")).toBe(1);
    expect(readCodeMirrorBlockRanges(view.state)).toHaveLength(401);
  });

  it("does not scan offscreen lines for toolbars during IME replacement", () => {
    const view = createView(prefix, codeMirrorBlockDragPlugin(), 4);
    expect(forceParsing(view, prefix.length, 1_000)).toBe(true);
    vi.spyOn(view, "viewport", "get").mockReturnValue({ from: 0, to: 20 });
    const edit = view.state.update({
      changes: { from: 2, to: 4, insert: "字" },
      userEvent: "input.type.compose",
    });
    const line = vi.spyOn(edit.newDoc, "line");
    view.dispatch(edit);
    expect(line.mock.calls.length).toBeLessThan(400);
    line.mockRestore();
    expect(widgetCount(view, "BlockToolbarWidget")).toBe(1);
  });

  it("adds block toolbars when background parsing catches up", () => {
    const source = `${prefix}\n\nFinal synthetic paragraph.`;
    const view = createView(source, codeMirrorBlockDragPlugin());
    vi.spyOn(view, "viewport", "get").mockReturnValue({ from: 0, to: source.length });
    const initialCount = readCodeMirrorBlockRanges(view.state).length;

    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(widgetCount(view, "BlockToolbarWidget")).toBeGreaterThan(
      initialCount,
    );
    expect(widgetCount(view, "BlockToolbarWidget")).toBe(
      readCodeMirrorBlockRanges(view.state).length,
    );
  });

  it("offers table fragment merging when background parsing catches up", () => {
    const table = [
      "| Name | Value |",
      "| --- | --- |",
      "| Alpha | 1 |",
      "",
      "| Beta | 2 |",
    ].join("\n");
    const source = `${prefix}\n\n${table}\n\nEdit`;
    const view = createView(source, tableFragmentMergePlugin());

    expect(decorationWidgetNames(view)).not.toContain(
      "TableFragmentMergeWidget",
    );
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(decorationWidgetNames(view)).toContain("TableFragmentMergeWidget");
  });

  it("only builds fold controls for visible lines after typing", () => {
    const source = `# First\n\nBody\n\n${prefix}\n\n# Last\n\nBody`;
    const view = createView(source, foldTogglePlugin(), 10);
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    vi.spyOn(view, "visibleRanges", "get").mockReturnValue([{ from: 0, to: 15 }]);
    view.dispatch({ changes: { from: 10, insert: "x" }, userEvent: "input.type" });
    expect(widgetCount(view, "FoldToggleWidget")).toBe(1);
    expect(view.dom.querySelector(".markra-heading-toggle-button")).not.toBeNull();
  });

  it("adds fold toggles when background parsing catches up", () => {
    const source = `${prefix}\n\n# Final heading\n\nSynthetic body.`;
    const view = createView(source, foldTogglePlugin());
    vi.spyOn(view, "visibleRanges", "get").mockReturnValue([
      { from: prefix.length, to: source.length },
    ]);

    expect(decorationWidgetNames(view)).not.toContain("FoldToggleWidget");
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(decorationWidgetNames(view)).toContain("FoldToggleWidget");
  });

  it("shows active heading controls when background parsing catches up", () => {
    const heading = "# Final heading";
    const source = `${prefix}\n\n${heading}`;
    const view = createView(
      source,
      blocksPlugin(),
      source.length - heading.length + 3,
    );

    expect(decorationWidgetNames(view)).not.toContain("HeadingLevelWidget");
    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    expect(decorationWidgetNames(view)).toContain("HeadingLevelWidget");
  });

  it("rechecks stale spellcheck matches from deferred code fences", () => {
    vi.useFakeTimers();
    const source = `${prefix}\n\n\`\`\`text\nmisspeled\n\`\`\``;
    const parent = document.createElement("div");
    document.body.append(parent);
    const view = new EditorView({
      parent,
      state: EditorState.create({
        doc: source,
        extensions: [
          markraLanguage,
          codeMirrorSpellcheckPlugin({
            enabled: true,
            spellchecker: {
              check: (word) => word !== "misspeled",
              suggest: () => [],
            },
          }),
        ],
      }),
    });
    views.push(view);

    vi.advanceTimersByTime(160);
    expect(
      getCodeMirrorSpellcheckState(view.state).matches.map((match) => match.word),
    ).toContain("misspeled");

    expect(forceParsing(view, source.length, 1_000)).toBe(true);
    vi.advanceTimersByTime(160);
    expect(
      getCodeMirrorSpellcheckState(view.state).matches.map((match) => match.word),
    ).not.toContain("misspeled");
  });
});
