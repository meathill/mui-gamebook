import { cache } from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import Link from 'next/link';
import { TagIcon, ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr';
import { getGamesByTag } from '@/lib/games';
import { catalogPageHref } from '@/lib/catalog-path';
import GameCard from '@/components/home/GameCard';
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

export async function TagCatalog({ tag, page }: { tag: string; page: number }) {
  const decodedTag = safeDecodeTag(tag);
  const currentPage = Math.max(1, page);
  const [t, { games, total }] = await Promise.all([getTranslations('tags'), getTagPageData(decodedTag, currentPage)]);

  const totalPages = Math.ceil(total / TAG_PAGE_SIZE);

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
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
