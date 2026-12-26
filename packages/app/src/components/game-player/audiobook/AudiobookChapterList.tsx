'use client';

import { useTranslations } from 'next-intl';
import { HeadphonesIcon, ListIcon, SpeakerHighIcon, XIcon } from '@phosphor-icons/react';
import { formatAudioTime, type OrderedAudiobookChapter } from '../audiobook-highlight';

interface AudiobookChapterListProps {
  chapters: OrderedAudiobookChapter[];
  activeSceneId: string;
  isPlaying: boolean;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onSelectChapter: (sceneId: string) => void;
}

/**
 * 独立听书页章节目录：桌面端固定侧栏，移动端可展开抽屉。
 */
export default function AudiobookChapterList({
  chapters,
  activeSceneId,
  isPlaying,
  mobileOpen,
  onToggleMobile,
  onSelectChapter,
}: AudiobookChapterListProps) {
  const t = useTranslations('game.audiobook');

  function renderList() {
    return (
      <ul className="divide-y divide-gray-100">
        {chapters.map((chapter) => {
          const isActive = chapter.sceneId === activeSceneId;
          return (
            <li key={chapter.sceneId}>
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(chapter.sceneId);
                  if (mobileOpen) onToggleMobile();
                }}
                aria-current={isActive ? 'true' : undefined}
                className={`w-full px-4 py-3 text-left flex items-start gap-3 transition-colors ${
                  isActive ? 'bg-orange-50 text-orange-900' : 'hover:bg-gray-50 text-gray-800'
                }`}>
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    isActive ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                  {isActive && isPlaying ? <SpeakerHighIcon size={13} /> : chapter.order}
                </span>
                <div className="min-w-0 flex-1">
                  <div className={`text-sm line-clamp-2 ${isActive ? 'font-semibold' : 'font-medium'}`}>
                    {chapter.title}
                  </div>
                  {typeof chapter.durationMs === 'number' && chapter.durationMs > 0 && (
                    <div className="mt-1 text-xs text-gray-400">{formatAudioTime(chapter.durationMs)}</div>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <>
      {/* 移动端目录开关按钮 */}
      <div className="lg:hidden mb-3">
        <button
          type="button"
          onClick={onToggleMobile}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
          {mobileOpen ? <XIcon size={16} /> : <ListIcon size={16} />}
          <span>{t('chapters', { count: chapters.length })}</span>
        </button>
        {mobileOpen && (
          <div className="mt-2 max-h-72 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            {renderList()}
          </div>
        )}
      </div>

      {/* 桌面端固定左侧目录 */}
      <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden max-h-[calc(100dvh-14rem)] sticky top-6">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2 text-sm font-semibold text-gray-800">
          <HeadphonesIcon
            size={16}
            className="text-orange-500"
          />
          <span>{t('chapters', { count: chapters.length })}</span>
        </div>
        <div className="overflow-y-auto flex-1">{renderList()}</div>
      </aside>
    </>
  );
}
