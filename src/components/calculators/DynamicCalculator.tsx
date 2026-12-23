'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { CalculatorDefinition, CalculatorOutput } from '../../types/calculator';
import { getCalculatorBySlug } from '../../lib/data/categories';
import { formatPKR } from '../../lib/utils/formatters';
import { changeRemittanceField } from '../../lib/data/remittance';
import type { RemittanceReference } from '../../lib/sync/live/remittanceRates';
import { SITE_URL } from '../../lib/site';
import NumberInput from '../ui/NumberInput';
import ResultCard from '../ui/ResultCard';
import BreakdownTable from '../ui/BreakdownTable';
import ChartView from '../ui/ChartView';
import ExportActionButtons from '../ui/ExportActionButtons';
import { HelpCircle, ChevronDown, RefreshCw, Calculator, Info } from 'lucide-react';

interface DynamicCalculatorProps {
  slug: string;
  /** Server-fetched starting values, so the first render matches the page text. */
  initialRates?: Record<string, number>;
}

export default function DynamicCalculator({ slug, initialRates }: DynamicCalculatorProps) {
  const calculator = getCalculatorBySlug(slug);

  // Initialize input state with defaults
  const initialValues = useMemo(() => {
    if (!calculator) return {};
    const vals: Record<string, any> = {};
    calculator.inputs.forEach((field) => {
      vals[field.id] = initialRates?.[field.id] ?? field.defaultValue;
    });
    return vals;
  }, [calculator, initialRates]);

  const [inputs, setInputs] = useState<Record<string, any>>(initialValues);
  const editedFields = useRef(new Set<string>());
  const resultsRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Live rate overrides: input id -> live value, fetched client-side from
  // /api/rates/live (DB first, verified constants fallback). On fetch failure
  // this stays empty and the built-in defaults are used silently — no error
  // UI, no fake data. Client-only effect: safe for SSR/static generation.
  const [liveOverrides, setLiveOverrides] = useState<Record<string, number>>({});
  const [rateDates, setRateDates] = useState<Record<string, string>>({});
  const [liveFxRates, setLiveFxRates] = useState<Record<string, number> | null>(null);
  const [remittanceReference, setRemittanceReference] = useState<RemittanceReference | null>(null);
  const [remittanceRateStatus, setRemittanceRateStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    if (calculator?.id !== 'remittance-calculator') return;
    const controller = new AbortController();
    let cancelled = false;
    const timer = setTimeout(() => controller.abort(), 10000);
    setRemittanceRateStatus('loading');
    setRemittanceReference(null);
    fetch(`/api/remittance-rate?from=${encodeURIComponent(inputs.fromCurrency)}&to=${encodeURIComponent(inputs.toCurrency)}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Reference unavailable');
        return response.json();
      })
      .then((value: RemittanceReference) => {
        if (cancelled || value.fromCurrency !== inputs.fromCurrency || value.toCurrency !== inputs.toCurrency || !Number.isFinite(value.rate) || value.rate <= 0) return;
        setRemittanceReference(value);
        setRemittanceRateStatus('ready');
      })
      .catch(() => { if (!cancelled) setRemittanceRateStatus('unavailable'); })
      .finally(() => clearTimeout(timer));
    return () => { cancelled = true; controller.abort(); clearTimeout(timer); };
  }, [calculator?.id, inputs.fromCurrency, inputs.toCurrency]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    // /api/rates/live payload key -> calculator input ids (one payload rate can
    // feed several tools' inputs, e.g. live gold for the gold tool and Zakat)
    const RATE_INPUT_MAP: Record<string, string[]> = {
      petrol: ['fuelPricePerLiter'],
      gold24kTola: ['goldRate24kPerTola', 'goldPricePerTola'],
      silverTola: ['silverPricePerTola'],
      usdPkr: ['usdPkrRate'],
    };

    fetch('/api/rates/live', { signal: controller.signal, cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Record<string, any>) => {
        if (cancelled || !calculator) return;
        const validIds = new Set(calculator.inputs.map((f) => f.id));
        const overrides: Record<string, number> = {};
        const dates: Record<string, string> = {};
        for (const [payloadKey, inputIds] of Object.entries(RATE_INPUT_MAP)) {
          const v = data?.[payloadKey];
          if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
            for (const inputId of inputIds) {
              if (validIds.has(inputId)) {
                overrides[inputId] = v;
                const sourceDate = data.asOfByRate?.[payloadKey];
                if (typeof sourceDate === 'string' && Number.isFinite(Date.parse(sourceDate))) dates[inputId] = sourceDate;
              }
            }
          }
        }
        // Live FX map for the currency converter (passed into its engine).
        if (data?.fx && typeof data.fx === 'object' && data.fx.USD > 0) {
          setLiveFxRates(data.fx as Record<string, number>);
        }
        if (Object.keys(overrides).length > 0) {
          setLiveOverrides(overrides);
          setRateDates(dates);
          setInputs((prev) => ({ ...prev, ...Object.fromEntries(Object.entries(overrides).filter(([id]) => !editedFields.current.has(id))) }));
        }
      })
      .catch(() => {
        // Silent: keep built-in defaults. Nothing to show the user.
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [calculator]);

  const handleFieldChange = (id: string, value: any) => {
    editedFields.current.add(id);
    setInputs((prev) => calculator?.id === 'remittance-calculator' ? changeRemittanceField(prev, id, value) : { ...prev, [id]: value });

    // Mobile/tablet: scroll results into view after a short debounce (only on narrow screens)
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 300);
    }
  };

  const handleReset = () => {
    editedFields.current.clear();
    // Reset to defaults, then re-apply any live rates so "Reset" never
    // silently downgrades the user to a stale built-in default.
    setInputs({ ...initialValues, ...liveOverrides });
  };

  // Reactive calculation execution
  const results: CalculatorOutput = useMemo(() => {
    if (!calculator) {
      return { primaryResult: { id: 'not-found', label: 'Calculator not found', value: '', type: 'text' as const } };
    }
    try {
      if (calculator.id === 'remittance-calculator') {
        const reference = remittanceReference?.fromCurrency === inputs.fromCurrency && remittanceReference?.toCurrency === inputs.toCurrency ? remittanceReference : null;
        return calculator.calculate({ ...inputs, referenceRate: reference?.rate, referenceAsOf: reference?.asOf });
      }
      return calculator.id === 'pkr-currency-converter' && liveFxRates
        ? calculator.calculate({ ...inputs, liveFxRates })
        : calculator.calculate(inputs);
    } catch (err) {
      console.error('Calculation error:', err);
      return {
        primaryResult: { id: 'err', label: 'Calculation Error', value: 'Invalid Inputs', type: 'text' },
      };
    }
  }, [calculator, inputs, liveFxRates, remittanceReference]);

  if (!calculator) {
    return <div className="p-4 text-center text-slate-500">Calculator not found</div>;
  }

  const resultSummaryString = `${results.primaryResult.label}: ${results.primaryResult.value}${
    results.secondaryResults
      ? '\n' + results.secondaryResults.map((r) => `${r.label}: ${r.value}`).join('\n')
      : ''
  }`;

  return (
    <div className="space-y-8">
      {calculator.id === 'remittance-calculator' && (
        <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/30 dark:text-cyan-100" role="status">
          <p>Choose any listed country and currency. Changing a route clears its old quotes and fees.</p>
          <p className="mt-1 text-xs">
            {remittanceRateStatus === 'loading' ? 'Checking the daily exchange-rate reference…' : remittanceRateStatus === 'ready' ? `Reference available${remittanceReference?.asOf ? ` — source updated ${new Date(remittanceReference.asOf).toLocaleString('en-GB', { timeZone: 'UTC' })} UTC` : ' — same currency'}.` : 'Daily reference unavailable for this pair. Use a current provider quote; any saved reference is labelled in the result.'}
            {' '}<a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline">Rates by ExchangeRate-API</a>.
          </p>
          <p className="mt-1 text-xs">Fees start at zero. Enter your actual provider charges; references do not guarantee availability, pricing or delivery speed.</p>
        </div>
      )}
      {calculator.category === 'salary' && (
        <p role="note" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
          Government pay and retirement estimates depend on your jurisdiction, scheme, pay history and sanctioned allowances. Provincial rules and some historical schedules still need verification. Confirm the result with your accounts office before using it for a financial decision.
        </p>
      )}
      {/* Interactive Calculator Workspace Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Input Form (5 cols on Desktop) */}
        <div className="print-hide rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <Calculator className="h-4 w-4" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Enter Parameters
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="live-dot" aria-hidden="true" /> Updates as you type
              </span>
            </div>
            <button
              onClick={handleReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-xs transition hover:border-emerald-600/40 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-emerald-400"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {calculator.inputs.map((field) => {
              if (field.showWhen?.some((rule) =>
                ('equals' in rule && inputs[rule.fieldId] !== rule.equals) ||
                ('notEquals' in rule && inputs[rule.fieldId] === rule.notEquals)
              )) return null;
              if (field.type === 'number' || field.type === 'currency') {
                const isLive = liveOverrides[field.id] !== undefined;
                return (
                  <div key={field.id}>
                    <NumberInput
                      id={field.id}
                      label={field.label}
                      value={inputs[field.id]}
                      onChange={(val) => handleFieldChange(field.id, val)}
                      type={field.type}
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      unit={field.unit}
                      helpText={field.helpText}
                    />
                    {isLive && (
                      <p className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        Saved / indicative reference
                        {rateDates[field.id] && (
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            · source date {new Date(rateDates[field.id]).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                );
              }

              if (field.type === 'select') {
                return (
                  <div key={field.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={field.id}
                      className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {field.label}
                    </label>
                    <select
                      id={field.id}
                      value={inputs[field.id] ?? ''}
                      onChange={(e) => handleFieldChange(field.id, e.target.value)}
                      className="form-input"
                    >
                      {field.options?.map((opt) => (
                        <option key={String(opt.value)} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {field.helpText && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {field.helpText}
                      </p>
                    )}
                  </div>
                );
              }

              if (field.type === 'toggle') {
                const checked = Boolean(inputs[field.id]);
                return (
                  <div
                    key={field.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
                  >
                    <label
                      htmlFor={field.id}
                      className="cursor-pointer text-sm font-semibold text-slate-800 dark:text-slate-200 flex-1 pr-4"
                    >
                      {field.label}
                    </label>
                    <button
                      type="button"
                      id={field.id}
                      role="switch"
                      aria-checked={checked}
                      aria-label={field.label}
                      onClick={() => handleFieldChange(field.id, !checked)}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          handleFieldChange(field.id, !checked);
                        }
                      }}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
                        checked ? 'bg-emerald-700' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                          checked ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              if (field.type === 'date') {
                return (
                  <div key={field.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={field.id}
                      className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {field.label}
                    </label>
                    <input
                      type="date"
                      id={field.id}
                      value={inputs[field.id] || ''}
                      onChange={(e) => handleFieldChange(field.id, e.target.value)}
                      className="form-input"
                    />
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>

        {/* Right Column: Dynamic Results & Visual Breakdowns (7 cols on Desktop) */}
        <div ref={resultsRef} className="print-area space-y-6 lg:col-span-7 lg:sticky lg:top-24" aria-live="polite" aria-atomic="false">
          <div className="print-brand" aria-hidden="true">
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px', color: '#065f46' }}>Pak Calc Hub</span>
            <span style={{ fontSize: '11px', color: '#64748b' }}>{SITE_URL.replace(/^https?:\/\//, '')}</span>
          </div>
          {/* Main Key Result Card */}
          <ResultCard
            primary={results.primaryResult}
            secondaries={results.secondaryResults}
          />

          {/* Export and Action Buttons */}
          <ExportActionButtons
            title={calculator.title}
            resultSummary={resultSummaryString}
          />

          {/* Visual Distribution Chart */}
          {results.chartData && results.chartData.length > 0 && (
            <ChartView data={results.chartData} />
          )}

          {/* Breakdown Table */}
          {results.breakdown && results.breakdown.length > 0 && (
            <BreakdownTable rows={results.breakdown} />
          )}

          {/* Amortization Schedule (Loans / Financing) */}
          {results.amortizationSchedule && results.amortizationSchedule.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Year-by-Year Amortization Schedule
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                  <thead className="border-b border-slate-100 bg-slate-50/40 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
                    <tr>
                      <th className="px-4 py-2.5">Year</th>
                      <th className="px-4 py-2.5">Annual Payment</th>
                      <th className="px-4 py-2.5">Principal Paid</th>
                      <th className="px-4 py-2.5">Mark-up / Profit</th>
                      <th className="px-4 py-2.5 text-right">Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {results.amortizationSchedule.map((row) => (
                      <tr key={row.period} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                        <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">
                          Year {row.period}
                        </td>
                        <td className="px-4 py-2.5 font-medium">{formatPKR(row.payment)}</td>
                        <td className="px-4 py-2.5 font-medium text-emerald-800 dark:text-emerald-400">
                          {formatPKR(row.principal)}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-red-600 dark:text-red-400">
                          {formatPKR(row.interest)}
                        </td>
                        <td className="px-4 py-2.5 text-right font-bold text-slate-900 dark:text-white">
                          {formatPKR(row.balance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Legal / Policy Notes */}
          {results.notes && results.notes.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 mb-1">
                <Info className="h-3.5 w-3.5 text-emerald-800 dark:text-emerald-400" />
                <span>Notes & Official Reference:</span>
              </div>
              <ul className="list-disc pl-4 space-y-1">
                {results.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Mobile sticky result — the answer stays visible while scrolling long forms */}
      <button
        type="button"
        onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        className="print-hide fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl bg-emerald-950 px-4 py-3 text-left text-white shadow-2xl ring-1 ring-white/15 backdrop-blur lg:hidden"
        aria-label={`Jump to full result: ${results.primaryResult.label} ${results.primaryResult.value}`}
      >
        <span className="min-w-0">
          <span className="block truncate text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            {results.primaryResult.label}
          </span>
          <span className="block truncate font-mono text-base font-black tnum">{results.primaryResult.value}</span>
        </span>
        <span className="shrink-0 rounded-lg bg-emerald-500/25 px-2.5 py-1.5 text-[11px] font-bold text-emerald-200">
          Details ↑
        </span>
      </button>
      {/* spacer so the sticky bar never covers page content on mobile */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}
