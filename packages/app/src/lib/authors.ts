import type { GameRow } from '@/types';
import { parseWebUrl, type AuthorInput, type AuthorProfile } from './author-profile';
import { gameListColumns, parseGameRow, playableContentExists, ratingColumns } from './games-shared';

export function publicWorks(alias: string) {
  return `${alias}.published=1 AND ${alias}.shadow_banned=0 AND ${playableContentExists(alias)}`;
}

// 公开资料使用明确的字段列表，不能把账号或草稿详情传入播放器。
export const AUTHOR_COLUMNS = `a.code AS author_code,
  COALESCE(NULLIF(a.pen_name,''), CASE WHEN instr(u.name,'@')=0 THEN trim(u.name) ELSE '' END) AS author_name,
  COALESCE(a.avatar,u.image) AS author_image, a.bio AS author_bio, a.links AS author_links,
  (SELECT count(*) FROM Games w WHERE w.owner_id=a.user_id AND ${publicWorks('w')}) AS author_count`;

export type AuthorRow = {
  author_code: string | null;
  author_name: string | null;
  author_image: string | null;
  author_bio: string | null;
  author_links: string | null;
  author_count: number;
};

export function readAuthor(row: AuthorRow): AuthorProfile | undefined {
  if (!row.author_code) return undefined;
  return {
    code: row.author_code,
    name: row.author_name ?? '',
    avatar: parseWebUrl(row.author_image)?.href ?? null,
    bio: row.author_bio ?? '',
    links: JSON.parse(row.author_links ?? '[]'),
    count: row.author_count,
  };
}

const AUTHOR_SELECT = `SELECT ${AUTHOR_COLUMNS} FROM AuthorProfiles a JOIN user u ON u.id=a.user_id`;

export async function getAuthorForOwner(db: D1Database, ownerId: string) {
  const row = await db.prepare(`${AUTHOR_SELECT} WHERE a.user_id=?`).bind(ownerId).first<AuthorRow>();
  return row ? readAuthor(row) : undefined;
}

export async function getAuthorPage(db: D1Database, code: string) {
  if (!/^[a-f0-9]{12}$/.test(code)) return null;
  const row = await db.prepare(`${AUTHOR_SELECT} WHERE a.code=?`).bind(code).first<AuthorRow>();
  const author = row && readAuthor(row);
  if (!author?.count) return null;
  const { results } = await db
    .prepare(`SELECT ${gameListColumns('g')}, ${ratingColumns('g')}
    FROM Games g JOIN AuthorProfiles a ON a.user_id=g.owner_id
    WHERE a.code=? AND ${publicWorks('g')} ORDER BY g.updated_at DESC, g.id DESC`)
    .bind(code)
    .all<GameRow>();
  return results.length ? { author: { ...author, count: results.length }, games: results.map(parseGameRow) } : null;
}

export async function saveAuthor(db: D1Database, ownerId: string, input: AuthorInput, avatar?: string) {
  // NULL 表示保留现有头像，空字符串表示主动移除（不再回退到登录头像）。
  await db
    .prepare(`INSERT INTO AuthorProfiles(user_id,pen_name,bio,links,avatar) VALUES (?,?,?,?,?)
    ON CONFLICT(user_id) DO UPDATE SET pen_name=excluded.pen_name, bio=excluded.bio,
    links=excluded.links, avatar=COALESCE(excluded.avatar,AuthorProfiles.avatar)`)
    .bind(ownerId, input.name, input.bio, JSON.stringify(input.links), avatar ?? null)
    .run();
}
