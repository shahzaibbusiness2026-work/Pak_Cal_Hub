'use client';

import React from 'react';
import { ResultItem } from '../../types/calculator';

interface ResultCardProps {
  primary: ResultItem;
  secondaries?: ResultItem[];
}

const Value = ({ value }: { value: ResultItem['value'] }) => {
  const text = String(value);
  if (!/^https?:\/\/\S+$/.test(text)) return <>{text}</>;
  return <a href={text} target="_blank" rel="noopener noreferrer" className="text-link break-all">{text.replace(/^https?:\/\/(www\.)?/, '')}</a>;
};

/** Result printed as a tear-off slip: the answer on the stub, the figures below. */
export default function ResultCard({ primary, secondaries }: ResultCardProps) {
  const length = String(primary.value).length;
  const size = length <= 14 ? 'text-5xl sm:text-6xl' : length <= 26 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl';
  return (
    <div className="print-result overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="bg-emerald-900 px-5 pb-6 pt-5 text-white sm:px-7">
        <p className="font-medium text-emerald-100">{primary.label}</p>
        <p className={`tnum mt-1 break-words font-display font-bold leading-[1.05] ${size}`}>{primary.value}</p>
        {primary.subtext && <p className="mt-2.5 text-[15px] leading-snug text-emerald-100">{primary.subtext}</p>}
      </div>
      {secondaries && secondaries.length > 0 && (
        <>
          <div className="slip-tear" aria-hidden="true" />
          <dl className="px-5 py-3 sm:px-7">
            {secondaries.map((item) => (
              <div key={item.id} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-slate-100 py-2.5 last:border-0 dark:border-slate-800">
                <dt className="text-[15px] text-slate-600 dark:text-slate-400">{item.label}</dt>
                <dd className="tnum min-w-0 break-words text-right font-semibold text-slate-900 dark:text-white"><Value value={item.value} /></dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </div>
  );
}
