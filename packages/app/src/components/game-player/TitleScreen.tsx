'use client';

import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react/dist/ssr';
import type { GameDetail } from '@/lib/games';
import { AuthorCard } from '@/components/author/author-profile';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import ShareButton from '@/components/ShareButton';
import { PLACEHOLDER_COVER, resolveCoverSrc } from '../../../image-loader';
import { getPlayShareUrl } from './share-url';
import { getIntroCollapseMode, type IntroCollapseMode } from './title-intro-collapse';
import { TitleActionGroup, TitleMetaRow } from './title-screen-parts';

export { getIntroCollapseMode, type IntroCollapseMode };

// 书名已经是页面上的 h1。背景故事是 UGC，作者常把章节写成 # 标题，原样渲染会变成第二个 h1。
const backgroundMarkdownComponents: Components = {
  h1: ({ node: _node, ...props }) => <h2 {...props} />,
  a: ({ node: _node, href, ...props }) => (
    <a
      {...props}
      href={href}
      rel={href?.startsWith('/') && !href.startsWith('//') ? undefined : 'nofollow noopener'}
    />
  ),
};

interface TitleScreenProps {
  game: GameDetail;
  slug?: string;
  hasSave: boolean;
  onStart: () => void;
  onRestart: () => void;
  authorName?: string;
  updatedAt?: string;
  avgRating?: number;
  ratingCount?: number;
}

export default function TitleScreen({
  game,
  slug,
  hasSave,
  onStart,
  onRestart,
  authorName = game.authorName,
  updatedAt = game.updatedAt,
  avgRating,
  ratingCount,
}: TitleScreenProps) {
  const shareUrl = getPlayShareUrl();
  const t = useTranslations('game');
  const [hasImgError, setHasImgError] = useState(false);
  const [hasAudiobook, setHasAudiobook] = useState(false);
  const [isIntroExpanded, setIsIntroExpanded] = useState(false);
  const coverSrc = hasImgError ? PLACEHOLDER_COVER : resolveCoverSrc(game.cover_image);

  useEffect(() => {
    if (!slug) {
      setHasAudiobook(false);
      return;
    }
    let isCancelled = false;
    fetch(`/api/games/${encodeURIComponent(slug)}/audiobook`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isCancelled) return;
        const payload = data as { hasAudiobook?: boolean } | null;
        setHasAudiobook(Boolean(payload?.hasAudiobook));
      })
      .catch(() => {
        // 探测失败仅隐藏听书入口，不影响标题页正常使用
      });
    return () => {
      isCancelled = true;
    };
  }, [slug]);

  function handleCoverError() {
    setHasImgError(true);
  }

  function handleToggleIntro() {
    setIsIntroExpanded((prev) => !prev);
  }

  if (game.title_layout === 'fullscreen') {
    return (
      <>
        <section className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[calc(100svh-4rem)]">
          <Image
            src={coverSrc}
            alt={game.title}
            fill
            className="object-cover"
            preload
            fetchPriority="high"
            sizes="100vw"
            onError={handleCoverError}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
          <div className="absolute top-4 right-4 z-10 rounded-full bg-black/40 backdrop-blur-sm">
            <ShareButton
              title={game.title}
              url={shareUrl}
            />
          </div>

          <div className="relative z-10 w-[min(92vw,44rem)] my-4 sm:my-8 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl p-5 sm:p-6 md:p-10 text-center text-white">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-2.5 sm:mb-3">{game.title}</h1>
            {game.tags && game.tags.length > 0 && (
              <div className="flex gap-2 justify-center flex-wrap mb-3">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-white/15 backdrop-blur-sm rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <TitleMetaRow
              author={game.author}
              isDarkTheme={true}
              authorName={authorName}
              updatedAt={updatedAt}
              avgRating={avgRating}
              ratingCount={ratingCount}
            />

            {game.backgroundStory ? (
              <div className="text-left prose prose-invert prose-sm max-h-[24svh] sm:max-h-[34svh] overflow-y-auto mb-5 sm:mb-7 mx-auto max-w-2xl leading-relaxed">
                <ReactMarkdown components={backgroundMarkdownComponents}>{game.backgroundStory}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-white/85 text-base sm:text-lg mb-5 sm:mb-7 max-w-xl mx-auto leading-relaxed">
                {game.description || t('defaultDescription')}
              </p>
            )}

            <TitleActionGroup
              isDarkTheme={true}
              hasSave={hasSave}
              hasAudiobook={hasAudiobook}
              slug={slug}
              onStart={onStart}
              onRestart={onRestart}
            />
          </div>
        </section>
        {game.author && <AuthorCard author={game.author} />}
      </>
    );
  }

  const introSourceText = game.backgroundStory || game.description || '';
  const collapseMode = getIntroCollapseMode(introSourceText);
  const isMobileOnlyCollapse = collapseMode === 'mobile-only';
  const canCollapse = collapseMode !== 'none';
  const collapsedClampClass =
    canCollapse && !isIntroExpanded
      ? isMobileOnlyCollapse
        ? 'relative max-h-28 overflow-hidden sm:max-h-none sm:overflow-visible'
        : 'relative max-h-28 sm:max-h-32 overflow-hidden'
      : '';
  const responsiveOnlyToggleClass = isMobileOnlyCollapse ? 'sm:hidden' : '';

  return (
    <div className="flex flex-col bg-white">
      <div className="relative w-full h-48 sm:h-56 md:h-64 bg-gray-200 overflow-hidden">
        <Image
          src={coverSrc}
          alt={game.title}
          fill
          className="object-cover"
          preload
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, 768px"
          onError={handleCoverError}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/20 to-transparent flex items-end">
          <div className="p-5 sm:p-6 md:p-8 text-white flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{game.title}</h1>
            {game.tags && game.tags.length > 0 && (
              <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 sm:py-1 bg-white/20 backdrop-blur-sm rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <ShareButton
            title={game.title}
            url={shareUrl}
          />
        </div>
      </div>

      <div className="flex-1 p-5 sm:p-6 md:p-8 flex flex-col items-center text-center">
        <TitleMetaRow
          author={game.author}
          isDarkTheme={false}
          authorName={authorName}
          updatedAt={updatedAt}
          avgRating={avgRating}
          ratingCount={ratingCount}
        />

        <div className="w-full max-w-2xl mb-5 sm:mb-6 flex flex-col items-center">
          <div className={`w-full ${collapsedClampClass}`}>
            {game.backgroundStory ? (
              <div className="text-gray-600 text-base leading-relaxed text-left prose prose-gray prose-sm max-w-none">
                <ReactMarkdown components={backgroundMarkdownComponents}>{game.backgroundStory}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                {game.description || t('defaultDescription')}
              </p>
            )}
            {canCollapse && !isIntroExpanded && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent ${responsiveOnlyToggleClass}`}
              />
            )}
          </div>
          {canCollapse && (
            <button
              type="button"
              onClick={handleToggleIntro}
              aria-expanded={isIntroExpanded}
              className={`mt-2 inline-flex items-center gap-1 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors ${responsiveOnlyToggleClass}`}>
              <span>{isIntroExpanded ? t('collapseIntro') : t('expandIntro')}</span>
              {isIntroExpanded ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />}
            </button>
          )}
        </div>

        <TitleActionGroup
          isDarkTheme={false}
          hasSave={hasSave}
          hasAudiobook={hasAudiobook}
          slug={slug}
          onStart={onStart}
          onRestart={onRestart}
        />
      </div>
      {game.author && <AuthorCard author={game.author} />}
    </div>
  );
}
