import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { drizzle } from 'drizzle-orm/d1';
import { and, eq, sql } from 'drizzle-orm';
import * as schema from '@/db/schema';
import { parse } from '@roudanio/parser';
import { getAuthorForOwner } from '@/lib/authors';
import { getSession } from '@/lib/auth-server';
import { PRIVATE_GAME_CACHE_CONTROL, PUBLISHED_GAME_CACHE_CONTROL } from '@/lib/public-cache';

type Props = {
  params: Promise<{ slug: string }>;
};
export async function GET(request: Request, { params }: Props) {
  const { slug } = await params;
  const { env } = getCloudflareContext();
  const db = drizzle(env.DB);

  if (!env.DB) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
  }

  // 获取当前用户 session
  let currentUserId: string | null = null;
  try {
    const session = await getSession();
    currentUserId = session?.user?.id || null;
  } catch {
    // 未登录用户，继续
  }

  // 1. Find Game by Slug
  let game = await db.select().from(schema.games).where(eq(schema.games.slug, slug)).get();

  if (!game && /^\d+$/.test(slug)) {
    game = await db
      .select()
      .from(schema.games)
      .where(eq(schema.games.id, Number(slug)))
      .get();
  }

  if (!game) {
    return NextResponse.json({ error: 'Game not found' }, { status: 404 });
  }

  // 2. Fetch Content
  const contentRecord = await db.select().from(schema.gameContent).where(eq(schema.gameContent.gameId, game.id)).get();

  if (!contentRecord) {
    return NextResponse.json({ error: 'Content not found' }, { status: 404 });
  }

  const result = parse(contentRecord.content);
  if (!result.success) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  const isOwner = currentUserId && game.ownerId === currentUserId;
  // 满足以下任一条件即视为已发布/允许公开访问：
  // 1. 数据库中 published 为 true
  // 2. DSL 文本 frontmatter 中 published 为 true
  const isPublished = game.published || result.data.published;

  // 如果游戏未发布且当前用户不是所有者，拒绝访问
  if (!isPublished && !isOwner) {
    return NextResponse.json({ error: 'Game not found' }, { status: 404 });
  }

  // 被封禁的作品对所有人隐藏；作者自己仍可拿到（用于编辑器/预览），但走 private 缓存
  if (game.shadowBanned && !isOwner) {
    return NextResponse.json({ error: 'Game not found' }, { status: 404 });
  }

  // Ensure metadata is consistent with DB
  // 评分聚合独立查询：旧库无表时失败也不影响详情主体
  let avgRating: number | undefined;
  let ratingCount = 0;
  try {
    const agg = await db
      .select({
        avg: sql<number | null>`AVG(${schema.gameRatings.rating})`,
        count: sql<number>`COUNT(*)`,
      })
      .from(schema.gameRatings)
      .where(and(eq(schema.gameRatings.gameId, game.id), eq(schema.gameRatings.hidden, false)))
      .get();
    if (typeof agg?.avg === 'number') avgRating = agg.avg;
    if (typeof agg?.count === 'number') ratingCount = agg.count;
  } catch {
    // 旧库无表时静默降级为无评分
  }
  const finalGame = {
    ...result.data,
    author:
      game.ownerId && game.published && !game.shadowBanned ? await getAuthorForOwner(env.DB, game.ownerId) : undefined,
    title: game.title,
    description: game.description,
    backgroundStory: game.backgroundStory,
    cover_image: game.coverImage,
    tags: game.tags ? JSON.parse(game.tags) : [],
    published: game.published,
    slug: game.slug, // Inject slug for frontend use
    avgRating,
    ratingCount,
  };

  const cacheControl =
    isPublished && !isOwner && !game.shadowBanned ? PUBLISHED_GAME_CACHE_CONTROL : PRIVATE_GAME_CACHE_CONTROL;
  return NextResponse.json(finalGame, { headers: { 'Cache-Control': cacheControl } });
}
