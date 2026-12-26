/**
 * 有声书生成的共享类型定义与归一化工具
 * 不依赖 @roudanio/parser 的 Game 类型——用一个结构上兼容的通用角色名单类型，
 * 这样 Node CLI（packages/asset-generator）和 Workers 应用（packages/app）都能直接
 * 传 game.ai.characters 进来，不需要 core 反过来依赖 parser。
 */

/** 旁白说话人 ID（保留字），narrator 的音色解析规则见 voice-assignment.ts */
export const NARRATOR_SPEAKER_ID = 'narrator';

/** 分段/音色解析所需的最小角色信息 */
export interface CharacterInfo {
  name: string;
  description?: string;
  image_prompt?: string;
  voice_name?: string;
}

/** 角色名单：角色 ID → 角色信息，通常就是 game.ai.characters */
export type CharacterRoster = Record<string, CharacterInfo>;

/** LLM 分段返回的原始分段（尚未解析音色） */
export interface RawSegment {
  /** NARRATOR_SPEAKER_ID 或角色名单里的 key */
  speaker: string;
  /** 原文逐字摘录 */
  text: string;
}

/** 分段任务所需的上下文 */
export interface SegmentationContext {
  roster: CharacterRoster;
  sceneId: string;
  nodeIndex: number;
  /** 滚动上下文缓冲区（跨场景累积，仅供参考，不保证是通往当前节点的实际路径），可能为空字符串 */
  precedingExcerpt: string;
}

/**
 * 统一有声书句级 cue 定义（全仓库唯一真相源）。
 * - 整章单文件模式（CLI ffmpeg 拼接 MP3）：场景对象带 `url`，cue 带 `startMs`/`endMs` 定位；
 * - 逐句多 clip 模式（Workers 在线生成）：场景对象不带 `url`，每条 cue 自带 `url`（以及可选 `startMs`/`endMs`）；
 * - 历史旧格式（`clips[]`）：经 `normalizeAudiobookScene` 归一化后，`nodeIndex`/`startMs`/`endMs` 可能缺省。
 */
export interface AudiobookCue {
  nodeIndex?: number;
  nodeType?: 'text' | 'choice';
  nextSceneId?: string;
  speaker: string;
  voice: string;
  text: string;
  startMs?: number;
  endMs?: number;
  url?: string;
  mimeType?: string;
}

/**
 * 统一场景有声书数据（schemaVersion: 3）。
 * 存放在 R2: audiobook/<gameSlug>/scenes/<sceneId>.json
 */
export interface AudiobookSceneData {
  schemaVersion?: 3;
  sceneId: string;
  /** 若存在，则为整章单文件模式（如 CLI 拼接后的 MP3） */
  url?: string;
  mimeType?: string;
  durationMs?: number;
  cues: AudiobookCue[];
}

/**
 * 整本书的有声书清单（GET /api/games/[slug]/audiobook 返回）
 */
export interface AudiobookIndex {
  slug: string;
  hasAudiobook: boolean;
  availableSceneIds: string[];
  chapterDurations: Record<string, number>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toFiniteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function toNodeType(value: unknown): 'text' | 'choice' | undefined {
  if (value === 'text' || value === 'choice') return value;
  return undefined;
}

function normalizeCue(raw: unknown): AudiobookCue | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.text !== 'string' || typeof raw.speaker !== 'string' || typeof raw.voice !== 'string') {
    return null;
  }

  const cue: AudiobookCue = {
    speaker: raw.speaker,
    voice: raw.voice,
    text: raw.text,
  };

  const nodeIndex = toFiniteNumber(raw.nodeIndex);
  if (nodeIndex !== undefined) cue.nodeIndex = nodeIndex;

  const nodeType = toNodeType(raw.nodeType);
  if (nodeType !== undefined) cue.nodeType = nodeType;

  if (typeof raw.nextSceneId === 'string') cue.nextSceneId = raw.nextSceneId;

  const startMs = toFiniteNumber(raw.startMs);
  if (startMs !== undefined) cue.startMs = startMs;

  const endMs = toFiniteNumber(raw.endMs);
  if (endMs !== undefined) cue.endMs = endMs;

  if (typeof raw.url === 'string' && raw.url.length > 0) cue.url = raw.url;
  if (typeof raw.mimeType === 'string' && raw.mimeType.length > 0) cue.mimeType = raw.mimeType;

  return cue;
}

/**
 * 归一化三种历史/现行场景有声书格式到统一的 AudiobookSceneData (schemaVersion: 3)：
 * 1. 新统一格式：{ schemaVersion: 3, sceneId, cues, url?, mimeType?, durationMs? }
 * 2. CLI manifest chapter：{ sceneId, url, mimeType, durationMs, cues }
 * 3. 线上历史旧格式：{ sceneId, clips: [...] }（如 amulet）
 * 非法输入返回 null。
 */
export function normalizeAudiobookScene(raw: unknown): AudiobookSceneData | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.sceneId !== 'string' || raw.sceneId.length === 0) return null;

  const rawItems = Array.isArray(raw.cues) ? raw.cues : Array.isArray(raw.clips) ? raw.clips : null;
  if (!rawItems) return null;

  const cues: AudiobookCue[] = [];
  for (const item of rawItems) {
    const normalized = normalizeCue(item);
    if (normalized) cues.push(normalized);
  }
  if (cues.length === 0) return null;

  const data: AudiobookSceneData = {
    schemaVersion: 3,
    sceneId: raw.sceneId,
    cues,
  };

  if (typeof raw.url === 'string' && raw.url.length > 0) data.url = raw.url;
  if (typeof raw.mimeType === 'string' && raw.mimeType.length > 0) data.mimeType = raw.mimeType;

  const durationMs = toFiniteNumber(raw.durationMs);
  if (durationMs !== undefined) {
    data.durationMs = durationMs;
  } else {
    const lastCueEnd = cues[cues.length - 1]?.endMs;
    if (lastCueEnd !== undefined) {
      data.durationMs = lastCueEnd;
    }
  }

  return data;
}

/**
 * 按播放时间（毫秒）查找当前 cue 下标。
 * - 命中区间 `[startMs, endMs)` 返回对应索引；
 * - 小于首条 startMs 返回首条带时间戳 cue 的索引；
 * - 大于等于末条 endMs 返回末条带时间戳 cue 的索引；
 * - 若所有 cue 均无完整时间戳，返回 -1。
 */
export function findCueIndexAtTime(cues: readonly AudiobookCue[], timeMs: number): number {
  let firstValid = -1;
  let lastValid = -1;

  for (let i = 0; i < cues.length; i++) {
    const { startMs, endMs } = cues[i];
    if (startMs === undefined || endMs === undefined) continue;

    if (firstValid === -1) firstValid = i;
    lastValid = i;

    if (timeMs >= startMs && timeMs < endMs) {
      return i;
    }
  }

  if (firstValid === -1) return -1;
  const firstStart = cues[firstValid].startMs as number;
  if (timeMs < firstStart) return firstValid;
  return lastValid;
}
