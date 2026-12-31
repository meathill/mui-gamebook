import { act, renderHook } from '@testing-library/react';
import type React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useListQuery } from '@/hooks/useListQuery';

describe('useListQuery 后台列表查询状态', () => {
  it('管理分页下界、同列/异列排序切换与搜索参数构建', () => {
    const { result } = renderHook(() =>
      useListQuery({
        defaultSort: 'updatedAt',
        defaultOrder: 'desc',
        defaultFilters: { status: 'all', mediaAssistance: 'enabled' },
        pageSize: 15,
      }),
    );

    expect(result.current.buildSearchParams()).toBe(
      'page=1&limit=15&sort=updatedAt&order=desc&mediaAssistance=enabled',
    );

    act(() => {
      result.current.setPage(4);
    });
    expect(result.current.page).toBe(4);

    act(() => {
      result.current.setPage(-3);
    });
    expect(result.current.page).toBe(1);

    // 同列排序翻转方向并重置页码
    act(() => {
      result.current.setPage(3);
      result.current.toggleSort('updatedAt');
    });
    expect(result.current.page).toBe(1);
    expect(result.current.order).toBe('asc');

    // 异列排序使用目标列默认方向
    act(() => {
      result.current.toggleSort('title', 'asc');
    });
    expect(result.current.sort).toBe('title');
    expect(result.current.order).toBe('asc');

    // 搜索提交、筛选更新与清空搜索均重置到第 1 页
    act(() => {
      result.current.setPage(2);
      result.current.setSearchInput('哈利');
    });
    act(() => {
      result.current.handleSearch({ preventDefault: vi.fn() } as unknown as React.FormEvent);
    });
    expect(result.current.page).toBe(1);
    expect(result.current.search).toBe('哈利');
    expect(result.current.buildSearchParams()).toContain('search=%E5%93%88%E5%88%A9');

    act(() => {
      result.current.setFilter('status', 'published');
      result.current.setFilter('mediaAssistance', 'all');
    });
    const params = new URLSearchParams(result.current.buildSearchParams());
    expect(params.get('status')).toBe('published');
    expect(params.has('mediaAssistance')).toBe(false);

    act(() => {
      result.current.setPage(5);
      result.current.handleClearSearch();
    });
    expect(result.current.page).toBe(1);
    expect(result.current.search).toBe('');
    expect(result.current.searchInput).toBe('');
  });
});
