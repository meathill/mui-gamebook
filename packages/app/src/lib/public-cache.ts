import { publicWorks } from './authors';
import { revalidatePath } from 'next/cache';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import {
  buildCatalogIndexNowUrls,
  isIndexNowEligibleSiteUrl,
  normalizeIndexNowSiteUrl,
  submitIndexNow,
} from '@/lib/indexnow';
import { EDGE_PURGE_DELAY_MS, purgeEdgeHtmlCache, type EdgeCacheContext } from '@/lib/workers-cache';

export const PUBLISHED_GAME_CACHE_CONTROL = 'public, max-age=3600, s-maxage=3600';
export const PRIVATE_GAME_CACHE_CONTROL = 'private, no-store';

export type RevalidatePublicCatalogOptions = {
  ownerId?: string | null;
  slug?: string | null;
  previousSlug?: string | null;
  extraSlugs?: string[];
  tags?: string | string[] | null;
  previousTags?: string | string[] | null;
  extraTags?: Array<string | string[] | null | undefined>;
  notifyIndexNow?: boolean;
};

export function parseTagList(tags: string | string[] | null | undefined): string[] {
  if (Array.isArray(tags)) {
    return tags.filter((tag) => typeof tag === 'string' && tag.trim().length > 0).map((tag) => tag.trim());
  }
  if (!tags) return [];
  try {
    const parsed: unknown = JSON.parse(tags);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((tag): tag is string => typeof tag === 'string' && tag.trim().length > 0)
      .map((tag) => tag.trim());
  } catch {
    return [];
  }
}

function collectUniqueStrings(items: Array<string | null | undefined>): string[] {
  const result: string[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const trimmed = item?.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

function schedulePostRevalidateTasks(options: { slugs: string[]; tags: string[]; notifyIndexNow: boolean }) {
  try {
    const { ctx } = getCloudflareContext() as { ctx: EdgeCacheContext };
    if (!ctx?.waitUntil) return;

    const shouldPurge = Boolean(ctx.cache?.purge);
    const siteUrl = normalizeIndexNowSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
    const shouldNotifyIndexNow =
      options.notifyIndexNow && isIndexNowEligibleSiteUrl(siteUrl, process.env.NEXT_PUBLIC_HEADLESS_MODE);

    if (!shouldPurge && !shouldNotifyIndexNow) return;

    ctx.waitUntil(
      (async () => {
        if (shouldPurge) {
          await purgeEdgeHtmlCache(ctx, EDGE_PURGE_DELAY_MS);
        }
        if (shouldNotifyIndexNow) {
          try {
            const urls = buildCatalogIndexNowUrls(siteUrl, { slugs: options.slugs, tags: options.tags });
            const result = await submitIndexNow(urls, { siteUrl });
            if (!result.ok) {
              console.error('[indexnow] 自动提交失败:', result.error);
            }
          } catch (error) {
            console.error('[indexnow] 自动提交异常:', error);
          }
        }
      })(),
    );
  } catch {
    // 构建期 / 单测无 CF 上下文，跳过边缘 purge 与 IndexNow 推送
  }
}

import { locales, withLocalePrefix } from '@/i18n/config';

/**
 * 作品发布 / 下架 / 删除后，清掉三语目录、sitemap 和该作播放页的 ISR 缓存，
 * 并延迟 purge Workers Cache 边缘 HTML（issue #22），按需异步推送 IndexNow（issue #42）。
 */
export async function revalidatePublicCatalog(options?: RevalidatePublicCatalogOptions) {
  if (options?.ownerId) await revalidateAuthor(options.ownerId);
  const slugs = collectUniqueStrings([options?.slug, options?.previousSlug, ...(options?.extraSlugs ?? [])]);
  const tags = collectUniqueStrings([
    ...parseTagList(options?.tags),
    ...parseTagList(options?.previousTags),
    ...(options?.extraTags ?? []).flatMap((item) => parseTagList(item)),
  ]);

  for (const locale of locales) {
    // 用 page 级失效首页，避免 `layout` 把整站 `_N_T_/layout` 打成失效（#22）
    revalidatePath(withLocalePrefix('/', locale));
    revalidatePath(withLocalePrefix('/games', locale), 'layout');
    revalidatePath(withLocalePrefix('/blog', locale), 'layout');

    for (const slug of slugs) {
      revalidatePath(withLocalePrefix(`/play/${slug}`, locale));
    }

    for (const tag of tags) {
      revalidatePath(withLocalePrefix(`/tags/${encodeURIComponent(tag)}`, locale), 'layout');
    }
  }

  revalidatePath('/sitemap.xml');

  schedulePostRevalidateTasks({
    slugs,
    tags,
    notifyIndexNow: Boolean(options?.notifyIndexNow),
  });
}

// 用 LEFT JOIN 保留下架最后一部作品后的主页路径。名片包含作品总数，因此其余作品也要刷新。
export async function revalidateAuthor(ownerId: string, purgeEdge = false) {
  const { env } = getCloudflareContext();
  const { results } = await env.DB.prepare(`SELECT a.code,g.slug,g.id FROM AuthorProfiles a
    LEFT JOIN Games g ON g.owner_id=a.user_id AND ${publicWorks('g')}
    WHERE a.user_id=?`)
    .bind(ownerId)
    .all<{ code: string; slug: string | null; id: number | null }>();
  if (!results.length) return;
  for (const locale of locales) {
    revalidatePath(withLocalePrefix(`/authors/${results[0].code}`, locale));
    for (const game of results) {
      if (game.slug) revalidatePath(withLocalePrefix(`/play/${game.slug}`, locale));
      if (game.id !== null && String(game.id) !== game.slug)
        revalidatePath(withLocalePrefix(`/play/${game.id}`, locale));
    }
  }
  if (purgeEdge) schedulePostRevalidateTasks({ slugs: [], tags: [], notifyIndexNow: false });
}
