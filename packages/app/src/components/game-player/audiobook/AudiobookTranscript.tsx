'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRightIcon, SpeakerHighIcon } from '@phosphor-icons/react';
import { resolveSpeakerName } from '@mui-gamebook/site-common/utils';
import type { PlayableCharacter } from '@roudanio/parser/src/types';
import type { AudiobookCue } from '@/lib/audiobook-types';
import { resolveCoverSrc } from '../../../../image-loader';
import type { OrderedAudiobookChapter } from '../audiobook-highlight';

interface AudiobookTranscriptProps {
  chapter: OrderedAudiobookChapter;
  cues: AudiobookCue[];
  activeCueIndex: number;
  characters?: Record<string, PlayableCharacter>;
  isLoading: boolean;
  onSelectCue: (cueIndex: number) => void;
  onSelectChapter: (sceneId: string) => void;
}

/**
 * 独立听书页正文文稿区：
 * - 展示当前章节配图缩略横幅；
 * - 逐句展示说话人与文本，点击任意句子跳转播放；
 * - 高亮当前朗读句并平滑滚入视口；
 * - 底部展示本场景分支选项，可跳转至对应有声章节。
 */
export default function AudiobookTranscript({
  chapter,
  cues,
  activeCueIndex,
  characters,
  isLoading,
  onSelectCue,
  onSelectChapter,
}: AudiobookTranscriptProps) {
  const t = useTranslations('game.audiobook');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeCueIndex < 0) return;
    const activeEl = containerRef.current?.querySelector('[data-audiobook-active="true"]');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeCueIndex, chapter.sceneId]);

  return (
    <section
      ref={containerRef}
      className="flex-1 min-w-0 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {chapter.imageUrl && (
        <div className="relative h-48 sm:h-56 w-full bg-gray-100">
          <Image
            src={resolveCoverSrc(chapter.imageUrl)}
            alt={chapter.title}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-5">
            <h2 className="text-lg sm:text-xl font-bold text-white line-clamp-2">{chapter.title}</h2>
          </div>
        </div>
      )}

      {!chapter.imageUrl && (
        <div className="px-6 pt-6 pb-3 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">{chapter.title}</h2>
        </div>
      )}

      <div className="p-5 sm:p-6 space-y-2">
        {isLoading && <div className="py-10 text-center text-sm text-gray-400">{t('loading')}</div>}

        {!isLoading &&
          cues.map((cue, index) => {
            const isActive = index === activeCueIndex;
            const isNarrator = cue.speaker === 'narrator';
            const character = !isNarrator ? characters?.[cue.speaker] : undefined;
            const speakerLabel = isNarrator ? t('narrator') : resolveSpeakerName(cue.speaker, characters);

            return (
              <button
                key={`${chapter.sceneId}-${index}`}
                type="button"
                data-audiobook-active={isActive ? 'true' : undefined}
                onClick={() => onSelectCue(index)}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all flex items-start gap-3 ${
                  isActive
                    ? 'bg-amber-50 ring-2 ring-orange-300 text-amber-950 shadow-sm'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}>
                <div className="mt-0.5 shrink-0">
                  {character?.image_url ? (
                    <img
                      src={character.image_url}
                      alt={speakerLabel}
                      className="h-8 w-8 rounded-full object-cover border border-amber-200"
                    />
                  ) : (
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium ${
                        isActive ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                      {isActive ? <SpeakerHighIcon size={14} /> : speakerLabel.slice(0, 1)}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`text-xs mb-1 ${isActive ? 'font-semibold text-orange-700' : 'text-gray-400'}`}>
                    {speakerLabel}
                    {cue.nodeType === 'choice' && (
                      <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">
                        {t('branches')}
                      </span>
                    )}
                  </div>
                  <p className={`text-base leading-relaxed ${isActive ? 'font-medium text-gray-900' : ''}`}>
                    {cue.text}
                  </p>
                </div>
              </button>
            );
          })}
      </div>

      {chapter.choices.length > 0 && (
        <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-gray-100">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">{t('branches')}</h3>
          <div className="space-y-2">
            {chapter.choices.map((choice, idx) => (
              <button
                key={`${choice.nextSceneId}-${idx}`}
                type="button"
                disabled={!choice.isAvailable}
                onClick={() => onSelectChapter(choice.nextSceneId)}
                className={`w-full rounded-xl border px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                  choice.isAvailable
                    ? 'border-orange-200 bg-orange-50/50 text-orange-900 hover:bg-orange-50 hover:border-orange-400'
                    : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                }`}>
                <span className="text-sm font-medium">{choice.text}</span>
                {choice.isAvailable ? (
                  <ArrowRightIcon
                    size={16}
                    className="shrink-0 text-orange-500"
                  />
                ) : (
                  <span className="text-xs shrink-0">{t('noAudioBranch')}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
