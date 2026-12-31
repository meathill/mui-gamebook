'use client';

import { CaretUpIcon, CheckIcon, GlobeIcon } from '@phosphor-icons/react';
import { useRouter as useNextRouter } from 'next/navigation';
import { useLocale as useCurrentLocale, useTranslations } from 'next-intl';
import QQGroupInvite from '@/components/QQGroupInvite';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LOCALE_LABELS, LOCALE_SITE_NAME, locales, type Locale } from '@/i18n/config';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

const NON_LOCALIZED_PREFIXES = ['/my', '/admin', '/preview'];

function isNonLocalizedPath(pathname: string): boolean {
  return NON_LOCALIZED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** 页脚为低意向链接：关闭预取，避免 _rsc 预取放大 Worker 请求（#20） */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="text-gray-500 hover:text-gray-900 active:text-gray-900 text-sm transition-colors">
      {children}
    </Link>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-3">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const t = useTranslations('footer');
  const currentLocale = useCurrentLocale() as Locale;
  const intlRouter = useRouter();
  const intlPathname = usePathname();
  const nextRouter = useNextRouter();
  const isAuthorSurface = /^\/(play|preview|authors|my\/author)(\/|$)/.test(intlPathname);
  const externalRel = isAuthorSurface ? 'nofollow noopener' : 'noopener';

  function handleSelectLocale(next: Locale) {
    if (next === currentLocale) return;
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=31536000`;
    if (typeof window !== 'undefined' && isNonLocalizedPath(window.location.pathname)) {
      nextRouter.refresh();
      return;
    }
    intlRouter.replace(intlPathname, { locale: next });
  }

  return (
    <footer className="site-footer bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* 品牌列 */}
          <div className="col-span-2">
            <Link
              href="/"
              className="text-xl font-bold text-gray-900 tracking-tight">
              {LOCALE_SITE_NAME[currentLocale]}
            </Link>
            <p className="mt-3 text-sm text-gray-500 max-w-xs">{t('tagline')}</p>
            {/* QQ 群是国内社区，仅中文界面展示 */}
            {currentLocale === 'zh' && (
              <QQGroupInvite
                size="sm"
                className="mt-5 max-w-sm"
              />
            )}
          </div>

          <FooterColumn title={t('groups.read')}>
            <li>
              <FooterLink href="/interactive-fiction">{t('interactiveFiction')}</FooterLink>
            </li>
            <li>
              <FooterLink href="/how-to-play">{t('howToPlay')}</FooterLink>
            </li>
          </FooterColumn>

          <FooterColumn title={t('groups.create')}>
            <li>
              <FooterLink href="/create">{t('create')}</FooterLink>
            </li>
            <li>
              <FooterLink href="/skills">{t('skills')}</FooterLink>
            </li>
            <li>
              <FooterLink href="/open">{t('open')}</FooterLink>
            </li>
          </FooterColumn>

          <FooterColumn title={t('groups.support')}>
            <li>
              <FooterLink href="/contact">{t('contact')}</FooterLink>
            </li>
            <li>
              <FooterLink href="/privacy">{t('privacy')}</FooterLink>
            </li>
            <li>
              <FooterLink href="/terms">{t('terms')}</FooterLink>
            </li>
          </FooterColumn>
        </div>

        {/* 底部栏：版权 + 版本 + 外链 + 语言 */}
        <div className="mt-10 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-center">
          <div className="text-sm text-gray-500">
            {t.rich('copyright', {
              year: new Date().getFullYear(),
              company: (chunks) => (
                <a
                  href="https://meathill.com"
                  target="_blank"
                  rel={`${externalRel} noreferrer`}
                  className="hover:text-gray-900 hover:underline transition-colors">
                  {chunks}
                </a>
              ),
            })}
          </div>
          <div className="text-xs text-gray-400">v{process.env.NEXT_PUBLIC_APP_VERSION || 'dev'}</div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:ms-auto sm:flex-nowrap">
            <a
              href="https://firstlook.tools"
              target="_blank"
              rel={`${externalRel} noreferrer`}
              className="text-gray-500 hover:text-gray-900 text-sm transition-colors whitespace-nowrap">
              Featured on First Look
            </a>
            <a
              href="https://www.traffiklist.com/p/muistory"
              target="_blank"
              rel={externalRel}
              className="inline-flex shrink-0"
              aria-label="Featured on Traffiklist">
              <img
                src="https://www.traffiklist.com/badge.svg"
                alt="Featured on Traffiklist"
                width={220}
                height={56}
                loading="lazy"
                decoding="async"
              />
            </a>

            {/* 语言切换 Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 rounded px-2 py-1 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700">
                  <GlobeIcon size={14} />
                  <span>{LOCALE_LABELS[currentLocale] || '🌐'}</span>
                  <CaretUpIcon size={14} />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="min-w-[120px]"
                sideOffset={5}
                align="center">
                {locales.map((code) => (
                  <DropdownMenuItem
                    key={code}
                    onSelect={() => handleSelectLocale(code)}>
                    {LOCALE_LABELS[code]}
                    {currentLocale === code && (
                      <CheckIcon
                        size={14}
                        className="text-primary"
                      />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </footer>
  );
}
