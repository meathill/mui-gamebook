import { type AiUsageInfo, servedModel, type TextGenerationResult, type TextStreamChunk } from './ai-provider';

export interface OpenAiCompatibleCompletionResponse {
  model?: string;
  choices?: Array<{
    message?: {
      content?: string;
      reasoning_content?: string;
    };
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export interface OpenAiCompatibleStreamChunk {
  model?: string;
  choices?: Array<{
    delta?: {
      reasoning_content?: string;
      content?: string;
    };
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

// 将历史 2.5 模型名称自动规整为 2.6 系列，确保永远不调用已下线或旧版模型
export function upgradeLegacyMimoModel(model: string | undefined, fallback: string): string {
  if (model === 'mimo-v2.5') return 'mimo-v2.6-flash';
  if (model === 'mimo-v2.5-pro') return 'mimo-v2.6-pro';
  return model || fallback;
}

export function buildSessionHeaders(sessionId?: string): Record<string, string> {
  return sessionId ? { 'x-opencode-session': sessionId, 'x-session-id': sessionId } : {};
}

export function resolveSessionHeaders(
  headers: Record<string, string> = {},
  sessionId?: string,
): { sessionId: string; headers: Record<string, string> } {
  const resolvedSessionId =
    sessionId || headers['x-opencode-session'] || headers['x-session-id'] || `ses_${crypto.randomUUID()}`;
  return {
    sessionId: resolvedSessionId,
    headers: {
      'x-opencode-session': resolvedSessionId,
      'x-session-id': resolvedSessionId,
      ...headers,
    },
  };
}

export function extractCompletionUsage(usage?: OpenAiCompatibleCompletionResponse['usage']): AiUsageInfo {
  return {
    promptTokens: usage?.prompt_tokens ?? 0,
    completionTokens: usage?.completion_tokens ?? 0,
    totalTokens: usage?.total_tokens ?? 0,
  };
}

// 解析 SSE 响应体，按行缓冲逐条产出 JSON data 对象
export async function* parseSseJsonLines(
  response: Response,
  providerLabel: string,
): AsyncGenerator<Record<string, unknown>, void, void> {
  if (!response.body) {
    throw new Error(`${providerLabel} 流式响应缺少响应体`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const payload = line.slice(6).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        yield JSON.parse(payload) as Record<string, unknown>;
      } catch (error) {
        console.warn(`[${providerLabel}] 解析流式响应失败:`, error, payload);
      }
    }
  }
}

export async function* consumeOpenAiTextStream(
  response: Response,
  requestedModel: string,
  providerLabel: string,
): AsyncGenerator<TextStreamChunk, TextGenerationResult, void> {
  let text = '';
  let reportedModel: string | undefined;
  const usage: AiUsageInfo = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };

  for await (const chunk of parseSseJsonLines(response, providerLabel)) {
    const typedChunk = chunk as OpenAiCompatibleStreamChunk;
    const delta = typedChunk.choices?.[0]?.delta;
    const chunkModel = typedChunk.model?.trim();
    if (chunkModel) reportedModel = chunkModel;

    if (delta?.reasoning_content) {
      yield { type: 'reasoning', delta: delta.reasoning_content, ...(chunkModel && { model: chunkModel }) };
    }
    if (delta?.content) {
      text += delta.content;
      yield { type: 'content', delta: delta.content, ...(chunkModel && { model: chunkModel }) };
    }
    if (typedChunk.usage) {
      usage.promptTokens = typedChunk.usage.prompt_tokens ?? 0;
      usage.completionTokens = typedChunk.usage.completion_tokens ?? 0;
      usage.totalTokens = typedChunk.usage.total_tokens ?? 0;
    }
  }

  return { text, usage, model: servedModel(reportedModel, requestedModel) };
}
