import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const APP_ROOT = path.resolve(__dirname, '../..');
const CJK_REGEX = /[\u4e00-\u9fff]/;

const SCAN_DIRS = ['src/app/[locale]', 'src/components/home', 'src/components/pricing', 'src/components/game-player'];

const SCAN_FILES = [
  'src/components/Header.tsx',
  'src/components/Footer.tsx',
  'src/components/Pagination.tsx',
  'src/components/PaginationLinkIndicator.tsx',
  'src/components/ShareButton.tsx',
  'src/components/Comment.tsx',
  'src/components/RelatedGames.tsx',
  'src/components/Dialog.tsx',
  'src/components/GamePlayer.tsx',
  'src/components/AppShell.tsx',
  'src/components/admin/UserDropdown.tsx',
  'src/components/ui/pagination.tsx',
  'src/components/ui/dialog.tsx',
];

const STUDIO_SCAN_DIRS = [
  'src/app/(studio)/(my)',
  'src/app/(studio)/preview',
  'src/components/my',
  'src/components/editor',
];

const STUDIO_SCAN_FILES = [
  'src/app/(studio)/error.tsx',
  'src/app/(studio)/not-found.tsx',
  'src/components/admin/CreateGameModal.tsx',
];

/**
 * 明确允许保留的中文内容（均按 locale === 'zh' 门控、纯中文社区渠道或品牌别名/内部报错）。
 * 键为相对于 packages/app 的路径，值为允许匹配的片段列表。
 */
const ALLOWED_LINE_SUBSTRINGS: Record<string, string[]> = {
  'src/app/[locale]/page.tsx': ["'姆伊游戏书'", 'HEADLESS_MODE'],
  'src/app/[locale]/contact/page.tsx': ['QQ', '交流群', '创作', '读者'],
  'src/app/[locale]/create/page.tsx': ['QQ', '交流群', '创作者', '进群'],
  'src/app/[locale]/skills/page.tsx': ['QQ', '交流群', '加群'],
  'src/components/home/HighlightsSection.tsx': ['QQ', '交流群', '反馈', '也可以'],
  'src/components/home/QQGroupInvite.tsx': ['QQ', '交流群', '二维码', '群号', '加群', '扫码', '复制', '姆伊'],
  'src/components/game-player/EndScreen.tsx': ['QQ', '交流群', '玩家'],
  'src/components/ShareButton.tsx': ['>微<'],
  'src/components/editor/EditorSettingsTab.tsx': ['QQ 群', '>中文<', '>日本語<'],
};

function collectFiles(dirRelative: string): string[] {
  const dirAbs = path.join(APP_ROOT, dirRelative);
  if (!fs.existsSync(dirAbs)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
    const entryRel = path.posix.join(dirRelative, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(entryRel));
    } else if (/\.(ts|tsx)$/.test(entry.name) && !/\.(test|spec)\.(ts|tsx)$/.test(entry.name)) {
      results.push(entryRel);
    }
  }
  return results;
}

/** 剥离块注释与行注释，保留原始行号以便精准定位 */
function stripComments(source: string): string[] {
  const withoutBlock = source.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, ' '));
  return withoutBlock.split('\n').map((line) => {
    const stripped = line.replace(/(?<!:)\/\/.*$/, '');
    return stripped;
  });
}

function isAllowedLine(relPath: string, line: string): boolean {
  const trimmed = line.trim();
  if (/console\.(log|warn|error|info|debug)\s*\(/.test(trimmed)) return true;
  if (/^\s*\{?\s*\/\*/.test(trimmed)) return true;
  const allowlist = ALLOWED_LINE_SUBSTRINGS[relPath];
  if (!allowlist) return false;
  return allowlist.some((token) => trimmed.includes(token));
}

describe('公开页面与播放器禁止硬编码中文文案', () => {
  it('扫描目标文件不应包含未允许的硬编码 CJK 文案', () => {
    const files = Array.from(new Set([...SCAN_DIRS.flatMap(collectFiles), ...SCAN_FILES])).filter((relPath) =>
      fs.existsSync(path.join(APP_ROOT, relPath)),
    );

    const violations: string[] = [];
    for (const relPath of files) {
      const source = fs.readFileSync(path.join(APP_ROOT, relPath), 'utf8');
      const lines = stripComments(source);
      lines.forEach((line, index) => {
        if (!CJK_REGEX.test(line)) return;
        if (isAllowedLine(relPath, line)) return;
        violations.push(`${relPath}:${index + 1}: ${line.trim()}`);
      });
    }

    expect(violations).toEqual([]);
  });

  it('Studio /my 与编辑器文件不应包含未允许的硬编码 CJK 文案', () => {
    const files = Array.from(new Set([...STUDIO_SCAN_DIRS.flatMap(collectFiles), ...STUDIO_SCAN_FILES])).filter(
      (relPath) => fs.existsSync(path.join(APP_ROOT, relPath)),
    );

    const violations: string[] = [];
    for (const relPath of files) {
      const source = fs.readFileSync(path.join(APP_ROOT, relPath), 'utf8');
      const lines = stripComments(source);
      lines.forEach((line, index) => {
        if (!CJK_REGEX.test(line)) return;
        if (isAllowedLine(relPath, line)) return;
        violations.push(`${relPath}:${index + 1}: ${line.trim()}`);
      });
    }

    expect(violations).toEqual([]);
  });
});
