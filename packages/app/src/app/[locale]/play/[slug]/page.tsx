import { formatLongDate, getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import { ClockIcon, GlobeIcon, QuestionIcon, UserIcon } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import GamePlayer from '@/components/GamePlayer';
import { GamePlayerImmersive } from '@/components/game-player';
import CommentDialog from '@/components/game-player/CommentDialog';
import RatingSummary from '@/components/game-player/RatingSummary';
import JsonLd from '@/components/JsonLd';
import PlayWebMcpTools from '@/components/PlayWebMcpTools';
import RelatedGames from '@/components/RelatedGames';
import {
  buildLocaleAlternates,
  LOCALE_BCP47,
  LOCALE_OG,
  LOCALE_SITE_NAME,
  type Locale,
  withLocalePrefix,
} from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cachedGetGameBySlug } from '@/lib/games';
import { buildGameSearchMetadata } from '@/lib/search-snippet';

export const revalidate = 3600;
export const dynamicParams = true;

// 不在构建期拉 D1 / 线上快照：避免把按需 ISR 路径钉成动态（issue #22）。
export function generateStaticParams() {
  return [];
}

type GameForLd = NonNullable<Awaited<ReturnType<typeof cachedGetGameBySlug>>>;

function buildGameJsonLd(game: GameForLd, slug: string, locale: Locale, labels: { home: string; games: string }) {
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const localizedHome = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const localizedGames = `${baseUrl}${withLocalePrefix('/games', locale)}`;
  const localizedPlay = `${baseUrl}${withLocalePrefix(`/play/${slug}`, locale)}`;
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: labels.home, item: localizedHome },
      { '@type': 'ListItem', position: 2, name: labels.games, item: localizedGames },
      { '@type': 'ListItem', position: 3, name: game.title },
    ],
  };
  const safeCover = game.cover_image?.includes('picsum.photos') ? undefined : game.cover_image || undefined;
  const gameLanguage: Locale = game.language ?? 'zh';
  const gameLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    url: localizedPlay,
    description: game.description || undefined,
    image: safeCover,
    genre: game.tags?.length ? game.tags : undefined,
    gamePlatform: 'Web browser',
    inLanguage: LOCALE_BCP47[gameLanguage],
    dateModified: game.updatedAt || undefined,
    author: game.authorName ? { '@type': 'Person', name: game.authorName } : undefined,
    publisher: { '@type': 'Organization', name: LOCALE_SITE_NAME[locale], url: baseUrl },
    aggregateRating:
      game.ratingCount && game.ratingCount > 0 && typeof game.avgRating === 'number'
        ? {
            '@type': 'AggregateRating',
            ratingValue: Number(game.avgRating.toFixed(1)),
            ratingCount: game.ratingCount,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
  };
  return { breadcrumbLd, gameLd };
}

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { locale: rawLocale, slug } = await params;
    const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
    setRequestLocale(locale);
    const game = await cachedGetGameBySlug(slug);
    const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
    const tErrors = await getTranslations({ locale, namespace: 'errors' });

    if (!game) {
      return {
        title: tErrors('notFound'),
        robots: { index: false, follow: true },
      };
    }

    const search = buildGameSearchMetadata(
      {
        title: game.title,
        description: game.description,
        backgroundStory: game.backgroundStory,
        tags: game.tags,
        sceneCount: Object.keys(game.scenes).length,
      },
      locale,
    );

    const isBlockedCover = game.cover_image?.includes('picsum.photos');
    const coverUrl =
      game.cover_image && !isBlockedCover
        ? game.cover_image.startsWith('http')
          ? game.cover_image
          : `${baseUrl}${game.cover_image.startsWith('/') ? '' : '/'}${game.cover_image}`
        : `${baseUrl}/hero-bg.png`;

    const ogImages = [
      {
        url: coverUrl,
        width: 1200,
        height: 630,
        alt: `${game.title} - ${LOCALE_SITE_NAME[locale]}`,
      },
    ];

    return {
      title: search.title,
      description: search.description,
      alternates: buildLocaleAlternates(`/play/${slug}`, locale),
      openGraph: {
        title: search.socialTitle,
        description: search.description,
        images: ogImages,
        type: 'article',
        locale: LOCALE_OG[locale],
        siteName: LOCALE_SITE_NAME[locale],
        url: `${baseUrl}${withLocalePrefix(`/play/${slug}`, locale)}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: search.socialTitle,
        description: search.description,
        images: ogImages.map((img) => img.url),
      },
    };
  } catch {
    return {
      title: 'Not Found',
      robots: { index: false, follow: true },
    };
  }
}

export default async function PlayPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const [game, t, tHeader, tCommon] = await Promise.all([
    cachedGetGameBySlug(slug),
    getTranslations('game'),
    getTranslations('header'),
    getTranslations('common'),
  ]);

  if (!game) {
    notFound();
  }

  const { breadcrumbLd, gameLd } = buildGameJsonLd(game, slug, locale, {
    home: tHeader('home'),
    games: tHeader('games'),
  });
  const gameLanguage: Locale = game.language ?? 'zh';
  const showLanguageNotice = gameLanguage !== locale;
  const languageNotice = showLanguageNotice ? (
    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
      <GlobeIcon size={13} />
      <span>{tCommon('storyLanguageNotice', { language: tCommon(`languageNames.${gameLanguage}`) })}</span>
    </div>
  ) : null;

  if (game.display_mode === 'immersive') {
    const isFullscreenTitle = game.title_layout === 'fullscreen';
    return (
      <div className={isFullscreenTitle ? 'flex flex-col grow' : 'min-h-screen bg-neutral-100 sm:pt-6 sm:pb-12'}>
        <JsonLd data={breadcrumbLd} />
        <JsonLd data={gameLd} />
        <PlayWebMcpTools
          slug={slug}
          title={game.title}
          sceneIds={Object.keys(game.scenes)}
        />
        {!isFullscreenTitle && (
          <nav
            aria-label="Breadcrumb"
            className="play-extras max-w-3xl mx-auto w-full px-4 sm:px-0 py-3 sm:pt-0 text-sm text-gray-500 flex items-center justify-between gap-3 flex-wrap">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li>
                <Link
                  href="/"
                  className="hover:text-gray-900 transition-colors">
                  {tHeader('home')}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li>
                <Link
                  href="/games"
                  className="hover:text-gray-900 transition-colors">
                  {tHeader('games')}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li
                className="text-gray-900 truncate max-w-[16rem]"
                aria-current="page">
                {locale === 'en' ? game.title : `《${game.title}》`}
              </li>
            </ol>
            {languageNotice}
          </nav>
        )}
        <GamePlayerImmersive
          game={game}
          slug={slug}
          authorName={game.authorName}
          updatedAt={game.updatedAt}
        />

        {game.tags && game.tags.length > 0 && (
          <div className="play-extras max-w-5xl mx-auto px-4 sm:px-0 w-full">
            <RelatedGames
              currentSlug={slug}
              tags={game.tags}
            />
          </div>
        )}
      </div>
    );
  }

  const isFullscreenTitle = game.title_layout === 'fullscreen';

  return (
    <main className={isFullscreenTitle ? 'flex flex-col grow' : 'min-h-screen bg-neutral-100 sm:pt-6 sm:pb-12'}>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={gameLd} />

      {isFullscreenTitle ? (
        <>
          <PlayWebMcpTools
            slug={slug}
            title={game.title}
            sceneIds={Object.keys(game.scenes)}
          />
          <GamePlayer
            game={game}
            slug={slug}
            authorName={game.authorName}
            updatedAt={game.updatedAt}
          />
        </>
      ) : (
        <div className="max-w-3xl mx-auto">
          <PlayWebMcpTools
            slug={slug}
            title={game.title}
            sceneIds={Object.keys(game.scenes)}
          />
          <nav
            aria-label="Breadcrumb"
            className="px-4 sm:px-0 py-3 sm:pt-0 text-sm text-gray-500 flex items-center justify-between gap-3 flex-wrap">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li>
                <Link
                  href="/"
                  className="hover:text-gray-900 transition-colors">
                  {tHeader('home')}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li>
                <Link
                  href="/games"
                  className="hover:text-gray-900 transition-colors">
                  {tHeader('games')}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li
                className="text-gray-900 truncate max-w-[16rem]"
                aria-current="page">
                {locale === 'en' ? game.title : `《${game.title}》`}
              </li>
            </ol>
            {languageNotice}
          </nav>

          {(game.authorName || game.updatedAt) && (
            <div className="px-4 sm:px-0 pb-4 flex items-center gap-4 flex-wrap text-sm text-gray-500">
              {game.authorName && (
                <span className="flex items-center gap-1.5">
                  <UserIcon
                    size={15}
                    className="text-gray-400"
                  />
                  {t('byAuthor', { name: game.authorName })}
                </span>
              )}
              {game.updatedAt && (
                <span className="flex items-center gap-1.5">
                  <ClockIcon
                    size={15}
                    className="text-gray-400"
                  />
                  {t('updatedAt', { date: formatLongDate(game.updatedAt, locale) })}
                </span>
              )}
              <RatingSummary
                avg={game.avgRating}
                count={game.ratingCount}
              />
              <Link
                href="/how-to-play"
                className="flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-medium transition-colors ms-auto">
                <QuestionIcon
                  size={15}
                  weight="fill"
                />
                {t('howToPlay')}
              </Link>
            </div>
          )}
          <div className="bg-white sm:shadow-xl sm:rounded-2xl overflow-hidden">
            <GamePlayer
              game={game}
              slug={slug}
            />
          </div>
        </div>
      )}

      <CommentDialog postId={slug} />

      {game.tags && game.tags.length > 0 && (
        <div className="max-w-5xl mx-auto px-4 sm:px-0 w-full">
          <RelatedGames
            currentSlug={slug}
            tags={game.tags}
          />
        </div>
      )}
    </main>
  );
}
