import React from 'react';
import Link from 'next/link';
import { CATEGORIES_DATA } from '../../lib/data/categories-meta';
import { POPULAR_TOOLS } from '../../lib/search';
import { CONTACT_EMAIL, SITE_AUTHOR } from '../../lib/site';

const SITE_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms of use', href: '/terms' },
];

const linkClass = 'inline-block py-1 text-emerald-100 hover:text-white hover:underline';

export default function Footer() {
  return (
    <footer className="mt-20 bg-emerald-950 text-emerald-100 dark:border-t dark:border-slate-800 dark:bg-slate-900">
      <div className="wrap py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_2fr]">
          <div>
            <p className="font-display text-2xl font-bold text-white">Pak Calc Hub</p>
            <p className="mt-2 max-w-xs">Free calculators for Pakistan. Each one shows its sources and the date its rates were checked.</p>
            <p className="mt-3">Built by {SITE_AUTHOR}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>{CONTACT_EMAIL}</a>
          </div>
          <nav aria-label="Popular calculators">
            <h2 className="text-lg font-semibold text-white">Popular</h2>
            <ul className="mt-2">
              {POPULAR_TOOLS.slice(0, 7).map((tool) => (
                <li key={tool.id}><Link href={`/${tool.category}/${tool.slug}`} className={linkClass}>{tool.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="All categories">
            <h2 className="text-lg font-semibold text-white">Categories</h2>
            <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
              {CATEGORIES_DATA.map((category) => (
                <li key={category.id}><Link href={`/${category.slug}`} className={linkClass}>{category.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 max-w-3xl text-sm">
          Results are estimates for information only. They are not legal, tax or financial advice. Check the official source before you pay or decide. Pak Calc Hub is independent and is not a government website.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm">
          <span>© {new Date().getFullYear()} Pak Calc Hub</span>
          {SITE_LINKS.map((link) => <Link key={link.href} href={link.href} className={linkClass}>{link.label}</Link>)}
        </div>
      </div>
    </footer>
  );
}
