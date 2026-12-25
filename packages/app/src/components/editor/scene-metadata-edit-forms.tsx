'use client';

import { PencilIcon, SparkleIcon, SpinnerIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import FileDropZone from './FileDropZone';
import { FormActions, FormField, SelectField } from './SceneMetadataForm';

export type SceneMetadataSectionKey = 'image' | 'audio' | 'video' | 'minigame' | 'characters';
export type SceneMetadataFieldKey = 'prompt' | 'url' | 'aspectRatio' | 'type' | 'characters';
export type SceneMetadataEditForm = Partial<Record<SceneMetadataFieldKey, string>>;

interface EditButtonProps {
  section: SceneMetadataSectionKey;
  onEdit: (section: SceneMetadataSectionKey) => void;
}

interface EditFormProps {
  editForm: SceneMetadataEditForm;
  uploadUrl: string;
  onFieldChange: (key: SceneMetadataFieldKey, value: string) => void;
  onUploaded: (url: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

interface ImageEditFormProps extends EditFormProps {
  canGenerate: boolean;
  isGenerating: boolean;
  onGenerate: () => void | Promise<void>;
  onImageClick: (url: string) => void;
}

export function EditButton({ section, onEdit }: EditButtonProps) {
  const t = useTranslations('editor.sceneMeta');
  return (
    <button
      type="button"
      className="smc-edit-btn"
      onClick={() => onEdit(section)}
      title={t('edit')}>
      <PencilIcon size={12} />
    </button>
  );
}

export function ImageEditForm({
  editForm,
  uploadUrl,
  canGenerate,
  isGenerating,
  onFieldChange,
  onUploaded,
  onGenerate,
  onImageClick,
  onSave,
  onCancel,
}: ImageEditFormProps) {
  const t = useTranslations('editor.sceneMeta');
  const imageUrl = editForm.url;

  return (
    <div className="smc-form">
      {imageUrl && (
        <div className="scene-metadata-image-wrap">
          <img
            src={imageUrl}
            alt={t('currentImageAlt')}
            className="scene-metadata-thumb"
            onClick={() => onImageClick(imageUrl)}
          />
        </div>
      )}
      <FormField
        label={t('imagePrompt')}
        value={editForm.prompt || ''}
        onChange={(value) => onFieldChange('prompt', value)}
        multiline
        autoFocus
      />
      <FormField
        label={t('imageUrl')}
        value={editForm.url || ''}
        onChange={(value) => onFieldChange('url', value)}
      />
      <FormField
        label={t('aspectRatio')}
        value={editForm.aspectRatio || ''}
        onChange={(value) => onFieldChange('aspectRatio', value)}
      />
      {uploadUrl && (
        <FileDropZone
          uploadUrl={uploadUrl}
          assetType="scene"
          accept="image/*"
          onUploaded={onUploaded}
          hint={t('imageDropHint')}
        />
      )}
      <div className="smc-form-actions">
        {canGenerate && (
          <button
            type="button"
            className="smc-btn smc-btn-ai"
            onClick={onGenerate}
            disabled={isGenerating || !editForm.prompt}>
            {isGenerating ? (
              <SpinnerIcon
                size={12}
                className="animate-spin"
              />
            ) : (
              <SparkleIcon size={12} />
            )}
            {isGenerating ? t('generating') : editForm.url ? t('regenerate') : t('generateImage')}
          </button>
        )}
        <FormActions
          onSave={onSave}
          onCancel={onCancel}
        />
      </div>
    </div>
  );
}

export function AudioEditForm({ editForm, uploadUrl, onFieldChange, onUploaded, onSave, onCancel }: EditFormProps) {
  const t = useTranslations('editor.sceneMeta');
  const audioTypeOptions = [
    { value: 'background_music', label: t('bgMusic') },
    { value: 'sfx', label: t('sfx') },
  ];
  return (
    <div className="smc-form">
      {editForm.url && (
        <audio
          src={editForm.url}
          controls
          preload="none"
          className="scene-metadata-audio"
        />
      )}
      <SelectField
        label={t('audioType')}
        value={editForm.type || 'background_music'}
        onChange={(value) => onFieldChange('type', value)}
        options={audioTypeOptions}
      />
      <FormField
        label={t('audioPrompt')}
        value={editForm.prompt || ''}
        onChange={(value) => onFieldChange('prompt', value)}
        multiline
        autoFocus
      />
      <FormField
        label={t('audioUrl')}
        value={editForm.url || ''}
        onChange={(value) => onFieldChange('url', value)}
      />
      {uploadUrl && (
        <FileDropZone
          uploadUrl={uploadUrl}
          assetType="audio"
          accept="audio/*"
          onUploaded={onUploaded}
          hint={t('audioDropHint')}
        />
      )}
      <FormActions
        onSave={onSave}
        onCancel={onCancel}
      />
    </div>
  );
}

export function VideoEditForm({ editForm, uploadUrl, onFieldChange, onUploaded, onSave, onCancel }: EditFormProps) {
  const t = useTranslations('editor.sceneMeta');
  return (
    <div className="smc-form">
      {editForm.url && (
        <video
          src={editForm.url}
          controls
          preload="none"
          className="scene-metadata-video"
        />
      )}
      <FormField
        label={t('videoPrompt')}
        value={editForm.prompt || ''}
        onChange={(value) => onFieldChange('prompt', value)}
        multiline
        autoFocus
      />
      <FormField
        label={t('videoUrl')}
        value={editForm.url || ''}
        onChange={(value) => onFieldChange('url', value)}
      />
      {uploadUrl && (
        <FileDropZone
          uploadUrl={uploadUrl}
          assetType="video"
          accept="video/*"
          onUploaded={onUploaded}
          hint={t('videoDropHint')}
        />
      )}
      <FormActions
        onSave={onSave}
        onCancel={onCancel}
      />
    </div>
  );
}
