import { describe, expect, it } from 'vitest';
import zhMessages from '../../src/i18n/messages/zh.json';
import enMessages from '../../src/i18n/messages/en.json';
import jaMessages from '../../src/i18n/messages/ja.json';

function flatten(obj: Record<string, unknown>, prefix = ''): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flatten(value as Record<string, unknown>, fullKey));
    } else {
      result[fullKey] = String(value ?? '');
    }
  }
  return result;
}

function extractPlaceholders(text: string): string[] {
  const matches = text.match(/\{([a-zA-Z0-9_]+)\}/g) ?? [];
  return [...new Set(matches)].sort();
}

describe('i18n messages parity (zh / en / ja)', () => {
  const zh = flatten(zhMessages as unknown as Record<string, unknown>);
  const en = flatten(enMessages as unknown as Record<string, unknown>);
  const ja = flatten(jaMessages as unknown as Record<string, unknown>);

  it('三份词典的键集合 100% 一致', () => {
    const zhKeys = Object.keys(zh).sort();
    expect(Object.keys(en).sort()).toEqual(zhKeys);
    expect(Object.keys(ja).sort()).toEqual(zhKeys);
  });

  it('所有翻译值均非空且 ICU 占位符一致', () => {
    for (const key of Object.keys(zh)) {
      expect(zh[key].trim().length, `zh empty: ${key}`).toBeGreaterThan(0);
      expect(en[key].trim().length, `en empty: ${key}`).toBeGreaterThan(0);
      expect(ja[key].trim().length, `ja empty: ${key}`).toBeGreaterThan(0);

      const expected = extractPlaceholders(zh[key]);
      expect(extractPlaceholders(en[key]), `en placeholders mismatch: ${key}`).toEqual(expected);
      expect(extractPlaceholders(ja[key]), `ja placeholders mismatch: ${key}`).toEqual(expected);
    }
  });
});
