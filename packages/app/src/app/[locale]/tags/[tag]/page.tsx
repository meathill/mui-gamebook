import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { generateTagMetadata, TagCatalog } from './tag-catalog';

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ locale: string; tag: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, tag } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateTagMetadata(tag, 1, locale);
}

export default async function TagPage({ params }: Props) {
  const { locale: rawLocale, tag } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return (
    <TagCatalog
      tag={tag}
      page={1}
      locale={locale}
    />
  );
}
