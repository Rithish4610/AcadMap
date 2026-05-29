'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '../../store/useAppStore';
import { Sun, Moon, Heart, LayoutDashboard } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Colleges', href: '/colleges' },
  { label: 'Compare', href: '/compare' },
  { label: 'Saved', href: '/saved' }
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAppStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-40 border-b border-panel background-panel/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 text-slate-900 dark:text-white">
          <LayoutDashboard className="h-7 w-7 text-brand-500" />
          <div>
            <p className="text-sm font-semibold">CampusIQ</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">College discovery platform</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${pathname === item.href ? 'bg-brand-500 text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-panel text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:text-slate-200"
          >
            {mounted && theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          {user ? (
            <div className="hidden items-center gap-2 rounded-full border border-panel px-4 py-2 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200 md:flex">
              <Heart className="h-4 w-4 text-rose-500" />
              {user.email}
              <button type="button" onClick={logout} className="text-slate-500 hover:text-slate-900 dark:hover:text-white">
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/auth" className="rounded-full border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 dark:text-brand-400">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
