'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface RatesPayload {
  petrol: number;
  diesel: number;
  gold24kTola: number;
  silverTola: number;
  usdPkr: number;
  liveByRate: Record<string, boolean>;
  asOfByRate: Record<string, string>;
}

const RATES: Array<{ key: 'petrol' | 'diesel' | 'gold24kTola' | 'silverTola' | 'usdPkr'; label: string; decimals: number; href: string }> = [
  { key: 'petrol', label: 'Petrol, per litre', decimals: 2, href: '/vehicles/fuel-cost-calculator' },
  { key: 'diesel', label: 'Diesel, per litre', decimals: 2, href: '/vehicles/fuel-cost-calculator' },
  { key: 'gold24kTola', label: 'Gold 24K, per tola', decimals: 0, href: '/data-tools/gold-price-calculator' },
  { key: 'silverTola', label: 'Silver, per tola', decimals: 0, href: '/islamic/zakat-calculator' },
  { key: 'usdPkr', label: '1 US dollar', decimals: 2, href: '/currency/pkr-currency-converter' },
];

export default function LiveRatesStrip() {
  const [data, setData] = useState<RatesPayload | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetch('/api/rates/live', { cache: 'no-store', signal: AbortSignal.timeout(12000) })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bad'))))
        .then((d) => { if (!cancelled) { setData(d as RatesPayload); setFailed(false); } })
        .catch(() => { if (!cancelled) setFailed(true); });
    load();
    const interval = setInterval(load, 300000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  if (failed && !data) return null;

  return (
    <section aria-labelledby="rates-heading" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="wrap py-7">
        <h2 id="rates-heading" className="text-xl font-semibold text-slate-900 dark:text-white">Latest rates</h2>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
          {RATES.map((rate) => {
            const asOf = data?.asOfByRate?.[rate.key];
            return (
              <div key={rate.key} className="min-h-[84px]">
                <dt className="text-[15px] text-slate-600 dark:text-slate-400">{rate.label}</dt>
                <dd>
                  {data ? (
                    <>
                      <Link href={rate.href} className="tnum font-display text-2xl font-semibold text-slate-900 hover:underline dark:text-white">
                        Rs {data[rate.key].toLocaleString('en-US', { minimumFractionDigits: rate.decimals, maximumFractionDigits: rate.decimals })}
                      </Link>
                      {asOf && (
                        <span className="block text-sm text-slate-500 dark:text-slate-400">
                          {data.liveByRate?.[rate.key] ? '' : 'Saved '}{new Date(asOf).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Karachi' })}
                        </span>
                      )}
                    </>
                  ) : <span className="mt-1 block h-7 w-28 rounded bg-slate-100 dark:bg-slate-800" />}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Gold and silver follow the world price. Your local sarafa rate can differ.</p>
      </div>
    </section>
  );
}
