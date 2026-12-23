'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { computeSalariedTax } from '../../lib/calculators/take-home';

const rs = (n: number) => `Rs ${Math.round(n).toLocaleString('en-US')}`;

/** A working slip in the hero: type a salary, read the take-home pay. */
export default function TakeHomePay() {
  const [salary, setSalary] = useState('150,000');
  const monthly = Math.min(Number(salary.replace(/\D/g, '')) || 0, 1_000_000_000);
  const tax = useMemo(() => computeSalariedTax(monthly * 12) / 12, [monthly]);

  return (
    <div className="overflow-hidden rounded-xl bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="px-5 pb-5 pt-5 sm:px-7">
        <label htmlFor="hero-salary" className="font-semibold">Your monthly salary</label>
        <div className="mt-2 flex items-center rounded-lg border-2 border-emerald-900 bg-white focus-within:ring-2 focus-within:ring-gold-400 dark:border-emerald-400 dark:bg-slate-950">
          <span className="pl-4 text-xl text-slate-500 dark:text-slate-400" aria-hidden="true">Rs</span>
          <input
            id="hero-salary" type="text" inputMode="numeric" autoComplete="off" value={salary}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
              setSalary(digits ? Number(digits).toLocaleString('en-US') : '');
            }}
            className="tnum h-14 w-full bg-transparent px-3 font-display text-3xl font-semibold focus:outline-none"
          />
        </div>
      </div>
      <div className="mx-5 border-t-2 border-dashed border-slate-300 dark:border-slate-700 sm:mx-7" aria-hidden="true" />
      <div className="px-5 pb-6 pt-4 sm:px-7" aria-live="polite">
        <div className="flex items-baseline justify-between gap-4 text-slate-600 dark:text-slate-400">
          <span>Income tax</span><span className="tnum font-semibold text-slate-900 dark:text-white">{rs(tax)}</span>
        </div>
        <p className="mt-3">You take home</p>
        <p className="tnum break-words font-display text-5xl font-bold leading-none text-emerald-900 dark:text-emerald-300">{rs(monthly - tax)}</p>
        <p className="mt-3 text-[15px] text-slate-600 dark:text-slate-400">
          Salaried rates for 2026-27, before EOBI or provident fund.{' '}
          <Link href="/tax/income-tax-calculator" className="text-link">See the full tax breakdown</Link>
        </p>
      </div>
    </div>
  );
}
