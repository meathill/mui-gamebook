'use client';

import { useRef } from 'react';
import type { AssistanceSettings } from '../media-assistance/editor-save';

interface PersistenceMessages {
  conflict?: string;
  slugTaken?: string;
  saveFailed?: string;
}

export function useEditorPersistence(id: string, messages?: PersistenceMessages) {
  const revisionRef = useRef<number | undefined>(undefined);
  const queueRef = useRef<Promise<unknown>>(Promise.resolve());

  function persist(content: string, slug: string, settings?: AssistanceSettings) {
    async function execute() {
      const response = await fetch(`/api/cms/games/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, slug, expectedRevision: revisionRef.current, ...settings }),
      });
      const result = (await response.json()) as { slug?: string; revision?: number; error?: string; code?: string };
      if (response.status === 409 && result.code === 'SLUG_TAKEN') {
        throw new Error(messages?.slugTaken ?? 'This URL is already in use. Choose a different one in Settings.');
      }
      if (!response.ok)
        throw new Error(
          response.status === 409
            ? (messages?.conflict ??
                'The cloud version was updated. Your local edits are preserved—copy any unsaved content, refresh, and merge before saving.')
            : result.error || messages?.saveFailed || 'Failed to save',
        );
      revisionRef.current = result.revision ?? revisionRef.current;
      return result;
    }
    const promise = queueRef.current.then(execute, execute);
    queueRef.current = promise;
    return promise;
  }
  return { revisionRef, persist };
}
