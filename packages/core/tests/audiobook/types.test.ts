import { describe, expect, it } from 'vitest';
import { findCueIndexAtTime, normalizeAudiobookScene, type AudiobookCue } from '../../lib/audiobook/types';

describe('normalizeAudiobookScene', () => {
  it('原样归一化 schemaVersion 3 的 cues 格式', () => {
    const input = {
      schemaVersion: 3,
      sceneId: 'start',
      durationMs: 2500,
      cues: [
        {
          nodeIndex: 0,
          nodeType: 'text',
          speaker: 'narrator',
          voice: 'mimo_default',
          text: '你好。',
          startMs: 0,
          endMs: 1000,
        },
        {
          nodeIndex: 1,
          nodeType: 'choice',
          nextSceneId: 'end',
          speaker: 'narrator',
          voice: 'mimo_default',
          text: '出发',
          startMs: 1000,
          endMs: 2500,
        },
      ],
    };

    expect(normalizeAudiobookScene(input)).toEqual(input);
  });

  it('归一化 CLI manifest chapter（带整章 url）', () => {
    const input = {
      sceneId: 'start',
      url: 'https://cdn.x.com/audiobook/demo/chapters/start.mp3',
      mimeType: 'audio/mpeg',
      durationMs: 3200,
      cues: [
        {
          nodeIndex: 0,
          nodeType: 'text',
          speaker: 'narrator',
          voice: 'mimo_default',
          text: '开场。',
          startMs: 0,
          endMs: 3200,
        },
      ],
    };

    expect(normalizeAudiobookScene(input)).toEqual({
      schemaVersion: 3,
      ...input,
    });
  });

  it('兼容线上历史旧格式 clips[]（如 amulet）', () => {
    const legacy = {
      sceneId: 'start',
      clips: [
        {
          speaker: 'narrator',
          voice: 'mimo_default',
          text: '又是这片院子。',
          url: 'https://cdn.x.com/clip-1.wav',
          mimeType: 'audio/wav',
        },
      ],
    };

    expect(normalizeAudiobookScene(legacy)).toEqual({
      schemaVersion: 3,
      sceneId: 'start',
      cues: legacy.clips,
    });
  });

  it('非法输入或空 cues 返回 null', () => {
    expect(normalizeAudiobookScene(null)).toBeNull();
    expect(normalizeAudiobookScene({ sceneId: '', cues: [] })).toBeNull();
    expect(normalizeAudiobookScene({ sceneId: 'start', clips: [] })).toBeNull();
    expect(normalizeAudiobookScene({ sceneId: 'start' })).toBeNull();
  });
});

describe('findCueIndexAtTime', () => {
  const cues: AudiobookCue[] = [
    { speaker: 'narrator', voice: 'v', text: 'a', startMs: 0, endMs: 1000 },
    { speaker: 'narrator', voice: 'v', text: 'b', startMs: 1000, endMs: 2500 },
    { speaker: 'narrator', voice: 'v', text: 'c', startMs: 2500, endMs: 4000 },
  ];

  it('精确命中 [startMs, endMs) 区间', () => {
    expect(findCueIndexAtTime(cues, 0)).toBe(0);
    expect(findCueIndexAtTime(cues, 999)).toBe(0);
    expect(findCueIndexAtTime(cues, 1000)).toBe(1);
    expect(findCueIndexAtTime(cues, 2499)).toBe(1);
    expect(findCueIndexAtTime(cues, 2500)).toBe(2);
  });

  it('小于首条或大于末条时钳位到首尾', () => {
    expect(findCueIndexAtTime(cues, -50)).toBe(0);
    expect(findCueIndexAtTime(cues, 4000)).toBe(2);
    expect(findCueIndexAtTime(cues, 99999)).toBe(2);
  });

  it('无完整时间戳的 cues 返回 -1', () => {
    const noTimes: AudiobookCue[] = [{ speaker: 'narrator', voice: 'v', text: 'a', url: 'https://cdn.x.com/a.wav' }];
    expect(findCueIndexAtTime(noTimes, 500)).toBe(-1);
  });
});
