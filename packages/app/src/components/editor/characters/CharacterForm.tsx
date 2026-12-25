import { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { SparkleIcon, UploadSimpleIcon, SpinnerIcon, PlayIcon, StopCircleIcon } from '@phosphor-icons/react/dist/ssr';
import type { CharacterFormData } from './index';
import { getAvailableVoices, getDefaultVoice, type TtsProviderType } from '@/lib/voice-config';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { NativeSelect } from '@/components/ui/native-select';

interface Props {
  formData: CharacterFormData;
  isCreating: boolean;
  gameId: string;
  onUpdate: (updates: Partial<CharacterFormData>) => void;
  onSave: () => void;
}

export default function CharacterForm({ formData, isCreating, gameId, onUpdate, onSave }: Props) {
  const t = useTranslations('editor.characters');
  const [generatingImage, setGeneratingImage] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [generatingPreview, setGeneratingPreview] = useState(false);
  // 缓存每个音色的预览 URL，key 为音色名称
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  // 默认先按新装的全局默认值展示（MiMo），拿到 /api/cms/config 的真实配置后再纠正
  const [ttsProvider, setTtsProvider] = useState<TtsProviderType>('mimo');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const voices = getAvailableVoices(ttsProvider);
  const defaultVoice = getDefaultVoice(ttsProvider);

  // 获取当前 TTS provider 配置（与文本生成的 defaultAiProvider 相互独立）
  useEffect(() => {
    fetch('/api/cms/config')
      .then((res) => res.json())
      .then((data) => {
        const config = data as { defaultTtsProvider?: TtsProviderType };
        if (config.defaultTtsProvider) {
          setTtsProvider(config.defaultTtsProvider);
        }
      })
      .catch(console.error);
  }, []);

  async function handleGenerateImage() {
    if (!formData.image_prompt) return;
    setGeneratingImage(true);
    try {
      const res = await fetch(`/api/cms/games/${gameId}/generate-character-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characterId: formData.id,
          prompt: formData.image_prompt,
        }),
      });
      if (!res.ok) throw new Error('Generation failed');
      const data = (await res.json()) as { url: string };
      onUpdate({ image_url: data.url });
    } catch (e) {
      console.error('生成角色图片失败:', e);
    } finally {
      setGeneratingImage(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);
      formDataUpload.append('type', 'character');
      formDataUpload.append('characterId', formData.id);

      const res = await fetch(`/api/cms/games/${gameId}/upload`, {
        method: 'POST',
        body: formDataUpload,
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = (await res.json()) as { url: string };
      onUpdate({ image_url: data.url });
    } catch (e) {
      console.error('上传角色图片失败:', e);
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleVoicePreview() {
    // 如果正在播放，停止播放
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    const voiceName = formData.voice_name || defaultVoice;
    const text = formData.description || formData.name || t('defaultPreviewText');

    // 如果已有该音色的缓存预览 URL，直接播放
    const cachedUrl = previewUrls[voiceName];
    if (cachedUrl) {
      playAudio(cachedUrl);
      return;
    }

    // 否则生成新的预览
    setGeneratingPreview(true);
    try {
      const res = await fetch(`/api/cms/games/${gameId}/generate-voice-preview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characterId: formData.id,
          voiceName,
          text,
        }),
      });
      if (!res.ok) throw new Error('Generation failed');
      const data = (await res.json()) as { url: string };
      // 缓存该音色的预览 URL
      setPreviewUrls((prev) => ({ ...prev, [voiceName]: data.url }));
      playAudio(data.url);
    } catch (e) {
      console.error('生成语音预览失败:', e);
    } finally {
      setGeneratingPreview(false);
    }
  }

  function playAudio(url: string) {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(url);
    audioRef.current = audio;
    audio.onplay = () => setIsPlaying(true);
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);
    audio.play();
  }

  function handleVoiceChange(voiceName: string) {
    onUpdate({ voice_name: voiceName });
    // 停止当前播放（不清除缓存，保留已生成的预览）
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">
        {isCreating ? t('formCreateTitle') : t('formEditTitle')}
      </h3>

      <div className="space-y-5">
        {/* 角色 ID */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('idLabel')}</label>
          <Input
            type="text"
            value={formData.id}
            onChange={(e) => onUpdate({ id: e.target.value })}
            className="w-full"
            placeholder={t('idPlaceholder')}
          />
          <p className="mt-1 text-xs text-gray-500">{t('idHint')}</p>
        </div>

        {/* 角色名称 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('nameLabel')}</label>
          <Input
            type="text"
            value={formData.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="w-full"
            placeholder={t('namePlaceholder')}
          />
        </div>

        {/* 角色描述 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('descLabel')}</label>
          <Textarea
            value={formData.description}
            onChange={(e) => onUpdate({ description: e.target.value })}
            className="w-full resize-none"
            rows={3}
            placeholder={t('descPlaceholder')}
          />
        </div>

        {/* 图像提示词 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('promptLabel')}</label>
          <Textarea
            value={formData.image_prompt}
            onChange={(e) => onUpdate({ image_prompt: e.target.value })}
            className="w-full resize-none"
            rows={2}
            placeholder={t('promptPlaceholder')}
          />
        </div>

        {/* 角色头像 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('avatarLabel')}</label>
          <div className="flex items-start gap-4">
            {/* 头像预览 */}
            <div className="w-24 h-24 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-300">
              {formData.image_url ? (
                <img
                  src={formData.image_url}
                  alt={formData.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl text-gray-300">
                  {formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
                </span>
              )}
            </div>

            {/* 操作按钮 */}
            <div className="flex flex-col gap-2">
              <button
                onClick={handleGenerateImage}
                disabled={!formData.image_prompt || generatingImage}
                className="flex items-center gap-2 px-3 py-2 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50">
                {generatingImage ? (
                  <SpinnerIcon
                    size={16}
                    className="animate-spin"
                  />
                ) : (
                  <SparkleIcon size={16} />
                )}
                {generatingImage ? t('generating') : t('aiGenerate')}
              </button>

              <label className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 cursor-pointer">
                {uploadingImage ? (
                  <SpinnerIcon
                    size={16}
                    className="animate-spin"
                  />
                ) : (
                  <UploadSimpleIcon size={16} />
                )}
                {uploadingImage ? t('uploading') : t('uploadImage')}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* 角色音色 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('voiceLabel')}</label>
          <div className="flex items-center gap-2">
            <NativeSelect
              value={formData.voice_name || defaultVoice}
              onChange={(e) => handleVoiceChange(e.target.value)}
              wrapperClassName="flex-1">
              {voices.map((voice) => (
                <option
                  key={voice.id}
                  value={voice.id}>
                  {voice.name} - {voice.description}
                </option>
              ))}
            </NativeSelect>
            <button
              onClick={handleVoicePreview}
              disabled={generatingPreview}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">
              {generatingPreview ? (
                <SpinnerIcon
                  size={16}
                  className="animate-spin"
                />
              ) : isPlaying ? (
                <StopCircleIcon size={16} />
              ) : (
                <PlayIcon size={16} />
              )}
              {generatingPreview ? t('generating') : isPlaying ? t('stop') : t('preview')}
            </button>
          </div>
          <p className="mt-1 text-xs text-gray-500">{t('voiceHint')}</p>
        </div>

        {/* 保存按钮（仅创建时显示） */}
        {isCreating && (
          <button
            onClick={onSave}
            className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
            {t('submitCreate')}
          </button>
        )}
      </div>
    </div>
  );
}
