import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeftIcon, DownloadSimpleIcon } from '@phosphor-icons/react/dist/ssr';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import JsonLd from '@/components/JsonLd';
import CopyButton from '@/components/skills/CopyButton';
import { buildLocaleAlternates, withLocalePrefix, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { CREATE_GAME_STEPS } from '@/lib/skills/create-game';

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
    title: t('createPageTitle'),
    description: t('createPageDescription'),
    alternates: buildLocaleAlternates('/skills/create-game', locale),
  };
}

export default async function CreateGameSkillPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const [t, tHeader] = await Promise.all([getTranslations('skills'), getTranslations('header')]);
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const homeUrl = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const skillsUrl = `${baseUrl}${withLocalePrefix('/skills', locale)}`;
  const pageUrl = `${baseUrl}${withLocalePrefix('/skills/create-game', locale)}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: tHeader('home'), item: homeUrl },
      { '@type': 'ListItem', position: 2, name: 'Skills', item: skillsUrl },
      { '@type': 'ListItem', position: 3, name: t('createCardTitle'), item: pageUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={breadcrumbLd} />

      <section className="bg-gradient-to-br from-stone-900 via-stone-800 to-orange-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 text-sm text-stone-300 hover:text-white mb-6 transition-colors">
            <ArrowLeftIcon className="w-4 h-4" />
            {t('backToSkills')}
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-6 tracking-tight">{t('createHeroTitle')}</h1>
          <p className="text-lg text-stone-200 max-w-3xl leading-relaxed mb-4">{t('createHeroSubtitle')}</p>
          <p className="text-sm text-amber-300 mb-8">{t('orderNote')}</p>
          <a
            href="/api/skills/create-game/skill-md"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-white/20 transition-colors">
            <DownloadSimpleIcon className="w-4 h-4" />
            {t('downloadPack')}
          </a>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {CREATE_GAME_STEPS.map((step, index) => (
            <div
              key={step.slug}
              className="bg-stone-50 rounded-2xl p-8 relative">
              <div className="absolute top-6 right-6 text-5xl font-black text-stone-200">{index + 1}</div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{step.goal}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-sm text-stone-500 font-bold mr-1">{t('toolsLabel')}：</span>
                {step.tools.map((tool) => (
                  <code
                    key={tool}
                    className="bg-white border border-stone-200 px-2 py-0.5 rounded text-xs text-stone-700">
                    {tool}
                  </code>
                ))}
              </div>

              <pre className="bg-white border border-stone-200 text-stone-800 text-sm leading-relaxed p-4 rounded-xl overflow-x-auto whitespace-pre-wrap mb-4">
                {step.prompt}
              </pre>

              <p className="text-sm text-stone-600 mb-6">
                <span className="font-bold">{t('doneLabel')}：</span>
                {step.doneCriteria}
              </p>

              <div className="flex flex-wrap gap-3">
                <CopyButton
                  text={step.prompt}
                  copyLabel={t('copyPrompt')}
                  copiedLabel={t('copied')}
                />
                <a
                  href={`/api/skills/create-game-${step.slug}/skill-md`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-white border border-stone-200 text-stone-900 hover:bg-stone-100 transition-colors">
                  <DownloadSimpleIcon className="w-4 h-4" />
                  {t('downloadStep')}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
