'use client';

import { QuestionIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useEditorStore } from '@/lib/editor/store';

const STEPS = ['opening', 'choice', 'branch', 'settings', 'preview'] as const;

export default function EditorGuide() {
  const t = useTranslations('editor.guide');
  const isOpen = useEditorStore((state) => state.isGuideOpen);
  const setOpen = useEditorStore((state) => state.setGuideOpen);
  return (
    <Dialog
      open={isOpen}
      onOpenChange={setOpen}>
      <DialogTrigger
        aria-label={t('label')}
        title={t('label')}
        className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1 rounded text-xs font-medium text-gray-700 hover:bg-gray-100 sm:min-h-8 sm:min-w-8 sm:px-1.5">
        <QuestionIcon size={18} />
        <span className="hidden lg:inline">{t('label')}</span>
      </DialogTrigger>
      <DialogContent className="gap-5 sm:max-w-xl">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>{t('description')}</DialogDescription>
        </DialogHeader>
        <ol className="space-y-4">
          {STEPS.map((step, index) => (
            <li
              key={step}
              className="flex gap-3">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-semibold text-orange-900">
                {index + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold leading-6">{t(`${step}.title`)}</h3>
                <p className="text-sm leading-6 text-gray-600">{t(`${step}.body`)}</p>
              </div>
            </li>
          ))}
        </ol>
        <DialogFooter>
          <DialogClose asChild>
            <Button>{t('close')}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
