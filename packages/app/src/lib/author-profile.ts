export const MAX_AUTHOR_LINKS = 3;
export const MAX_PEN_NAME = 40;
export const MAX_AUTHOR_BIO = 300;
export const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

export type AuthorInput = { name: string; bio: string; links: string[] };
export type AuthorProfile = AuthorInput & { code: string; avatar: string | null; count: number };

export function parseWebUrl(value: unknown) {
  if (typeof value !== 'string' || value.length > 2048 || !/^https?:\/\//i.test(value)) return null;
  try {
    const url = new URL(value);
    return !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

export function parseAuthorInput(value: unknown): AuthorInput | null {
  if (!value || typeof value !== 'object') return null;
  const { name, bio, links } = value as Record<string, unknown>;
  if (
    typeof name !== 'string' ||
    typeof bio !== 'string' ||
    name.length > MAX_PEN_NAME ||
    bio.length > MAX_AUTHOR_BIO ||
    !Array.isArray(links) ||
    links.length > MAX_AUTHOR_LINKS
  )
    return null;
  const urls: string[] = [];
  for (const link of links) {
    const url = parseWebUrl(link);
    if (!url) return null;
    urls.push(url.href);
  }
  return { name: name.trim(), bio: bio.trim(), links: urls };
}
