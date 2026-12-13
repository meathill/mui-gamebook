import { describe, expect, it } from 'vitest';
import { CLIENT_MESSAGE_NAMESPACES, pickClientMessages } from '@/i18n/client-messages';
import zhMessages from '../../src/i18n/messages/zh.json';

describe('pickClientMessages', () => {
  it('仅保留客户端组件所需的 namespace，剔除纯服务端营销文案', () => {
    const picked = pickClientMessages(zhMessages);
    const keys = Object.keys(picked).sort();

    expect(keys).toEqual([...CLIENT_MESSAGE_NAMESPACES].sort());
    expect(picked).not.toHaveProperty('home');
    expect(picked).not.toHaveProperty('skills');
    expect(picked).not.toHaveProperty('about');
    expect(picked).not.toHaveProperty('interactiveFiction');
  });

  it('显著减小序列化体量', () => {
    const fullBytes = Buffer.byteLength(JSON.stringify(zhMessages));
    const clientBytes = Buffer.byteLength(JSON.stringify(pickClientMessages(zhMessages)));

    expect(clientBytes).toBeLessThan(fullBytes * 0.25);
  });
});
