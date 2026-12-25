'use client';

import ImageIcon from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { ParsedGameRow } from '@/types';
import { PLACEHOLDER_COVER, resolveCoverSrc } from '../../../image-loader';
import RatingSummary from '@/components/game-player/RatingSummary';

interface GameCardProps {
  game: ParsedGameRow;
  /** 首屏首张卡片置为 true：立即加载并提升拉取优先级（issue #32） */
  priority?: boolean;
}

export default function GameCard({ game, priority = false }: GameCardProps) {
  const [imgError, setImgError] = useState(false);
  const currentLocale = useLocale();
  const tCommon = useTranslations('common');
  const coverSrc = imgError ? PLACEHOLDER_COVER : resolveCoverSrc(game.cover_image);
  const showLanguageBadge = Boolean(game.language && game.language !== currentLocale);

  return (
    <article className="group relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-[0.99] h-full flex flex-col border border-gray-100">
      <div className="relative h-40 w-full bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        <ImageIcon
          src={coverSrc}
          alt={game.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          preload={priority}
          loading={priority ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setImgError(true)}
        />
        {showLanguageBadge && game.language && (
          <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded bg-black/65 text-white text-[11px] font-medium backdrop-blur-xs">
            {tCommon(`languageShortLabels.${game.language}`)}
          </span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors line-clamp-1">
          <Link
            href={`/play/${game.slug}`}
            className="focus-visible:outline-none after:absolute after:inset-0 after:z-10 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring focus-visible:after:rounded-xl">
            {game.title}
          </Link>
        </h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-2 flex-1">{game.description}</p>
        {(game.ratingCount ?? 0) > 0 && (
          <div className="text-xs text-gray-500 mb-2">
            <RatingSummary
              avg={game.avgRating}
              count={game.ratingCount}
            />
          </div>
        )}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {game.tags?.map((tag: string) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              prefetch={false}
              className="relative z-20 px-2 py-0.5 bg-amber-50 text-amber-700 text-xs rounded-full font-medium border border-amber-100 hover:bg-amber-100 hover:text-amber-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1 transition-colors">
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
