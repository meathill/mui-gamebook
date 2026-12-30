/**
 * MCP Agent 工具：游戏 CRUD（listGames/createGame/getGameInfo/updateGameMeta/setGameDsl/deleteGame）
 */
import { parse, stringify } from '@roudanio/parser';
import { desc, eq } from 'drizzle-orm';
import slugify from 'slugify';
import * as schema from '@/db/schema';
import { normalizeGameLanguage, parseOptionalGameLanguage } from '@/lib/games-shared';
import { revalidatePublicCatalog } from '@/lib/public-cache';
import {
  type McpGameContext,
  moderatePublishGuard,
  type McpToolContext,
  type McpToolOutcome,
  fail,
  ok,
  writeGameContent,
} from './shared';

export async function handleListGames(
  { db, actor }: McpToolContext,
  args: Record<string, unknown>,
): Promise<McpToolOutcome> {
  const limit = Math.min(Number(args.limit) || 50, 200);
  const rows =
    actor.mode === 'admin'
      ? await db.select().from(schema.games).orderBy(desc(schema.games.updatedAt)).limit(limit)
      : await db
          .select()
          .from(schema.games)
          .where(eq(schema.games.ownerId, actor.user.id))
          .orderBy(desc(schema.games.updatedAt))
          .limit(limit);
  return ok(`共 ${rows.length} 款游戏`, {
    games: rows.map((g) => ({
      id: g.id,
      slug: g.slug,
      title: g.title,
      published: Boolean(g.published),
      ownerId: g.ownerId,
      updatedAt: g.updatedAt,
    })),
  });
}

export async function handleCreateGame(
  { db, actor }: McpToolContext,
  args: Record<string, unknown>,
): Promise<McpToolOutcome> {
  const title = String(args.title || '').trim();
  if (!title) return fail('缺少 title');
  let ownerId = typeof args.ownerId === 'string' && args.ownerId ? args.ownerId : actor.user.id;
  if (actor.mode === 'admin' && args.ownerId) {
    const target = await db
      .select()
      .from(schema.user)
      .where(eq(schema.user.id, String(args.ownerId)))
      .get();
    if (!target) return fail(`ownerId 用户不存在: ${String(args.ownerId)}`);
    ownerId = target.id;
  }
  const customSlug = typeof args.slug === 'string' ? args.slug.trim() : '';
  if (customSlug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(customSlug)) {
    return fail('slug 仅允许小写字母/数字/连字符');
  }
  if (customSlug) {
    const existing = await db.select().from(schema.games).where(eq(schema.games.slug, customSlug)).get();
    if (existing) return fail(`slug 已被占用: ${customSlug}`);
  }
  const slug = customSlug || `${slugify(title, { lower: true, strict: true })}-${Date.now().toString().slice(-4)}`;
  const content =
    typeof args.content === 'string' && args.content.trim()
      ? args.content
      : `---\ntitle: "${title.replace(/"/g, '\\"')}"\ndescription: "${String(args.description || 'New game description').replace(/"/g, '\\"')}"\npublished: false\n---\n\n# start\n欢迎来到新游戏！\n`;
  const parsed = parse(content);
  if (!parsed.success) return fail(`初始 DSL 非法: ${parsed.error}`);
  const language = parseOptionalGameLanguage(args.language) ?? parsed.data.language ?? 'zh';
  const now = new Date();
  const result = await db
    .insert(schema.games)
    .values({
      slug,
      title,
      description: typeof args.description === 'string' ? args.description : parsed.data.description,
      ...(parsed.data.tags ? { tags: JSON.stringify(parsed.data.tags) } : {}),
      language,
      ownerId,
      createdAt: now,
      updatedAt: now,
      published: false,
    })
    .returning();
  const id = result[0].id;
  await db.insert(schema.gameContent).values({ gameId: id, content });
  return ok(`已创建游戏 ${title}`, { id, slug, title, language });
}

export async function handleGetGameInfo({ db, gameId, game }: McpGameContext): Promise<McpToolOutcome> {
  const content = await db.select().from(schema.gameContent).where(eq(schema.gameContent.gameId, gameId)).get();
  const parsed = parse(content?.content || '');
  if (!parsed.success) return fail(`剧本解析失败: ${parsed.error}`);
  return ok(`《${game.title}》(${game.slug})`, {
    id: game.id,
    slug: game.slug,
    title: game.title,
    description: game.description,
    backgroundStory: game.backgroundStory,
    coverImage: game.coverImage,
    tags: game.tags ? (JSON.parse(game.tags) as string[]) : [],
    language: normalizeGameLanguage(game.language),
    published: Boolean(game.published),
    ownerId: game.ownerId,
    sceneIds: Object.keys(parsed.data.scenes),
    sceneCount: Object.keys(parsed.data.scenes).length,
    revision: content?.revision ?? 0,
    characters: Object.keys(parsed.data.ai?.characters ?? {}),
    variables: Object.keys(parsed.data.initialState ?? {}),
  });
}

export async function handleUpdateGameMeta(
  { db, gameId, game }: McpGameContext,
  args: Record<string, unknown>,
): Promise<McpToolOutcome> {
  const tags = Array.isArray(args.tags) ? (args.tags as string[]) : undefined;
  let nextSlug = game.slug;
  if (typeof args.slug === 'string' && args.slug.trim()) {
    nextSlug = args.slug.trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(nextSlug)) {
      return fail('slug 仅允许小写字母/数字/连字符');
    }
    if (nextSlug !== game.slug) {
      const existing = await db.select().from(schema.games).where(eq(schema.games.slug, nextSlug)).get();
      if (existing) return fail(`slug 已被占用: ${nextSlug}`);
    }
  }
  // NSFW 发布审查：发布或已发布作品的公开元数据变化时触发
  const guardResult = await moderatePublishGuard(db, game, {
    published: typeof args.published === 'boolean' ? args.published : Boolean(game.published),
    title: typeof args.title === 'string' ? args.title : game.title,
    description: typeof args.description === 'string' ? args.description : game.description,
    backgroundStory: typeof args.backgroundStory === 'string' ? args.backgroundStory : game.backgroundStory,
  });
  if (guardResult) return guardResult;
  const nextLanguage = parseOptionalGameLanguage(args.language);
  await db
    .update(schema.games)
    .set({
      ...(nextSlug !== game.slug ? { slug: nextSlug } : {}),
      ...(typeof args.title === 'string' ? { title: args.title } : {}),
      ...(typeof args.description === 'string' ? { description: args.description } : {}),
      ...(typeof args.backgroundStory === 'string' ? { backgroundStory: args.backgroundStory } : {}),
      ...(typeof args.coverImage === 'string' ? { coverImage: args.coverImage } : {}),
      ...(tags ? { tags: JSON.stringify(tags) } : {}),
      ...(nextLanguage ? { language: nextLanguage } : {}),
      ...(typeof args.published === 'boolean' ? { published: args.published } : {}),
      updatedAt: new Date(),
    })
    .where(eq(schema.games.id, gameId));
  const nextPublished = typeof args.published === 'boolean' ? args.published : Boolean(game.published);
  const wasPublic = Boolean(game.published && !game.shadowBanned);
  const isPublic = Boolean(nextPublished && !game.shadowBanned);
  const hasPublicDisplayChange =
    wasPublic &&
    (typeof args.title === 'string' || typeof args.description === 'string' || typeof args.coverImage === 'string');

  if (typeof args.published === 'boolean' || tags || nextSlug !== game.slug || hasPublicDisplayChange) {
    await revalidatePublicCatalog({
      ownerId: wasPublic || isPublic ? game.ownerId : undefined,
      slug: nextSlug,
      previousSlug: nextSlug !== game.slug ? game.slug : undefined,
      tags: tags ?? game.tags,
      previousTags: tags ? game.tags : undefined,
      notifyIndexNow: wasPublic || isPublic,
    });
  }
  return ok('元数据已更新', { gameId, slug: nextSlug });
}

export async function handleSetGameDsl(
  { db, game }: McpGameContext,
  args: Record<string, unknown>,
): Promise<McpToolOutcome> {
  const content = String(args.content || '');
  if (!content.trim()) return fail('缺少 content');
  const dryRun = args.dryRun === true;
  const parsed = parse(content);
  if (!parsed.success) return fail(`DSL 校验失败: ${parsed.error}`);
  if (dryRun) return ok('dryRun 校验通过，未写库', { dsl: stringify(parsed.data) });
  return writeGameContent(
    db,
    game,
    stringify(parsed.data),
    typeof args.expectedRevision === 'number' ? args.expectedRevision : undefined,
  );
}

export async function handleDeleteGame(
  { db, gameId, game }: McpGameContext,
  args: Record<string, unknown>,
): Promise<McpToolOutcome> {
  if (args.confirm !== true) return fail('删除需 confirm: true');
  await db.delete(schema.gameContent).where(eq(schema.gameContent.gameId, gameId));
  await db.delete(schema.games).where(eq(schema.games.id, gameId));
  await revalidatePublicCatalog({
    ownerId: game.ownerId,
    slug: game.slug,
    tags: game.tags,
    notifyIndexNow: Boolean(game.published && !game.shadowBanned),
  });
  return ok(`已删除游戏 ${game.title}`, { gameId, slug: game.slug });
}
