import { describe, expect, it } from 'vitest';
import { getWavDurationMs, tryGetWavDurationMs } from '../../lib/audiobook/wav-duration';

function makeWav(sampleRate: number, channels: number, bitsPerSample: number, durationMs: number): Uint8Array {
  const bytesPerSample = bitsPerSample / 8;
  const totalSamples = Math.round((sampleRate * durationMs) / 1000);
  const dataLength = totalSamples * channels * bytesPerSample;
  const buf = new ArrayBuffer(44 + dataLength);
  const view = new DataView(buf);
  const bytes = new Uint8Array(buf);

  const writeAscii = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      bytes[offset + i] = str.charCodeAt(i);
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataLength, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels * bytesPerSample, true);
  view.setUint16(32, channels * bytesPerSample, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(36, 'data');
  view.setUint32(40, dataLength, true);

  return bytes;
}

describe('wav-duration', () => {
  it('准确解析合法 PCM WAV 的毫秒时长', () => {
    const wav = makeWav(24000, 1, 16, 1500);
    expect(getWavDurationMs(wav)).toBeCloseTo(1500, 1);
    expect(tryGetWavDurationMs(wav)).toBeCloseTo(1500, 1);
  });

  it('非法 WAV 时 getWavDurationMs 抛错，tryGetWavDurationMs 返回 undefined', () => {
    const bad = new Uint8Array([1, 2, 3, 4, 5]);
    expect(() => getWavDurationMs(bad)).toThrow();
    expect(tryGetWavDurationMs(bad)).toBeUndefined();
  });

  it('跳过奇数长度 chunk 的 padding 字节继续读取 data', () => {
    const base = makeWav(16000, 1, 16, 500);
    // 在 fmt chunk 后插入一个奇数长度的 LIST chunk (3 字节内容 + 1 字节对齐)
    const extraChunk = new Uint8Array(8 + 4);
    extraChunk.set([0x4c, 0x49, 0x53, 0x54]); // LIST
    new DataView(extraChunk.buffer).setUint32(4, 3, true);
    const merged = new Uint8Array(36 + extraChunk.length + (base.length - 36));
    merged.set(base.slice(0, 36), 0);
    merged.set(extraChunk, 36);
    merged.set(base.slice(36), 36 + extraChunk.length);
    new DataView(merged.buffer).setUint32(4, merged.length - 8, true);

    expect(getWavDurationMs(merged)).toBeCloseTo(500, 1);
  });
});
