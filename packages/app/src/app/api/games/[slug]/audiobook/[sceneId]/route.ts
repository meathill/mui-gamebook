import { getCloudflareContext } from '@opennextjs/cloudflare';
import { NextResponse } from 'next/server';
import { normalizeAudiobookScene } from '@/lib/audiobook-types';

interface Params {
  params: Promise<{ slug: string; sceneId: string }>;
}

/**
 * 公开只读：给游戏播放器与独立听书页拉取某个场景已生成的有声书数据。
 * 优先读统一的 `audiobook/<slug>/scenes/<sceneId>.json`，不存在时回退读取
 * 旧 CLI 产生的 `audiobook/<slug>/manifest.json` 对应章节，并统一归一化为
 * schemaVersion 3（兼容旧 `clips[]` 格式，如线上 `amulet`）。
 */
export async function GET(_req: Request, { params }: Params) {
  const { slug, sceneId: rawSceneId } = await params;
  // Unicode 场景 ID 经 URL 到达时是 percent-encoded；场景 ID 字符集不含 `%`，
  // 对已解码值 decode 是幂等的，可抹平 Next.js 版本间参数编码行为差异
  const sceneId = decodeURIComponent(rawSceneId);
  const { env } = getCloudflareContext();

  const bucket = env.ASSETS_BUCKET;
  if (!bucket) {
    return NextResponse.json({ error: "R2 Bucket 'ASSETS_BUCKET' not found" }, { status: 500 });
  }

  let rawData: unknown = null;
  const sceneObject = await bucket.get(`audiobook/${slug}/scenes/${sceneId}.json`);
  if (sceneObject) {
    rawData = await sceneObject.json();
  } else {
    const manifestObject = await bucket.get(`audiobook/${slug}/manifest.json`);
    if (manifestObject) {
      const manifest = (await manifestObject.json()) as { chapters?: Record<string, unknown> } | null;
      if (manifest?.chapters && sceneId in manifest.chapters) {
        rawData = manifest.chapters[sceneId];
      }
    }
  }

  if (!rawData) {
    return NextResponse.json({ error: 'Audiobook not found for this scene' }, { status: 404 });
  }

  const normalized = normalizeAudiobookScene(rawData);
  if (!normalized) {
    return NextResponse.json({ error: 'Audiobook not found for this scene' }, { status: 404 });
  }

  return NextResponse.json(normalized, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
