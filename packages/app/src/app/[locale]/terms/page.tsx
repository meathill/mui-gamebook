import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { buildLocaleAlternates, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { getTermsMetadata } from '@/lib/legal-metadata';
import TermsZh from './terms.mdx';
import TermsEn from './terms.en.mdx';
import TermsJa from './terms.ja.mdx';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return {
    ...getTermsMetadata(locale),
    alternates: buildLocaleAlternates('/terms', locale),
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const Content = locale === 'en' ? TermsEn : locale === 'ja' ? TermsJa : TermsZh;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8 prose prose-gray">
        <Content />
      </div>
    </div>
  );
}
