'use client';

import { formatLongDate } from '@mui-gamebook/site-common/utils';
import { ClockIcon, HeadphonesIcon, PlayIcon, QuestionIcon, UserIcon } from '@phosphor-icons/react/dist/ssr';
import { useLocale, useTranslations } from 'next-intl';
import { AuthorByline } from '@/components/author/author-profile';
import { Link } from '@/i18n/navigation';
import type { GameDetail } from '@/lib/games';
import RatingSummary from './RatingSummary';

interface TitleMetaRowProps {
  author?: GameDetail['author'];
  isDarkTheme: boolean;
  authorName?: string;
  updatedAt?: string;
  avgRating?: number;
  ratingCount?: number;
}

export function TitleMetaRow({
  author,
  isDarkTheme,
  authorName,
  updatedAt,
  avgRating,
  ratingCount,
}: TitleMetaRowProps) {
  const t = useTranslations('game');
  const rawLocale = useLocale();
  const formatLocale = rawLocale === 'en' || rawLocale === 'ja' ? rawLocale : 'zh';
  if (!author && !authorName && !updatedAt) return null;

  const iconClass = isDarkTheme ? '' : 'text-gray-400';
  const rowTextClass = isDarkTheme ? 'text-white/70' : 'text-gray-500';
  const helpLinkClass = isDarkTheme ? 'text-orange-300 hover:text-orange-200' : 'text-orange-600 hover:text-orange-700';

  return (
    <div className={`flex items-center justify-center gap-x-4 gap-y-1.5 flex-wrap text-sm ${rowTextClass} mb-4`}>
      {author ? (
        <AuthorByline
          author={author}
          isDarkTheme={isDarkTheme}
        />
      ) : (
        authorName && (
          <span className="flex items-center gap-1.5">
            <UserIcon
              size={15}
              className={iconClass}
            />
            {t('byAuthor', { name: authorName })}
          </span>
        )
      )}
      {updatedAt && (
        <span className="flex items-center gap-1.5">
          <ClockIcon
            size={15}
            className={iconClass}
          />
          {t('updatedAt', { date: formatLongDate(updatedAt, formatLocale) })}
        </span>
      )}
      <RatingSummary
        avg={avgRating}
        count={ratingCount}
      />
      <Link
        href="/how-to-play"
        className={`flex items-center gap-1.5 font-medium transition-colors ${helpLinkClass}`}>
        <QuestionIcon
          size={15}
          weight="fill"
        />
        {t('howToPlay')}
      </Link>
    </div>
  );
}

interface TitleActionGroupProps {
  isDarkTheme: boolean;
  hasSave: boolean;
  hasAudiobook: boolean;
  slug?: string;
  onStart: () => void;
  onRestart: () => void;
}

export function TitleActionGroup({
  isDarkTheme,
  hasSave,
  hasAudiobook,
  slug,
  onStart,
  onRestart,
}: TitleActionGroupProps) {
  const t = useTranslations('game');
  const mutedTextClass = isDarkTheme ? 'text-white/75' : 'text-gray-500';
  const linkClass = isDarkTheme
    ? 'text-sm text-white/70 hover:text-white underline'
    : 'text-sm text-gray-500 hover:text-gray-800 underline';
  const audiobookLinkClass = isDarkTheme
    ? 'inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 bg-white/10 text-white text-base font-medium hover:bg-white/20 backdrop-blur-sm transition-colors'
    : 'inline-flex items-center gap-2 px-6 py-3 rounded-full border border-orange-200 bg-orange-50 text-orange-700 text-base font-medium hover:bg-orange-100 transition-colors';

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-lg font-semibold rounded-full shadow-lg hover:from-orange-600 hover:to-amber-600 hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98]">
          <PlayIcon
            size={18}
            weight="fill"
            aria-hidden="true"
          />
          <span>{hasSave ? t('continueAdventure') : t('startAdventure')}</span>
        </button>
        {hasAudiobook && slug && (
          <Link
            href={`/play/${slug}/listen`}
            prefetch={false}
            className={audiobookLinkClass}>
            <HeadphonesIcon size={18} />
            {t('audiobook.listenEntry')}
          </Link>
        )}
      </div>

      {/* 固定最小高度槽位：无存档首访显示免登录轻提示，有存档切换为重新开始，避免水合后高度抖动 */}
      <div className="min-h-9 mt-2.5 flex items-center justify-center">
        {hasSave ? (
          <button
            type="button"
            onClick={onRestart}
            className={linkClass}>
            {t('restartFromStart')}
          </button>
        ) : (
          <p className={`text-xs sm:text-sm ${mutedTextClass}`}>{t('startHint')}</p>
        )}
      </div>

      <Link
        href="/games"
        prefetch={false}
        className={`mt-2 ${linkClass}`}>
        {t('backToLibrary')}
      </Link>
    </>
  );
}
