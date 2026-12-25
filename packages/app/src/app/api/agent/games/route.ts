import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { drizzle } from 'drizzle-orm/d1';
import { parse } from '@roudanio/parser';
import * as schema from '@/db/schema';
import { normalizeGameLanguage, parseOptionalGameLanguage } from '@/lib/games-shared';
import slugify from 'slugify';

/**
 * 验证管理员密钥
 */
function validateAdminAuth(req: Request, env: { ADMIN_PASSWORD?: string }): boolean {
  const secret = env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
  const authHeader = req.headers.get('Authorization');
  return !!(secret && authHeader === `Bearer ${secret}`);
}

/**
 * POST /api/agent/games
 * 创建新游戏（供 AI Agent 使用）
 */
export async function POST(req: Request) {
  const { env } = getCloudflareContext();

  if (!validateAdminAuth(req, env)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const {
    title,
    slug: customSlug,
    content,
    ownerId: requestOwnerId,
    description,
    backgroundStory,
    coverImage,
    tags,
    language: rawLanguage,
  } = (await req.json()) as {
    title: string;
    slug?: string;
    content?: string;
    ownerId?: string;
    description?: string;
    backgroundStory?: string;
    coverImage?: string;
    tags?: string[];
    language?: string;
  };

  if (!title) {
    return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  }

  const slug = customSlug || slugify(title, { lower: true, strict: true }) + '-' + Date.now().toString().slice(-4);
  const now = new Date();

  const defaultContent =
    content ||
    `---
title: "${title}"
description: "游戏描述"
published: false
---

# start
欢迎来到游戏！
`;

  const db = drizzle(env.DB);
  const { eq } = await import('drizzle-orm');

  try {
    // 1. 确定 Owner ID
    let finalOwnerId: string | null = null;
    if (requestOwnerId) {
      const userExists = await db.select().from(schema.user).where(eq(schema.user.id, requestOwnerId)).get();
      if (!userExists) {
        return NextResponse.json({ error: `UserIcon ID ${requestOwnerId} not found` }, { status: 400 });
      }
      finalOwnerId = requestOwnerId;
    } else {
      // Fallback to first user
      const users = await db.select().from(schema.user).limit(1);
      finalOwnerId = users[0]?.id || null;
    }

    // 2. CheckIcon slug
    const existingGame = await db.select().from(schema.games).where(eq(schema.games.slug, slug)).get();

    let id: number;

    const parsedContent = content ? parse(content) : null;
    const resolvedTags = tags ?? (parsedContent?.success ? parsedContent.data.tags : undefined);
    const resolvedLanguage =
      parseOptionalGameLanguage(rawLanguage) ?? (parsedContent?.success ? parsedContent.data.language : undefined);

    const commonFields = {
      title,
      description,
      backgroundStory,
      coverImage,
      tags: resolvedTags ? JSON.stringify(resolvedTags) : undefined,
      ...(resolvedLanguage ? { language: resolvedLanguage } : {}),
    };

    if (existingGame) {
      if (existingGame.mediaAssistanceEnabled) {
        return NextResponse.json(
          { error: '此作品已开启素材协助，请使用带 expectedRevision 的 CMS 或 MCP 接口更新正文' },
          { status: 409 },
        );
      }
      // Update
      id = existingGame.id;
      await db
        .update(schema.games)
        .set({
          ...commonFields,
          updatedAt: now,
        })
        .where(eq(schema.games.id, id));

      // Update Content
      const contentRecord = await db.select().from(schema.gameContent).where(eq(schema.gameContent.gameId, id)).get();
      if (contentRecord) {
        await db
          .update(schema.gameContent)
          .set({ content: defaultContent })
          .where(eq(schema.gameContent.id, contentRecord.id));
      } else {
        await db.insert(schema.gameContent).values({
          gameId: id,
          content: defaultContent,
        });
      }
    } else {
      // Insert
      const result = await db
        .insert(schema.games)
        .values({
          slug,
          ...commonFields,
          language: normalizeGameLanguage(resolvedLanguage),
          ownerId: finalOwnerId,
          createdAt: now,
          updatedAt: now,
          published: false,
        })
        .returning();

      id = result[0].id;
      await db.insert(schema.gameContent).values({
        gameId: id,
        content: defaultContent,
      });
    }

    return NextResponse.json({ id, slug, title, action: existingGame ? 'updated' : 'created' });
  } catch (e: unknown) {
    console.error('Create/Update game error:', e);
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}

/**
 * GET /api/agent/games?slug=...
 * 获取游戏详情和内容
 */
export async function GET(req: Request) {
  const { env } = getCloudflareContext();

  if (!validateAdminAuth(req, env)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');

  if (!slug) {
    return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
  }

  const db = drizzle(env.DB);
  const { eq } = await import('drizzle-orm');

  try {
    const game = await db.select().from(schema.games).where(eq(schema.games.slug, slug)).get();

    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const contentRecord = await db
      .select()
      .from(schema.gameContent)
      .where(eq(schema.gameContent.gameId, game.id))
      .get();

    return NextResponse.json({
      id: game.id,
      slug: game.slug,
      title: game.title,
      description: game.description,
      backgroundStory: game.backgroundStory,
      coverImage: game.coverImage,
      tags: game.tags ? JSON.parse(game.tags as string) : [],
      ownerId: game.ownerId,
      content: contentRecord?.content || '',
    });
  } catch (e: unknown) {
    console.error('Get game error:', e);
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
