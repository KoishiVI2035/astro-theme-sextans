/**
 * Estimate reading time in minutes from raw Markdown/MDX body text
 * (300 CJK characters/min + 200 Latin words/min), returning at least 1 minute.
 */
export function estimateReadingMinutes(body: string | undefined): number {
  if (!body) return 1;
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

  const cjkMatches = cleaned.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;
  const withoutCjk = cleaned.replace(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, ' ');
  const wordMatches = withoutCjk.match(/[A-Za-z0-9]+/g);
  const wordCount = wordMatches ? wordMatches.length : 0;

  return Math.max(1, Math.round(cjkCount / 300 + wordCount / 200));
}
