import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getSession } from '@/lib/auth-server';
import { getAuthorForOwner, saveAuthor } from '@/lib/authors';
import { MAX_AVATAR_BYTES, parseAuthorInput } from '@/lib/author-profile';
import { revalidateAuthor } from '@/lib/public-cache';

function badInput(error: string) {
  return Response.json({ error }, { status: 400 });
}

async function prepareAvatar(file: File, images: ImagesBinding) {
  if (file.size === 0 || file.size > MAX_AVATAR_BYTES) return null;
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const matches = (bytes: number[], offset = 0) => bytes.every((byte, i) => byte === header[i + offset]);
  const valid =
    (file.type === 'image/jpeg' && matches([255, 216, 255])) ||
    (file.type === 'image/png' && matches([137, 80, 78, 71, 13, 10, 26, 10])) ||
    (file.type === 'image/webp' && matches([82, 73, 70, 70]) && matches([87, 69, 66, 80], 8));
  if (!valid) return null;
  try {
    const result = await images
      .input(file.stream())
      .transform({ width: 256, height: 256, fit: 'cover' })
      .output({ format: 'image/webp' });
    return await result.response().arrayBuffer();
  } catch {
    return null;
  }
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const ownerId = session.user.id;
  if (Number(request.headers.get('content-length')) > MAX_AVATAR_BYTES + 32768) return badInput('image');
  let data: FormData;
  let input;
  try {
    data = await request.formData();
    input = parseAuthorInput(JSON.parse(String(data.get('profile'))));
  } catch {
    return badInput('profile');
  }
  if (!input) return badInput('profile');
  const { env } = getCloudflareContext();
  const file = data.get('avatar');
  let avatar = data.get('removeAvatar') === 'true' ? '' : undefined;
  let key: string | undefined;
  if (file !== null) {
    if (typeof file === 'string') return badInput('image');
    if (!env.IMAGES || !env.ASSETS_PUBLIC_DOMAIN) return Response.json({ error: 'storage' }, { status: 503 });
    const bytes = await prepareAvatar(file, env.IMAGES);
    if (!bytes) return badInput('image');
    key = `avatars/${crypto.randomUUID()}.webp`;
    await env.ASSETS_BUCKET.put(key, bytes, {
      httpMetadata: { contentType: 'image/webp', cacheControl: 'public, max-age=31536000, immutable' },
    });
    avatar = `${env.ASSETS_PUBLIC_DOMAIN}/${key}`;
  }
  try {
    await saveAuthor(env.DB, ownerId, input, avatar);
  } catch (error) {
    if (key) await env.ASSETS_BUCKET.delete(key);
    throw error;
  }
  await revalidateAuthor(ownerId, true);
  return Response.json(await getAuthorForOwner(env.DB, ownerId), { headers: { 'Cache-Control': 'private, no-store' } });
}
