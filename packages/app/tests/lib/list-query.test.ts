import { describe, expect, it } from 'vitest';
import { parseEnumFilter, parseListQuery } from '@/lib/list-query';

describe('list-query 通用列表查询参数解析', () => {
  const allowedSorts = ['updatedAt', 'title', 'createdAt'] as const;

  it('缺省或非法分页/排序参数回退默认值', () => {
    const url = new URL('http://localhost/api/admin/games?page=-2&limit=abc&sort=sql_inject&order=sideways');
    expect(
      parseListQuery(url, {
        allowedSorts,
        defaultSort: 'updatedAt',
      }),
    ).toEqual({
      page: 1,
      limit: 20,
      offset: 0,
      search: '',
      sort: 'updatedAt',
      order: 'desc',
    });
  });

  it('正确计算 offset、限制 maxLimit 并修剪 search 空白', () => {
    const url = new URL(
      'http://localhost/api/admin/games?page=3&limit=500&sort=title&order=asc&search=%20%E9%A9%B1%E9%AD%94%20',
    );
    expect(
      parseListQuery(url, {
        allowedSorts,
        defaultSort: 'updatedAt',
        maxLimit: 50,
      }),
    ).toEqual({
      page: 3,
      limit: 50,
      offset: 100,
      search: '驱魔',
      sort: 'title',
      order: 'asc',
    });
  });

  it('parseEnumFilter 仅放行白名单枚举值', () => {
    const allowed = ['all', 'published', 'draft', 'banned'] as const;
    expect(parseEnumFilter('banned', allowed, 'all')).toBe('banned');
    expect(parseEnumFilter('unknown', allowed, 'all')).toBe('all');
    expect(parseEnumFilter(null, allowed, 'all')).toBe('all');
  });
});
