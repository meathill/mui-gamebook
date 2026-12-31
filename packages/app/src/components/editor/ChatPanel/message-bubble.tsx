'use client';

import { CheckCircleIcon, XCircleIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import type { Message } from './useChatbot';

type ChatTranslator = ReturnType<typeof useTranslations<'editor.chat'>>;

function shortenText(text: string): string {
  return text.length > 120 ? `${text.slice(0, 120)}…` : text;
}

export function formatToolContent(raw: string, t: ChatTranslator): { summary: string; raw: string } {
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (typeof data.message === 'string') return { summary: shortenText(data.message), raw };
    if (typeof data.error === 'string') return { summary: shortenText(data.error), raw };
    if (Array.isArray(data.matches)) return { summary: t('matchCount', { count: data.matches.length }), raw };
    if (typeof data.sceneId === 'string') return { summary: t('sceneLabel', { id: data.sceneId }), raw };
    if (typeof data.ok === 'boolean') return { summary: data.ok ? t('ok') : t('failed'), raw };
    return { summary: t('done'), raw };
  } catch {
    return { summary: shortenText(raw), raw };
  }
}

export function MessageBubble({ message }: { message: Message }) {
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
