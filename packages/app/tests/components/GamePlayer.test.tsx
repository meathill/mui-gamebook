import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import GamePlayer from '../../src/components/GamePlayer';
import { DialogProvider } from '@/components/Dialog';
import type { PlayableGame } from '@roudanio/parser/src/types';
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

// Mock scrollIntoView
window.scrollTo = vi.fn();

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      <DialogProvider>{component}</DialogProvider>
    </NextIntlClientProvider>,
  );
};

const mockGame: PlayableGame = {
  slug: 'test-game',
  title: 'Test Adventure',
  description: 'A test game',
  initialState: {
    gold: 10,
    has_key: false,
  },
  startSceneId: 'start',
  scenes: {
    start: {
      id: 'start',
      nodes: [
        { type: 'text', content: 'You are at the start.' },
        { type: 'choice', text: 'Buy Key (Cost 5)', nextSceneId: 'shop', set: 'gold = gold - 5, has_key = true' },
        { type: 'choice', text: 'Go to Door', nextSceneId: 'door' },
      ],
    },
    shop: {
      id: 'shop',
      nodes: [
        { type: 'text', content: 'You bought the key.' },
        { type: 'choice', text: 'Back to Start', nextSceneId: 'start' },
      ],
    },
    door: {
      id: 'door',
      nodes: [
        { type: 'text', content: 'You are at the door.' },
        { type: 'choice', text: 'Unlock Door', nextSceneId: 'win', condition: 'has_key == true' },
        { type: 'choice', text: 'Go Back', nextSceneId: 'start' },
      ],
    },
    win: {
      id: 'win',
      nodes: [{ type: 'text', content: 'You Win!' }],
    },
  },
};

describe('GamePlayer Component', () => {
  it('should render the title screen and start game correctly', () => {
    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game"
      />,
    );

    // 检查标题页
    expect(screen.getAllByText('Test Adventure').length).toBeGreaterThan(0);
    expect(screen.getByText('A test game')).toBeInTheDocument();
    expect(screen.getByText('Start Adventure')).toBeInTheDocument();

    // 点击开始
    fireEvent.click(screen.getByText('Start Adventure'));

    // 现在应该看到游戏内容
    expect(screen.getByText('You are at the start.')).toBeInTheDocument();
    expect(screen.getByText('Buy Key (Cost 5)')).toBeInTheDocument();
    expect(screen.getByText('Go to Door')).toBeInTheDocument();
  });

  it('should render an h1 with the game title on first paint (no loading gate before the title screen)', () => {
    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-h1"
      />,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Adventure');
  });

  it('should update state and navigate on choice click', () => {
    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-2"
      />,
    );

    // 开始游戏
    fireEvent.click(screen.getByText('Start Adventure'));

    // Click "Buy Key"
    fireEvent.click(screen.getByText('Buy Key (Cost 5)'));

    // Should navigate to shop
    expect(screen.getByText('You bought the key.')).toBeInTheDocument();
  });

  it('should handle conditional choices correctly', () => {
    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="test-game-3"
      />,
    );

    // 开始游戏
    fireEvent.click(screen.getByText('Start Adventure'));

    // Go to door without key
    fireEvent.click(screen.getByText('Go to Door'));

    // Should be at door
    expect(screen.getByText('You are at the door.')).toBeInTheDocument();

    // "Unlock Door" should NOT be visible because has_key is false
    expect(screen.queryByText('Unlock Door')).not.toBeInTheDocument();

    // Go back
    fireEvent.click(screen.getByText('Go Back'));

    // Buy key
    fireEvent.click(screen.getByText('Buy Key (Cost 5)'));
    fireEvent.click(screen.getByText('Back to Start'));

    // Go to door again
    fireEvent.click(screen.getByText('Go to Door'));

    // "Unlock Door" SHOULD be visible now
    expect(screen.getByText('Unlock Door')).toBeInTheDocument();

    // Click it to win
    fireEvent.click(screen.getByText('Unlock Door'));
    expect(screen.getByText('You Win!')).toBeInTheDocument();
  });

  it('「返回标题」保留存档（区别于旧的「退出」会清档），标题页主按钮变「继续冒险」', () => {
    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="classic-hash-1"
      />,
    );
    fireEvent.click(screen.getByText('Start Adventure'));
    fireEvent.click(screen.getByText('Go to Door'));
    expect(window.location.hash).toBe('#play');

    fireEvent.click(screen.getByText('Back to Title'));

    expect(window.location.hash).toBe('');
    expect(localStorage.getItem('game_progress_classic-hash-1')).not.toBeNull();
    expect(screen.getByText('Continue')).toBeInTheDocument();
    expect(screen.getByText('Start Over')).toBeInTheDocument();

    // 「继续冒险」回到离开时的场景，不是从头开始
    fireEvent.click(screen.getByText('Continue'));
    expect(screen.getByText('You are at the door.')).toBeInTheDocument();
  });

  it('带 #play 深链直接进入游戏', () => {
    window.history.replaceState(null, '', '/play/classic-hash-2#play');

    renderWithProviders(
      <GamePlayer
        game={mockGame}
        slug="classic-hash-2"
      />,
    );

    expect(screen.queryByText('Start Adventure')).not.toBeInTheDocument();
    expect(screen.getByText('You are at the start.')).toBeInTheDocument();
  });
});
