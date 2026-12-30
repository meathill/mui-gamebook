'use client';

import { ArrowUpRightIcon, CaretRightIcon, FeatherIcon, GlobeSimpleIcon } from '@phosphor-icons/react/dist/ssr';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { parseWebUrl, type AuthorProfile } from '@/lib/author-profile';

type AuthorProps = { author: AuthorProfile };

export function AuthorAvatar({
  author,
  size = 'medium',
}: {
  author: Pick<AuthorProfile, 'name' | 'avatar'>;
  size?: 'small' | 'medium' | 'large';
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const classes = { small: 'size-6 text-xs', medium: 'size-12 text-xl', large: 'size-20 sm:size-24 text-4xl' };
  const initial = Array.from(author.name.trim())[0];
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br from-orange-100 to-amber-200 text-amber-950 ring-1 ring-black/5 font-serif font-semibold ${classes[size]}`}>
      {author.avatar && failed !== author.avatar ? (
        <img
          className="size-full object-cover"
          src={author.avatar}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(author.avatar)}
        />
      ) : (
        initial || <FeatherIcon size="1.1em" />
      )}
    </span>
  );
}

export function AuthorByline({ author, isDarkTheme }: AuthorProps & { isDarkTheme: boolean }) {
  const t = useTranslations('game');
  const children = (
    <>
      <AuthorAvatar
        author={author}
        size="small"
      />
      <span className="truncate">{t('byAuthor', { name: author.name || t('author.anonymous') })}</span>
    </>
  );
  const style = `inline-flex max-w-full min-w-0 items-center gap-2 font-medium ${isDarkTheme ? 'text-orange-100' : 'text-orange-800'}`;
  return author.count > 0 ? (
    <Link
      href={`/authors/${author.code}`}
      className={`${style} hover:underline underline-offset-4`}>
      {children}
      <CaretRightIcon
        className="shrink-0"
        size={12}
      />
    </Link>
  ) : (
    <span className={style}>{children}</span>
  );
}

function AuthorDetails({ author }: AuthorProps) {
  return (
    <>
      {author.bio && (
        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-stone-600 [overflow-wrap:anywhere]">
          {author.bio}
        </p>
      )}
      {author.links.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {author.links.map((link, index) => {
            const url = parseWebUrl(link);
            if (!url) return null;
            return (
              <a
                key={`${link}-${index}`}
                href={url.href}
                target="_blank"
                rel="nofollow noopener"
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:border-orange-400 hover:text-orange-800">
                <GlobeSimpleIcon
                  size={15}
                  className="shrink-0"
                />
                <span className="break-all">{url.hostname}</span>
                <ArrowUpRightIcon
                  size={13}
                  className="shrink-0"
                />
              </a>
            );
          })}
        </div>
      )}
    </>
  );
}

export function AuthorCard({ author }: AuthorProps) {
  const t = useTranslations('game.author');
  const name = author.name || t('anonymous');
  return (
    <aside
      aria-label={t('about')}
      className="mx-auto w-full max-w-3xl px-4 py-5 sm:px-6">
      <div className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-linear-to-br from-orange-50 to-amber-50/40 p-4 text-left sm:gap-4 sm:p-5">
        <AuthorAvatar author={author} />
        <div className="min-w-0 flex-1 self-center">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h2 className="font-bold text-stone-950 [overflow-wrap:anywhere]">{name}</h2>
            {author.count > 0 && (
              <Link
                href={`/authors/${author.code}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-orange-800 hover:underline underline-offset-4">
                {t('allWorks', { count: author.count })}
                <CaretRightIcon size={14} />
              </Link>
            )}
          </div>
          <AuthorDetails author={author} />
        </div>
      </div>
    </aside>
  );
}

export function AuthorHeading({ author }: AuthorProps) {
  const t = useTranslations('game.author');
  return (
    <header className="flex flex-col items-start gap-5 rounded-3xl border border-orange-100 bg-linear-to-br from-orange-50 via-amber-50 to-white p-6 sm:flex-row sm:gap-7 sm:p-10">
      <AuthorAvatar
        author={author}
        size="large"
      />
      <div className="min-w-0 max-w-full self-stretch sm:max-w-2xl">
        <div className="mb-2 flex items-center gap-1.5 text-sm font-medium text-orange-800">
          <FeatherIcon size={17} />
          {t('profile')}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-950 [overflow-wrap:anywhere]">
          {author.name || t('anonymous')}
        </h1>
        <AuthorDetails author={author} />
      </div>
    </header>
  );
}
