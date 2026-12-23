import React from 'react';

/** A tear-off slip, the same shape every result is printed on. */
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path className="fill-emerald-900 dark:fill-emerald-300" d="M6 0h20a6 6 0 0 1 6 6v9a3 3 0 0 0 0 6v5a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6v-5a3 3 0 0 0 0-6V6a6 6 0 0 1 6-6Z" />
        <path className="fill-white dark:fill-emerald-950" d="M8 7h16v3.4H8z" />
        <path className="fill-gold-400 dark:fill-emerald-800" d="M8 21.5h16V25H8z" />
        <path className="stroke-white dark:stroke-emerald-950" strokeWidth="1.6" strokeDasharray="2 2" d="M6 18h20" />
      </svg>
      <span className="whitespace-nowrap font-display text-[22px] font-bold leading-none text-slate-900 dark:text-white">Pak Calc Hub</span>
    </span>
  );
}
