import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { ParsedGameRow } from '@/types';

vi.mock('next/image', () => ({
  default: ({
    src,
    alt,
    preload,
    loading,
    fetchPriority,
  }: {
    src: string;
    alt: string;
    preload?: boolean;
    loading?: string;
    fetchPriority?: string;
  }) => (
    <img
      src={src}
      alt={alt}
      data-preload={String(Boolean(preload))}
      loading={loading}
      data-fetch-priority={fetchPriority ?? ''}
    />
  ),
}));

import GameCard from '@/components/home/GameCard';

const sampleGame: ParsedGameRow = {
  id: 1,
  slug: 'demo-game',
  title: '演示互动小说',
  description: '一段测试简介',
  cover_image: 'https://i.muistory.com/covers/demo.webp',
  tags: ['悬疑'],
  published: true,
  ownerId: 'user-1',
  createdAt: '2026-10-01T00:00:00Z',
  updatedAt: '2026-10-01T00:00:00Z',
};

describe('GameCard', () => {
  it('默认卡片不启用 preload 与高优先级加载', () => {
    render(<GameCard game={sampleGame} />);

    const img = screen.getByRole('img', { name: '演示互动小说' });
    expect(img).toHaveAttribute('data-preload', 'false');
    expect(img).not.toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('data-fetch-priority', '');
  });

  it('priority 为 true 时启用 preload、eager 与 fetchPriority=high', () => {
    render(
      <GameCard
        game={sampleGame}
        priority
      />,
    );

    const img = screen.getByRole('img', { name: '演示互动小说' });
    expect(img).toHaveAttribute('data-preload', 'true');
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('data-fetch-priority', 'high');
  });
});
