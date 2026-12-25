import type { MetadataRoute } from 'next';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import { LOCALE_CMS_MAP, locales, withLocalePrefix } from '@/i18n/config';
import { getPublishedGames, getAllTags } from '@/lib/games';
import { getPublishedPosts } from '@/lib/blog';

// Next 要求 segment 配置是字面量，不能从模块导入
export const revalidate = 3600;

/**
 * 时间戳可能是秒或毫秒；缺失或脏值时返回 undefined，
 * 避免 new Date(NaN) 产生 Invalid Date 导致整个 sitemap 序列化 500。
 */
function toLastModified(timestamp: unknown): Date | undefined {
  const value = Number(timestamp);
  if (!Number.isFinite(value) || value <= 0) {
    return undefined;
  }
  return value < 1e12 ? new Date(value * 1000) : new Date(value);
}

function buildUrl(baseUrl: string, pathname: string, locale: (typeof locales)[number]): string {
  const prefixed = withLocalePrefix(pathname, locale);
  if (prefixed === '/') return baseUrl;
  return `${baseUrl}${prefixed}`;
}

function buildAlternates(baseUrl: string, pathname: string) {
  return {
    languages: {
      'zh-CN': buildUrl(baseUrl, pathname, 'zh'),
      en: buildUrl(baseUrl, pathname, 'en'),
      ja: buildUrl(baseUrl, pathname, 'ja'),
      'x-default': buildUrl(baseUrl, pathname, 'zh'),
    },
  };
}

function expandLocalizedEntries(
  baseUrl: string,
  items: Array<{
    pathname: string;
    lastModified?: Date;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }>,
): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const item of items) {
    const alternates = buildAlternates(baseUrl, item.pathname);
    for (const locale of locales) {
      entries.push({
        url: buildUrl(baseUrl, item.pathname, locale),
        ...(item.lastModified ? { lastModified: item.lastModified } : {}),
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates,
      });
    }
  }
  return entries;
}

const STATIC_ROUTES: Array<{
  pathname: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { pathname: '/', changeFrequency: 'daily', priority: 1 },
  { pathname: '/games', changeFrequency: 'daily', priority: 0.9 },
  { pathname: '/interactive-fiction', changeFrequency: 'weekly', priority: 0.8 },
  { pathname: '/how-to-play', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/create', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/skills', changeFrequency: 'weekly', priority: 0.7 },
  { pathname: '/skills/setup', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/skills/create-game', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/skills/upgrade-game', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/skills/create-minigame', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/skills/validate-game', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/pricing', changeFrequency: 'weekly', priority: 0.7 },
  { pathname: '/blog', changeFrequency: 'weekly', priority: 0.7 },
  { pathname: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/contact', changeFrequency: 'monthly', priority: 0.5 },
  { pathname: '/open', changeFrequency: 'monthly', priority: 0.5 },
  { pathname: '/privacy', changeFrequency: 'monthly', priority: 0.3 },
  { pathname: '/terms', changeFrequency: 'monthly', priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const staticPages = expandLocalizedEntries(baseUrl, STATIC_ROUTES);

  // 每段独立 try/catch，避免单数据源失败导致整站 sitemap 500（Ahrefs 会判为 text/plain）
  let games: Awaited<ReturnType<typeof getPublishedGames>> = [];
  try {
    games = await getPublishedGames();
  } catch (e) {
    console.error('sitemap: getPublishedGames failed', e);
  }
  const gamePages = expandLocalizedEntries(
    baseUrl,
    games.map((game) => ({
      pathname: `/play/${game.slug}`,
      lastModified: toLastModified(game.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  );

  let tags: Awaited<ReturnType<typeof getAllTags>> = [];
  try {
    tags = await getAllTags();
  } catch (e) {
    console.error('sitemap: getAllTags failed', e);
  }
  const tagPages = expandLocalizedEntries(
    baseUrl,
    tags.map((tagInfo) => ({
      pathname: `/tags/${encodeURIComponent(tagInfo.tag)}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
  );

  const blogPages: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    try {
      const data = await getPublishedPosts({ limit: 100, locale: LOCALE_CMS_MAP[locale] });
      for (const post of data.docs) {
        blogPages.push({
          url: buildUrl(baseUrl, `/blog/${post.slug}`, locale),
          lastModified: toLastModified(post.updatedAt),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        });
      }
    } catch (e) {
      console.error(`sitemap: getPublishedPosts (${locale}) failed`, e);
    }
  }

  return [...staticPages, ...gamePages, ...tagPages, ...blogPages];
}
