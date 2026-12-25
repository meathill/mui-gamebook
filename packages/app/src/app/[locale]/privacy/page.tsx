import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { buildLocaleAlternates, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { getPrivacyMetadata } from '@/lib/legal-metadata';
import PrivacyZh from './privacy.mdx';
import PrivacyEn from './privacy.en.mdx';
import PrivacyJa from './privacy.ja.mdx';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return {
    ...getPrivacyMetadata(locale),
    alternates: buildLocaleAlternates('/privacy', locale),
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const Content = locale === 'en' ? PrivacyEn : locale === 'ja' ? PrivacyJa : PrivacyZh;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8 prose prose-gray">
        <Content />
      </div>
    </div>
  );
}
