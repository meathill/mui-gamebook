import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import {
  buildLocaleAlternates,
  LOCALE_BCP47,
  LOCALE_OG,
  LOCALE_SITE_NAME,
  locales,
  withLocalePrefix,
  type Locale,
} from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getFeaturedGames } from '@/lib/games';

import JsonLd from '@/components/JsonLd';
import {
  HeroSection,
  FeaturesSection,
  HighlightsSection,
  FaqSection,
  GameCard,
  WorkflowSection,
  SkillsSection,
  CtaSection,
  BlogPreviewSection,
  AiCreationInfographic,
} from '@/components/home';

export const revalidate = 3600;

// Bing 高展示搜索词对应的作品固定出现在首页精选（issue #5）
const FEATURED_SLUGS = ['zhumadian-exorcist', 'the-steam-punk-dream-of-the-red-chamber'];
// FAQ 内容的 key 列表：FaqSection 渲染与 FAQPage 结构化数据共用一份
const FAQ_KEYS = ['whatIs', 'howCreate', 'pricing', 'export', 'aiRole'];

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('homeTitle');
  const description = t('homeDescription');
  const siteName = LOCALE_SITE_NAME[locale];
  const alternateLocale = locales.filter((loc) => loc !== locale).map((loc) => LOCALE_OG[loc]);

  return {
    title: { absolute: title },
    description,
    alternates: buildLocaleAlternates('/', locale),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: LOCALE_OG[locale],
      alternateLocale,
      siteName,
      url: withLocalePrefix('/', locale),
      images: [{ url: '/hero-bg.png', width: 1200, height: 630 }],
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);

  // Headless 模式：读 process.env（OpenNext 会把 wrangler vars 注入），避免
  // getCloudflareContext 参与公开首页渲染路径（issue #22）。
  if ((process.env.HEADLESS_MODE as string | undefined) === 'true') {
    if (!process.env.COOKIE_DOMAIN) {
      throw new Error('HEADLESS_MODE 启用时必须配置 COOKIE_DOMAIN');
    }
    redirect('/admin');
  }

  const [games, t, tMeta] = await Promise.all([
    getFeaturedGames({ pinnedSlugs: FEATURED_SLUGS, limit: 6, preferLanguage: locale }),
    getTranslations('home'),
    getTranslations('meta'),
  ]);

  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const siteUrl = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: LOCALE_SITE_NAME[locale],
    alternateName: locale === 'zh' ? ['MuiStory', 'Muistory'] : ['姆伊游戏书', 'Muistory'],
    url: siteUrl,
    description: tMeta('homeDescription'),
    inLanguage: LOCALE_BCP47[locale],
  };
  const faqItems = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.question`),
    answer: t(`faq.${key}.answer`),
  }));
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />

      <HeroSection />
      <AiCreationInfographic />
      <FeaturesSection />
      <HighlightsSection />
      <WorkflowSection />
      <SkillsSection />

      {games.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('recentGames')}</h2>
                <p className="mt-2 text-gray-600">{t('recentGamesSubtitle')}</p>
              </div>
              <Link
                href="/games"
                className="inline-flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium text-sm shrink-0">
                {t('viewAll')}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => (
                <GameCard
                  key={game.slug}
                  game={game}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <BlogPreviewSection />

      <FaqSection
        title={t('faq.title')}
        subtitle={t('faq.subtitle')}
        items={faqItems}
      />

      <CtaSection />
    </div>
  );
}
