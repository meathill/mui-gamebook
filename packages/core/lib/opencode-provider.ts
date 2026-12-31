// OpenCode Go 提供者实现：OpenAI 兼容协议接入，支持文本生成、流式响应、工具调用与小游戏生成

import {
  type ImageGenerationResult,
  servedModel,
  type TextGenerationResult,
  type TextStreamChunk,
  type TTSResult,
  type VideoGenerationStartResult,
  type VideoGenerationStatusResult,
} from './ai-provider';
import { OpenAiProvider } from './openai-provider';
import {
  buildSessionHeaders,
  consumeOpenAiTextStream,
  extractCompletionUsage,
  type OpenAiCompatibleCompletionResponse,
  resolveSessionHeaders,
  upgradeLegacyMimoModel,
} from './openai-stream';

export const OPENCODE_DEFAULT_BASE_URL = 'https://opencode.ai/zen/go/v1';
export const OPENCODE_DEFAULT_TEXT_MODEL = 'deepseek-v4.1-flash';

export function normalizeOpencodeModel(model?: string): string {
  return upgradeLegacyMimoModel(model, OPENCODE_DEFAULT_TEXT_MODEL);
}

export class OpencodeProvider extends OpenAiProvider {
  readonly sessionId: string;

  constructor(
    apiKey: string,
    models: { text?: string } = {},
    baseURL: string = OPENCODE_DEFAULT_BASE_URL,
    headers: Record<string, string> = {},
    sessionId?: string,
  ) {
    const resolved = resolveSessionHeaders(headers, sessionId);
    const resolvedTextModel = normalizeOpencodeModel(models.text);

    super(apiKey, { text: resolvedTextModel }, { baseURL, type: 'opencode', headers: resolved.headers });
    this.sessionId = resolved.sessionId;
  }

  async generateText(
    prompt: string,
    options?: { thinking?: boolean; maxOutputTokens?: number; model?: string; sessionId?: string },
  ): Promise<TextGenerationResult> {
    const model = normalizeOpencodeModel(options?.model || this.models.text);
    console.log(`[OpenCode] Generating text with model: ${model}`);

    const response = await fetch(`${this.apiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...this.gatewayHeaders,
        ...buildSessionHeaders(options?.sessionId),
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        ...(options?.maxOutputTokens !== undefined && { max_tokens: options.maxOutputTokens }),
        ...(model.startsWith('mimo-') && {
          thinking: { type: options?.thinking === false ? 'disabled' : 'enabled' },
        }),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenCode 生成请求失败: ${response.status} ${errorText}`);
    }

    const data = (await response.json()) as OpenAiCompatibleCompletionResponse;

    return {
      text: data.choices?.[0]?.message?.content || '',
      usage: extractCompletionUsage(data.usage),
      model: servedModel(data.model, model),
    };
  }

  async *generateTextStream(
    prompt: string,
    options?: { thinking?: boolean; maxOutputTokens?: number; model?: string; sessionId?: string },
  ): AsyncGenerator<TextStreamChunk, TextGenerationResult, void> {
    const model = normalizeOpencodeModel(options?.model || this.models.text);
    console.log(`[OpenCode] Streaming text with model: ${model}`);

    const response = await fetch(`${this.apiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...this.gatewayHeaders,
        ...buildSessionHeaders(options?.sessionId),
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        ...(options?.maxOutputTokens !== undefined && { max_tokens: options.maxOutputTokens }),
        ...(model.startsWith('mimo-') && {
          thinking: { type: options?.thinking === false ? 'disabled' : 'enabled' },
        }),
        stream: true,
        stream_options: { include_usage: true },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenCode 流式生成请求失败: ${response.status} ${errorText}`);
    }

    return yield* consumeOpenAiTextStream(response, model, 'OpenCode');
  }

  async generateImage(_prompt?: string): Promise<ImageGenerationResult> {
    throw new Error('OpenCode 不支持图片生成，请配置独立的图片生成 Provider (Google/OpenAI)');
  }

  async startVideoGeneration(_prompt?: string): Promise<VideoGenerationStartResult> {
    throw new Error('OpenCode 不支持视频生成，请配置独立的视频生成 Provider (Google/OpenAI)');
  }

  async checkVideoGenerationStatus(_operationId?: string): Promise<VideoGenerationStatusResult> {
    throw new Error('OpenCode 不支持视频生成');
  }

  async generateTTS(_text?: string, _voice?: string): Promise<TTSResult> {
    throw new Error('OpenCode 不支持 TTS 语音合成，请配置独立的 TTS Provider (MiMo/Google/OpenAI)');
  }
}
