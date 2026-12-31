'use client';

import type { ChangeEvent, RefObject } from 'react';
import { useTranslations } from 'next-intl';
import { SparkleIcon, SpinnerIcon, UploadSimpleIcon } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import MediaGenerator from './MediaGenerator';
import MediaPreview from './MediaPreview';
import TypeIcon from './TypeIcon';
import type { MediaGeneratorProps } from './types';

interface FeaturedMediaAssetProps {
  assetUrl?: string;
  assetPrompt: string;
  assetAspectRatio: string;
  isImage: boolean;
  isAudio: boolean;
  isVideo: boolean;
  isMinigame: boolean;
  hasContent: boolean;
  isPending: boolean;
  isUploading: boolean;
  isGenerating: boolean;
  canGenerate: boolean;
  permissionHint: string;
  showGenerator: boolean;
  aspectRatios: MediaGeneratorProps['aspectRatios'];
  aiCharacters?: MediaGeneratorProps['characters'];
  acceptType: string;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onToggleGenerator: (open: boolean) => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onPromptChange: (value: string) => void;
  onAspectRatioChange: (value: string) => void;
  onGenerate: () => void;
}

export default function FeaturedMediaAsset({
  assetUrl,
  assetPrompt,
  assetAspectRatio,
  isImage,
  isAudio,
  isVideo,
  isMinigame,
  hasContent,
  isPending,
  isUploading,
  isGenerating,
  canGenerate,
  permissionHint,
  showGenerator,
  aspectRatios,
  aiCharacters,
  acceptType,
  fileInputRef,
  onToggleGenerator,
  onFileChange,
  onPromptChange,
  onAspectRatioChange,
  onGenerate,
}: FeaturedMediaAssetProps) {
  const t = useTranslations('editor.assets');

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{t('coverLabel')}</label>
      <div className="relative w-full aspect-[3/2] bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center overflow-hidden hover:border-blue-400 transition-colors group">
        {hasContent && assetUrl ? (
          <>
            <MediaPreview
              url={assetUrl}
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
                onClick={() => onToggleGenerator(true)}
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
                onClick={() => onToggleGenerator(!showGenerator)}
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
          accept={acceptType}
          onChange={onFileChange}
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
          onPromptChange={onPromptChange}
          onAspectRatioChange={onAspectRatioChange}
          onGenerate={onGenerate}
          variant="featured"
        />
      )}
    </div>
  );
}
