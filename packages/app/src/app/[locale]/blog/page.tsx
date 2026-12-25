import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { BlogCatalog, generateBlogMetadata } from './blog-catalog';

export const revalidate = 86400;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateBlogMetadata(undefined, 1, locale);
}

export default async function BlogPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return (
    <BlogCatalog
      page={1}
      locale={locale}
    />
  );
}
