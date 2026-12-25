import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render as rtlRender, screen } from '@testing-library/react';
import { StudioIntlProvider } from '../helpers/studio-intl';

function render(ui: Parameters<typeof rtlRender>[0], options?: Parameters<typeof rtlRender>[1]) {
  const InnerWrapper = options?.wrapper;
  function Wrapper({ children }: { children: Parameters<typeof StudioIntlProvider>[0]['children'] }) {
    return <StudioIntlProvider>{InnerWrapper ? <InnerWrapper>{children}</InnerWrapper> : children}</StudioIntlProvider>;
  }
  return rtlRender(ui, { ...options, wrapper: Wrapper });
}
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/components/editor/ChatPanel/useChatbot', () => ({
  useChatbot: () => ({
    messages: [],
    loading: false,
    status: 'idle',
    error: null,
    sendMessage: vi.fn(),
    clearMessages: vi.fn(),
    cancelRequest: vi.fn(),
  }),
}));

import ChatPanel from '@/components/editor/ChatPanel';

function renderChatPanel(onClose: () => void = vi.fn()) {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <ChatPanel
        gameId="game-1"
        isOpen
        onClose={onClose}
        dsl=""
        onFunctionCall={vi.fn()}
      />
    </QueryClientProvider>,
  );
}

describe('ChatPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn(async () => ({ ok: true, json: async () => ({}) }) as Response);
  });

  it('面板头部有标题与关闭按钮，点击触发 onClose', () => {
    const onClose = vi.fn();
    renderChatPanel(onClose);

    expect(screen.getByText('AI 助手')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '关闭 AI 助手' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('isOpen 为 false 时不渲染', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient()}>
        <ChatPanel
          gameId="game-1"
          isOpen={false}
          onClose={vi.fn()}
          dsl=""
          onFunctionCall={vi.fn()}
        />
      </QueryClientProvider>,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
