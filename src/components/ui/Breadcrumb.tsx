import React from 'react';
import Link from 'next/link';
import { canonicalUrl } from '../../lib/site';

export interface Crumb {
  label: string;
  href: string;
}

/** Breadcrumb links plus the matching structured data. The last crumb is the current page. */
export default function Breadcrumb({ items }: { items: Crumb[] }) {
  const all = [{ label: 'Home', href: '/' }, ...items];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.label, item: canonicalUrl(item.href) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-[15px] text-slate-600 dark:text-slate-400">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ol className="flex flex-wrap gap-x-2">
        {all.slice(0, -1).map((item) => (
          <li key={item.href} className="flex gap-2">
            <Link href={item.href} className="hover:text-emerald-800 hover:underline dark:hover:text-emerald-300">{item.label}</Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-slate-900 dark:text-white">{all[all.length - 1].label}</li>
      </ol>
    </nav>
  );
}
