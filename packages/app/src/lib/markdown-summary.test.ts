import {
  markdownSummaryDeferredLimitBytes,
  markdownSummaryDeferredLimitChars,
  markdownSummaryMode
} from "./markdown-summary";

describe("markdown summary scheduling", () => {
  it("defers summaries for medium documents below the visual rendering limit", () => {
    expect(markdownSummaryDeferredLimitBytes).toBe(64_000);
    expect(markdownSummaryDeferredLimitChars).toBe(64_000);
    expect(markdownSummaryMode("# Small", {
      sizeBytes: markdownSummaryDeferredLimitBytes - 1
    })).toBe("immediate");
    expect(markdownSummaryMode("# Medium", {
      sizeBytes: markdownSummaryDeferredLimitBytes
    })).toBe("idle");
    expect(markdownSummaryMode("x".repeat(markdownSummaryDeferredLimitChars))).toBe("idle");
    expect(markdownSummaryMode("# Synthetic issue", {
      sizeBytes: 254_775
    })).toBe("idle");
  });

  it("does not defer summaries for documents blocked from visual rendering", () => {
    expect(markdownSummaryMode("# Large", {
      sizeBytes: 1_000_000
    })).toBe("blocked");
  });
});
