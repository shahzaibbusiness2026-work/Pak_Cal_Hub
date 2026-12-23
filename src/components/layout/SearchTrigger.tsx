'use client';

import React from 'react';
import { Search } from 'lucide-react';

export const OPEN_SEARCH_EVENT = 'open-search';

/** Opens the site search from anywhere; the dialog itself lives in the header. */
export default function SearchTrigger({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}>
      <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
      {children}
    </button>
  );
}
