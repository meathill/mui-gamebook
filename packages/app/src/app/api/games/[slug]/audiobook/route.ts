import { getCloudflareContext } from '@opennextjs/cloudflare';
import { NextResponse } from 'next/server';
import type { AudiobookIndex } from '@/lib/audiobook-types';

interface Params {
  params: Promise<{ slug: string }>;
}

/**
 * 公开只读：返回整本书的有声书章节索引。
 * 1. 若存在 CLI 生成的 `audiobook/<slug>/manifest.json`，直接从中读取章节 ID 与时长；
 * 2. 否则分页枚举 `audiobook/<slug>/scenes/` 下的场景 JSON。
 */
export async function GET(_req: Request, { params }: Params) {
  const { slug } = await params;
  const { env } = getCloudflareContext();

  const bucket = env.ASSETS_BUCKET;
  if (!bucket) {
    return NextResponse.json({ error: "R2 Bucket 'ASSETS_BUCKET' not found" }, { status: 500 });
  }

  const manifestObject = await bucket.get(`audiobook/${slug}/manifest.json`);
  if (manifestObject) {
    const manifest = (await manifestObject.json()) as {
      chapters?: Record<string, { durationMs?: number }>;
    } | null;
    const chapters = manifest?.chapters && typeof manifest.chapters === 'object' ? manifest.chapters : {};
    const availableSceneIds = Object.keys(chapters);
    const chapterDurations: Record<string, number> = {};
    for (const [sceneId, chapter] of Object.entries(chapters)) {
      if (typeof chapter?.durationMs === 'number' && Number.isFinite(chapter.durationMs)) {
        chapterDurations[sceneId] = chapter.durationMs;
      }
    }
    const index: AudiobookIndex = {
      slug,
      hasAudiobook: availableSceneIds.length > 0,
      availableSceneIds,
      chapterDurations,
    };
    return NextResponse.json(index, { headers: { 'Cache-Control': 'public, max-age=60' } });
  }

  const prefix = `audiobook/${slug}/scenes/`;
  const availableSceneIds: string[] = [];
  let cursor: string | undefined;
  do {
    const listed = await bucket.list({ prefix, cursor });
    for (const object of listed.objects) {
      if (object.key.endsWith('.json')) {
        availableSceneIds.push(object.key.slice(prefix.length).replace(/\.json$/, ''));
      }
    }
    cursor = listed.truncated ? listed.cursor : undefined;
  } while (cursor);

  const index: AudiobookIndex = {
    slug,
    hasAudiobook: availableSceneIds.length > 0,
    availableSceneIds,
    chapterDurations: {},
  };
  return NextResponse.json(index, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
