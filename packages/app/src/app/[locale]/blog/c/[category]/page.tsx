import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { BlogCatalog, generateBlogMetadata } from '../../blog-catalog';

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return ['update', 'tutorial', 'story', 'insight'].map((category) => ({ category }));
}

type Props = {
  params: Promise<{ locale: string; category: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateBlogMetadata(category, 1, locale);
}

export default async function BlogCategoryPage({ params }: Props) {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return (
    <BlogCatalog
      category={category}
      page={1}
      locale={locale}
    />
  );
}
