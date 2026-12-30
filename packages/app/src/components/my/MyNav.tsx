'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import {
  FeatherIcon,
  SquaresFourIcon,
  GameControllerIcon,
  KeyIcon,
  CreditCardIcon,
  GearSixIcon,
} from '@phosphor-icons/react';

interface NavItem {
  href: string;
  labelKey: 'dashboard' | 'author' | 'games' | 'apiKeys' | 'billing' | 'settings';
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { href: '/my/dashboard', labelKey: 'dashboard', icon: <SquaresFourIcon size={20} /> },
  { href: '/my/author', labelKey: 'author', icon: <FeatherIcon size={20} /> },
  { href: '/my/games', labelKey: 'games', icon: <GameControllerIcon size={20} /> },
  { href: '/my/api-keys', labelKey: 'apiKeys', icon: <KeyIcon size={20} /> },
  { href: '/my/billing', labelKey: 'billing', icon: <CreditCardIcon size={20} /> },
  { href: '/my/settings', labelKey: 'settings', icon: <GearSixIcon size={20} /> },
];

export default function MyNav() {
  const t = useTranslations('my.nav');
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-1 lg:flex-col">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}>
            {item.icon}
            <span>{t(item.labelKey)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
