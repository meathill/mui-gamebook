import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sendEmail } from '@/lib/email';

describe('email Sendflare 邮件服务', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('未配置 SENDFLARE_KEY 时静默跳过且不发起请求', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await sendEmail({ to: 'author@example.com', subject: '测试', body: '正文' }, {
      SENDFLARE_KEY: '',
    } as unknown as CloudflareEnv);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalledOnce();
  });

  it('正确组装发件人、Bearer 鉴权及非空 replyTo 数组', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ requestId: 'r1', code: 0, success: true, message: 'ok' }),
    });

    await sendEmail(
      {
        to: 'author@example.com',
        subject: '素材已补充',
        body: '您好',
        replyTo: '  meathill@gmail.com  ',
      },
      { SENDFLARE_KEY: 'sf_key', SENDER_EMAIL: 'noreply@muistory.com' } as unknown as CloudflareEnv,
    );

    expect(fetchMock).toHaveBeenCalledWith('https://api.sendflare.com/v1/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        Authorization: 'Bearer sf_key',
      },
      body: JSON.stringify({
        from: 'noreply@muistory.com',
        to: 'author@example.com',
        subject: '素材已补充',
        body: '您好',
        replyTo: ['meathill@gmail.com'],
      }),
    });
  });

  it('HTTP 非 2xx 或响应 success=false 时抛出明确错误', async () => {
    const env = { SENDFLARE_KEY: 'sf_key' } as unknown as CloudflareEnv;

    fetchMock.mockResolvedValueOnce({ ok: false, status: 502, statusText: 'Bad Gateway' });
    await expect(sendEmail({ to: 'a@b.com', subject: 's', body: 'b', replyTo: '   ' }, env)).rejects.toThrow(
      'Sendflare API error: 502 Bad Gateway',
    );

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ requestId: 'r2', code: 400, success: false, message: 'invalid recipient' }),
    });
    await expect(sendEmail({ to: 'bad', subject: 's', body: 'b' }, env)).rejects.toThrow(
      'Sendflare send failed: invalid recipient',
    );
  });
});
