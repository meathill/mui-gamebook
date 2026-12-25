import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { withLocalePrefix, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { BlogCatalog, generateBlogMetadata } from '../../../../blog-catalog';
import { blogCatalogHref } from '@/lib/catalog-path';

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ locale: string; category: string; page: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, category, page } = await params;
  const n = Number(page);
  if (!Number.isFinite(n) || n < 1) return {};
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateBlogMetadata(category, n, locale);
}

export default async function BlogCategoryPagedPage({ params }: Props) {
  const { locale: rawLocale, category, page } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const n = Number(page);
  if (!Number.isFinite(n) || n < 1) notFound();
  if (n === 1) redirect(withLocalePrefix(blogCatalogHref(category, 1), locale));
  return (
    <BlogCatalog
      category={category}
      page={n}
      locale={locale}
    />
  );
}
