import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { withLocalePrefix, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { BlogCatalog, generateBlogMetadata } from '../../blog-catalog';

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ locale: string; page: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, page: rawPage } = await params;
  const page = Number(rawPage);
  if (!Number.isFinite(page) || page < 1) return {};
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  return generateBlogMetadata(undefined, page, locale);
}

export default async function BlogPagedPage({ params }: Props) {
  const { locale: rawLocale, page: rawPage } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const page = Number(rawPage);
  if (!Number.isFinite(page) || page < 1) notFound();
  if (page === 1) redirect(withLocalePrefix('/blog', locale));
  return (
    <BlogCatalog
      page={page}
      locale={locale}
    />
  );
}
