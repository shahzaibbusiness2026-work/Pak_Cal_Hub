import React from 'react';
import Link from 'next/link';
import type { CalculatorMeta } from '../../lib/data/categories-meta';

/** Ruled rows with a one-line summary; used on category pages and as related links. */
export default function ToolList({ tools, headingLevel = 'h2' }: { tools: CalculatorMeta[]; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-x-10 border-t border-slate-200 dark:border-slate-800 md:grid-cols-2">
      {tools.map((tool) => (
        <li key={tool.id} className="border-b border-slate-200 dark:border-slate-800">
          <Link href={`/${tool.category}/${tool.slug}`} className="group block py-4">
            <Heading className="text-xl font-semibold text-emerald-900 group-hover:underline dark:text-emerald-300">{tool.title}</Heading>
            <p className="mt-1 text-[15px] text-slate-600 dark:text-slate-400">{tool.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
