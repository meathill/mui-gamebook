import { getCloudflareContext } from '@opennextjs/cloudflare';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth-server';
import { getAuthorForOwner } from '@/lib/authors';
import { parseWebUrl } from '@/lib/author-profile';
import AuthorEditor from '@/components/author/author-editor';

export default async function AuthorSettings() {
  const session = await getSession();
  if (!session) redirect('/sign-in?redirect=/my/author');
  const author = await getAuthorForOwner(getCloudflareContext().env.DB, session.user.id);
  const fallbackName = session.user.name?.includes('@') ? '' : session.user.name?.trim() || '';
  return (
    <AuthorEditor
      fallbackName={fallbackName}
      initial={
        author ?? {
          bio: '',
          name: fallbackName,
          avatar: parseWebUrl(session.user.image)?.href ?? null,
          code: '',
          links: [],
          count: 0,
        }
      }
    />
  );
}
