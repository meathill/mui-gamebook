import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { withLocalePrefix, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { parseOptionalGameLanguage } from '@/lib/games-shared';
import { generateGamesMetadata, GamesCatalog } from '../../../../games-catalog';

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ locale: string; lang: string; page: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, lang, page: rawPage } = await params;
  const language = parseOptionalGameLanguage(lang);
  const page = Number(rawPage);
  if (!language || !Number.isFinite(page) || page < 1) return {};
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateGamesMetadata(locale, page, language);
}

export default async function GamesByLanguagePagedPage({ params }: Props) {
  const { locale: rawLocale, lang, page: rawPage } = await params;
  const language = parseOptionalGameLanguage(lang);
  const page = Number(rawPage);
  if (!language || !Number.isFinite(page) || page < 1) notFound();
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  if (page === 1) redirect(withLocalePrefix(`/games/l/${language}`, locale));
  return (
    <GamesCatalog
      locale={locale}
      page={page}
      language={language}
    />
  );
}
