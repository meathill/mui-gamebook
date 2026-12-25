'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  PlusIcon,
  TrashIcon,
  PencilSimpleIcon,
  EyeIcon,
  LockIcon,
  GlobeIcon,
  ChatCircleIcon,
} from '@phosphor-icons/react';
import ImageIcon from 'next/image';
import Link from 'next/link';
import { useDialog } from '@/components/Dialog';
import { Input } from '@/components/ui/input';
import { formatDate } from '@mui-gamebook/site-common/utils';
import { isSupportedLocale, withLocalePrefix } from '@/i18n/config';
import { PLACEHOLDER_COVER, resolveCoverSrc } from '../../../../../../image-loader';

interface GameListItem {
  id: string;
  slug: string;
  title: string;
  description?: string;
  coverImage?: string;
  published: boolean;
  updatedAt: string | number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json() as Promise<GameListItem[]>);

export default function GamesPage() {
  const t = useTranslations('my.games');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const router = useRouter();
  const queryClient = useQueryClient();
  const [newTitle, setNewTitle] = useState('');
  const dialog = useDialog();

  // Use React Query to fetch games
  const {
    data: games,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['games'],
    queryFn: () => fetcher('/api/cms/games'),
  });

  // Create Mutation
  const createMutation = useMutation({
    mutationFn: async (title: string) => {
      const res = await fetch('/api/cms/games', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error('Failed to create');
      return res.json() as Promise<{ id: string }>;
    },
    onSuccess: (data) => {
      setNewTitle('');
      queryClient.invalidateQueries({ queryKey: ['games'] });
      router.push(`/my/edit/${data.id}?showImporter=true`);
    },
  });

  // Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/cms/games/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['games'] });
    },
  });

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    createMutation.mutate(newTitle);
  }

  async function handleDelete(id: string) {
    const confirmed = await dialog.confirm(t('deleteConfirm'));
    if (!confirmed) return;
    deleteMutation.mutate(id);
  }

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
        <p className="text-gray-500 mt-1">{t('subtitle')}</p>
      </header>

      {/* Create New Game */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">{t('createHeading')}</h2>
        <form
          onSubmit={handleCreate}
          className="flex gap-4">
          <Input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={t('titlePlaceholder')}
            className="flex-1"
            required
          />
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">
            <PlusIcon size={18} /> {createMutation.isPending ? t('creating') : t('create')}
          </button>
        </form>
      </div>

      {/* Games ListIcon */}
      {error && <div className="text-red-500">{t('loadError')}</div>}
      {isLoading && <div className="text-gray-500">{t('loading')}</div>}

      <div className="grid md:grid-cols-2 gap-4">
        {games && games.length === 0 && <p className="text-center text-gray-500 py-8 col-span-2">{t('empty')}</p>}

        {games?.map((game) => (
          <article
            key={game.id}
            className="group relative bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm hover:border-orange-300 hover:shadow-md active:scale-[0.99] transition-all">
            <div className="flex items-center justify-between mb-4">
              <div
                title={game.published ? t('published') : t('draft')}
                className={`p-2 rounded-full ${
                  game.published ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                }`}>
                {game.published ? <GlobeIcon size={20} /> : <LockIcon size={20} />}
              </div>
              <div className="relative z-20 flex items-center gap-2 transition-opacity">
                <Link
                  href={withLocalePrefix(`/play/${game.slug}`, locale)}
                  target="_blank"
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 active:scale-95 rounded transition-all"
                  title={t('preview')}>
                  <EyeIcon size={18} />
                </Link>
                <Link
                  href={`/my/edit/${game.id}`}
                  className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 active:scale-95 rounded transition-all"
                  title={t('edit')}>
                  <PencilSimpleIcon size={18} />
                </Link>
                <Link
                  href={`/my/games/${game.id}/ratings`}
                  className="p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 active:scale-95 rounded transition-all"
                  title={t('ratings')}>
                  <ChatCircleIcon size={18} />
                </Link>
                <button
                  onClick={() => handleDelete(game.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 active:scale-95 rounded transition-all"
                  title={t('delete')}>
                  <TrashIcon size={18} />
                </button>
              </div>
            </div>
            <div>
              <ImageIcon
                alt={game.title}
                className="w-full object-cover rounded mb-4"
                height={200}
                src={resolveCoverSrc(game.coverImage)}
                width={400}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = PLACEHOLDER_COVER;
                }}
              />
              <h3 className="font-medium text-gray-900 group-hover:text-orange-600 transition-colors">
                <Link
                  href={`/my/edit/${game.id}`}
                  className="focus-visible:outline-none after:absolute after:inset-0 after:z-10 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring focus-visible:after:rounded-xl">
                  {game.title}
                </Link>
              </h3>
              <p className="text-xs text-gray-500">
                /{game.slug} • {t('updatedAt')}
                {formatDate(game.updatedAt, locale)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
