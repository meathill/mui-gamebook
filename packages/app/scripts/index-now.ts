/**
 * IndexNow 提交脚本 - 用于 Bing / Yandex 等支持 IndexNow 的搜索引擎
 *
 * 使用方法：
 *   pnpm --filter @mui-gamebook/app index-now --all
 *   pnpm --filter @mui-gamebook/app index-now --all --dry-run
 *   pnpm --filter @mui-gamebook/app index-now https://muistory.com/play/new-game
 */

import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { INDEXNOW_KEY, normalizeIndexNowSiteUrl, submitIndexNow } from '../src/lib/indexnow.ts';

const SITE_URL = normalizeIndexNowSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

function verifyPublicKeyFile(key: string): void {
  const keyFilePath = resolve(import.meta.dirname, '../public', `${key}.txt`);
  if (!existsSync(keyFilePath)) {
    throw new Error(`缺少 IndexNow 公钥文件: ${keyFilePath}`);
  }
  const content = readFileSync(keyFilePath, 'utf-8').trim();
  if (content !== key) {
    throw new Error(`IndexNow 公钥文件内容不匹配（期望 ${key}，实际 ${content}）`);
  }
}

async function fetchSitemapUrls(): Promise<string[]> {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`正在获取 sitemap: ${sitemapUrl}`);

  const response = await fetch(sitemapUrl, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) {
    throw new Error(`获取 sitemap 失败: ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();
  const urls: string[] = [];
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.push(match[1].trim());
  }

  console.log(`从 sitemap 获取到 ${urls.length} 个 URL`);
  return urls;
}

function printHelp(): void {
  console.log(`
IndexNow 提交脚本 - 用于 Bing / Yandex 等搜索引擎

使用方法：
  node --experimental-strip-types scripts/index-now.ts [options] [urls...]

选项：
  --all       提交 sitemap 中的所有 URL
  --dry-run   仅校验公钥文件并预览待提交 URL，不发送请求
  --help      显示帮助信息

示例：
  pnpm --filter @mui-gamebook/app index-now --all
  pnpm --filter @mui-gamebook/app index-now --all --dry-run
  pnpm --filter @mui-gamebook/app index-now https://muistory.com/play/new-game

环境变量：
  NEXT_PUBLIC_SITE_URL  可选，网站 URL（默认：https://muistory.com）
`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help')) {
    printHelp();
    return;
  }

  verifyPublicKeyFile(INDEXNOW_KEY);
  const dryRun = args.includes('--dry-run');
  const useAll = args.includes('--all');

  let urls: string[];
  if (useAll) {
    urls = await fetchSitemapUrls();
  } else {
    urls = args.filter((arg) => !arg.startsWith('--'));
    for (const url of urls) {
      try {
        new URL(url);
      } catch {
        throw new Error(`无效的 URL: ${url}`);
      }
    }
  }

  if (urls.length === 0) {
    console.log('没有 URL 需要提交');
    return;
  }

  console.log(`IndexNow Key: ${INDEXNOW_KEY}（public/${INDEXNOW_KEY}.txt 校验通过）`);
  console.log(`目标站点: ${SITE_URL}，共 ${urls.length} 个 URL`);
  console.log('示例 URL:\n  ' + urls.slice(0, 5).join('\n  '));
  if (urls.length > 5) {
    console.log(`  ... 以及另外 ${urls.length - 5} 个 URL`);
  }

  if (dryRun) {
    console.log('✅ --dry-run 校验完成，未发送提交请求');
    return;
  }

  const result = await submitIndexNow(urls, { siteUrl: SITE_URL, key: INDEXNOW_KEY });
  if (!result.ok) {
    throw new Error(`提交失败: ${result.error}`);
  }

  console.log(`✅ 提交成功！命中端点: ${result.endpoint}，状态码: ${result.status}，共提交 ${result.submitted} 个 URL`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error('❌ 错误:', message);
  process.exit(1);
});
