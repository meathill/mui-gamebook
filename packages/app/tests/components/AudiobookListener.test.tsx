import { act, fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PlayableGame } from '@roudanio/parser/src/types';
import AudiobookListener from '@/components/game-player/audiobook/AudiobookListener';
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

class FakeAudio {
  paused = true;
  currentTime = 0;
  duration = 5;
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

const testGame: PlayableGame = {
  slug: 'listen-test',
  title: 'Audio Adventure',
  initialState: {},
  startSceneId: 'start',
  scenes: {
    start: {
      id: 'start',
      nodes: [
        { type: 'text', content: 'Chapter one opening.' },
        { type: 'choice', text: 'Go to two', nextSceneId: 'ch2' },
      ],
    },
    ch2: {
      id: 'ch2',
      nodes: [{ type: 'text', content: 'Chapter two opening.' }],
    },
  },
};

function renderListener() {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      <AudiobookListener
        game={testGame}
        slug="listen-test"
      />
    </NextIntlClientProvider>,
  );
}

describe('AudiobookListener 独立听书页', () => {
  beforeEach(() => {
    instances = [];
    window.history.replaceState(null, '', '/play/listen-test/listen');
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

  it('无有声书时展示空状态与互动游玩入口', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        slug: 'listen-test',
        hasAudiobook: false,
        availableSceneIds: [],
        chapterDurations: {},
      }),
    } as Response);

    renderListener();

    expect(await screen.findByText('No audiobook is available yet.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Play story/i })).toHaveAttribute('href', '/play/listen-test');
  });

  it('加载章节目录后支持点击切换章节、点击句子跳转及倍速切换', async () => {
    fetchMock.mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/audiobook')) {
        return {
          ok: true,
          json: async () => ({
            slug: 'listen-test',
            hasAudiobook: true,
            availableSceneIds: ['start', 'ch2'],
            chapterDurations: { start: 3000, ch2: 2000 },
          }),
        } as Response;
      }
      if (url.endsWith('/audiobook/ch2')) {
        return {
          ok: true,
          json: async () => ({
            schemaVersion: 3,
            sceneId: 'ch2',
            url: 'https://cdn.x.com/ch2.mp3',
            durationMs: 2000,
            cues: [
              {
                nodeIndex: 0,
                nodeType: 'text',
                speaker: 'narrator',
                voice: 'mimo_default',
                text: 'Chapter two opening.',
                startMs: 0,
                endMs: 2000,
              },
            ],
          }),
        } as Response;
      }
      return {
        ok: true,
        json: async () => ({
          schemaVersion: 3,
          sceneId: 'start',
          url: 'https://cdn.x.com/start.mp3',
          durationMs: 3000,
          cues: [
            {
              nodeIndex: 0,
              nodeType: 'text',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'Chapter one opening.',
              startMs: 0,
              endMs: 1800,
            },
            {
              nodeIndex: 1,
              nodeType: 'choice',
              nextSceneId: 'ch2',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'Go to two',
              startMs: 1800,
              endMs: 3000,
            },
          ],
        }),
      } as Response;
    });

    renderListener();

    // 等到第一章文稿渲染完毕
    const lineButton = await screen.findByText('Go to two', { selector: 'p' });
    fireEvent.click(lineButton);

    await vi.waitFor(() => expect(instances).toHaveLength(1));
    expect(instances[0].src).toBe('https://cdn.x.com/start.mp3');
    expect(instances[0].currentTime).toBeCloseTo(1.8, 2);

    // 切换倍速
    const speedBtn = screen.getByRole('button', { name: 'Speed' });
    fireEvent.click(speedBtn);
    expect(speedBtn.textContent).toBe('1.25x');
    expect(instances[0].playbackRate).toBe(1.25);

    // 通过分支按钮跳至第二章
    const branchBtn = screen.getByRole('button', { name: 'Go to two' });
    fireEvent.click(branchBtn);
    await vi.waitFor(() => expect(window.location.hash).toBe('#scene=ch2'));
    expect(await screen.findByText('Chapter two opening.', { selector: 'p' })).toBeInTheDocument();

    // 模拟播完自动触发下一章（当前已是末章，不会越界）
    await act(async () => {
      instances[instances.length - 1].onended?.();
    });
  });
});
