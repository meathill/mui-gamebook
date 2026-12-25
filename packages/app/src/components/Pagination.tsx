import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react/dist/ssr';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { catalogPageHref } from '@/lib/catalog-path';
import PaginationLinkIndicator from '@/components/PaginationLinkIndicator';
import {
  Pagination as PaginationRoot,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default async function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;
  const t = await getTranslations('common');
  const prevLabel = t('previousPage');
  const nextLabel = t('nextPage');

  function getPageNumbers(): (number | 'ellipsis')[] {
    const pages: (number | 'ellipsis')[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) {
        pages.push('ellipsis');
      }
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (currentPage < totalPages - 2) {
        pages.push('ellipsis');
      }
      pages.push(totalPages);
    }

    return pages;
  }

  const pageNumbers = getPageNumbers();
  const arrowClass = 'gap-1 px-2.5 sm:px-2.5';

  return (
    <PaginationRoot aria-label={t('pagination')}>
      <PaginationContent>
        <PaginationItem>
          {currentPage > 1 ? (
            <PaginationLink
              asChild
              size="default"
              className={arrowClass}
              aria-label={prevLabel}>
              {/* 低意向翻页：关闭预取，避免 _rsc 预取放大 Worker 请求 */}
              <Link
                href={catalogPageHref(basePath, currentPage - 1)}
                prefetch={false}>
                <PaginationLinkIndicator>
                  <CaretLeftIcon />
                </PaginationLinkIndicator>
                <span className="hidden sm:block">{prevLabel}</span>
              </Link>
            </PaginationLink>
          ) : (
            <PaginationLink
              size="default"
              aria-disabled
              className={`${arrowClass} pointer-events-none opacity-50`}>
              <CaretLeftIcon />
              <span className="hidden sm:block">{prevLabel}</span>
            </PaginationLink>
          )}
        </PaginationItem>

        {pageNumbers.map((page, index) =>
          page === 'ellipsis' ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis label={t('morePages')} />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink
                asChild
                size="default"
                isActive={page === currentPage}>
                <Link
                  href={catalogPageHref(basePath, page)}
                  prefetch={false}>
                  <PaginationLinkIndicator>{page}</PaginationLinkIndicator>
                </Link>
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          {currentPage < totalPages ? (
            <PaginationLink
              asChild
              size="default"
              className={arrowClass}
              aria-label={nextLabel}>
              <Link
                href={catalogPageHref(basePath, currentPage + 1)}
                prefetch={false}>
                <span className="hidden sm:block">{nextLabel}</span>
                <PaginationLinkIndicator>
                  <CaretRightIcon />
                </PaginationLinkIndicator>
              </Link>
            </PaginationLink>
          ) : (
            <PaginationLink
              size="default"
              aria-disabled
              className={`${arrowClass} pointer-events-none opacity-50`}>
              <span className="hidden sm:block">{nextLabel}</span>
              <CaretRightIcon />
            </PaginationLink>
          )}
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  );
}
