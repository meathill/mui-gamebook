'use client';

import { ImageIcon, MusicNoteIcon, VideoCameraIcon, GameControllerIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import type { SceneNode } from '@roudanio/parser';
import MediaAssetItem from './MediaAssetItem';
import { buildImagePrompt, buildAudioPrompt, extractCharacterIds, type AiConfig } from '@/lib/ai-prompt-builder';
import { createEditorSceneAsset, type EditorSceneAsset } from '@/lib/editor/transformers';

interface AssetEditorProps {
  gameId: string;
  assets: EditorSceneAsset[];
  aiConfig?: AiConfig;
  onAssetsChange: (assets: EditorSceneAsset[]) => void;
}

export default function AssetEditor({ gameId, assets, aiConfig, onAssetsChange }: AssetEditorProps) {
  const t = useTranslations('editor.assets');
  function handleAssetChange(index: number, field: string, value: string) {
    const newAssets = [...assets];
    newAssets[index] = {
      ...newAssets[index],
      asset: { ...newAssets[index].asset, [field]: value } as SceneNode,
    };
    onAssetsChange(newAssets);
  }

  function handleAssetDelete(index: number) {
    const newAssets = [...assets];
    newAssets.splice(index, 1);
    onAssetsChange(newAssets);
  }

  function handleAddAsset(mediaType: 'image' | 'audio' | 'video' | 'minigame') {
    const newAssets = [...assets];
    if (mediaType === 'audio') {
      newAssets.push(createEditorSceneAsset({ type: 'ai_audio', prompt: '', audioType: 'sfx' }));
    } else if (mediaType === 'minigame') {
      newAssets.push(createEditorSceneAsset({ type: 'minigame', prompt: '', variables: {} }));
    } else {
      newAssets.push(createEditorSceneAsset({ type: `ai_${mediaType}` as 'ai_image' | 'ai_video', prompt: '' }));
    }
    onAssetsChange(newAssets);
  }

  function getAiStylePrompt(asset: SceneNode): string | undefined {
    const isImage = asset.type.includes('image');
    const isAudio = asset.type.includes('audio');

    if (isImage && aiConfig) {
      const characterIds =
        'characters' in asset
          ? asset.characters
          : 'character' in asset
            ? ([asset.character].filter(Boolean) as string[])
            : 'prompt' in asset
              ? extractCharacterIds(asset.prompt)
              : [];
      return buildImagePrompt('', aiConfig, characterIds);
    }

    if (isAudio && aiConfig) {
      return buildAudioPrompt('', aiConfig);
    }

    return undefined;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="block text-xs font-medium text-gray-700">{t('heading')}</label>
        <div className="flex gap-1">
          <button
            onClick={() => handleAddAsset('image')}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded flex items-center gap-0.5"
            title={t('addImageTitle')}>
            <ImageIcon size={14} />
            <span className="text-xs">{t('image')}</span>
          </button>
          <button
            onClick={() => handleAddAsset('audio')}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded flex items-center gap-0.5"
            title={t('addAudioTitle')}>
            <MusicNoteIcon size={14} />
            <span className="text-xs">{t('audio')}</span>
          </button>
          <button
            onClick={() => handleAddAsset('video')}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded flex items-center gap-0.5"
            title={t('addVideoTitle')}>
            <VideoCameraIcon size={14} />
            <span className="text-xs">{t('video')}</span>
          </button>
          <button
            onClick={() => handleAddAsset('minigame')}
            className="p-1 text-purple-600 hover:bg-purple-50 rounded flex items-center gap-0.5"
            title={t('addMinigameTitle')}>
            <GameControllerIcon size={14} />
            <span className="text-xs">{t('minigame')}</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {assets.length > 0 ? (
          assets.map((entry, i) => (
            <MediaAssetItem
              key={entry.editorId}
              asset={entry.asset}
              gameId={gameId}
              variant="compact"
              showDelete={true}
              aiStylePrompt={getAiStylePrompt(entry.asset)}
              aiCharacters={aiConfig?.characters}
              onAssetChange={(field, value) => handleAssetChange(i, field, value)}
              onAssetDelete={() => handleAssetDelete(i)}
            />
          ))
        ) : (
          <div className="text-xs text-gray-400 italic text-center py-2">{t('empty')}</div>
        )}
      </div>
    </div>
  );
}
