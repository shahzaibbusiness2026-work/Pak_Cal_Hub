'use client';

import React from 'react';
import { ChartDataPoint } from '../../types/calculator';

const PALETTE = ['#2F7A4B', '#F2A900', '#9CCFAD', '#8C6A1A', '#84958B', '#C25B3F'];

interface ChartViewProps {
  data: ChartDataPoint[];
  title?: string;
}

export default function ChartView({ data, title = 'Share of the total' }: ChartViewProps) {
  if (!data || data.length === 0) return null;

  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  // Plain-language summary for screen readers
  const ariaSummary = data
    .map((item) => {
      const pct = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
      return `${item.name}: ${pct}%`;
    })
    .join(', ');

  return (
    <div className="card-surface p-5">
      <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>

      {/* Distribution Progress Bars */}
      <div
        className="space-y-3.5"
        role="img"
        aria-label={`${title}: ${ariaSummary}`}
      >
        {/* Multi-segment stacked bar */}
        <div className="flex h-4 w-full overflow-hidden rounded bg-slate-100 dark:bg-slate-800" aria-hidden="true">
          {data.map((item, idx) => {
            const pct = total > 0 ? (item.value / total) * 100 : 0;
            if (pct <= 0) return null;
            return (
              <div
                key={idx}
                style={{
                  width: `${pct}%`,
                  backgroundColor: PALETTE[idx % PALETTE.length],
                }}
                className=""
                title={`${item.name}: ${pct.toFixed(1)}%`}
              />
            );
          })}
        </div>

        {/* Legend grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          {data.map((item, idx) => {
            const pct = total > 0 ? (item.value / total) * 100 : 0;
            return (
              <div key={idx} className="flex items-center justify-between text-[15px]">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
                  />
                  <span className="text-slate-700 dark:text-slate-300">
                    {item.name}
                  </span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white ml-2">
                  {pct.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
