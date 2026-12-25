import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BracketsCurlyIcon,
  CheckCircleIcon,
  FileTextIcon,
  GameControllerIcon,
  HandHeartIcon,
  RocketLaunchIcon,
  SparkleIcon,
} from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import Link from 'next/link';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import JsonLd from '@/components/JsonLd';
import QQGroupInvite from '@/components/QQGroupInvite';
import { buildLocaleAlternates, LOCALE_BCP47, withLocalePrefix, type Locale } from '@/i18n/config';
import { Link as LocaleLink } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'create' });
  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    alternates: buildLocaleAlternates('/create', locale),
  };
}

// 创作与发布说明页（issue #14）：承担「互动小说制作 / 可以独立发布的互动小说」query
export default async function CreatePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const [t, tHeader] = await Promise.all([getTranslations('create'), getTranslations('header')]);
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const homeUrl = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const hubUrl = `${baseUrl}${withLocalePrefix('/interactive-fiction', locale)}`;
  const pageUrl = `${baseUrl}${withLocalePrefix('/create', locale)}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: tHeader('home'), item: homeUrl },
      { '@type': 'ListItem', position: 2, name: t('backToHub'), item: hubUrl },
      { '@type': 'ListItem', position: 3, name: t('heroTitle') },
    ],
  };
  const pageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('pageTitle'),
    description: t('pageDescription'),
    url: pageUrl,
    inLanguage: LOCALE_BCP47[locale],
    breadcrumb: breadcrumbLd,
  };

  const steps = [
    { key: 'step1', icon: FileTextIcon },
    { key: 'step2', icon: SparkleIcon },
    { key: 'step3', icon: BracketsCurlyIcon },
    { key: 'step4', icon: RocketLaunchIcon },
  ];
  const features = [
    { key: 'feature1', icon: HandHeartIcon },
    { key: 'feature2', icon: SparkleIcon },
    { key: 'feature3', icon: CheckCircleIcon },
  ];

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={pageLd} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-900 via-stone-800 to-orange-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <LocaleLink
            href="/interactive-fiction"
            className="inline-flex items-center gap-1.5 text-sm text-stone-300 hover:text-white mb-6 transition-colors">
            <ArrowLeftIcon className="w-4 h-4" />
            {t('backToHub')}
          </LocaleLink>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-6 tracking-tight">{t('heroTitle')}</h1>
          <p className="text-lg sm:text-xl text-stone-200 max-w-3xl mx-auto leading-relaxed">{t('heroSubtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              href="/my/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all">
              {t('ctaCreate')}
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
            <LocaleLink
              href="/games"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all">
              {t('ctaBrowse')}
            </LocaleLink>
          </div>
        </div>
      </section>

      {/* 制作流程 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">{t('workflowTitle')}</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ key, icon: Icon }, index) => (
              <div
                key={key}
                className="bg-stone-50 rounded-2xl p-8 relative">
                <div className="absolute top-6 right-6 text-5xl font-black text-stone-200">{index + 1}</div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{t(`${key}Title`)}</h3>
                <p className="text-gray-600 leading-relaxed">{t(`${key}Content`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 为什么值得做 */}
      <section className="py-16 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">{t('featureTitle')}</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {features.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-400 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{t(`${key}Title`)}</h3>
                <p className="text-gray-600 leading-relaxed">{t(`${key}Content`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">{t('ctaTitle')}</h2>
          <p className="text-gray-300 mb-8">{t('ctaSubtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/my/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all">
              {t('ctaCreate')}
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
            <LocaleLink
              href="/games"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all">
              <GameControllerIcon className="w-5 h-5" />
              {t('ctaBrowse')}
            </LocaleLink>
          </div>
          {/* 创作者交流群：仅中文展示 */}
          {locale === 'zh' && (
            <div className="mt-10 inline-block p-4 bg-white rounded-2xl">
              <QQGroupInvite
                size="sm"
                title="创作者交流群"
                line="写作卡壳、想要新功能？进群和其他作者、开发者直接聊。"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
