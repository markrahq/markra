export const largeMarkdownVisualLimitBytes = 1_000_000;
export const largeMarkdownVisualLimitChars = 1_000_000;
export const largeMarkdownVisualLimitLines = 20_000;

type LargeMarkdownVisualMetadata = {
  sizeBytes?: number | null;
};

function lineCountAtLeast(content: string, minimumLines: number) {
  if (!content.length) return false;
  let offset = 0;
  for (let lines = 1; lines < minimumLines; lines += 1) {
    const newline = content.indexOf("\n", offset);
    if (newline < 0) return false;
    offset = newline + 1;
  }
  return true;
}

export function shouldBlockLargeMarkdownVisual(
  content: string,
  metadata: LargeMarkdownVisualMetadata = {}
) {
  if (metadata.sizeBytes !== undefined && metadata.sizeBytes !== null) {
    return metadata.sizeBytes >= largeMarkdownVisualLimitBytes;
  }

  return content.length >= largeMarkdownVisualLimitChars ||
    lineCountAtLeast(content, largeMarkdownVisualLimitLines);
}
