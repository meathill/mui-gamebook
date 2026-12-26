import { act, fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PlayableGame } from '@roudanio/parser/src/types';
import GamePlayer from '@/components/GamePlayer';
import { DialogProvider } from '@/components/Dialog';
import messages from '../../src/i18n/messages/en.json';

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
}));

window.scrollTo = vi.fn();

// 跟 tests/hooks/useAudioPlayer.gamePlayer.test.ts 同款：jsdom 的 HTMLMediaElement
// 是桩实现，用一个有状态的假 Audio 类替代全局构造函数，手动触发 onended 模拟播放结束
class FakeAudio {
  paused = true;
  currentTime = 0;
  duration = 100;
  playbackRate = 1;
  src: string;
  onplay: (() => void) | null = null;
  onpause: (() => void) | null = null;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onloadedmetadata: (() => void) | null = null;
  ontimeupdate: (() => void) | null = null;
  play = vi.fn(() => {
    this.paused = false;
    return Promise.resolve();
  });
  pause = vi.fn(() => {
    this.paused = true;
  });

  constructor(src = '') {
    this.src = src;
  }
}

let instances: FakeAudio[] = [];
const fetchMock = vi.fn<typeof fetch>();

function renderWithProviders(component: React.ReactElement) {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      <DialogProvider>{component}</DialogProvider>
    </NextIntlClientProvider>,
  );
}

const mockGame: PlayableGame = {
  slug: 'test-game',
  title: 'Test Adventure',
  initialState: {},
  startSceneId: 'start',
  scenes: {
    start: {
      id: 'start',
      nodes: [
        { type: 'text', content: 'Hello.' },
        { type: 'choice', text: 'Go', nextSceneId: 'end' },
      ],
    },
    end: {
      id: 'end',
      nodes: [{ type: 'text', content: 'The end.' }],
    },
  },
};

describe('GamePlayer 有声书播放', () => {
  beforeEach(() => {
    instances = [];
    vi.stubGlobal(
      'Audio',
      vi.fn().mockImplementation(function (src?: string) {
        const instance = new FakeAudio(src);
        instances.push(instance);
        return instance;
      }),
    );
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('场景有生成好的有声书时按顺序播放，一句读完（onended）自动播放下一句', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          sceneId: 'start',
          clips: [
            {
              speaker: 'narrator',
              voice: 'mimo_default',
              text: '第一句',
              url: 'https://cdn.x.com/1.wav',
              mimeType: 'audio/wav',
            },
            { speaker: 'mom', voice: '茉莉', text: '第二句', url: 'https://cdn.x.com/2.wav', mimeType: 'audio/wav' },
          ],
        }),
    } as Response);

    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-1"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    expect(fetchMock).toHaveBeenCalledWith('/api/games/test-game-1/audiobook/start');
    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });
    expect(instances[0].src).toBe('https://cdn.x.com/1.wav');

    act(() => instances[0].onended?.());

    await vi.waitFor(() => expect(instances).toHaveLength(2));
    expect(instances[1].src).toBe('https://cdn.x.com/2.wav');
  });

  it('场景没有生成过有声书（404）时回退到旧的单条 audio_url 播放', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 404 } as Response);
    const gameWithClassicAudio: PlayableGame = {
      ...mockGame,
      scenes: {
        ...mockGame.scenes,
        start: {
          id: 'start',
          nodes: [
            { type: 'text', content: 'Hello.', audio_url: 'https://cdn.x.com/classic.wav' },
            { type: 'choice', text: 'Go', nextSceneId: 'end' },
          ],
        },
      },
    };

    renderWithProviders(
      <GamePlayer
        game={gameWithClassicAudio}
        slug="test-game-2"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });
    expect(instances[0].src).toBe('https://cdn.x.com/classic.wav');
  });

  it('请求有声书接口失败（网络错误）时同样回退到旧的单条 audio_url 播放', async () => {
    fetchMock.mockRejectedValue(new Error('network error'));
    const gameWithClassicAudio: PlayableGame = {
      ...mockGame,
      scenes: {
        ...mockGame.scenes,
        start: {
          id: 'start',
          nodes: [
            { type: 'text', content: 'Hello.', audio_url: 'https://cdn.x.com/classic.wav' },
            { type: 'choice', text: 'Go', nextSceneId: 'end' },
          ],
        },
      },
    };

    renderWithProviders(
      <GamePlayer
        game={gameWithClassicAudio}
        slug="test-game-3"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });
    expect(instances[0].src).toBe('https://cdn.x.com/classic.wav');
  });

  it('最后一句播放结束后不会再创建新的 Audio 实例', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          sceneId: 'start',
          clips: [
            {
              speaker: 'narrator',
              voice: 'mimo_default',
              text: '只有一句',
              url: 'https://cdn.x.com/1.wav',
              mimeType: 'audio/wav',
            },
          ],
        }),
    } as Response);

    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-4"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });

    act(() => instances[0].onended?.());
    // 给可能的（错误的）后续播放一点时间，确认确实没有发生
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(instances).toHaveLength(1);
  });

  it('有声书播放中，header 正中间会显示暂停控制，点击会暂停当前播放', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          sceneId: 'start',
          clips: [
            {
              speaker: 'narrator',
              voice: 'mimo_default',
              text: '第一句',
              url: 'https://cdn.x.com/1.wav',
              mimeType: 'audio/wav',
            },
          ],
        }),
    } as Response);

    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-5"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));
    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });

    act(() => instances[0].onplay?.());
    const pauseButton = await screen.findByTitle('Pause');

    fireEvent.click(pauseButton);

    expect(instances[0].pause).toHaveBeenCalledTimes(1);
  });

  it('场景没有音频（既没有有声书也没有旧版 audio_url）时，header 不显示播放控制', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 404 } as Response);

    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-6"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/games/test-game-6/audiobook/start'));
    // 给回退逻辑一点时间确认它确实不会显示播放控制（没有 audio_url 可回退）
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByTitle('Play')).not.toBeInTheDocument();
    expect(screen.queryByTitle('Pause')).not.toBeInTheDocument();
    expect(instances).toHaveLength(0);
  });

  it('整章单 MP3 模式：timeupdate 触发对应句高亮，重播回到开头', async () => {
    const storyGame: PlayableGame = {
      ...mockGame,
      scenes: {
        start: {
          id: 'start',
          nodes: [
            { type: 'text', content: 'First line. Second line.' },
            { type: 'choice', text: 'Go', nextSceneId: 'end' },
          ],
        },
        end: { id: 'end', nodes: [{ type: 'text', content: 'End.' }] },
      },
    };
    fetchMock.mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/audiobook')) {
        return {
          ok: true,
          json: async () => ({
            slug: 'test-game-7',
            hasAudiobook: true,
            availableSceneIds: ['start'],
            chapterDurations: { start: 3000 },
          }),
        } as Response;
      }
      return {
        ok: true,
        json: async () => ({
          schemaVersion: 3,
          sceneId: 'start',
          url: 'https://cdn.x.com/start.mp3',
          mimeType: 'audio/mpeg',
          durationMs: 3000,
          cues: [
            {
              nodeIndex: 0,
              nodeType: 'text',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'First line.',
              startMs: 0,
              endMs: 1200,
            },
            {
              nodeIndex: 0,
              nodeType: 'text',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'Second line.',
              startMs: 1200,
              endMs: 2200,
            },
            {
              nodeIndex: 1,
              nodeType: 'choice',
              nextSceneId: 'end',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'Go',
              startMs: 2200,
              endMs: 3000,
            },
          ],
        }),
      } as Response;
    });

    const { container } = renderWithProviders(
      <GamePlayer
        game={storyGame}
        slug="test-game-7"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });
    expect(instances[0].src).toBe('https://cdn.x.com/start.mp3');
    expect(container.querySelector('mark[data-audiobook-active="true"]')?.textContent).toBe('First line.');

    act(() => {
      instances[0].currentTime = 1.5;
      instances[0].ontimeupdate?.();
    });
    expect(container.querySelector('mark[data-audiobook-active="true"]')?.textContent).toBe('Second line.');

    act(() => {
      instances[0].currentTime = 2.5;
      instances[0].ontimeupdate?.();
    });
    expect(container.querySelector('button[data-audiobook-active="true"]')).not.toBeNull();

    fireEvent.click(screen.getByTitle('Replay'));
    expect(container.querySelector('mark[data-audiobook-active="true"]')?.textContent).toBe('First line.');
  });

  it('逐句多 clip 模式点击重播会回到第一句，而不是只重播当前句', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          sceneId: 'start',
          clips: [
            {
              speaker: 'narrator',
              voice: 'mimo_default',
              text: '第一句',
              url: 'https://cdn.x.com/1.wav',
              mimeType: 'audio/wav',
            },
            { speaker: 'mom', voice: '茉莉', text: '第二句', url: 'https://cdn.x.com/2.wav', mimeType: 'audio/wav' },
          ],
        }),
    } as Response);

    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-8"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });
    act(() => instances[0].onended?.());
    await vi.waitFor(() => expect(instances).toHaveLength(2));
    expect(instances[1].src).toBe('https://cdn.x.com/2.wav');

    fireEvent.click(screen.getByTitle('Replay'));
    await vi.waitFor(() => expect(instances).toHaveLength(3));
    expect(instances[2].src).toBe('https://cdn.x.com/1.wav');
  });
});
