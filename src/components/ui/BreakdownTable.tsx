'use client';

import React from 'react';
import { BreakdownRow } from '../../types/calculator';
import { formatPKR } from '../../lib/utils/formatters';

const show = (amount: string | number) => (typeof amount === 'number' ? formatPKR(amount) : amount);

export default function BreakdownTable({ rows, title = 'How we got this' }: { rows: BreakdownRow[]; title?: string }) {
  if (!rows || rows.length === 0) return null;
  return (
    <div className="card-surface print-breakdown">
      <h3 className="card-header text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <div className="print-rows px-5 pb-2">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`flex items-baseline justify-between gap-5 py-2.5 ${
              row.isTotal ? 'border-t-2 border-slate-900 font-semibold dark:border-slate-300' : idx > 0 ? 'border-t border-slate-100 dark:border-slate-800' : ''
            }`}
          >
            <div className="min-w-0 max-w-[60%] break-words text-slate-800 dark:text-slate-200">
              {row.label}
              {row.detail && <span className="block text-sm font-normal text-slate-500 dark:text-slate-400">{row.detail}</span>}
            </div>
            <div className={`tnum min-w-0 break-words text-right font-medium ${row.isDeduction ? 'text-red-700 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>
              {row.isDeduction ? `− ${show(row.amount)}` : show(row.amount)}
              {row.percentage !== undefined && <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">{row.percentage.toFixed(1)}%</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
