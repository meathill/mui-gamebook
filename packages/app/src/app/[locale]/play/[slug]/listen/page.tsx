import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import AudiobookListener from '@/components/game-player/audiobook/AudiobookListener';
import { buildLocaleAlternates, LOCALE_OG, LOCALE_SITE_NAME, withLocalePrefix, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cachedGetGameBySlug } from '@/lib/games';

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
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
    const tErrors = await getTranslations({ locale, namespace: 'errors' });

    if (!game) {
      return {
        title: tErrors('notFound'),
        robots: { index: false, follow: true },
      };
    }

    const tAudiobook = await getTranslations({ locale, namespace: 'game.audiobook' });
    const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
    const title = tAudiobook('pageTitle', { title: game.title });
    const description = game.description || tAudiobook('empty');
    const url = `${baseUrl}${withLocalePrefix(`/play/${slug}/listen`, locale)}`;

    return {
      title,
      description,
      alternates: buildLocaleAlternates(`/play/${slug}/listen`, locale),
      openGraph: {
        title,
        description,
        type: 'article',
        locale: LOCALE_OG[locale],
        siteName: LOCALE_SITE_NAME[locale],
        url,
      },
    };
  } catch {
    return {
      title: 'Not Found',
      robots: { index: false, follow: true },
    };
  }
}

export default async function ListenPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);

  const [game, tHeader, tAudiobook] = await Promise.all([
    cachedGetGameBySlug(slug),
    getTranslations('header'),
    getTranslations('game.audiobook'),
  ]);

  if (!game) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col">
      <nav
        aria-label="Breadcrumb"
        className="max-w-6xl w-full mx-auto px-4 pt-5 text-sm text-gray-500">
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
          <li>
            <Link
              href={`/play/${slug}`}
              className="hover:text-gray-900 transition-colors truncate max-w-[14rem] inline-block align-bottom">
              {locale === 'en' ? game.title : `《${game.title}》`}
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li
            className="text-gray-900"
            aria-current="page">
            {tAudiobook('breadcrumb')}
          </li>
        </ol>
      </nav>

      <AudiobookListener
        game={game}
        slug={slug}
      />
    </main>
  );
}
