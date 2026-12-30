import { displayWidth } from '@/lib/search-snippet';

const MOBILE_LINE_WIDTH = 40;
const DESKTOP_LINE_WIDTH = 76;
const MAX_PREVIEW_LINES = 4.5;

export type IntroCollapseMode = 'none' | 'mobile-only' | 'always';

function estimateTextLines(lines: string[], lineWidth: number): number {
  let total = 0;
  for (const line of lines) {
    const isHeading = /^#{1,6}\s/.test(line);
    const contentWidth = displayWidth(line.replace(/^#{1,6}\s+/, ''));
    const wrapped = Math.max(1, Math.ceil(contentWidth / lineWidth));
    total += isHeading ? wrapped + 0.5 : wrapped;
  }
  return total + (lines.length - 1) * 0.6;
}

// 纯函数估算简介行数，保证 SSR 与客户端水合首帧折叠态一致（0 CLS）且保留完整 DOM 供索引。
export function getIntroCollapseMode(text?: string): IntroCollapseMode {
  if (!text) return 'none';
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (lines.length === 0) return 'none';
  if (estimateTextLines(lines, DESKTOP_LINE_WIDTH) > MAX_PREVIEW_LINES) return 'always';
  if (estimateTextLines(lines, MOBILE_LINE_WIDTH) > MAX_PREVIEW_LINES) return 'mobile-only';
  return 'none';
}
