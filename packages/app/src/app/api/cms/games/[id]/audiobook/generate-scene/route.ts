import { servedModel } from '@mui-gamebook/core/lib/ai-provider';
import { hasQuoteLikeCharacters, segmentTextWithProvider } from '@mui-gamebook/core/lib/audiobook/segmentation';
import { explodeSegmentsToSentences } from '@mui-gamebook/core/lib/audiobook/sentence-split';
import { NARRATOR_SPEAKER_ID } from '@mui-gamebook/core/lib/audiobook/types';
import { resolveVoiceForSpeaker } from '@mui-gamebook/core/lib/audiobook/voice-assignment';
import { tryGetWavDurationMs } from '@mui-gamebook/core/lib/audiobook/wav-duration';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { parse } from '@roudanio/parser';
import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/d1';
import { NextResponse } from 'next/server';
import * as schema from '@/db/schema';
import { createAiProvider, resolveTextProviderType, resolveTtsProviderType } from '@/lib/ai-provider-factory';
import { recordAiUsage } from '@/lib/ai-usage';
import type { AudiobookCue, AudiobookSceneData } from '@/lib/audiobook-types';
import { getSession } from '@/lib/auth-server';
import { getConfig } from '@/lib/config';
import { getManagedGame } from '@/lib/game-access';
import { checkUserUsageLimit } from '@/lib/usage-limit';

interface Params {
  params: Promise<{ id: string }>;
}

/** 含 {{...}} 的动态插值/条件文本，暂时无法预生成语音，直接跳过 */
function hasDynamicContent(text: string): boolean {
  return text.includes('{{');
}

/**
 * 为单个场景生成分角色语音：说话人分段 → 按句切分 → 逐句 TTS → 存成该场景的
 * 音频 clip 列表（不拼接成一个文件——前端播放时按顺序依次播放，见 game-player
 * 的播放逻辑）。由编辑器"一键生成有声书"对话框逐场景调用，前端驱动整体进度。
 *
 * 已知局限：每个场景独立生成，不像 CLI 批处理工具那样维护跨场景的滚动上下文，
 * 所以"角色假扮/冒充身份说话"这类需要联系前情提要才能判断说话人的场景，这里
 * 分段准确率会低一些。
 */
export async function POST(req: Request, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const userId = session.user.id;

  const { id: gameIdParam } = await params;
  const gameId = Number(gameIdParam);

  const { env } = getCloudflareContext();
  const db = drizzle(env.DB);
  const ownedGame = await getManagedGame(db, gameId, session);
  if (!ownedGame) return NextResponse.json({ error: 'Game not found' }, { status: 404 });
  const gameSlug = ownedGame.slug;

  const usageCheck = await checkUserUsageLimit(userId);
  if (!usageCheck.allowed) {
    return NextResponse.json({ error: usageCheck.message }, { status: 429 });
  }

  let sceneId: string;
  try {
    const body = (await req.json()) satisfies { sceneId: string };
    sceneId = body.sceneId;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
  if (!sceneId) {
    return NextResponse.json({ error: 'Missing sceneId' }, { status: 400 });
  }

  const contentRecord = await db.select().from(schema.gameContent).where(eq(schema.gameContent.gameId, gameId)).get();
  if (!contentRecord) {
    return NextResponse.json({ error: 'Game content not found' }, { status: 404 });
  }

  const parseResult = parse(contentRecord.content);
  if (!parseResult.success) {
    return NextResponse.json({ error: parseResult.error }, { status: 500 });
  }

  const scene = parseResult.data.scenes[sceneId];
  if (!scene) {
    return NextResponse.json({ error: `Scene not found: ${sceneId}` }, { status: 404 });
  }

  const roster = parseResult.data.ai?.characters || {};

  const assetsBucket = env.ASSETS_BUCKET;
  if (!assetsBucket) {
    return NextResponse.json({ error: "R2 Bucket 'ASSETS_BUCKET' not found" }, { status: 500 });
  }
  const publicDomain = env.ASSETS_PUBLIC_DOMAIN || process.env.ASSETS_PUBLIC_DOMAIN;

  const clientSessionId = req.headers.get('x-opencode-session') || req.headers.get('x-session-id') || undefined;
  const config = await getConfig();

  const textProviderType = await resolveTextProviderType();
  const textProvider = await createAiProvider(textProviderType, {
    sessionId: clientSessionId,
    gameId,
  });

  const ttsProviderType = await resolveTtsProviderType();
  const ttsProvider = await createAiProvider(ttsProviderType, {
    sessionId: clientSessionId,
    gameId,
  });
  if (!ttsProvider.generateTTS) {
    return NextResponse.json({ error: '当前 provider 不支持 TTS' }, { status: 500 });
  }
  const generateTTS = ttsProvider.generateTTS.bind(ttsProvider);

  const voices: Record<string, string> = {};
  function resolveVoice(speaker: string): string {
    if (!(speaker in voices)) {
      voices[speaker] = resolveVoiceForSpeaker(speaker, roster);
    }
    return voices[speaker];
  }

  /** 场景内单个文本节点的说话人分段：无引号直接判定整段旁白，否则送 LLM（真实调用才记账） */
  async function segmentNodeText(content: string, nodeIndex: number) {
    if (!hasQuoteLikeCharacters(content)) {
      return [{ speaker: NARRATOR_SPEAKER_ID, text: content }];
    }
    const result = await segmentTextWithProvider(textProvider, content, {
      roster,
      sceneId,
      nodeIndex,
      precedingExcerpt: '',
    });
    if (result.usage) {
      const textModelName =
        textProviderType === 'opencode'
          ? config.opencodeTextModel
          : textProviderType === 'mimo'
            ? 'mimo-v2.6-pro'
            : `${textProviderType}-text`;
      await recordAiUsage({
        userId,
        type: 'chat',
        model: servedModel(result.model, textModelName),
        usage: result.usage,
        gameId,
      });
    }
    return result.segments;
  }

  async function synthesizeCue(meta: {
    nodeIndex: number;
    nodeType: 'text' | 'choice';
    nextSceneId?: string;
    speaker: string;
    voice: string;
    text: string;
  }): Promise<{ cue: AudiobookCue; durationMs?: number }> {
    const result = await generateTTS(meta.text, meta.voice);
    await recordAiUsage({
      userId,
      type: 'audio_generation',
      model: servedModel(result.model, ttsProviderType === 'mimo' ? 'mimo-v2.5-tts' : `${ttsProviderType}-tts`),
      usage: { promptTokens: meta.text.length, completionTokens: 0, totalTokens: meta.text.length },
      gameId,
    });

    const durationMs = tryGetWavDurationMs(result.buffer);
    const fileName = `audiobook/${gameSlug}/clips/${sceneId}-${Date.now()}-${Math.random().toString(36).slice(2)}.wav`;
    await assetsBucket.put(fileName, result.buffer, {
      httpMetadata: { contentType: result.mimeType, cacheControl: 'public, max-age=31536000, immutable' },
    });

    // R2 key 允许 UTF-8 原文（sceneId 可含中文），公开 URL 需 percent-encode；对纯 ASCII key 恒等
    const cue: AudiobookCue = {
      nodeIndex: meta.nodeIndex,
      nodeType: meta.nodeType,
      speaker: meta.speaker,
      voice: meta.voice,
      text: meta.text,
      url: `${publicDomain}/${encodeURI(fileName)}`,
      mimeType: result.mimeType,
    };
    if (meta.nextSceneId) cue.nextSceneId = meta.nextSceneId;

    return { cue, durationMs };
  }

  try {
    const cues: AudiobookCue[] = [];
    let cursorMs = 0;
    let hasAllDurations = true;

    async function appendCue(meta: {
      nodeIndex: number;
      nodeType: 'text' | 'choice';
      nextSceneId?: string;
      speaker: string;
      voice: string;
      text: string;
    }) {
      const { cue, durationMs } = await synthesizeCue(meta);
      if (durationMs !== undefined && hasAllDurations) {
        cue.startMs = cursorMs;
        cue.endMs = cursorMs + durationMs;
        cursorMs = cue.endMs;
      } else {
        hasAllDurations = false;
      }
      cues.push(cue);
    }

    for (let nodeIndex = 0; nodeIndex < scene.nodes.length; nodeIndex++) {
      const node = scene.nodes[nodeIndex];

      if (node.type === 'text') {
        if (hasDynamicContent(node.content)) continue;

        const segments = await segmentNodeText(node.content, nodeIndex);
        for (const sentence of explodeSegmentsToSentences(segments)) {
          const voice = resolveVoice(sentence.speaker);
          await appendCue({
            nodeIndex,
            nodeType: 'text',
            speaker: sentence.speaker,
            voice,
            text: sentence.text,
          });
        }
        continue;
      }

      if (node.type === 'dialogue') {
        if (hasDynamicContent(node.content)) continue;

        // 对话节点自带结构化说话人（DSL v2 `@角色ID: 台词`），直接分段，零 LLM 成本
        for (const sentence of explodeSegmentsToSentences([{ speaker: node.speaker, text: node.content }])) {
          const voice = resolveVoice(sentence.speaker);
          await appendCue({
            nodeIndex,
            nodeType: 'text',
            speaker: sentence.speaker,
            voice,
            text: sentence.text,
          });
        }
        continue;
      }

      if (node.type === 'choice') {
        if (hasDynamicContent(node.text)) continue;
        const voice = resolveVoice(NARRATOR_SPEAKER_ID);
        for (const sentence of explodeSegmentsToSentences([{ speaker: NARRATOR_SPEAKER_ID, text: node.text }])) {
          await appendCue({
            nodeIndex,
            nodeType: 'choice',
            nextSceneId: node.nextSceneId,
            speaker: NARRATOR_SPEAKER_ID,
            voice,
            text: sentence.text,
          });
        }
      }
    }

    const fragment: AudiobookSceneData = {
      schemaVersion: 3,
      sceneId,
      cues,
    };
    if (hasAllDurations && cues.length > 0) {
      fragment.durationMs = cursorMs;
    }

    await assetsBucket.put(`audiobook/${gameSlug}/scenes/${sceneId}.json`, JSON.stringify(fragment), {
      httpMetadata: { contentType: 'application/json', cacheControl: 'public, max-age=60' },
    });

    return NextResponse.json(fragment);
  } catch (e: unknown) {
    console.error('Audiobook scene generation error:', e);
    return NextResponse.json({ error: (e as Error).message || String(e) }, { status: 500 });
  }
}
