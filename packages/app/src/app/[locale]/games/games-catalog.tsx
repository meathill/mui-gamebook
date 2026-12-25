import type { GameLanguage } from '@roudanio/parser';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocaleAlternates, LOCALE_LABELS, locales, withLocalePrefix, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { getPublishedGames, getPublishedGamesCount } from '@/lib/games';
import { catalogPageHref } from '@/lib/catalog-path';
import { GameCard } from '@/components/home';
import Pagination from '@/components/Pagination';
import JsonLd from '@/components/JsonLd';

export const GAMES_PAGE_SIZE = 12;

export async function generateGamesMetadata(locale: Locale, page: number, language?: GameLanguage): Promise<Metadata> {
  const [t, tCommon, totalCount] = await Promise.all([
    getTranslations({ locale, namespace: 'games' }),
    getTranslations({ locale, namespace: 'common' }),
    language ? getPublishedGamesCount({ language }) : Promise.resolve(1),
  ]);
  const basePath = language ? `/games/l/${language}` : '/games';
  const languageName = language ? tCommon(`languageNames.${language}`) : '';

  return {
    title: language ? t('filteredPageTitle', { language: languageName }) : t('pageTitle'),
    description: language ? t('filteredPageDescription', { language: languageName }) : t('pageDescription'),
    alternates: buildLocaleAlternates(catalogPageHref(basePath, page), locale),
    ...(language && totalCount === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export async function GamesCatalog({
  locale,
  page,
  language,
}: {
  locale: Locale;
  page: number;
  language?: GameLanguage;
}) {
  const currentPage = Math.max(1, page);
  const offset = (currentPage - 1) * GAMES_PAGE_SIZE;
  const basePath = language ? `/games/l/${language}` : '/games';

  const [games, totalCount, t, tCommon] = await Promise.all([
    getPublishedGames({
      limit: GAMES_PAGE_SIZE,
      offset,
      language,
      preferLanguage: language ? undefined : locale,
    }),
    getPublishedGamesCount(language ? { language } : undefined),
    getTranslations('games'),
    getTranslations('common'),
  ]);

  const totalPages = Math.ceil(totalCount / GAMES_PAGE_SIZE);
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const languageName = language ? tCommon(`languageNames.${language}`) : '';
  const heading = language ? t('filteredTitle', { language: languageName }) : t('title');
  const subtitle = language ? t('filteredSubtitle', { language: languageName }) : t('subtitle');

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: heading,
    itemListElement: games.map((game, index) => ({
      '@type': 'ListItem',
      position: offset + index + 1,
      url: `${baseUrl}${withLocalePrefix(`/play/${game.slug}`, locale)}`,
      name: game.title,
    })),
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <JsonLd data={itemListLd} />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{heading}</h1>
          <p className="text-lg text-gray-600">{subtitle}</p>
          <Link
            href="/interactive-fiction"
            prefetch={false}
            className="inline-flex items-center gap-1 mt-4 text-sm text-orange-600 hover:text-orange-700 font-medium transition-colors">
            {t('whatIs')}
          </Link>
        </div>

        {/* 语言筛选 Tab（独立 ISR 路径，不走 searchParams） */}
        <nav
          aria-label="Language filter"
          className="flex items-center justify-center gap-2 flex-wrap mb-8">
          <Link
            href="/games"
            prefetch={false}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              !language
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:text-gray-900'
            }`}>
            {t('allLanguages')}
          </Link>
          {locales.map((code) => (
            <Link
              key={code}
              href={`/games/l/${code}`}
              prefetch={false}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                language === code
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:text-gray-900'
              }`}>
              {LOCALE_LABELS[code]}
            </Link>
          ))}
        </nav>

        {games.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-12">
              {games.map((game, index) => (
                <GameCard
                  key={game.slug}
                  game={game}
                  priority={index === 0}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath={basePath}
            />
          </>
        ) : (
          <div className="text-center text-gray-500 py-16 bg-white rounded-xl">
            {language ? t('emptyFiltered') : t('noGames')}
          </div>
        )}
      </div>
    </div>
  );
}
