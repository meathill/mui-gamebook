'use client';

import { ArrowSquareOutIcon, CameraIcon, CheckIcon, LinkSimpleIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from '@/i18n/navigation';
import {
  MAX_AVATAR_BYTES,
  MAX_PEN_NAME,
  MAX_AUTHOR_BIO,
  MAX_AUTHOR_LINKS,
  parseAuthorInput,
  type AuthorProfile,
} from '@/lib/author-profile';
import { AuthorAvatar, AuthorCard } from './author-profile';

const FIELD =
  'w-full min-w-0 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base font-normal text-stone-900 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 focus:outline-none';

export default function AuthorEditor({ initial, fallbackName }: { initial: AuthorProfile; fallbackName: string }) {
  const t = useTranslations('my.author');
  const [author, setAuthor] = useState(initial);
  const [file, setFile] = useState<File>();
  const [localImage, setLocalImage] = useState<string>();
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [status, setStatus] = useState<'saving' | 'success' | 'invalid' | 'imageError' | 'failure' | null>(null);
  const picker = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!file) {
      setLocalImage(undefined);
      return;
    }
    const url = URL.createObjectURL(file);
    setLocalImage(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const draft = {
    ...author,
    name: author.name.trim() || fallbackName,
    avatar: removeAvatar ? null : (localImage ?? author.avatar),
    links: author.links.map((link) => link.trim()).filter(Boolean),
  };

  function handleImage(image?: File) {
    if (!image) return;
    if (image.size > MAX_AVATAR_BYTES || !['image/webp', 'image/png', 'image/jpeg'].includes(image.type)) {
      setStatus('imageError');
      return;
    }
    setRemoveAvatar(false);
    setFile(image);
    setStatus(null);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = parseAuthorInput({ ...author, links: draft.links });
    if (!input) {
      setStatus('invalid');
      return;
    }
    const form = new FormData();
    form.set('profile', JSON.stringify(input));
    if (file) form.set('avatar', file);
    if (removeAvatar) form.set('removeAvatar', 'true');
    setStatus('saving');
    try {
      const res = await fetch('/api/cms/author', { method: 'PUT', body: form });
      if (!res.ok) {
        const error = await res.json<{ error: string }>().catch(() => null);
        setStatus(error?.error === 'image' ? 'imageError' : error?.error === 'profile' ? 'invalid' : 'failure');
        return;
      }
      setAuthor(await res.json<AuthorProfile>());
      setFile(undefined);
      setRemoveAvatar(false);
      setStatus('success');
    } catch {
      setStatus('failure');
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-stone-900">{t('title')}</h1>
        {author.count > 0 && (
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-800 hover:underline"
            href={`/authors/${author.code}`}>
            {t('visit')}
            <ArrowSquareOutIcon size={16} />
          </Link>
        )}
      </div>
      <form
        onSubmit={handleSave}
        onInput={() => setStatus(null)}
        className="rounded-2xl border border-stone-200 bg-white shadow-sm">
        <fieldset
          disabled={status === 'saving'}
          className="min-w-0 space-y-6 p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-4">
            <AuthorAvatar
              author={draft}
              size="large"
            />
            <div>
              <input
                hidden
                ref={picker}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  handleImage(event.target.files?.[0]);
                  event.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => picker.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium hover:bg-stone-50">
                <CameraIcon size={18} />
                {t('upload')}
              </button>
              {draft.avatar && (
                <button
                  type="button"
                  className="ml-3 py-2 text-sm text-stone-600 hover:text-red-700"
                  onClick={() => {
                    setFile(undefined);
                    setRemoveAvatar(true);
                    setStatus(null);
                  }}>
                  {t('remove')}
                </button>
              )}
              <p className="mt-2 text-xs text-stone-500">JPG / PNG / WebP · ≤ 2 MB</p>
            </div>
          </div>
          <label className="block font-medium">
            {t('name')}
            <input
              className={FIELD + ' mt-2'}
              value={author.name}
              maxLength={MAX_PEN_NAME}
              placeholder={fallbackName || t('anonymous')}
              onChange={(event) => setAuthor({ ...author, name: event.target.value })}
            />
            <span className="mt-1 block text-sm font-normal text-stone-500">{t('hint')}</span>
          </label>
          <label className="block font-medium">
            <span className="flex justify-between">
              {t('bio')}
              <span className="text-xs font-normal tabular-nums text-stone-500">
                {author.bio.length} / {MAX_AUTHOR_BIO}
              </span>
            </span>
            <textarea
              rows={4}
              maxLength={MAX_AUTHOR_BIO}
              className={FIELD + ' mt-2 resize-y'}
              placeholder={t('bioHint')}
              value={author.bio}
              onChange={(event) => setAuthor({ ...author, bio: event.target.value })}
            />
          </label>
          <div className="space-y-2">
            <p className="font-medium">{t('links')}</p>
            {Array.from({ length: MAX_AUTHOR_LINKS }, (_, index) => (
              <label
                key={index}
                className="flex items-center gap-3">
                <LinkSimpleIcon
                  size={18}
                  className="shrink-0 text-stone-500"
                />
                <input
                  type="url"
                  className={FIELD}
                  aria-label={t('link', { index: index + 1 })}
                  placeholder="https://"
                  maxLength={2048}
                  value={author.links[index] ?? ''}
                  onChange={(event) => {
                    const links = [...author.links];
                    links[index] = event.target.value;
                    setAuthor({ ...author, links });
                  }}
                />
              </label>
            ))}
          </div>
          <div className="border-t border-stone-100 pt-5">
            <p className="font-medium">{t('preview')}</p>
            {!author.count && <p className="mt-1 text-sm text-stone-500">{t('unpublished')}</p>}
            <AuthorCard author={draft} />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            {status && status !== 'saving' && (
              <span
                role="status"
                className={status === 'success' ? 'text-green-800' : 'text-red-700'}>
                {t(status)}
              </span>
            )}
            <button
              className="inline-flex items-center gap-2 rounded-xl bg-orange-700 px-5 py-3 font-semibold text-white hover:bg-orange-800 disabled:opacity-60"
              type="submit">
              <CheckIcon size={18} />
              {status === 'saving' ? t('saving') : t('save')}
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
