import { cache } from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import Link from 'next/link';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import { TagIcon, ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr';
import { getGamesByTag } from '@/lib/games';
import { catalogPageHref } from '@/lib/catalog-path';
import GameCard from '@/components/home/GameCard';
import JsonLd from '@/components/JsonLd';
import Pagination from '@/components/Pagination';

export const TAG_PAGE_SIZE = 12;

function safeDecodeTag(tag: string): string {
  try {
    return decodeURIComponent(tag).trim();
  } catch {
    return tag.trim();
  }
}

const getTagPageData = cache(async (decodedTag: string, currentPage: number) => {
  const offset = (currentPage - 1) * TAG_PAGE_SIZE;
  return getGamesByTag(decodedTag, {
    limit: TAG_PAGE_SIZE,
    offset,
  });
});

export async function generateTagMetadata(tag: string, page: number): Promise<Metadata> {
  const decodedTag = safeDecodeTag(tag);
  const currentPage = Math.max(1, page);
  const [t, { games }] = await Promise.all([getTranslations('tags'), getTagPageData(decodedTag, currentPage)]);
  const basePath = `/tags/${tag}`;

  return {
    title: t('pageTitle', { tag: decodedTag }),
    description: t('pageDescription', { tag: decodedTag }),
    alternates: { canonical: catalogPageHref(basePath, currentPage) },
    // 真正无公开作品的空标签页或越界分页不进入索引，有效目录保持正常索引（issue #30）
    ...(games.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export function buildTagJsonLd(options: {
  tag: string;
  description: string;
  page: number;
  games: Array<{ slug: string; title: string }>;
  total: number;
  siteUrl?: string;
}) {
  const decodedTag = safeDecodeTag(options.tag);
  const currentPage = Math.max(1, options.page);
  const offset = (currentPage - 1) * TAG_PAGE_SIZE;
  const baseUrl = getPublicSiteUrl(options.siteUrl ?? process.env.NEXT_PUBLIC_SITE_URL);
  const encodedTag = encodeURIComponent(decodedTag);
  const tagBasePath = `/tags/${encodedTag}`;
  const tagFirstPageUrl = `${baseUrl}${tagBasePath}`;
  const canonicalUrl = `${baseUrl}${catalogPageHref(tagBasePath, currentPage)}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement:
      currentPage > 1
        ? [
            { '@type': 'ListItem', position: 1, name: '首页', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: '互动小说', item: `${baseUrl}/games` },
            { '@type': 'ListItem', position: 3, name: decodedTag, item: tagFirstPageUrl },
            { '@type': 'ListItem', position: 4, name: `第 ${currentPage} 页` },
          ]
        : [
            { '@type': 'ListItem', position: 1, name: '首页', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: '互动小说', item: `${baseUrl}/games` },
            { '@type': 'ListItem', position: 3, name: decodedTag },
          ],
  };

  const collectionPageLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: decodedTag,
    description: options.description,
    url: canonicalUrl,
    inLanguage: 'zh-CN',
    isPartOf: {
      '@type': 'WebSite',
      name: '姆伊游戏书',
      url: baseUrl,
    },
    ...(options.games.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: options.total,
            itemListElement: options.games.map((game, index) => ({
              '@type': 'ListItem',
              position: offset + index + 1,
              url: `${baseUrl}/play/${game.slug}`,
              name: game.title,
            })),
          },
        }
      : {}),
  };

  return { breadcrumbLd, collectionPageLd };
}

export async function TagCatalog({ tag, page }: { tag: string; page: number }) {
  const decodedTag = safeDecodeTag(tag);
  const currentPage = Math.max(1, page);
  const [t, { games, total }] = await Promise.all([getTranslations('tags'), getTagPageData(decodedTag, currentPage)]);

  const totalPages = Math.ceil(total / TAG_PAGE_SIZE);
  const { breadcrumbLd, collectionPageLd } = buildTagJsonLd({
    tag,
    description: t('pageDescription', { tag: decodedTag }),
    page: currentPage,
    games,
    total,
  });

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={collectionPageLd} />
      <div className="max-w-6xl mx-auto">
        <Link
          href="/games"
          prefetch={false}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          {t('backToGames')}
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <TagIcon className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">{decodedTag}</h1>
          </div>
          <p className="text-gray-600">{t('gamesCount', { count: total })}</p>
        </div>

        {games.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {games.map((game, index) => (
                <GameCard
                  key={game.slug}
                  game={game}
                  priority={index === 0}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  basePath={`/tags/${tag}`}
                />
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <TagIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">{t('noGames')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
