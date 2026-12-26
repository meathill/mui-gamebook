import { act, fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PlayableGame } from '@roudanio/parser/src/types';
import { DialogProvider } from '@/components/Dialog';
import GamePlayerImmersive from '@/components/game-player/GamePlayerImmersive';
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

const immersiveGame: PlayableGame = {
  slug: 'imm-test',
  title: 'Immersive Story',
  display_mode: 'immersive',
  typewriter_speed: 1000,
  initialState: {},
  startSceneId: 'start',
  scenes: {
    start: {
      id: 'start',
      nodes: [
        { type: 'text', content: 'First paragraph.' },
        { type: 'text', content: 'Second paragraph.' },
        { type: 'choice', text: 'Next scene', nextSceneId: 'end' },
      ],
    },
    end: { id: 'end', nodes: [{ type: 'text', content: 'The end.' }] },
  },
};

function renderImmersive() {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      <DialogProvider>
        <GamePlayerImmersive
          game={immersiveGame}
          slug="imm-test"
        />
      </DialogProvider>
    </NextIntlClientProvider>,
  );
}

describe('GamePlayerImmersive 有声书集成', () => {
  beforeEach(() => {
    instances = [];
    window.localStorage.clear();
    window.history.replaceState(null, '', '/play/imm-test');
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

  it('播放中显示语音控制按钮，语音推进时自动显示后续段落', async () => {
    fetchMock.mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/audiobook')) {
        return {
          ok: true,
          json: async () => ({
            slug: 'imm-test',
            hasAudiobook: true,
            availableSceneIds: ['start'],
            chapterDurations: {},
          }),
        } as Response;
      }
      return {
        ok: true,
        json: async () => ({
          schemaVersion: 3,
          sceneId: 'start',
          cues: [
            {
              nodeIndex: 0,
              nodeType: 'text',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'First paragraph.',
              url: 'https://cdn.x.com/1.wav',
            },
            {
              nodeIndex: 1,
              nodeType: 'text',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'Second paragraph.',
              url: 'https://cdn.x.com/2.wav',
            },
            {
              nodeIndex: 2,
              nodeType: 'choice',
              nextSceneId: 'end',
              speaker: 'narrator',
              voice: 'mimo_default',
              text: 'Next scene',
              url: 'https://cdn.x.com/3.wav',
            },
          ],
        }),
      } as Response;
    });

    renderImmersive();
    fireEvent.click(screen.getByText('Start Adventure'));

    await vi.waitFor(() => expect(instances).toHaveLength(1), { timeout: 2000 });
    act(() => instances[0].onplay?.());
    expect(screen.getByTitle('Pause')).toBeInTheDocument();

    act(() => instances[0].onended?.());
    await vi.waitFor(() => expect(instances).toHaveLength(2));
    await vi.waitFor(() => expect(screen.getByText('First paragraph.')).toBeInTheDocument());

    act(() => instances[1].onended?.());
    await vi.waitFor(() => expect(instances).toHaveLength(3));
    expect(screen.getByText('Next scene')).toBeInTheDocument();
  });
});
