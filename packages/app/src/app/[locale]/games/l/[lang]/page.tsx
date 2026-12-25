import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { parseOptionalGameLanguage } from '@/lib/games-shared';
import { generateGamesMetadata, GamesCatalog } from '../../games-catalog';

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ locale: string; lang: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, lang } = await params;
  const language = parseOptionalGameLanguage(lang);
  if (!language) return {};
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateGamesMetadata(locale, 1, language);
}

export default async function GamesByLanguagePage({ params }: Props) {
  const { locale: rawLocale, lang } = await params;
  const language = parseOptionalGameLanguage(lang);
  if (!language) notFound();
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return (
    <GamesCatalog
      locale={locale}
      page={1}
      language={language}
    />
  );
}
