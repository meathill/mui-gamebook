/**
 * 纯 JS / Uint8Array 的 WAV 时长解析工具。
 * 零 Node Buffer / fs 依赖，供 CLI（Node）和 Cloudflare Workers（App）共用。
 */

function readAscii(bytes: Uint8Array, start: number, length: number): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += String.fromCharCode(bytes[start + i]);
  }
  return result;
}

/**
 * 解析 RIFF/WAVE 文件头，计算精确时长（毫秒）。
 * 直接读 fmt / data chunk，按偶数字节对齐；非法 WAV 会抛错。
 */
export function getWavDurationMs(bytes: Uint8Array): number {
  if (bytes.byteLength < 12 || readAscii(bytes, 0, 4) !== 'RIFF' || readAscii(bytes, 8, 4) !== 'WAVE') {
    throw new Error('不是合法的 WAV 文件（缺少 RIFF/WAVE 头）');
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 12;
  let sampleRate = 0;
  let channels = 0;
  let bitsPerSample = 0;
  let dataLength = 0;

  while (offset + 8 <= bytes.byteLength) {
    const chunkId = readAscii(bytes, offset, 4);
    const chunkSize = view.getUint32(offset + 4, true);
    const chunkDataStart = offset + 8;

    if (chunkId === 'fmt ' && chunkDataStart + 16 <= bytes.byteLength) {
      channels = view.getUint16(chunkDataStart + 2, true);
      sampleRate = view.getUint32(chunkDataStart + 4, true);
      bitsPerSample = view.getUint16(chunkDataStart + 14, true);
    } else if (chunkId === 'data') {
      // 某些流式 WAV 可能把 data chunkSize 写成超出实际长度的占位值，按可用字节截断
      dataLength = Math.min(chunkSize, Math.max(0, bytes.byteLength - chunkDataStart));
    }

    // RIFF chunk 按偶数字节对齐，奇数长度要补一个 padding 字节
    offset = chunkDataStart + chunkSize + (chunkSize % 2);
  }

  if (!sampleRate || !channels || !bitsPerSample || !dataLength) {
    throw new Error('无法解析 WAV 时长：缺少 fmt 或 data chunk');
  }

  const bytesPerSample = bitsPerSample / 8;
  const totalSamples = dataLength / (bytesPerSample * channels);
  return (totalSamples / sampleRate) * 1000;
}

/**
 * 尝试解析 WAV 时长；非 WAV 或解析失败时返回 undefined，不抛错。
 * 供 Workers 在线生成场景（可能返回 mp3/非标准 wav）安全调用。
 */
export function tryGetWavDurationMs(bytes: Uint8Array): number | undefined {
  try {
    return getWavDurationMs(bytes);
  } catch {
    return undefined;
  }
}
