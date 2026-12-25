import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { EditorSceneAsset, SceneNodeData } from '@/lib/editor/transformers';
import { SpinnerIcon, SpeakerHighIcon, XIcon } from '@phosphor-icons/react/dist/ssr';
import { useParams } from 'next/navigation';
import type { GameState } from '@roudanio/parser/src/types';
import { extractRuntimeState } from '@roudanio/parser/src/utils';
import { interpolateVariables } from '@mui-gamebook/site-common/utils';
import { useDialog } from '@/components/Dialog';
import { Input } from '@/components/ui/input';
import { getPrimaryAudioUrl, setPrimaryAudioUrl, stripAudioComments } from '@/lib/editor/prose-audio';
import { useEditorStore } from '@/lib/editor/store';
import { cn } from '@/lib';
import { useIsMobile } from '@/hooks/useIsMobile';
import AssetEditor from './AssetEditor';
import CharacterMentionTextarea from './CharacterMentionTextarea';
import type { AiConfig } from '@/lib/ai-prompt-builder';

interface InspectorProps {
  aiConfig?: AiConfig;
  initialState?: GameState;
  onNodeChange: (id: string, data: Partial<SceneNodeData>) => void;
  onNodeIdChange: (oldId: string, newId: string) => void;
  onEdgeChange: (id: string, changes: { label?: string; data?: Record<string, unknown> }) => void;
}

export default function Inspector({
  aiConfig,
  initialState,
  onNodeChange,
  onNodeIdChange,
  onEdgeChange,
}: InspectorProps) {
  const t = useTranslations('editor.inspector');
  const selectedNode = useEditorStore((s) => s.selectedNode);
  const selectedEdge = useEditorStore((s) => s.selectedEdge);
  const setSelectedNode = useEditorStore((s) => s.setSelectedNode);
  const setSelectedEdge = useEditorStore((s) => s.setSelectedEdge);
  const isMobile = useIsMobile();
  const { id } = useParams();
  const [generatingTTS, setGeneratingTTS] = useState(false);
  const [generatingEdgeTTS, setGeneratingEdgeTTS] = useState(false);
  const dialog = useDialog();

  const nodeData = selectedNode ? (selectedNode.data as unknown as SceneNodeData) : null;
  // 场景语音以 <!-- audio --> 注释内联在 content 里，预览取第一条
  const primaryAudioUrl = nodeData?.content ? getPrimaryAudioUrl(nodeData.content) : undefined;

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="w-80 border-l border-gray-200 bg-white p-4 text-sm text-gray-500 hidden md:block">
        {t('empty')}
      </div>
    );
  }

  function handleAssetsChange(assets: EditorSceneAsset[]) {
    if (!selectedNode) return;
    onNodeChange(selectedNode.id, { assets });
  }

  async function handleGenerateTTS() {
    if (!nodeData?.content || !id || !selectedNode) return;
    setGeneratingTTS(true);
    try {
      // 使用初始状态替换变量，避免 TTS 朗读变量名；语音注释行不进朗读文本
      const runtimeState = initialState ? extractRuntimeState(initialState) : {};
      const processedText = interpolateVariables(stripAudioComments(nodeData.content), runtimeState);

      const res = await fetch('/api/cms/assets/generate-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: processedText, gameId: id }),
      });
      if (!res.ok) {
        const error = (await res.json()) as { error: string };
        await dialog.error(t('ttsFailed', { error: error.error }));
        return;
      }
      const data = (await res.json()) as { url: string };
      // 整段语音以 <!-- audio --> 注释内联进 content（清掉旧注释，挂到第一个 prose 节点）
      onNodeChange(selectedNode.id, { content: setPrimaryAudioUrl(nodeData.content, data.url) });
      await dialog.alert(t('ttsSuccess'));
    } catch (e) {
      await dialog.error(t('errorPrefix', { error: (e as Error).message }));
    } finally {
      setGeneratingTTS(false);
    }
  }

  async function handleGenerateEdgeTTS() {
    if (!selectedEdge?.label || !id) return;
    setGeneratingEdgeTTS(true);
    try {
      const res = await fetch('/api/cms/assets/generate-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: selectedEdge.label as string, gameId: id }),
      });
      if (!res.ok) {
        const error = (await res.json()) as { error: string };
        await dialog.error(t('ttsFailed', { error: error.error }));
        return;
      }
      const data = (await res.json()) as { url: string };
      onEdgeChange(selectedEdge.id, { data: { ...selectedEdge.data, audio_url: data.url } });
      await dialog.alert(t('edgeTtsSuccess'));
    } catch (e) {
      await dialog.error(t('errorPrefix', { error: (e as Error).message }));
    } finally {
      setGeneratingEdgeTTS(false);
    }
  }

  return (
    <div
      className={cn(
        'border-l border-gray-200 bg-white flex flex-col overflow-hidden z-20',
        // 小屏改为右侧抽屉，避免 320px 固定面板把画布挤没
        isMobile ? 'fixed bottom-0 right-0 top-16 z-40 w-[85vw] max-w-80 shadow-xl' : 'w-80 h-[calc(100vh-12rem)]',
      )}>
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between shrink-0">
        <h2 className="font-semibold text-gray-700">{t('title')}</h2>
        <p className="text-xs text-gray-500 truncate">
          {selectedNode
            ? t('sceneLabel', { label: nodeData?.label ?? '' })
            : t('choiceLabel', { label: String(selectedEdge?.label || t('unnamed')) })}
        </p>
        <button
          type="button"
          onClick={() => {
            setSelectedNode(null);
            setSelectedEdge(null);
          }}
          aria-label={t('close')}
          className="md:hidden inline-flex min-h-10 min-w-10 items-center justify-center text-gray-500 active:bg-gray-100">
          <XIcon size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {selectedNode && nodeData && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">{t('sceneId')}</label>
              <Input
                type="text"
                key={selectedNode.id}
                defaultValue={nodeData.label}
                onBlur={(e) => onNodeIdChange(selectedNode.id, e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">{t('content')}</label>
              <CharacterMentionTextarea
                value={nodeData.content}
                onChange={(value) => onNodeChange(selectedNode.id, { content: value })}
                characters={aiConfig?.characters}
                className="w-full h-32 p-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                placeholder={t('contentPlaceholder')}
                disabled={generatingTTS}
              />
              {nodeData.content && (
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={handleGenerateTTS}
                    disabled={generatingTTS}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-purple-50 text-purple-600 rounded hover:bg-purple-100 disabled:opacity-50"
                    title={t('generateTtsTitle')}>
                    {generatingTTS ? (
                      <SpinnerIcon
                        size={14}
                        className="animate-spin"
                      />
                    ) : (
                      <SpeakerHighIcon size={14} />
                    )}
                    <span>{t('generateTts')}</span>
                  </button>
                  {primaryAudioUrl && (
                    <audio
                      src={primaryAudioUrl}
                      controls
                      className="h-8 flex-1"
                    />
                  )}
                </div>
              )}
            </div>

            <AssetEditor
              gameId={id as string}
              assets={nodeData.assets || []}
              aiConfig={aiConfig}
              onAssetsChange={handleAssetsChange}
            />
          </>
        )}

        {selectedEdge && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">{t('choiceText')}</label>
              <Input
                type="text"
                value={(selectedEdge.label as string) || ''}
                onChange={(e) => onEdgeChange(selectedEdge.id, { label: e.target.value })}
              />
              {selectedEdge.label && (
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={handleGenerateEdgeTTS}
                    disabled={generatingEdgeTTS}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-purple-50 text-purple-600 rounded hover:bg-purple-100 disabled:opacity-50"
                    title={t('generateEdgeTtsTitle')}>
                    {generatingEdgeTTS ? (
                      <SpinnerIcon
                        size={14}
                        className="animate-spin"
                      />
                    ) : (
                      <SpeakerHighIcon size={14} />
                    )}
                    <span>{t('generateTts')}</span>
                  </button>
                  {selectedEdge.data?.audio_url ? (
                    <audio
                      src={selectedEdge.data.audio_url as string}
                      controls
                      className="h-8 flex-1"
                    />
                  ) : null}
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">{t('condition')}</label>
              <Input
                type="text"
                value={(selectedEdge.data?.condition as string) || ''}
                onChange={(e) =>
                  onEdgeChange(selectedEdge.id, { data: { ...selectedEdge.data, condition: e.target.value } })
                }
                placeholder={t('conditionPlaceholder')}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">{t('set')}</label>
              <Input
                type="text"
                value={(selectedEdge.data?.set as string) || ''}
                onChange={(e) => onEdgeChange(selectedEdge.id, { data: { ...selectedEdge.data, set: e.target.value } })}
                placeholder={t('setPlaceholder')}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
