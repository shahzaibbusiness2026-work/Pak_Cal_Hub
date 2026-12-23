'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { CATEGORIES_DATA, type CalculatorMeta } from '../../lib/data/categories-meta';
import { searchTools } from '../../lib/search';

export default function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const results = useMemo(() => searchTools(query), [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      setActive(0);
      dialog.showModal();
    } else if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = (tool: CalculatorMeta) => {
    onClose();
    router.push(`/${tool.category}/${tool.slug}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && results[active]) { e.preventDefault(); go(results[active]); }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
      aria-label="Search calculators"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-slate-900 backdrop:bg-emerald-950/60 dark:bg-slate-900 dark:text-white sm:mx-auto sm:mt-20 sm:h-auto sm:max-h-[75vh] sm:max-w-xl sm:rounded-xl"
    >
      <div className="flex h-full flex-col sm:max-h-[75vh]">
        <div className="flex items-center gap-2 border-b border-slate-200 pl-4 pr-2 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
          <input
            type="text" autoFocus value={query} enterKeyHint="go" autoComplete="off"
            role="combobox" aria-expanded="true" aria-controls="search-results" aria-label="Search calculators"
            aria-activedescendant={results[active] ? `search-${results[active].id}` : undefined}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onKeyDown}
            placeholder="Try zakat, marla or bijli bill"
            className="h-16 w-full bg-transparent text-lg placeholder:text-slate-500 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="min-h-[44px] px-3 font-medium text-slate-600 dark:text-slate-300">Close</button>
        </div>
        <div className="overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-3 py-8 text-slate-600 dark:text-slate-300">No calculator matches “{query}”. Try a shorter word, such as tax or salary.</p>
          ) : (
            <>
              {!query.trim() && <p className="px-3 pb-1 pt-2 text-sm text-slate-500 dark:text-slate-400">Popular calculators</p>}
              <ul id="search-results" role="listbox" aria-label="Calculators">
                {results.map((tool, index) => (
                  <li
                    key={tool.id} id={`search-${tool.id}`} role="option" aria-selected={index === active}
                    onClick={() => go(tool)} onMouseMove={() => setActive(index)}
                    className={`cursor-pointer rounded-lg px-3 py-2.5 ${index === active ? 'bg-emerald-50 dark:bg-slate-800' : ''}`}
                  >
                    <span className="block font-semibold">{tool.title}</span>
                    <span className="block text-sm text-slate-500 dark:text-slate-400">{CATEGORIES_DATA.find((c) => c.id === tool.category)?.name}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
