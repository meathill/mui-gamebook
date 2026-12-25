'use client';

import { SpinnerIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useLinkStatus } from 'next/link';
import type { ReactNode } from 'react';

interface PaginationLinkIndicatorProps {
  children: ReactNode;
}

/**
 * 放在分页 <Link> 内部：点击后 RSC 响应返回前将槽位内容切换为旋转指示器，
 * 并挂载 data-pending="true" / aria-busy 供外层样式抑制重复连点（issue #40）。
 */
export default function PaginationLinkIndicator({ children }: PaginationLinkIndicatorProps) {
  const { pending } = useLinkStatus();
  const t = useTranslations('common');

  if (pending) {
    return (
      <span
        data-pending="true"
        aria-busy="true"
        className="inline-flex items-center justify-center">
        <SpinnerIcon
          className="size-4 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
        <span className="sr-only">{t('pageLoading')}</span>
      </span>
    );
  }

  return <>{children}</>;
}
