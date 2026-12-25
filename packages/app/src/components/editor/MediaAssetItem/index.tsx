'use client';

import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { useTranslations } from 'next-intl';
import { TrashIcon, SpinnerIcon, UploadSimpleIcon, SparkleIcon, ListIcon } from '@phosphor-icons/react';
import type { SceneNode } from '@roudanio/parser';
import { Button } from '@/components/ui/button';
import { useDialog } from '@/components/Dialog';
import MiniGameSelector from '../MiniGameSelector';
import { useCmsConfig, getAspectRatios } from '@/hooks/useCmsConfig';
import { useAiPermissions } from '@/lib/editor/useAiPermissions';
import { buildEnhancedImagePrompt } from '@/lib/ai-prompt-builder';
import type { MediaAssetItemProps } from './types';
import TypeIcon from './TypeIcon';
import MediaPreview from './MediaPreview';
import MediaGenerator from './MediaGenerator';

export type { MediaAssetItemProps } from './types';

export default function MediaAssetItem({
  asset,
  gameId,
  variant = 'compact',
  showDelete = true,
  aiStylePrompt,
  aiCharacters,
  onAssetChange,
  onAssetDelete,
}: MediaAssetItemProps) {
  const t = useTranslations('editor.assets');
  const assetUrl = 'url' in asset ? asset.url : undefined;
  const assetPrompt = 'prompt' in asset ? asset.prompt : '';
  const assetAspectRatio = 'aspectRatio' in asset ? asset.aspectRatio || '1:1' : '1:1';
  const shouldAutoOpenGenerator = variant === 'compact' && !assetUrl && Boolean(assetPrompt);

  const [showGenerator, setShowGenerator] = useState(shouldAutoOpenGenerator);
  const [showMinigameSelector, setShowMinigameSelector] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasAutoOpenedGeneratorRef = useRef(shouldAutoOpenGenerator);
  const dialog = useDialog();
  const { data: cmsConfig } = useCmsConfig();
  const aiPermissions = useAiPermissions();
  const aspectRatios = getAspectRatios(cmsConfig?.defaultImageProvider || cmsConfig?.defaultAiProvider);

  useEffect(() => {
    if (shouldAutoOpenGenerator && !hasAutoOpenedGeneratorRef.current) {
      hasAutoOpenedGeneratorRef.current = true;
      setShowGenerator(true);
    }
  }, [shouldAutoOpenGenerator]);

  const isImage = asset.type.includes('image');
  const isAudio = asset.type.includes('audio');
  const isVideo = asset.type.includes('video');
  const isMinigame = asset.type === 'minigame';
  const isFeatured = variant === 'featured';

  const hasContent = assetUrl && !assetUrl.startsWith('prompt:') && !assetUrl.startsWith('pending://');
  const isPending = assetUrl?.startsWith('pending://');

  // 按素材类型检查 AI 生成权限，无权限时禁用生成入口（服务端仍会兜底 403）
  const canGenerate =
    isMinigame ||
    (isImage && aiPermissions.canGenerateImage) ||
    (isAudio && aiPermissions.canGenerateTts) ||
    (isVideo && aiPermissions.canGenerateVideo);
  const permissionHint = isVideo ? t('noVideoPermission') : t('noPermission');

  function getAcceptType() {
    if (isImage) return 'image/*';
    if (isAudio) return 'audio/*';
    if (isVideo) return 'video/*';
    return '*/*';
  }

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('id', gameId);
    formData.append('type', isFeatured ? 'game_cover' : 'asset');

    try {
      const res = await fetch('/api/cms/assets/upload', {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { url: string; error?: string };
      if (res.ok) {
        onAssetChange('url', data.url);
      } else {
        await dialog.error(data.error || t('uploadFailed'));
      }
    } catch (e) {
      await dialog.error(t('uploadFailedWithError', { error: (e as Error).message }));
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

  async function handleGenerate() {
    if (!assetPrompt) return;

    setIsGenerating(true);
    try {
      // 使用增强的 prompt 构建，支持 @角色ID 引用
      const aiConfig = {
        style: aiStylePrompt ? { image: aiStylePrompt } : undefined,
        characters: aiCharacters,
      };
      const { prompt: fullPrompt, referenceImages } = buildEnhancedImagePrompt(assetPrompt, aiConfig);

      // 根据素材类型选择不同的 API
      if (isMinigame) {
        // 小游戏使用独立的生成 API
        const res = await fetch('/api/cms/minigames', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: fullPrompt,
          }),
        });
        const data = (await res.json()) as { url: string; error?: string };
        if (res.ok) {
          onAssetChange('url', data.url);
          setShowGenerator(false);
        } else {
          await dialog.error(data.error || t('minigameGenFailed'));
        }
      } else {
        // 图片、音频、视频使用素材生成 API
        const res = await fetch('/api/cms/assets/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: fullPrompt,
            gameId,
            type: asset.type,
            aspectRatio: assetAspectRatio,
            referenceImages,
          }),
        });
        const data = (await res.json()) as { url: string; error?: string };
        if (res.ok) {
          onAssetChange('url', data.url);
          setShowGenerator(false);
        } else {
          await dialog.error(data.error || t('genFailed'));
        }
      }
    } catch (e) {
      await dialog.error(t('genFailedWithError', { error: (e as Error).message }));
    } finally {
      setIsGenerating(false);
    }
  }

  // Featured 模式（封面样式）
  if (isFeatured) {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{t('coverLabel')}</label>
        <div className="relative w-full aspect-[3/2] bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center overflow-hidden hover:border-blue-400 transition-colors group">
          {hasContent ? (
            <>
              <MediaPreview
                url={assetUrl!}
                isImage={isImage}
                isAudio={isAudio}
                isVideo={isVideo}
                isMinigame={isMinigame}
                isPending={false}
                variant="featured"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button
                  variant="secondary"
                  size="icon-sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}>
                  {isUploading ? (
                    <SpinnerIcon
                      size={16}
                      className="animate-spin"
                    />
                  ) : (
                    <UploadSimpleIcon size={16} />
                  )}
                </Button>
                <Button
                  variant="secondary"
                  size="icon-sm"
                  onClick={() => setShowGenerator(true)}
                  disabled={isGenerating}>
                  {isGenerating ? (
                    <SpinnerIcon
                      size={16}
                      className="animate-spin"
                    />
                  ) : (
                    <SparkleIcon size={16} />
                  )}
                </Button>
              </div>
            </>
          ) : isPending ? (
            <MediaPreview
              url=""
              isImage={false}
              isAudio={false}
              isVideo={false}
              isMinigame={false}
              isPending={true}
              variant="featured"
            />
          ) : (
            <div className="text-center p-4">
              <TypeIcon
                isImage={isImage}
                isAudio={isAudio}
                isVideo={isVideo}
                isMinigame={isMinigame}
                size={40}
              />
              <div className="flex flex-col gap-2 mt-2 items-center">
                <Button
                  variant="ghost"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}>
                  {isUploading ? t('uploading') : t('uploadFile')}
                </Button>
                <span className="text-xs text-gray-400">{t('or')}</span>
                <Button
                  variant="ghost"
                  className="text-violet hover:text-violet"
                  onClick={() => setShowGenerator(!showGenerator)}
                  disabled={isGenerating || !canGenerate}
                  title={canGenerate ? undefined : permissionHint}>
                  {t('aiGenerate')}
                </Button>
              </div>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept={getAcceptType()}
            onChange={handleFileChange}
          />
        </div>

        {showGenerator && (
          <MediaGenerator
            prompt={assetPrompt}
            aspectRatio={assetAspectRatio}
            isImage={isImage}
            isGenerating={isGenerating}
            aspectRatios={aspectRatios}
            characters={aiCharacters}
            onPromptChange={(value) => onAssetChange('prompt', value)}
            onAspectRatioChange={(value) => onAssetChange('aspectRatio', value)}
            onGenerate={handleGenerate}
            variant="featured"
          />
        )}
      </div>
    );
  }

  // Compact 模式（素材列表样式）
  return (
    <div className="p-3 bg-gray-50 rounded border border-gray-200 text-sm relative group">
      <div className="flex items-center gap-1 mb-2">
        <TypeIcon
          isImage={isImage}
          isAudio={isAudio}
          isVideo={isVideo}
          isMinigame={isMinigame}
          size={16}
        />
        <span className="font-bold uppercase text-xs">{asset.type.replace('ai_', '').replace('static_', '')}</span>
        <div className="flex gap-1 ms-auto">
          {isMinigame && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowMinigameSelector(!showMinigameSelector)}
              title={t('selectExistingMinigame')}>
              <ListIcon size={14} />
            </Button>
          )}
          {!isMinigame && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              title={t('uploadAsset')}>
              {isUploading ? (
                <SpinnerIcon
                  size={14}
                  className="animate-spin"
                />
              ) : (
                <UploadSimpleIcon size={14} />
              )}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-violet hover:text-violet"
            disabled={isGenerating || !canGenerate}
            onClick={() => setShowGenerator(!showGenerator)}
            title={canGenerate ? t('aiGenerateAsset') : permissionHint}>
            <SparkleIcon size={14} />
          </Button>
          {showDelete && onAssetDelete && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-destructive hover:text-destructive"
              onClick={onAssetDelete}
              title={t('deleteAsset')}>
              <TrashIcon size={14} />
            </Button>
          )}
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept={getAcceptType()}
        onChange={handleFileChange}
      />

      {isMinigame && showMinigameSelector && (
        <div className="mb-2">
          <MiniGameSelector
            onSelect={(mg) => {
              onAssetChange('url', `/api/cms/minigames/${mg.id}`);
              setShowMinigameSelector(false);
            }}
            onGenerate={() => {
              setShowMinigameSelector(false);
              setShowGenerator(true);
            }}
            isGenerating={isGenerating}
          />
        </div>
      )}

      {showGenerator && (
        <MediaGenerator
          prompt={assetPrompt}
          aspectRatio={assetAspectRatio}
          isImage={isImage && asset.type === 'ai_image'}
          isGenerating={isGenerating}
          aspectRatios={aspectRatios}
          characters={aiCharacters}
          onPromptChange={(value) => onAssetChange('prompt', value)}
          onAspectRatioChange={(value) => onAssetChange('aspectRatio', value)}
          onGenerate={handleGenerate}
          variant="compact"
        />
      )}

      {hasContent && (
        <MediaPreview
          url={assetUrl!}
          isImage={isImage}
          isAudio={isAudio}
          isVideo={isVideo}
          isMinigame={isMinigame}
          isPending={false}
          variant="compact"
        />
      )}
      {isPending && (
        <MediaPreview
          url=""
          isImage={false}
          isAudio={false}
          isVideo={false}
          isMinigame={false}
          isPending={true}
          variant="compact"
        />
      )}
    </div>
  );
}
