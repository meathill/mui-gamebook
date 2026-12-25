import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import AppShell from '@/components/AppShell';
import { pickClientMessages } from '@/i18n/client-messages';
import { LOCALE_OG, LOCALE_SITE_NAME, LOCALE_TITLE_SUFFIX, locales, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  const siteName = LOCALE_SITE_NAME[locale];
  const alternateLocale = locales.filter((loc) => loc !== locale).map((loc) => LOCALE_OG[loc]);

  return {
    metadataBase: new URL(getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL)),
    title: {
      template: `%s${LOCALE_TITLE_SUFFIX[locale]}`,
      default: t('defaultTitle'),
    },
    description: t('defaultDescription'),
    openGraph: {
      title: t('defaultTitle'),
      description: t('defaultDescription'),
      type: 'website',
      locale: LOCALE_OG[locale],
      alternateLocale,
      siteName,
      url: '/',
      images: [{ url: '/hero-bg.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('defaultTitle'),
      description: t('defaultDescription'),
      images: ['/hero-bg.png'],
    },
    robots: process.env.NEXT_PUBLIC_HEADLESS_MODE ? { index: false, follow: false } : undefined,
  };
}

export default async function LocaleRootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();
  const clientMessages = pickClientMessages(messages);

  return (
    <AppShell
      locale={locale}
      messages={clientMessages}>
      {children}
    </AppShell>
  );
}
