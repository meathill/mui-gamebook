'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { GameControllerIcon, HeadphonesIcon } from '@phosphor-icons/react';
import type { PlayableGame, PlayableSceneNode } from '@roudanio/parser/src/types';
import { Link } from '@/i18n/navigation';
import type { AudiobookIndex } from '@/lib/audiobook-types';
import { orderAudiobookChapters } from '../audiobook-highlight';
import { useSceneAudiobook } from '../hooks/useSceneAudiobook';
import AudiobookChapterList from './AudiobookChapterList';
import AudiobookPlayerBar from './AudiobookPlayerBar';
import AudiobookTranscript from './AudiobookTranscript';

interface AudiobookListenerProps {
  game: PlayableGame;
  slug: string;
}

function getHashSceneId(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  const match = /^#scene=(.+)$/.exec(hash);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function noClassicAudio(_nodes: PlayableSceneNode[]): string | undefined {
  return undefined;
}

/**
 * 独立「听书」页主容器：
 * - 拉取整书有声书清单（兼容 manifest 与逐场景 JSON）；
 * - 按剧情 BFS 顺序排列章节，用 URL hash `#scene=<sceneId>` 同步当前章节；
 * - 支持自动连播下一章、倍速、进度拖动、点击任意句跳转及 MediaSession 控制。
 */
export default function AudiobookListener({ game, slug }: AudiobookListenerProps) {
  const t = useTranslations('game.audiobook');
  const [indexLoading, setIndexLoading] = useState(true);
  const [audioIndex, setAudioIndex] = useState<AudiobookIndex | null>(null);
  const [activeSceneId, setActiveSceneId] = useState('');
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const autoNextRef = useRef(autoNext);
  autoNextRef.current = autoNext;

  useEffect(() => {
    let cancelled = false;
    setIndexLoading(true);
    fetch(`/api/games/${encodeURIComponent(slug)}/audiobook`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const parsed = data as AudiobookIndex | null;
        setAudioIndex(parsed);
        setIndexLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setAudioIndex(null);
          setIndexLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const chapters = useMemo(() => {
    if (!audioIndex?.hasAudiobook) return [];
    return orderAudiobookChapters(game, audioIndex.availableSceneIds, audioIndex.chapterDurations);
  }, [game, audioIndex]);

  // 初始化选中章节：优先 hash 中指定且存在的章节，否则取第一章
  useEffect(() => {
    if (chapters.length === 0) return;
    if (activeSceneId && chapters.some((c) => c.sceneId === activeSceneId)) return;
    const hashScene = getHashSceneId();
    const initial = hashScene && chapters.some((c) => c.sceneId === hashScene) ? hashScene : chapters[0].sceneId;
    setActiveSceneId(initial);
  }, [chapters, activeSceneId]);

  const activeChapterIndex = useMemo(
    () => chapters.findIndex((c) => c.sceneId === activeSceneId),
    [chapters, activeSceneId],
  );
  const activeChapter = activeChapterIndex >= 0 ? chapters[activeChapterIndex] : null;
  const activeScene = activeChapter ? game.scenes[activeChapter.sceneId] : undefined;

  const selectChapter = useCallback((sceneId: string, startPlaying = true) => {
    setAutoPlayNext(startPlaying);
    setActiveSceneId(sceneId);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#scene=${encodeURIComponent(sceneId)}`);
    }
  }, []);

  const handleChapterEnded = useCallback(() => {
    if (!autoNextRef.current) return;
    if (activeChapterIndex >= 0 && activeChapterIndex < chapters.length - 1) {
      selectChapter(chapters[activeChapterIndex + 1].sceneId, true);
    }
  }, [activeChapterIndex, chapters, selectChapter]);

  const {
    audioPlayer,
    isLoading: sceneLoading,
    cues,
    activeCueIndex,
    currentTimeMs,
    durationMs,
    seekToCue,
    seekToMs,
    playbackRate,
    setPlaybackRate,
  } = useSceneAudiobook({
    slug,
    currentSceneId: activeSceneId,
    currentScene: activeScene,
    isPlaying: Boolean(activeSceneId && activeScene),
    getSceneAudioUrl: noClassicAudio,
    autoPlay: autoPlayNext,
    onChapterEnded: handleChapterEnded,
  });

  const handlePrev = useCallback(() => {
    if (activeChapterIndex > 0) {
      selectChapter(chapters[activeChapterIndex - 1].sceneId, true);
    }
  }, [activeChapterIndex, chapters, selectChapter]);

  const handleNext = useCallback(() => {
    if (activeChapterIndex >= 0 && activeChapterIndex < chapters.length - 1) {
      selectChapter(chapters[activeChapterIndex + 1].sceneId, true);
    }
  }, [activeChapterIndex, chapters, selectChapter]);

  // 接入 MediaSession API（锁屏/系统媒体控制，兼容无该 API 的环境）
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !activeChapter) return;
    const ms = navigator.mediaSession;
    try {
      if (typeof MediaMetadata !== 'undefined') {
        ms.metadata = new MediaMetadata({
          title: activeChapter.title,
          artist: game.title,
          artwork: game.cover_image ? [{ src: game.cover_image }] : undefined,
        });
      }
      ms.setActionHandler('play', () => audioPlayer.toggle());
      ms.setActionHandler('pause', () => audioPlayer.pause());
      ms.setActionHandler('previoustrack', activeChapterIndex > 0 ? handlePrev : null);
      ms.setActionHandler('nexttrack', activeChapterIndex < chapters.length - 1 ? handleNext : null);
    } catch {
      // 忽略部分浏览器/测试环境对 MediaSession 的实现差异
    }
    return () => {
      try {
        ms.setActionHandler('play', null);
        ms.setActionHandler('pause', null);
        ms.setActionHandler('previoustrack', null);
        ms.setActionHandler('nexttrack', null);
      } catch {
        // 忽略清理异常
      }
    };
  }, [
    activeChapter,
    activeChapterIndex,
    chapters.length,
    game.title,
    game.cover_image,
    audioPlayer,
    handlePrev,
    handleNext,
  ]);

  if (indexLoading) {
    return <div className="max-w-4xl mx-auto px-4 py-20 text-center text-gray-500">{t('loading')}</div>;
  }

  if (chapters.length === 0 || !activeChapter) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
          <HeadphonesIcon size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{game.title}</h1>
        <p className="text-gray-600">{t('empty')}</p>
        <Link
          href={`/play/${slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors">
          <GameControllerIcon size={18} />
          {t('playInteractive')}
        </Link>
      </div>
    );
  }

  const effectiveDurationMs = durationMs > 0 ? durationMs : (activeChapter.durationMs ?? 0);

  return (
    <div className="flex flex-col grow min-h-[calc(100dvh-10rem)]">
      <div className="max-w-6xl w-full mx-auto px-4 py-4 flex-1 flex flex-col">
        <header className="mb-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 truncate">{game.title}</h1>
          </div>
          <Link
            href={`/play/${slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-medium text-orange-700 hover:bg-orange-100 transition-colors shrink-0">
            <GameControllerIcon size={16} />
            {t('playInteractive')}
          </Link>
        </header>

        <div className="flex flex-col lg:flex-row gap-6 flex-1 items-stretch lg:items-start">
          <AudiobookChapterList
            chapters={chapters}
            activeSceneId={activeSceneId}
            isPlaying={audioPlayer.isPlaying}
            mobileOpen={mobileMenuOpen}
            onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
            onSelectChapter={(sceneId) => selectChapter(sceneId, true)}
          />
          <AudiobookTranscript
            chapter={activeChapter}
            cues={cues}
            activeCueIndex={activeCueIndex}
            characters={game.characters}
            isLoading={sceneLoading}
            onSelectCue={(index) => seekToCue(index, true)}
            onSelectChapter={(sceneId) => selectChapter(sceneId, true)}
          />
        </div>
      </div>

      <AudiobookPlayerBar
        title={activeChapter.title}
        isPlaying={audioPlayer.isPlaying}
        isPaused={audioPlayer.isPaused}
        hasPrev={activeChapterIndex > 0}
        hasNext={activeChapterIndex < chapters.length - 1}
        currentTimeMs={currentTimeMs}
        durationMs={effectiveDurationMs}
        cueIndex={activeCueIndex}
        cueCount={cues.length}
        playbackRate={playbackRate}
        autoNext={autoNext}
        onTogglePlay={audioPlayer.toggle}
        onReplay={audioPlayer.replay}
        onPrev={handlePrev}
        onNext={handleNext}
        onSeekMs={seekToMs}
        onSeekCue={(index) => seekToCue(index, true)}
        onChangeRate={setPlaybackRate}
        onToggleAutoNext={() => setAutoNext((prev) => !prev)}
      />
    </div>
  );
}
