'use client';

import { QuestionIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { parse } from '@roudanio/parser';
import { useDialog } from '@/components/Dialog';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import type { EditorGame } from '@/lib/editor/useEditorData';
import { hasDeclaredMedia } from '@/lib/media-assistance/targets';

export default function MediaAssistanceSetting({
  game,
  content,
  onChange,
}: {
  game: EditorGame;
  content?: string;
  onChange: (game: EditorGame) => void;
}) {
  const t = useTranslations('editor.mediaAssistance');
  const dialog = useDialog();
  const [confirming, setConfirming] = useState(false);

  async function handleChange(enabled: boolean) {
    const parsed = content ? parse(content) : null;
    const currentGame = parsed?.success ? { ...game, scenes: parsed.data.scenes } : game;
    if (enabled && !hasDeclaredMedia(currentGame)) {
      setConfirming(true);
      try {
        const accepted = await dialog.confirm(t('confirmMessage'), t('confirmTitle'), {
          confirmText: t('acceptAndEnable'),
          cancelText: t('notNow'),
        });
        if (!accepted) return;
      } finally {
        setConfirming(false);
      }
    }
    onChange({ ...game, mediaAssistanceEnabled: enabled, mediaPlanningConfirmed: enabled });
  }

  return (
    <div className="rounded-lg border border-orange-200 bg-orange-50/60 p-3">
      <div className="flex items-center gap-2">
        <Checkbox
          id="media-assistance-toggle"
          checked={game.mediaAssistanceEnabled ?? false}
          disabled={confirming || (game.canEnableMediaAssistance === false && !game.mediaAssistanceEnabled)}
          onCheckedChange={(checked) => void handleChange(checked === true)}
        />
        <label
          htmlFor="media-assistance-toggle"
          className="cursor-pointer text-sm font-medium text-orange-900">
          {t('toggleLabel')}
        </label>
        <Badge>{t('recommended')}</Badge>
        <button
          type="button"
          aria-label={t('bannerTitle')}
          className="ml-auto rounded p-1 text-orange-600/70 hover:text-orange-800 focus-visible:outline-2"
          onClick={() => void dialog.alert(t('description'), t('dialogTitle'))}>
          <QuestionIcon size={18} />
        </button>
      </div>
      <p className="mt-1 text-xs text-orange-700/80">{t('toggleHint')}</p>
    </div>
  );
}
