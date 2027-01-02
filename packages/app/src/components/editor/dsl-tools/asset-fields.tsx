'use client';

import { useTranslations } from 'next-intl';
import type { AICharacter, SceneNode } from '@roudanio/parser';
import MediaAssetItem from '../MediaAssetItem';
import type { DslDraft } from '@/lib/editor/dsl-tools/types';
import { SelectField, TextField } from './fields';

export default function AssetFields({
  draft,
  onChange,
  gameId,
  characters,
}: {
  draft: DslDraft;
  onChange: (update: Partial<DslDraft>) => void;
  gameId?: string;
  characters: Record<string, AICharacter>;
}) {
  const t = useTranslations('editor.dslTools.asset');
  const asset: SceneNode =
    draft.kind === 'image'
      ? { type: 'ai_image', prompt: draft.prompt, url: draft.url, aspectRatio: draft.aspectRatio }
      : draft.kind === 'audio'
        ? {
            type: 'ai_audio',
            prompt: draft.prompt,
            url: draft.url,
            audioType: draft.audioType === 'sfx' ? 'sfx' : 'background_music',
          }
        : draft.kind === 'video'
          ? { type: 'ai_video', prompt: draft.prompt, url: draft.url }
          : { type: 'minigame', prompt: draft.prompt, url: draft.url };
  return (
    <>
      <TextField
        label={t('prompt')}
        value={draft.prompt}
        hint={draft.kind === 'minigame' ? t('minigameHint') : undefined}
        onChange={(prompt) => onChange({ prompt })}
        multiline
      />
      <TextField
        label={t('url')}
        value={draft.url}
        onChange={(url) => onChange({ url })}
        hint={t('urlHint')}
      />
      {draft.kind === 'image' && (
        <TextField
          label={t('aspectRatio')}
          value={draft.aspectRatio}
          onChange={(aspectRatio) => onChange({ aspectRatio })}
          placeholder={t('aspectRatioPlaceholder')}
        />
      )}
      {draft.kind === 'audio' && (
        <SelectField
          label={t('audioType')}
          value={draft.audioType}
          onChange={(audioType) => onChange({ audioType })}>
          <option value="background_music">{t('bgm')}</option>
          <option value="sfx">{t('sfx')}</option>
        </SelectField>
      )}
      {draft.kind === 'minigame' && (
        <TextField
          label={t('minigameVariables')}
          value={draft.minigameVariables}
          onChange={(minigameVariables) => onChange({ minigameVariables })}
          multiline
          placeholder={t('minigameVariablesPlaceholder')}
          hint={t('minigameVariablesHint')}
        />
      )}
      {gameId && (
        <details className="space-y-3">
          <summary className="cursor-pointer text-sm font-medium text-gray-700">{t('manageMedia')}</summary>
          <MediaAssetItem
            asset={asset}
            gameId={gameId}
            showDelete={false}
            aiCharacters={characters}
            onAssetChange={(field, value) => {
              if (field === 'url' || field === 'prompt' || field === 'aspectRatio') onChange({ [field]: value });
            }}
          />
        </details>
      )}
    </>
  );
}
