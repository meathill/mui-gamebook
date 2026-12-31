import { getWavDurationMs } from '@mui-gamebook/core/lib/audiobook/wav-duration';
import { describe, expect, it } from 'vitest';
import { wrapWav } from '@/lib/audio';

describe('wrapWav PCM 封装', () => {
  it('生成合法 16-bit 单声道 WAV 头并与时长解析器往返一致', () => {
    const sampleRate = 24000;
    // 0.5 秒 16-bit 单声道 PCM = 24000 * 0.5 * 2 = 24000 字节
    const pcm = Buffer.alloc(24000, 0x12);
    const wav = wrapWav(pcm, sampleRate);

    expect(wav.length).toBe(44 + pcm.length);
    expect(wav.toString('ascii', 0, 4)).toBe('RIFF');
    expect(wav.toString('ascii', 8, 12)).toBe('WAVE');
    expect(wav.toString('ascii', 12, 16)).toBe('fmt ');
    expect(wav.readUInt16LE(20)).toBe(1);
    expect(wav.readUInt16LE(22)).toBe(1);
    expect(wav.readUInt32LE(24)).toBe(sampleRate);
    expect(wav.readUInt16LE(34)).toBe(16);
    expect(wav.toString('ascii', 36, 40)).toBe('data');
    expect(wav.readUInt32LE(40)).toBe(pcm.length);
    expect(wav.subarray(44).equals(pcm)).toBe(true);
    expect(getWavDurationMs(wav)).toBe(500);
  });
});
