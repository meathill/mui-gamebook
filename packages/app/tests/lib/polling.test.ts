import { describe, expect, it } from 'vitest';
import { clampPollInterval } from '@/lib/polling';

describe('clampPollInterval 轮询间隔钳制', () => {
  it('将耗时限制在 [minInterval, maxInterval] 闭区间内', () => {
    expect(clampPollInterval(200, 1000, 10000)).toBe(1000);
    expect(clampPollInterval(3500, 1000, 10000)).toBe(3500);
    expect(clampPollInterval(25000, 1000, 10000)).toBe(10000);
  });
});
