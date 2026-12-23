import React from 'react';
import { getToolSource, formatVerifiedDate, type ToolSourceLink } from '../../lib/data/tool-sources';

/** Where a tool's rates come from and when they were last checked. */
export default function DataSource({ toolId }: { toolId: string }) {
  const entry = getToolSource(toolId);
  if (!entry) return null;

  const details = (source: ToolSourceLink) =>
    [
      source.description,
      source.notificationRef && `${source.notificationRef}${source.notificationStatus === 'verify' ? ' (reference not confirmed)' : ''}`,
      source.effectiveDate && `Effective ${source.effectiveDate}`,
    ].filter(Boolean).join('. ');

  return (
    <section>
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Sources</h2>
      <p className="mt-2 text-slate-700 dark:text-slate-300">
        Rates checked on {formatVerifiedDate(entry.ratesVerifiedOn)}.
        {entry.ratesStatus !== 'verified' && ' Some figures are provisional, so confirm them with the official source.'}
      </p>
      {entry.sources.length > 0 && (
        <ul className="mt-3 space-y-2">
          {entry.sources.map((source, idx) => (
            <li key={idx} className="text-slate-600 dark:text-slate-400">
              {source.url
                ? <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-link">{source.name}</a>
                : <span className="font-semibold text-slate-900 dark:text-white">{source.name}</span>}
              {details(source) && <span className="block text-[15px]">{details(source)}</span>}
            </li>
          ))}
        </ul>
      )}
      {entry.note && <p className="mt-3 text-[15px] text-slate-600 dark:text-slate-400">{entry.note}</p>}
    </section>
  );
}
