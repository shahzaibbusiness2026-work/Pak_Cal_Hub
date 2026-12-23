'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import SearchModal from './SearchModal';
import SearchTrigger, { OPEN_SEARCH_EVENT } from './SearchTrigger';
import Logo from '../ui/Logo';
import ThemeToggle from '../ui/ThemeToggle';
import { CategoryIcon } from '../ui/categoryIcons';
import { CATEGORIES_DATA } from '../../lib/data/categories-meta';

const NAV_LINKS = [
  { label: 'Salary', href: '/salary' },
  { label: 'Tax', href: '/tax' },
  { label: 'Electricity', href: '/electricity' },
  { label: 'Property', href: '/property' },
  { label: 'Education', href: '/education' },
  { label: 'Islamic', href: '/islamic' },
  { label: 'Overseas', href: '/overseas' },
  { label: 'All tools', href: '/#all-tools' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const openSearch = () => {
      setMenuOpen(false);
      setSearchOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener(OPEN_SEARCH_EVENT, openSearch);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_SEARCH_EVENT, openSearch);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link href="/" className="rounded" aria-label="Pak Calc Hub home"><Logo /></Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-16 items-center border-b-[3px] px-3 text-[15px] font-medium transition-colors ${
                    active
                      ? 'border-gold-400 text-slate-900 dark:text-white'
                      : 'border-transparent text-slate-600 hover:text-emerald-800 dark:text-slate-300 dark:hover:text-emerald-300'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center">
            <SearchTrigger className="icon-btn"><span className="sr-only">Search calculators</span></SearchTrigger>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="icon-btn lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" aria-label="Categories" className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white pb-6 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
            {CATEGORIES_DATA.map((category) => (
              <Link
                key={category.id}
                href={`/${category.slug}`}
                className="wrap flex min-h-[52px] items-center gap-3 border-b border-slate-100 font-medium text-slate-900 dark:border-slate-900 dark:text-slate-100"
              >
                <CategoryIcon icon={category.icon} className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
                {category.name}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
