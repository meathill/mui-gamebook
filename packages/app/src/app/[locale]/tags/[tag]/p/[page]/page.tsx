import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { withLocalePrefix, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { generateTagMetadata, TagCatalog } from '../../tag-catalog';

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ locale: string; tag: string; page: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, tag, page } = await params;
  const n = Number(page);
  if (!Number.isFinite(n) || n < 1) return {};
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateTagMetadata(tag, n, locale);
}

export default async function TagPagedPage({ params }: Props) {
  const { locale: rawLocale, tag, page } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const n = Number(page);
  if (!Number.isFinite(n) || n < 1) notFound();
  if (n === 1) redirect(withLocalePrefix(`/tags/${tag}`, locale));
  return (
    <TagCatalog
      tag={tag}
      page={n}
      locale={locale}
    />
  );
}
