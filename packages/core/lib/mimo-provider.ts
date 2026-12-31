// 小米 MiMo 提供者实现：复用 OpenAiProvider 的文本/工具调用，扩展深度思考流式输出与 MiMo TTS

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

export const MIMO_DEFAULT_BASE_URL = 'https://token-plan-cn.xiaomimimo.com/v1';
export const MIMO_DEFAULT_TEXT_MODEL = 'mimo-v2.6-pro';
export const MIMO_FAST_TEXT_MODEL = 'mimo-v2.6-flash';
export const MIMO_DEFAULT_TTS_MODEL = 'mimo-v2.5-tts';

interface MimoChatAudioResponse {
  model?: string;
  choices?: Array<{
    message?: {
      audio?: { data?: string };
    };
  }>;
}

export function normalizeMimoTextModel(model?: string): string {
  return upgradeLegacyMimoModel(model, MIMO_DEFAULT_TEXT_MODEL);
}

export class MimoProvider extends OpenAiProvider {
  readonly sessionId?: string;

  constructor(
    apiKey: string,
    models: { text?: string; tts?: string } = {},
    baseURL: string = MIMO_DEFAULT_BASE_URL,
    headers: Record<string, string> = {},
    sessionId?: string,
  ) {
    const resolved = resolveSessionHeaders(headers, sessionId);
    const resolvedTextModel = normalizeMimoTextModel(models.text);

    super(apiKey, { text: resolvedTextModel, tts: models.tts }, { baseURL, type: 'mimo', headers: resolved.headers });
    this.sessionId = resolved.sessionId;
  }

  // MiMo 思考开关走 thinking.type 字段，不设默认 max_completion_tokens 以防长剧本生成被截断
  async generateText(
    prompt: string,
    options?: { thinking?: boolean; maxOutputTokens?: number; model?: string; sessionId?: string },
  ): Promise<TextGenerationResult> {
    const model = normalizeMimoTextModel(options?.model || this.models.text);
    console.log(`[MiMo] Generating text with model: ${model}`);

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
        thinking: { type: options?.thinking === false ? 'disabled' : 'enabled' },
        ...(options?.maxOutputTokens !== undefined && { max_completion_tokens: options.maxOutputTokens }),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`MiMo 生成请求失败: ${response.status} ${errorText}`);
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
    const model = normalizeMimoTextModel(options?.model || this.models.text);
    console.log(`[MiMo] Streaming text with model: ${model}`);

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
        thinking: { type: options?.thinking === false ? 'disabled' : 'enabled' },
        ...(options?.maxOutputTokens !== undefined && { max_completion_tokens: options.maxOutputTokens }),
        stream: true,
        stream_options: { include_usage: true },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`MiMo 生成请求失败: ${response.status} ${errorText}`);
    }

    return yield* consumeOpenAiTextStream(response, model, 'MiMo');
  }

  async generateImage(): Promise<ImageGenerationResult> {
    throw new Error('MiMo 不支持图片生成');
  }

  async startVideoGeneration(): Promise<VideoGenerationStartResult> {
    throw new Error('MiMo 不支持视频生成');
  }

  async checkVideoGenerationStatus(): Promise<VideoGenerationStatusResult> {
    throw new Error('MiMo 不支持视频生成');
  }

  // MiMo TTS 走 /chat/completions，目标文本置于 assistant 消息并通过 audio 字段指定格式与音色
  async generateTTS(text: string, voiceName: string = 'mimo_default'): Promise<TTSResult> {
    const model = this.models.tts || MIMO_DEFAULT_TTS_MODEL;
    console.log(`[MiMo] Generating TTS with model: ${model}, voice: ${voiceName}`);

    const { MIMO_VOICE_IDS, DEFAULT_MIMO_VOICE } = await import('./voice-config');
    const voice = MIMO_VOICE_IDS.includes(voiceName) ? voiceName : DEFAULT_MIMO_VOICE;

    const response = await fetch(`${this.apiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...this.gatewayHeaders,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'assistant', content: text }],
        audio: { format: 'wav', voice },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`MiMo TTS 请求失败: ${response.status} ${errorText}`);
    }

    const data = (await response.json()) as MimoChatAudioResponse;
    const base64Audio = data.choices?.[0]?.message?.audio?.data;
    if (!base64Audio) {
      throw new Error('MiMo TTS 未返回音频数据');
    }

    return {
      buffer: Buffer.from(base64Audio, 'base64'),
      mimeType: 'audio/wav',
      model: servedModel(data.model, model),
    };
  }
}
