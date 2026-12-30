import { getCloudflareContext } from '@opennextjs/cloudflare';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr';
import { cache } from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { AuthorHeading } from '@/components/author/author-profile';
import GameCard from '@/components/home/GameCard';
import { buildLocaleAlternates, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { getAuthorPage } from '@/lib/authors';

export const revalidate = 3600;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ locale: Locale; code: string }> };
const loadAuthor = cache(async (code: string) => {
  const page = await getAuthorPage(getCloudflareContext().env.DB, code);
  if (!page) notFound();
  return page;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const [{ author }, t] = await Promise.all([loadAuthor(code), getTranslations({ locale, namespace: 'game.author' })]);
  const title = t('title', { name: author.name || t('anonymous') });
  const description = author.bio || t('allWorks', { count: author.count });
  const alternates = buildLocaleAlternates(`/authors/${code}`, locale);
  return {
    title,
    description,
    alternates,
    openGraph: { title, description, url: String(alternates.canonical) },
    twitter: { title, description },
  };
}

export default async function AuthorPage({ params }: Props) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const [{ author, games }, t] = await Promise.all([loadAuthor(code), getTranslations('game')]);
  return (
    <div className="grow bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
        <Link
          href="/games"
          className="mb-5 inline-flex items-center gap-2 text-sm text-stone-600 hover:text-orange-800">
          <ArrowLeftIcon size={16} />
          {t('backToLibrary')}
        </Link>
        <AuthorHeading author={author} />
        <h2 className="mb-5 mt-9 flex items-baseline gap-2 text-2xl font-bold text-stone-950">
          {t('author.works')} <span className="text-lg font-normal tabular-nums text-stone-500">{author.count}</span>
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game, index) => (
            <GameCard
              key={game.slug}
              game={game}
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
