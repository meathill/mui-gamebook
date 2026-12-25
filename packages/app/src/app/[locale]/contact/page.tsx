import { ChatCircleIcon, EnvelopeIcon, GithubLogoIcon, TwitterLogoIcon } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { QQ_GROUP_NAME, QQ_GROUP_NUMBER, QQ_GROUP_QR_SRC } from '@/components/QQGroupInvite';
import { buildLocaleAlternates, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });
  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    alternates: buildLocaleAlternates('/contact', locale),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const isZh = locale === 'zh';

  const contactMethods = [
    {
      key: 'email',
      icon: EnvelopeIcon,
      href: 'mailto:meathill@gmail.com',
      value: 'meathill@gmail.com',
    },
    {
      key: 'github',
      icon: GithubLogoIcon,
      href: 'https://github.com/meathill',
      value: 'github.com/meathill',
    },
    {
      key: 'twitter',
      icon: TwitterLogoIcon,
      href: 'https://x.com/meathill1',
      value: '@meathill1',
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold mb-4">{t('heroTitle')}</h1>
          <p className="text-lg text-white/90">{t('heroSubtitle')}</p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{t('contactTitle')}</h2>
          <div className={`grid gap-6 ${isZh ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
            {contactMethods.map(({ key, icon: Icon, href, value }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{t(`methods.${key}.title`)}</h3>
                <p className="text-orange-600 text-sm">{value}</p>
              </a>
            ))}
            {/* QQ 群：仅中文展示，/contact#qq 可直达 */}
            {isZh && (
              <div
                id="qq"
                className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-md scroll-mt-24">
                <img
                  src={QQ_GROUP_QR_SRC}
                  width={112}
                  height={140}
                  loading="lazy"
                  decoding="async"
                  alt={`QQ 群「${QQ_GROUP_NAME}」二维码，群号 ${QQ_GROUP_NUMBER}`}
                  className="rounded-lg border border-gray-200 mb-3"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">QQ 群</h3>
                <p className="text-orange-600 text-sm font-mono select-all">{QQ_GROUP_NUMBER}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Open Source */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('openSourceTitle')}</h2>
            <p className="text-gray-600">{t('openSourceSubtitle')}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border border-orange-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center flex-shrink-0">
                <GithubLogoIcon
                  weight="fill"
                  className="w-6 h-6 text-white"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">meathill/mui-gamebook</h3>
                <p className="text-gray-600 mb-4">{t('repoDescription')}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    TypeScript
                  </span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    Next.js
                  </span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    Cloudflare
                  </span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    MIT License
                  </span>
                </div>
                <a
                  href="https://github.com/meathill/mui-gamebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors font-medium">
                  <GithubLogoIcon
                    weight="fill"
                    className="w-5 h-5"
                  />
                  {t('viewOnGithub')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contributing */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{t('contributingTitle')}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <ChatCircleIcon className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('contributing.issues.title')}</h3>
              <p className="text-gray-600 text-sm mb-4">{t('contributing.issues.description')}</p>
              <a
                href="https://github.com/meathill/mui-gamebook/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                {t('contributing.issues.link')} →
              </a>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <GithubLogoIcon
                weight="fill"
                className="w-8 h-8 text-orange-500 mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('contributing.pullRequests.title')}</h3>
              <p className="text-gray-600 text-sm mb-4">{t('contributing.pullRequests.description')}</p>
              <a
                href="https://github.com/meathill/mui-gamebook/pulls"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                {t('contributing.pullRequests.link')} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">{t('ctaTitle')}</h2>
          <p className="text-gray-300 mb-6">{t('ctaContent')}</p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all">
            {t('ctaButton')}
          </Link>
        </div>
      </section>
    </div>
  );
}
