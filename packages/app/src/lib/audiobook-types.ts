/**
 * 前端驱动的有声书生成/播放共享类型
 * 统一规范定义于 @mui-gamebook/core/lib/audiobook/types，存储于 R2: audiobook/<gameSlug>/scenes/<sceneId>.json
 */
export {
  findCueIndexAtTime,
  normalizeAudiobookScene,
  type AudiobookCue,
  type AudiobookIndex,
  type AudiobookSceneData,
} from '@mui-gamebook/core/lib/audiobook/types';

import type { AudiobookCue, AudiobookSceneData } from '@mui-gamebook/core/lib/audiobook/types';

/** 兼容旧引用名：本质为统一 cue */
export type AudiobookClip = AudiobookCue;

/** 兼容旧引用名：本质为统一场景有声书数据 */
export type AudiobookSceneFragment = AudiobookSceneData;
