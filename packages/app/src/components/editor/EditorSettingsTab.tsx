import { XIcon } from '@phosphor-icons/react/dist/ssr';
import { useLocale, useTranslations } from 'next-intl';
import type { EditorGame } from '@/lib/editor/useEditorData';
import MDEditor from '@uiw/react-md-editor';
import QQGroupInvite from '@/components/QQGroupInvite';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import { isImeComposing } from '@/lib/keyboard';
import AudiobookGenerationCard from './AudiobookGenerationCard';
import { PlaybackModeSection } from './EditorSettingsSections';
import IpRegistrationCard from './IpRegistrationCard';
import MediaAssetItem from './MediaAssetItem';
import MediaAssistanceSetting from './media-assistance-setting';

interface Props {
  game: EditorGame;
  id: string;
  onChange: (updatedGame: EditorGame) => void;
  onSlugChange: (newSlug: string) => void;
  slug: string;
  content?: string;
}

export default function EditorSettingsTab({ game, id, onChange, onSlugChange, slug, content }: Props) {
  const t = useTranslations('editor.settings');
  const isZh = useLocale() === 'zh';
  function handleChange(field: string, value: string | number | boolean | Record<string, unknown>) {
    onChange({ ...game, [field]: value });
  }

  function handleTagsChange(e: React.KeyboardEvent<HTMLInputElement>) {
    if (isImeComposing(e)) return;

    if (e.key === 'Enter') {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val && !game.tags?.includes(val)) {
        onChange({ ...game, tags: [...(game.tags || []), val] });
        e.currentTarget.value = '';
      }
    }
  }

  function removeTag(tagToRemove: string) {
    onChange({ ...game, tags: (game.tags || []).filter((t) => t !== tagToRemove) });
  }

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-8 pb-4 border-b">{t('heading')}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Meta */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="game-title"
                className="block text-sm font-medium text-gray-700 mb-1">
                {t('title')}
              </label>
              <Input
                id="game-title"
                required
                type="text"
                value={game.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="block"
              />
            </div>
            <div>
              <label
                htmlFor="game-slug"
                className="block text-sm font-medium text-gray-700 mb-1">
                {t('slug')}
              </label>
              <Input
                id="game-slug"
                required
                type="text"
                value={slug}
                onChange={(e) => onSlugChange(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                className="block"
                placeholder={t('slugPlaceholder')}
              />
              <p className="mt-1 text-xs text-gray-500">{t('slugHint')}</p>
            </div>
          </div>

          <div>
            <label
              htmlFor="game-language"
              className="block text-sm font-medium text-gray-700 mb-1">
              {t('language')}
            </label>
            <NativeSelect
              id="game-language"
              value={game.language || 'zh'}
              onChange={(e) => handleChange('language', e.target.value)}
              wrapperClassName="max-w-xs">
              <option value="zh">中文</option>
              <option value="en">English</option>
              <option value="ja">日本語</option>
            </NativeSelect>
            <p className="mt-1 text-xs text-gray-500">{t('languageHint')}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('description')}</label>
            <Textarea
              value={game.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              className="block resize-none"
            />
          </div>

          <PlaybackModeSection
            game={game}
            onChange={handleChange}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('tags')}</label>
            <div className="flex flex-wrap gap-2 p-2 border border-gray-300 rounded-md bg-white">
              {(game.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="ml-1 text-blue-600 hover:text-blue-900">
                    <XIcon size={12} />
                  </button>
                </span>
              ))}
              <Input
                type="text"
                placeholder={t('tagsPlaceholder')}
                onKeyDown={handleTagsChange}
                className="h-auto flex-1 min-w-[80px] border-0 px-0 focus-visible:ring-0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('backgroundStory')}</label>
            <div data-color-mode="light">
              <MDEditor
                value={game.backgroundStory || ''}
                onChange={(val) => handleChange('backgroundStory', val || '')}
                height={300}
                preview="edit"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Cover & Publish */}
        <div className="space-y-6">
          <MediaAssetItem
            asset={{
              type: 'ai_image',
              url: game.cover_image,
              prompt: game.cover_prompt || '',
              aspectRatio: game.cover_aspect_ratio,
            }}
            gameId={id}
            variant="featured"
            showDelete={false}
            aiStylePrompt={game.ai?.style?.image}
            aiCharacters={game.ai?.characters}
            onAssetChange={(field, value) => {
              if (field === 'url') handleChange('cover_image', value);
              else if (field === 'prompt') handleChange('cover_prompt', value);
              else if (field === 'aspectRatio') handleChange('cover_aspect_ratio', value);
            }}
          />

          <MediaAssistanceSetting
            game={game}
            content={content}
            onChange={onChange}
          />

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-3">{t('publishStatus')}</h3>
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={game.published || false}
                  onChange={(e) => handleChange('published', e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </div>
              <span className={`text-sm font-medium ${game.published ? 'text-green-700' : 'text-gray-500'}`}>
                {game.published ? t('published') : t('draft')}
              </span>
            </label>
            <p className="text-xs text-gray-500 mt-2">{t('publishHint')}</p>
            {game.published && isZh && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-3">作品发布啦！欢迎进 QQ 群分享你的作品，听听玩家的反馈：</p>
                <QQGroupInvite size="sm" />
              </div>
            )}
          </div>

          {/* AI Style Config */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 space-y-3">
            <h3 className="text-sm font-medium text-blue-900">{t('aiStyleHeading')}</h3>
            <div>
              <label className="block text-xs text-blue-700 mb-1">{t('imageStyle')}</label>
              <Textarea
                value={game.ai?.style?.image || ''}
                onChange={(e) => handleChange('ai', { ...game.ai, style: { ...game.ai.style, image: e.target.value } })}
                placeholder={t('imageStylePlaceholder')}
                className="h-16 resize-none"
              />
            </div>
            <div>
              <label className="block text-xs text-blue-700 mb-1">{t('ttsStyle')}</label>
              <Textarea
                value={game.ai?.style?.tts || ''}
                onChange={(e) => handleChange('ai', { ...game.ai, style: { ...game.ai.style, tts: e.target.value } })}
                placeholder={t('ttsStylePlaceholder')}
                className="h-16 resize-none"
              />
            </div>
          </div>

          <AudiobookGenerationCard
            gameId={id}
            game={game}
          />

          <IpRegistrationCard gameId={id} />
        </div>
      </div>
    </div>
  );
}
