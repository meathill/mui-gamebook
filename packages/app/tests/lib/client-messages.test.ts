import { describe, expect, it } from 'vitest';
import { CLIENT_MESSAGE_NAMESPACES, pickClientMessages } from '@/i18n/client-messages';
import zhMessages from '../../src/i18n/messages/zh.json';
import enMessages from '../../src/i18n/messages/en.json';
import jaMessages from '../../src/i18n/messages/ja.json';

describe('pickClientMessages', () => {
  it.each([
    ['zh', zhMessages],
    ['en', enMessages],
    ['ja', jaMessages],
  ])('%s 仅保留客户端组件所需的 namespace，显著减小序列化体量', (_locale, messages) => {
    const picked = pickClientMessages(messages);
    const keys = Object.keys(picked).sort();

    expect(keys).toEqual([...CLIENT_MESSAGE_NAMESPACES].sort());
    expect(picked).not.toHaveProperty('home');
    expect(picked).not.toHaveProperty('skills');
    expect(picked).not.toHaveProperty('about');
    expect(picked).not.toHaveProperty('interactiveFiction');
    expect(picked).not.toHaveProperty('pricing');

    const fullBytes = Buffer.byteLength(JSON.stringify(messages));
    const clientBytes = Buffer.byteLength(JSON.stringify(picked));
    expect(clientBytes).toBeLessThan(fullBytes * 0.25);
  });
});
