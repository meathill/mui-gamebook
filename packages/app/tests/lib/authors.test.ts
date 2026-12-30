// @vitest-environment node
import { readFile } from 'node:fs/promises';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRuntime, insertGame } from './media-assistance/runtime';
import { getAuthorPage, getAuthorForOwner, saveAuthor } from '@/lib/authors';
import { parseAuthorInput } from '@/lib/author-profile';

let local: Awaited<ReturnType<typeof createRuntime>>;
beforeAll(async () => {
  local = await createRuntime();
  const { db } = local;
  await db.batch(
    [
      "ALTER TABLE user ADD COLUMN name TEXT DEFAULT ''",
      'ALTER TABLE user ADD COLUMN image TEXT',
      'ALTER TABLE Games ADD COLUMN created_at INTEGER DEFAULT 1',
      "INSERT INTO user(id,email,name) VALUES ('author','a@example.org','林野'),('new','b@example.org',''),('other','c@example.org','林野')",
    ].map((sql) => db.prepare(sql)),
  );
  await insertGame(db, 1);
  await insertGame(db, 2);
  const sql = await readFile(new URL('../../migrations/0020_author_profiles.sql', import.meta.url), 'utf8');
  const ratings = await readFile(new URL('../../migrations/0010_game_ratings.sql', import.meta.url), 'utf8');
  for (const statement of (ratings + '\n' + sql).split(/;\s*(?=CREATE |INSERT INTO |$)/)) {
    if (statement.trim()) await db.prepare(statement).run();
  }
}, 30000);
afterAll(async () => {
  await local?.runtime.dispose();
});

describe('作者资料', () => {
  it('迁移按账号聚合，排除空正文、草稿和被屏蔽作品，最后下架后保留原地址', async () => {
    const { db } = local;
    for (const id of [3, 4, 5]) await insertGame(db, id, id === 5 ? '  ' : undefined);
    await db.prepare('UPDATE Games SET published=0 WHERE id=3').run();
    await db.prepare('UPDATE Games SET shadow_banned=1 WHERE id=4').run();
    const author = await getAuthorForOwner(db, 'author');
    expect(author).toMatchObject({ name: '林野', count: 2, links: [] });
    const code = author!.code;
    expect(code).toMatch(/^[a-f0-9]{12}$/);
    const page = await getAuthorPage(db, code);
    expect(page?.games.map((game) => game.slug)).toEqual(['game-2', 'game-1']);
    expect(JSON.stringify(page)).not.toContain('a@example.org');
    await db.prepare('UPDATE Games SET published=0 WHERE id IN (1,2)').run();
    expect(await getAuthorPage(db, code)).toBeNull();
    await db.prepare('UPDATE Games SET published=1 WHERE id=1').run();
    expect((await getAuthorPage(db, code))?.author.count).toBe(1);
  });
  it('新作品、空昵称、改名、重复写入和无归属互不串号', async () => {
    const { db } = local;
    await db.prepare("INSERT INTO Games(id,slug,owner_id) VALUES(8,'new-game','new'),(9,'orphan',NULL)").run();
    const author = await getAuthorForOwner(db, 'new');
    expect(author).toMatchObject({ name: '', count: 0 });
    const input = { name: '林野', bio: '我写怪谈', links: ['https://example.org/'] };
    await Promise.all(['new', 'new', 'other'].map((id) => saveAuthor(db, id, input, undefined)));
    expect(await getAuthorForOwner(db, 'new')).toMatchObject({ ...input, code: author!.code });
    expect((await getAuthorForOwner(db, 'other'))?.code).not.toEqual(author!.code);
    expect(await db.prepare('SELECT count(*) FROM AuthorProfiles').first('count(*)')).toBe(3);
    expect(await db.prepare("SELECT name FROM user WHERE id='new'").first('name')).toBe('');
  });
  it('只允许 0–3 个完整网页地址', () => {
    const input = { name: '  笔名 ', bio: '', links: [] };
    for (const links of [[], ['https://a.co'], ['https://a.co', 'http://b.org', 'https://c.cn/x']])
      expect(parseAuthorInput({ ...input, links })?.name).toBe('笔名');
    for (const links of [
      Array(4).fill('https://a.co'),
      ['data:text/html,test'],
      ['javascript:alert(1)'],
      ['//example.org'],
      ['https://a@evil.com'],
      [3],
    ])
      expect(parseAuthorInput({ ...input, links })).toBeNull();
  });
});
