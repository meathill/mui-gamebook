import { describe, expect, it } from 'vitest';
import { parse, stringify, toPlayableGame } from '../src';

const BASE_SCRIPT = (frontMatterExtra = '') => `---
title: "テスト物語"
description: "テスト説明"
${frontMatterExtra}---

# start
物語が始まる。

* [次へ] -> end

# end
おわり。
`;

describe('language frontmatter', () => {
  it('supports zh, en, and ja and roundtrips through stringify', () => {
    for (const language of ['zh', 'en', 'ja'] as const) {
      const parsed = parse(BASE_SCRIPT(`language: ${language}\n`));
      expect(parsed.success).toBe(true);
      if (!parsed.success) return;

      expect(parsed.data.language).toBe(language);
      expect(parsed.data.extra).toBeUndefined();

      const playable = toPlayableGame(parsed.data);
      expect(playable.language).toBe(language);

      const serialized = stringify(parsed.data);
      expect(serialized).toContain(`language: ${language}`);

      const reparsed = parse(serialized);
      expect(reparsed.success).toBe(true);
      if (!reparsed.success) return;
      expect(reparsed.data.language).toBe(language);
    }
  });

  it('leaves language undefined when omitted', () => {
    const parsed = parse(BASE_SCRIPT());
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(parsed.data.language).toBeUndefined();
    expect(toPlayableGame(parsed.data).language).toBeUndefined();
    expect(stringify(parsed.data)).not.toContain('language:');
  });

  it('warns and ignores invalid language values without putting them into extra', () => {
    const parsed = parse(BASE_SCRIPT('language: fr\n'));
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(parsed.data.language).toBeUndefined();
    expect(parsed.data.extra).toBeUndefined();
    expect(parsed.diagnostics.some((d) => d.code === 'invalid-language' && d.severity === 'warning')).toBe(true);
  });
});
