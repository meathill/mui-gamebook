'use client';

import { useTranslations } from 'next-intl';
import {
  ArrowCounterClockwiseIcon,
  ArrowsClockwiseIcon,
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from '@phosphor-icons/react';
import { formatAudioTime } from '../audiobook-highlight';

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2];

interface AudiobookPlayerBarProps {
  title: string;
  isPlaying: boolean;
  isPaused: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  currentTimeMs: number;
  durationMs: number;
  cueIndex: number;
  cueCount: number;
  playbackRate: number;
  autoNext: boolean;
  onTogglePlay: () => void;
  onReplay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeekMs: (ms: number) => void;
  onSeekCue: (index: number) => void;
  onChangeRate: (rate: number) => void;
  onToggleAutoNext: () => void;
}

/**
 * 独立听书页底部粘性播放控制条。
 * - 有精确 durationMs 时展示时间进度条；
 * - 历史无时长数据时自动切换为按句序号进度条。
 */
export default function AudiobookPlayerBar({
  title,
  isPlaying,
  isPaused,
  hasPrev,
  hasNext,
  currentTimeMs,
  durationMs,
  cueIndex,
  cueCount,
  playbackRate,
  autoNext,
  onTogglePlay,
  onReplay,
  onPrev,
  onNext,
  onSeekMs,
  onSeekCue,
  onChangeRate,
  onToggleAutoNext,
}: AudiobookPlayerBarProps) {
  const t = useTranslations('game');
  const useTimeRange = durationMs > 0;
  const maxVal = useTimeRange ? Math.max(1, Math.floor(durationMs)) : Math.max(1, cueCount - 1);
  const currentVal = useTimeRange
    ? Math.min(maxVal, Math.max(0, Math.floor(currentTimeMs)))
    : Math.min(maxVal, Math.max(0, cueIndex));

  function handleCycleRate() {
    const idx = PLAYBACK_RATES.indexOf(playbackRate);
    const nextRate = PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
    onChangeRate(nextRate);
  }

  function handleSeekChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = Number(event.target.value);
    if (useTimeRange) {
      onSeekMs(value);
    } else {
      onSeekCue(value);
    }
  }

  return (
    <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2">
        {/* 进度条 */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="w-12 text-right tabular-nums">
            {useTimeRange ? formatAudioTime(currentTimeMs) : cueCount > 0 ? `${Math.max(1, cueIndex + 1)}` : '0'}
          </span>
          <input
            type="range"
            min={0}
            max={maxVal}
            value={currentVal}
            onChange={handleSeekChange}
            disabled={!useTimeRange && cueCount <= 1}
            aria-label={t('audiobook.progress')}
            className="flex-1 accent-orange-500 h-1.5 cursor-pointer"
          />
          <span className="w-12 tabular-nums">
            {useTimeRange ? formatAudioTime(durationMs) : t('audiobook.cueUnit', { total: cueCount })}
          </span>
        </div>

        {/* 播放控制行 */}
        <div className="flex items-center justify-between gap-3">
          <div className="hidden sm:block min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-800 truncate">{title}</div>
          </div>

          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-1 sm:flex-none">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label={t('audiobook.prevChapter')}
              title={t('audiobook.prevChapter')}
              className="p-2 rounded-full text-gray-700 hover:bg-gray-100 disabled:opacity-35 disabled:hover:bg-transparent transition-colors">
              <SkipBackIcon
                size={20}
                weight="fill"
              />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? t('audioPause') : isPaused ? t('audioResume') : t('audioPlay')}
              title={isPlaying ? t('audioPause') : isPaused ? t('audioResume') : t('audioPlay')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white shadow-md hover:bg-orange-600 transition-colors">
              {isPlaying ? (
                <PauseIcon
                  size={20}
                  weight="fill"
                />
              ) : (
                <PlayIcon
                  size={20}
                  weight="fill"
                />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              aria-label={t('audiobook.nextChapter')}
              title={t('audiobook.nextChapter')}
              className="p-2 rounded-full text-gray-700 hover:bg-gray-100 disabled:opacity-35 disabled:hover:bg-transparent transition-colors">
              <SkipForwardIcon
                size={20}
                weight="fill"
              />
            </button>

            <button
              type="button"
              onClick={onReplay}
              aria-label={t('audioReplay')}
              title={t('audioReplay')}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
              <ArrowCounterClockwiseIcon size={18} />
            </button>
          </div>

          <div className="flex items-center justify-end gap-2 sm:flex-1">
            <button
              type="button"
              onClick={handleCycleRate}
              aria-label={t('audiobook.speed')}
              className="rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-50 tabular-nums">
              {playbackRate}x
            </button>
            <button
              type="button"
              onClick={onToggleAutoNext}
              aria-pressed={autoNext}
              title={t('audiobook.autoNext')}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                autoNext
                  ? 'border-orange-300 bg-orange-50 text-orange-700'
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}>
              <ArrowsClockwiseIcon size={14} />
              <span className="hidden sm:inline">{t('audiobook.autoNext')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
