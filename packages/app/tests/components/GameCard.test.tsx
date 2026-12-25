import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ParsedGameRow } from '@/types';
import zhMessages from '../../src/i18n/messages/zh.json';

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
}));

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
    loading?: 'eager' | 'lazy';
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
  slug: 'demo-game',
  title: '演示互动小说',
  description: '一段测试简介',
  cover_image: 'https://i.muistory.com/covers/demo.webp',
  tags: ['悬疑'],
  language: 'zh',
  created_at: '2026-10-01T00:00:00Z',
  updated_at: '2026-10-01T00:00:00Z',
};

function renderCard(game: ParsedGameRow, options?: { priority?: boolean; locale?: 'zh' | 'en' | 'ja' }) {
  return render(
    <NextIntlClientProvider
      locale={options?.locale ?? 'zh'}
      messages={zhMessages}>
      <GameCard
        game={game}
        priority={options?.priority}
      />
    </NextIntlClientProvider>,
  );
}

describe('GameCard', () => {
  it('默认卡片不启用 preload 与高优先级加载', () => {
    renderCard(sampleGame);

    const img = screen.getByRole('img', { name: '演示互动小说' });
    expect(img).toHaveAttribute('data-preload', 'false');
    expect(img).not.toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('data-fetch-priority', '');
  });

  it('priority 为 true 时启用 preload、eager 与 fetchPriority=high', () => {
    renderCard(sampleGame, { priority: true });

    const img = screen.getByRole('img', { name: '演示互动小说' });
    expect(img).toHaveAttribute('data-preload', 'true');
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('data-fetch-priority', 'high');
  });

  it('作品语言与当前页面不同时显示语言徽标', () => {
    const { unmount } = renderCard({ ...sampleGame, language: 'ja' }, { locale: 'zh' });
    expect(screen.getByText('日本語')).toBeInTheDocument();
    unmount();

    renderCard({ ...sampleGame, language: 'zh' }, { locale: 'zh' });
    expect(screen.queryByText('中文')).not.toBeInTheDocument();
  });

  it('整卡使用单一 stretched-link 覆盖，标签独立置顶且无嵌套链接', () => {
    const { container } = renderCard(sampleGame);

    const playLinks = screen.getAllByRole('link', { name: '演示互动小说' });
    expect(playLinks).toHaveLength(1);
    expect(playLinks[0]).toHaveAttribute('href', '/play/demo-game');
    expect(playLinks[0]).toHaveClass('after:absolute', 'after:inset-0', 'after:z-10');

    const tagLink = screen.getByRole('link', { name: '悬疑' });
    expect(tagLink).toHaveAttribute('href', '/tags/%E6%82%AC%E7%96%91');
    expect(tagLink).toHaveClass('relative', 'z-20');
    expect(container.querySelectorAll('a a')).toHaveLength(0);
  });
});
