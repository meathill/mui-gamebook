import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import {
  ArrowRightIcon,
  ArrowsCounterClockwiseIcon,
  DownloadSimpleIcon,
  GameControllerIcon,
  PlugsConnectedIcon,
  PuzzlePieceIcon,
  ShieldCheckIcon,
} from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import JsonLd from '@/components/JsonLd';
import QQGroupInvite from '@/components/QQGroupInvite';
import { buildLocaleAlternates, withLocalePrefix, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export const revalidate = 3600;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'skills' });
  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    alternates: buildLocaleAlternates('/skills', locale),
  };
}

export default async function SkillsPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const [t, tHeader] = await Promise.all([getTranslations('skills'), getTranslations('header')]);
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const homeUrl = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const skillsUrl = `${baseUrl}${withLocalePrefix('/skills', locale)}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: tHeader('home'), item: homeUrl },
      { '@type': 'ListItem', position: 2, name: 'Skills', item: skillsUrl },
    ],
  };

  const cards = [
    {
      href: '/skills/setup',
      download: '/api/skills/setup/skill-md',
      icon: PlugsConnectedIcon,
      title: t('setupCardTitle'),
      desc: t('setupCardDesc'),
      meta: t('setupCardMeta'),
    },
    {
      href: '/skills/create-game',
      download: '/api/skills/create-game/skill-md',
      icon: GameControllerIcon,
      title: t('createCardTitle'),
      desc: t('createCardDesc'),
      meta: t('createCardMeta'),
    },
    {
      href: '/skills/upgrade-game',
      download: '/api/skills/upgrade-game/skill-md',
      icon: ArrowsCounterClockwiseIcon,
      title: t('upgradeCardTitle'),
      desc: t('upgradeCardDesc'),
      meta: t('upgradeCardMeta'),
    },
    {
      href: '/skills/create-minigame',
      download: '/api/skills/create-minigame/skill-md',
      icon: PuzzlePieceIcon,
      title: t('minigameCardTitle'),
      desc: t('minigameCardDesc'),
      meta: t('minigameCardMeta'),
    },
    {
      href: '/skills/validate-game',
      download: '/api/skills/validate-game/skill-md',
      icon: ShieldCheckIcon,
      title: t('validateCardTitle'),
      desc: t('validateCardDesc'),
      meta: t('validateCardMeta'),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={breadcrumbLd} />

      <section className="bg-gradient-to-br from-stone-900 via-stone-800 to-orange-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-6 tracking-tight">{t('heroTitle')}</h1>
          <p className="text-lg sm:text-xl text-stone-200 max-w-3xl mx-auto leading-relaxed">{t('heroSubtitle')}</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
          {cards.map(({ href, download, icon: Icon, title, desc, meta }) => (
            <div
              key={href}
              className="bg-stone-50 rounded-2xl p-8 border border-stone-100 hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
              <p className="text-gray-600 leading-relaxed mb-2">{desc}</p>
              <p className="text-sm text-stone-400 mb-6">{meta}</p>
              <div className="flex flex-wrap gap-3 mt-auto">
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-700 transition-colors">
                  {t('openSkill')}
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <a
                  href={download}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-stone-200 text-stone-900 rounded-xl font-bold hover:bg-stone-100 transition-colors">
                  <DownloadSimpleIcon className="w-4 h-4" />
                  {t('downloadMd')}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto mt-8">
          <div className="rounded-2xl p-8 border border-dashed border-stone-300 text-center">
            <h2 className="text-xl font-bold text-stone-700 mb-2">{t('comingTitle')}</h2>
            <p className="text-stone-500">{t('comingDesc')}</p>
            {/* QQ 交流群：仅中文展示 */}
            {locale === 'zh' && (
              <div className="mt-6 flex justify-center">
                <QQGroupInvite
                  size="sm"
                  line="加群第一时间获取新 skill、反馈需求。"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
