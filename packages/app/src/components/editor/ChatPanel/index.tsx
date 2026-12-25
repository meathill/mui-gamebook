'use client';

import {
  CheckCircleIcon,
  ImageIcon,
  PaperPlaneRightIcon,
  RobotIcon,
  SpinnerIcon,
  SquareIcon,
  TrashIcon,
  XCircleIcon,
  XIcon,
} from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { NativeSelect } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { AI_PROVIDER_LABELS, useAiPermissions } from '@/lib/editor/useAiPermissions';
import { MAX_CHAT_IMAGES } from '@/lib/editor/chat-declarations';
import type { EditorToolBatchResult } from '@/lib/editor/chatFunctionHandlers';
import { isImeComposing } from '@/lib/keyboard';
import { cn } from '@/lib';
import { useIsMobile } from '@/hooks/useIsMobile';
import { FunctionCall, Message, useChatbot } from './useChatbot';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

interface ChatPanelProps {
  gameId: string;
  isOpen: boolean;
  onClose: () => void;
  dsl: string;
  story?: string;
  characters?: Record<string, { name: string; description?: string }>;
  variables?: Record<string, unknown>;
  onFunctionCall: (
    calls: FunctionCall[],
    baseDocument?: EditorToolBatchResult['document'],
  ) => Promise<EditorToolBatchResult> | EditorToolBatchResult;
}

export default function ChatPanel({
  gameId,
  isOpen,
  onClose,
  dsl,
  story,
  characters,
  variables,
  onFunctionCall,
}: ChatPanelProps) {
  const t = useTranslations('editor.chat');
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();

  // 待发送的参考图（已上传到 R2 的 URL，≤MAX_CHAT_IMAGES）
  const [pendingImages, setPendingImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // 用户被授权多个 AI 时可切换，默认用户自选模型对应的供应商（付费），否则第一项
  const { providers, userDefaultProvider, userDefaultModel } = useAiPermissions();
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const activeProvider = selectedProvider || userDefaultProvider || providers[0];
  const activeModel = activeProvider === userDefaultProvider ? userDefaultModel : null;

  const { messages, loading, status, error, sendMessage, clearMessages, cancelRequest } = useChatbot({
    gameId,
    onFunctionCall,
  });

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 打开时聚焦输入框
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if ((!input.trim() && pendingImages.length === 0) || loading || uploading) return;

      sendMessage(input.trim(), { dsl, story, characters, variables }, activeProvider, pendingImages, activeModel);
      setInput('');
      setPendingImages([]);
    },
    [
      input,
      loading,
      uploading,
      pendingImages,
      sendMessage,
      dsl,
      story,
      characters,
      variables,
      activeProvider,
      activeModel,
    ],
  );

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const slots = MAX_CHAT_IMAGES - pendingImages.length;
      if (slots <= 0) {
        setUploadError(t('maxImagesError', { max: MAX_CHAT_IMAGES }));
        return;
      }
      const picked = Array.from(files).slice(0, slots);
      const oversized = picked.find((f) => f.size > MAX_IMAGE_SIZE);
      if (oversized) {
        setUploadError(t('oversizedError', { name: oversized.name }));
        return;
      }
      const nonImage = picked.find((f) => !f.type.startsWith('image/'));
      if (nonImage) {
        setUploadError(t('notImageError', { name: nonImage.name }));
        return;
      }
      setUploading(true);
      setUploadError(null);
      try {
        const urls: string[] = [];
        for (const file of picked) {
          const form = new FormData();
          form.append('file', file);
          form.append('type', 'chat');
          const res = await fetch(`/api/cms/games/${gameId}/upload`, { method: 'POST', body: form });
          if (!res.ok) throw new Error(t('uploadFailed'));
          const data = (await res.json()) as { url?: string; error?: string };
          if (!data.url) throw new Error(data.error || t('uploadFailed'));
          urls.push(data.url);
        }
        setPendingImages((prev) => [...prev, ...urls].slice(0, MAX_CHAT_IMAGES));
      } catch (e) {
        setUploadError((e as Error).message);
      } finally {
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    },
    [gameId, pendingImages.length, t],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (isImeComposing(e)) return;

      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit],
  );

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'editor-sidebar shrink-0 flex flex-col bg-white border-l border-gray-200',
        // 小屏改为右侧抽屉；桌面端保持 320px 固定列
        isMobile
          ? 'fixed bottom-0 right-0 top-16 z-40 w-[85vw] max-w-80 shadow-xl'
          : 'w-80 h-[calc(100dvh-7rem-2px)] max-h-[calc(100dvh-7rem-2px)] sticky top-28',
      )}>
      <div className="flex items-center justify-between border-b border-gray-200 px-3 shrink-0">
        <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
          <RobotIcon className="size-4" />
          {t('title')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('closeAria')}
          className="inline-flex min-h-10 min-w-10 items-center justify-center text-gray-500 active:bg-gray-100">
          <XIcon size={18} />
        </button>
      </div>
      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <RobotIcon className="size-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">{t('greeting')}</p>
            <p className="text-xs mt-1">{t('greetingHint')}</p>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
          />
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <SpinnerIcon className="size-4 animate-spin" />
            <span>{status === 'executing' ? t('executingTools') : t('thinking')}</span>
          </div>
        )}

        {error && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg">{error}</div>}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-gray-200 p-3">
        {pendingImages.length > 0 && (
          <div className="flex gap-2 mb-2 flex-wrap">
            {pendingImages.map((url) => (
              <div
                key={url}
                className="relative size-14 rounded-md overflow-hidden border border-gray-200">
                <img
                  src={url}
                  alt={t('refImageAlt')}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPendingImages((prev) => prev.filter((u) => u !== url))}
                  className="absolute top-0.5 right-0.5 max-md:p-1.5 p-0.5 bg-black/50 text-white rounded-full hover:bg-black/70"
                  title={t('remove')}>
                  <XIcon className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        {uploadError && <p className="text-xs text-red-500 mb-1.5">{uploadError}</p>}
        <div className="relative">
          <Textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('placeholder')}
            rows={2}
            className="block resize-none pr-9"
          />
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearMessages}
              className="absolute top-1.5 right-1.5 max-md:p-2 p-1 text-gray-300 hover:text-red-400 rounded transition-colors"
              title={t('clearChat')}>
              <TrashIcon className="size-3.5" />
            </button>
          )}
        </div>
        <footer className="flex items-center justify-between mt-1.5 gap-2">
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => void handleFiles(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading || pendingImages.length >= MAX_CHAT_IMAGES}
              className="max-md:p-2.5 p-1.5 text-gray-400 hover:text-purple-600 rounded transition-colors disabled:opacity-40"
              title={t('addRefImage', { max: MAX_CHAT_IMAGES })}>
              {uploading ? <SpinnerIcon className="size-4 animate-spin" /> : <ImageIcon className="size-4" />}
            </button>
            {pendingImages.length > 0 && (
              <span className="text-xs text-gray-400">
                {pendingImages.length}/{MAX_CHAT_IMAGES}
              </span>
            )}
            {providers.length > 1 ? (
              <NativeSelect
                value={activeProvider}
                onChange={(e) => setSelectedProvider(e.target.value)}
                wrapperClassName="w-auto"
                className="text-xs text-gray-500"
                title={t('selectProvider')}>
                {providers.map((provider) => (
                  <option
                    key={provider}
                    value={provider}>
                    {AI_PROVIDER_LABELS[provider]}
                  </option>
                ))}
              </NativeSelect>
            ) : (
              <p className="text-xs text-gray-400">{t('shortcutHint')}</p>
            )}
          </div>
          {loading ? (
            <Button
              onClick={cancelRequest}
              variant="destructive"
              size="icon-sm"
              className="max-md:size-10"
              aria-label={t('stop')}>
              <SquareIcon className="size-3" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={!input.trim() && pendingImages.length === 0}
              size="icon-sm"
              className="max-md:size-10"
              aria-label={t('send')}>
              <PaperPlaneRightIcon className="size-3" />
            </Button>
          )}
        </footer>
      </form>
    </div>
  );
}

type ChatTranslator = ReturnType<typeof useTranslations<'editor.chat'>>;

function formatToolContent(raw: string, t: ChatTranslator): { summary: string; raw: string } {
  const shorten = (text: string) => (text.length > 120 ? `${text.slice(0, 120)}…` : text);
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (typeof data.message === 'string') return { summary: shorten(data.message), raw };
    if (typeof data.error === 'string') return { summary: shorten(data.error), raw };
    if (Array.isArray(data.matches)) return { summary: t('matchCount', { count: data.matches.length }), raw };
    if (typeof data.sceneId === 'string') return { summary: t('sceneLabel', { id: data.sceneId }), raw };
    if (typeof data.ok === 'boolean') return { summary: data.ok ? t('ok') : t('failed'), raw };
    return { summary: t('done'), raw };
  } catch {
    return { summary: raw.length > 120 ? `${raw.slice(0, 120)}…` : raw, raw };
  }
}

function MessageBubble({ message }: { message: Message }) {
  const t = useTranslations('editor.chat');
  const isUser = message.role === 'user';
  const isToolRound = message.kind === 'tool-round';
  const failedCount = message.toolResults?.filter((result) => !result.ok).length ?? 0;

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-lg px-3 py-2 max-h-[50dvh] overflow-auto ${
          isUser ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-800'
        }`}>
        {message.content && <p className="text-sm whitespace-pre-wrap">{message.content}</p>}
        {message.images && message.images.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {message.images.map((url) => (
              <img
                key={url}
                src={url}
                alt={t('refImageAlt')}
                className="size-16 rounded-md object-cover border border-white/20"
              />
            ))}
          </div>
        )}

        {isToolRound && (
          <div className={`${message.content ? 'mt-2 pt-2 border-t border-gray-200' : ''}`}>
            <div className="text-xs text-gray-500 mb-1">
              {message.toolResults
                ? failedCount > 0
                  ? t('roundSummaryWithFailures', { count: message.toolResults.length, failed: failedCount })
                  : t('roundSummary', { count: message.toolResults.length })
                : t('executingActions')}
            </div>
            {message.toolResults?.map((result, index) => {
              const { summary, raw } = formatToolContent(result.message, t);
              return (
                <details
                  key={`${result.name}-${index}`}
                  className="text-xs">
                  <summary
                    className={`cursor-pointer flex items-center gap-1 ${result.ok ? 'text-green-700' : 'text-red-600'}`}>
                    {result.ok ? (
                      <CheckCircleIcon className="size-3.5 shrink-0" />
                    ) : (
                      <XCircleIcon className="size-3.5 shrink-0" />
                    )}
                    <span className="font-mono shrink-0">{result.name}</span>
                    <span className="truncate opacity-80">{summary}</span>
                  </summary>
                  <pre className="mt-1 max-h-40 overflow-auto whitespace-pre-wrap break-all bg-white/70 rounded p-2 text-[10px] text-gray-600">
                    {raw}
                  </pre>
                </details>
              );
            })}
          </div>
        )}

        {!isToolRound && message.functionCalls && message.functionCalls.length > 0 && (
          <div className="mt-2 pt-2 border-t border-white/20">
            {message.functionCalls.map((fc) => (
              <div
                key={fc.id}
                className="text-xs opacity-80 flex items-center gap-1">
                <span className="font-mono">✓ {fc.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
