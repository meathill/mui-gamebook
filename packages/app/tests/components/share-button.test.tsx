import { renderToString } from 'react-dom/server';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, expect, it, vi } from 'vitest';
import ShareButton from '@/components/ShareButton';
import messages from '@/i18n/messages/zh.json';

afterEach(() => vi.unstubAllGlobals());
it('服务端与浏览器首次渲染的分享按钮保持一致', () => {
  function renderButton() {
    return renderToString(
      <NextIntlClientProvider
        locale="zh"
        messages={messages}>
        <ShareButton
          title="小城"
          url="https://example.org/play/demo"
        />
      </NextIntlClientProvider>,
    );
  }
  const server = renderButton();
  vi.stubGlobal('navigator', { share: vi.fn() });
  expect(renderButton()).toBe(server);
});
