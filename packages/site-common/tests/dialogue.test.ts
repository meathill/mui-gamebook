import { describe, expect, it } from 'vitest';
import { formatDialogueLine, resolveSpeakerName } from '../src/utils/dialogue';

describe('dialogue 对话辅助函数', () => {
  it('resolveSpeakerName 优先返回已注册角色展示名，缺失时回退原始 ID', () => {
    const characters = {
      hero: { name: '林晓' },
      elder: { name: '长老', image_url: 'https://i.muistory.com/elder.webp' },
    };

    expect(resolveSpeakerName('hero', characters)).toBe('林晓');
    expect(resolveSpeakerName('unknown_npc', characters)).toBe('unknown_npc');
    expect(resolveSpeakerName('hero', undefined)).toBe('hero');
  });

  it('formatDialogueLine 输出标准全角冒号单行格式', () => {
    expect(formatDialogueLine('林晓', '前面有微光！')).toBe('林晓：前面有微光！');
  });
});
