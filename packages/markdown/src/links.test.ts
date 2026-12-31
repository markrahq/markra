import {
  findMarkdownUnlinkedMentions,
  parseMarkdownAssetReferences,
  parseMarkdownLinkReferences,
  parseMarkdownLocalResourceReferences,
  parseMarkdownMentionRanges,
  rebaseMarkdownLocalLinks
} from "./links";

describe("markdown links", () => {
  it("locates portable local resource destinations without touching document links or code", () => {
    const markdown = [
      "![Inline](<assets/inline image.png>)",
      "[Download](files/reference.pdf?raw=1#page=2)",
      "![Reference][diagram]",
      "",
      "[diagram]: <assets/reference diagram.jpg> \"Wide diagram\"",
      "[Note](./notes/related.md)",
      "[Remote](https://example.test/reference.pdf)",
      "[Section](#details)",
      "`[Code](files/ignored.zip)`",
      "```markdown",
      "![Fence](assets/ignored.png)",
      "```"
    ].join("\n");

    const references = parseMarkdownLocalResourceReferences(markdown);

    expect(references.map(({ from, href, kind, to }) => ({
      destination: markdown.slice(from, to),
      href,
      kind
    }))).toEqual([
      {
        destination: "assets/inline image.png",
        href: "assets/inline image.png",
        kind: "image"
      },
      {
        destination: "files/reference.pdf?raw=1#page=2",
        href: "files/reference.pdf?raw=1#page=2",
        kind: "link"
      },
      {
        destination: "assets/reference diagram.jpg",
        href: "assets/reference diagram.jpg",
        kind: "definition"
      }
    ]);
  });

  it("keeps every local resource occurrence so each destination can be rewritten", () => {
    const markdown = [
      "![First](assets/shared.png)",
      "![Second](assets/shared.png)"
    ].join("\n");

    const references = parseMarkdownLocalResourceReferences(markdown);

    expect(references).toHaveLength(2);
    expect(references.map((reference) => reference.href)).toEqual([
      "assets/shared.png",
      "assets/shared.png"
    ]);
    expect(references.every((reference) => markdown.slice(reference.from, reference.to) === reference.href)).toBe(true);
  });

  it("extracts local image references from supported Markdown forms", () => {
    const references = parseMarkdownAssetReferences([
      "![Inline](assets/inline.png)",
      "[Download](assets/download.webp?raw=1)",
      "![Reference][diagram]",
      "",
      "[diagram]: <assets/reference diagram.jpg>",
      '<img src="../media/raw.svg" alt="Raw">',
      '<picture><source srcset="assets/responsive.webp 2x"></picture>',
      "![[assets/wiki.gif|Wiki]]",
      "---",
      "cover: assets/frontmatter.avif",
      "---",
      "![Remote](https://example.test/remote.png)",
      "![Embedded](data:image/png;base64,AAAA)"
    ].join("\n"));

    expect(references.map((reference) => reference.href)).toEqual([
      "assets/inline.png",
      "assets/download.webp?raw=1",
      "assets/reference diagram.jpg",
      "../media/raw.svg",
      "assets/responsive.webp",
      "assets/wiki.gif",
      "assets/frontmatter.avif"
    ]);
  });

  it("extracts local markdown and wiki-style document links", () => {
    const links = parseMarkdownLinkReferences([
      "# Mock note",
      "",
      "See [Alpha](./alpha.md), [Remote](https://example.test/alpha.md), and ![Asset](./asset.png).",
      "Also see [[Beta]] and [[folder/Gamma|Gamma label]], but not ![[asset.png]]."
    ].join("\n"));

    expect(links.map((link) => ({
      href: link.href,
      lineNumber: link.lineNumber,
      text: link.text
    }))).toEqual([
      {
        href: "./alpha.md",
        lineNumber: 3,
        text: "Alpha"
      },
      {
        href: "Beta",
        lineNumber: 4,
        text: "Beta"
      },
      {
        href: "folder/Gamma",
        lineNumber: 4,
        text: "Gamma label"
      }
    ]);
  });

  it("rebases local image and attachment links when a document moves", () => {
    const markdown = [
      "![Diagram](assets/diagram.png)",
      "[Reference](assets/Reference%20Doc.pdf)",
      "[Nested](../shared/data.csv?download=1#latest)"
    ].join("\n");

    expect(rebaseMarkdownLocalLinks(markdown, "notes/daily.md", "archive/daily.md")).toBe([
      "![Diagram](../notes/assets/diagram.png)",
      "[Reference](../notes/assets/Reference%20Doc.pdf)",
      "[Nested](../shared/data.csv?download=1#latest)"
    ].join("\n"));
  });

  it("rebases reference definitions while preserving local-only boundaries", () => {
    const markdown = [
      "![Diagram][diagram]",
      "[Reference][reference]",
      "",
      "[diagram]: <assets/diagram (wide).png> \"Wide diagram\"",
      "[reference]: assets/reference.pdf 'Reference'",
      "",
      "[Remote](https://example.test/file.pdf)",
      "[Anchor](#section)",
      "[Root](/assets/root.png)",
      "",
      "```md",
      "![Code](assets/code.png)",
      "```"
    ].join("\n");

    expect(rebaseMarkdownLocalLinks(markdown, "notes/daily.md", "archive/daily.md")).toBe([
      "![Diagram][diagram]",
      "[Reference][reference]",
      "",
      "[diagram]: <../notes/assets/diagram%20%28wide%29.png> \"Wide diagram\"",
      "[reference]: ../notes/assets/reference.pdf 'Reference'",
      "",
      "[Remote](https://example.test/file.pdf)",
      "[Anchor](#section)",
      "[Root](/assets/root.png)",
      "",
      "```md",
      "![Code](assets/code.png)",
      "```"
    ].join("\n"));
  });

  it("returns the original markdown when the document directory does not change", () => {
    const markdown = "![Diagram](assets/diagram.png)";

    expect(rebaseMarkdownLocalLinks(markdown, "notes/daily.md", "notes/renamed.md")).toBe(markdown);
  });

  it("keeps self references and query-only links attached to the moved document", () => {
    const markdown = [
      "[Self](daily.md#section)",
      "[Dot self](./daily.md)",
      "[Query](?preview=1)"
    ].join("\n");

    expect(rebaseMarkdownLocalLinks(markdown, "notes/daily.md", "archive/daily.md")).toBe(markdown);
  });

  it("rebases many local links without repeatedly copying the whole document", () => {
    const markdown = Array.from(
      { length: 15_000 },
      (_, index) => `![Asset ${index}](assets/asset-${index}.png)`
    ).join("\n");
    const startedAt = performance.now();

    const rebased = rebaseMarkdownLocalLinks(markdown, "notes/daily.md", "archive/daily.md");
    const elapsed = performance.now() - startedAt;

    expect(rebased).toContain("![Asset 0](../notes/assets/asset-0.png)");
    expect(rebased).toContain("![Asset 14999](../notes/assets/asset-14999.png)");
    expect(elapsed).toBeLessThan(5_000);
  }, 15_000);

  it("finds unlinked mentions outside existing links and code", () => {
    const markdown = [
      "# Mock note",
      "",
      "Alpha is plain text, [Alpha](./alpha.md) is linked, and `Alpha` is code.",
      "",
      "```",
      "Alpha in a fence",
      "```",
      "",
      "中文标题也能匹配。"
    ].join("\n");
    const ranges = parseMarkdownMentionRanges(markdown);
    const mentions = findMarkdownUnlinkedMentions(ranges, [
      { id: "alpha", title: "Alpha" },
      { id: "zh", title: "中文标题" }
    ]);

    expect(mentions.map((mention) => ({
      id: mention.candidate.id,
      lineNumber: mention.lineNumber,
      text: mention.text
    }))).toEqual([
      {
        id: "alpha",
        lineNumber: 3,
        text: "Alpha"
      },
      {
        id: "zh",
        lineNumber: 9,
        text: "中文标题"
      }
    ]);
  });

  it("keeps mention ranges on the source text of quote and list continuation lines", () => {
    const markdown = [
      "> First line",
      "> second line",
      "> third Alpha line",
      "",
      "- Item one",
      "  continues with 中文标题 here",
      "  and Alpha again"
    ].join("\n");
    const mentions = findMarkdownUnlinkedMentions(parseMarkdownMentionRanges(markdown), [
      { id: "alpha", title: "Alpha" },
      { id: "zh", title: "中文标题" }
    ]);

    expect(mentions.map((mention) => ({
      columnNumber: mention.columnNumber,
      id: mention.candidate.id,
      lineNumber: mention.lineNumber,
      source: markdown.slice(mention.from, mention.to)
    }))).toEqual([
      { columnNumber: 9, id: "alpha", lineNumber: 3, source: "Alpha" },
      { columnNumber: 18, id: "zh", lineNumber: 6, source: "中文标题" },
      { columnNumber: 7, id: "alpha", lineNumber: 7, source: "Alpha" }
    ]);
  });

  it.each([
    ["Alpha &amp; **Alpha & more**", [1, 15]],
    ["Alpha &amp; [Alpha & more](./note.md)", [1]],
    ["Alpha \\* **Alpha * more**", [1, 12]]
  ] as const)("keeps continuation mentions inside their own text node in %s", (line, columns) => {
    const markdown = "Intro\n" + line;
    const mentions = findMarkdownUnlinkedMentions(parseMarkdownMentionRanges(markdown), [
      { id: "alpha", title: "Alpha" }
    ]);

    expect(mentions.map((mention) => mention.columnNumber)).toEqual(columns);
  });

  it("ignores leading frontmatter while finding mentions", () => {
    const markdown = [
      "---",
      "title: Alpha",
      "tags:",
      "  - Alpha",
      "---",
      "",
      "Body mentions Alpha."
    ].join("\n");
    const mentions = findMarkdownUnlinkedMentions(parseMarkdownMentionRanges(markdown), [
      { id: "alpha", title: "Alpha" }
    ]);

    expect(mentions.map((mention) => ({
      lineNumber: mention.lineNumber,
      text: mention.text
    }))).toEqual([
      {
        lineNumber: 7,
        text: "Alpha"
      }
    ]);
  });

  it("parses mention ranges from long line-oriented documents without quadratic line counting", () => {
    const markdown = Array.from(
      { length: 15_000 },
      (_, index) => `Synthetic line ${index} mentions Alpha and Beta.`
    ).join("\n");
    const startedAt = performance.now();
    const ranges = parseMarkdownMentionRanges(markdown);
    const elapsedMs = performance.now() - startedAt;

    expect(ranges).toHaveLength(15_000);
    expect(ranges.at(0)).toMatchObject({
      columnNumber: 1,
      lineNumber: 1,
      text: "Synthetic line 0 mentions Alpha and Beta."
    });
    expect(ranges.at(-1)).toMatchObject({
      columnNumber: 1,
      lineNumber: 15_000,
      text: "Synthetic line 14999 mentions Alpha and Beta."
    });
    expect(elapsedMs).toBeLessThan(12_000);
  }, 15_000);
});
