'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { CalculatorOutput, InputFieldConfig } from '../../types/calculator';
import { getCalculatorBySlug } from '../../lib/data/categories';
import { formatPKR } from '../../lib/utils/formatters';
import { changeRemittanceField } from '../../lib/data/remittance';
import type { RemittanceReference } from '../../lib/sync/live/remittanceRates';
import { SITE_URL } from '../../lib/site';
import { changeUniversity } from '../../lib/data/universities-data';
import NumberInput from '../ui/NumberInput';
import CourseListInput from '../ui/CourseListInput';
import ResultCard from '../ui/ResultCard';
import BreakdownTable from '../ui/BreakdownTable';
import ChartView from '../ui/ChartView';
import ExportActionButtons from '../ui/ExportActionButtons';
import PrintDetails from './PrintDetails';
import { ChevronDown, RotateCcw } from 'lucide-react';

interface DynamicCalculatorProps {
  slug: string;
  /** Starting values for this page, such as today's price or a province. */
  preset?: Record<string, string | number>;
}

export default function DynamicCalculator({ slug, preset }: DynamicCalculatorProps) {
  const calculator = getCalculatorBySlug(slug);

  // Initialize input state with defaults
  const initialValues = useMemo(() => {
    if (!calculator) return {};
    const vals: Record<string, any> = {};
    calculator.inputs.forEach((field) => {
      vals[field.id] = preset?.[field.id] ?? field.defaultValue;
    });
    return vals;
  }, [calculator, preset]);

  const [inputs, setInputs] = useState<Record<string, any>>(initialValues);
  const editedFields = useRef(new Set<string>());
  const resultsRef = useRef<HTMLDivElement>(null);

  // The sticky answer bar is only useful while the result itself is off screen.
  const [resultVisible, setResultVisible] = useState(false);
  useEffect(() => {
    const target = resultsRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setResultVisible(entry.isIntersecting || entry.boundingClientRect.top < 0), { rootMargin: '0px 0px -120px 0px' });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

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
    setInputs((prev) => {
      if (calculator?.id === 'remittance-calculator') return changeRemittanceField(prev, id, value);
      if (calculator?.id === 'university-merit-calculator' && id === 'university') return changeUniversity(prev, String(value));
      return { ...prev, [id]: value };
    });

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

  // Payroll overrides are only for people matching a real slip, so they stay folded away.
  const isAdvanced = (field: InputFieldConfig) => (calculator.id === 'bps-salary-calculator' && field.type === 'currency');
  const mainFields = calculator.inputs.filter((field) => !isAdvanced(field));
  const advancedFields = calculator.inputs.filter(isAdvanced);

  const renderField = (field: InputFieldConfig) => {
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
                      autoValue={field.defaultValue === -1 ? -1 : undefined}
                    />
                    {isLive && (
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-emerald-800 dark:text-emerald-300">
                        Reference price
                        {rateDates[field.id] && (
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            from {new Date(rateDates[field.id]).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}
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
                      className="form-label"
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
                      <p className="form-help">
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
                    className="flex items-center justify-between gap-4 py-1"
                  >
                    <label
                      htmlFor={field.id}
                      className="form-label cursor-pointer flex-1"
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
                      className="form-label"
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

              if (field.id === 'courseList') {
                return <CourseListInput key={field.id} value={String(inputs[field.id] ?? '')} onChange={(value) => handleFieldChange(field.id, value)} />;
              }

              if (field.type === 'text') {
                return (
                  <div key={field.id} className="flex flex-col gap-1.5">
                    <label htmlFor={field.id} className="form-label">{field.label}</label>
                    <input
                      type="text"
                      id={field.id}
                      value={inputs[field.id] ?? ''}
                      placeholder={field.placeholder}
                      autoComplete="off"
                      spellCheck={false}
                      onChange={(e) => handleFieldChange(field.id, e.target.value)}
                      className="form-input"
                    />
                    {field.helpText && <p className="form-help">{field.helpText}</p>}
                  </div>
                );
              }

              return null;
  };

  // Long results print in two columns so the receipt stays on one page.
  const printRows = (results.breakdown?.length ?? 0) + (results.amortizationSchedule?.length ?? 0);
  const printClass = printRows > 24 ? 'print-tight print-dense' : printRows > 14 ? 'print-dense' : '';

  const resultSummaryString = `${results.primaryResult.label}: ${results.primaryResult.value}${
    results.secondaryResults
      ? '\n' + results.secondaryResults.map((r) => `${r.label}: ${r.value}`).join('\n')
      : ''
  }`;

  return (
    <div className="space-y-8">
      {calculator.id === 'remittance-calculator' && (
        <div className="border-l-4 border-gold-400 pl-4 text-[15px] text-slate-700 dark:text-slate-300" role="status">
          <p>Choose any listed country and currency. Changing a route clears its old quotes and fees.</p>
          <p className="mt-1">
            {remittanceRateStatus === 'loading' ? 'Checking the daily exchange-rate reference…' : remittanceRateStatus === 'ready' ? `Reference available${remittanceReference?.asOf ? ` — source updated ${new Date(remittanceReference.asOf).toLocaleString('en-GB', { timeZone: 'UTC' })} UTC` : ' — same currency'}.` : 'Daily reference unavailable for this pair. Use a current provider quote; any saved reference is labelled in the result.'}
            {' '}<a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline">Rates by ExchangeRate-API</a>.
          </p>
          <p className="mt-1">Fees start at zero. Enter your actual provider charges; references do not guarantee availability, pricing or delivery speed.</p>
        </div>
      )}
      {calculator.category === 'salary' && (
        <p role="note" className="border-l-4 border-gold-400 pl-4 text-slate-700 dark:text-slate-300">
          This is an estimate. Provincial allowances and older pay years are provisional, so confirm the figure with your accounts office.
        </p>
      )}
      {/* Interactive Calculator Workspace Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Input Form (5 cols on Desktop) */}
        <div className="print-hide rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Your details</h2>
            <button type="button" onClick={handleReset} className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-sm font-medium text-slate-600 hover:text-emerald-800 dark:text-slate-300 dark:hover:text-emerald-300">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="mt-3 space-y-5">
            {mainFields.map(renderField)}
            {advancedFields.length > 0 && (
              <details className="group border-t border-slate-200 pt-4 dark:border-slate-800">
                <summary className="flex cursor-pointer list-none items-center justify-between py-1 font-semibold text-emerald-800 dark:text-emerald-300">
                  Match my pay slip
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="form-help mt-1">Leave a box on Auto to use the standard figure, or type the amount from your slip.</p>
                <div className="mt-4 space-y-5">{advancedFields.map(renderField)}</div>
              </details>
            )}
          </div>
        </div>

        {/* Right Column: Dynamic Results & Visual Breakdowns (7 cols on Desktop) */}
        <div ref={resultsRef} className={`print-area ${printClass} flex min-w-0 scroll-mt-20 flex-col gap-6 lg:col-span-7 lg:sticky lg:top-24`} aria-live="polite" aria-atomic="false">
          <div className="print-brand" aria-hidden="true">
            <strong>{calculator.title}</strong>
            <span>Pak Calc Hub, {SITE_URL.replace(/^https?:\/\//, '')}</span>
          </div>
          <PrintDetails fields={calculator.inputs} inputs={inputs} />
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
            <div className="print-hide"><ChartView data={results.chartData} /></div>
          )}

          {/* Breakdown Table */}
          {results.breakdown && results.breakdown.length > 0 && (
            <BreakdownTable rows={results.breakdown} />
          )}

          {/* Amortization Schedule (Loans / Financing) */}
          {results.amortizationSchedule && results.amortizationSchedule.length > 0 && (
            <div className="card-surface print-schedule">
              <h3 className="card-header text-lg font-semibold text-slate-900 dark:text-white">Year by year</h3>
              <div className="overflow-x-auto px-5 pb-3" tabIndex={0} role="region" aria-label="Year by year schedule">
                <table className="data-table whitespace-nowrap">
                  <thead>
                    <tr>
                      <th scope="col">Year</th>
                      <th scope="col">Paid</th>
                      <th scope="col">Principal</th>
                      <th scope="col">Mark-up</th>
                      <th scope="col">Balance left</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.amortizationSchedule.map((row) => (
                      <tr key={row.period}>
                        <td>
                          {row.period}
                        </td>
                        <td>{formatPKR(row.payment)}</td>
                        <td>
                          {formatPKR(row.principal)}
                        </td>
                        <td>
                          {formatPKR(row.interest)}
                        </td>
                        <td>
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
            <div className="print-notes text-sm text-slate-600 dark:text-slate-400">
              <h3 className="mb-1.5 font-semibold text-slate-900 dark:text-slate-200">Good to know</h3>
              <ul className="list-disc space-y-1.5 pl-5 leading-relaxed">
                {results.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="print-footer" aria-hidden="true">Estimate for information only. This is not an official bill, tax receipt or pay slip. Full notes and sources are on the website.</p>
        </div>
      </div>

      {/* Mobile sticky result — the answer stays visible while scrolling long forms */}
      <button
        type="button"
        onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        className={`print-hide fixed inset-x-3 bottom-3 z-30 items-center justify-between gap-3 rounded-xl bg-emerald-900 px-4 py-3 text-left text-white shadow-lg lg:hidden dark:bg-emerald-800 ${resultVisible ? 'hidden' : 'flex'}`}
        aria-label={`Jump to full result: ${results.primaryResult.label} ${results.primaryResult.value}`}
      >
        <span className="min-w-0">
          <span className="block truncate text-sm text-emerald-100">
            {results.primaryResult.label}
          </span>
          <span className="block truncate font-display text-xl font-semibold tnum">{results.primaryResult.value}</span>
        </span>
        <span className="shrink-0 text-sm font-medium text-gold-300">
          See details
        </span>
      </button>
      {/* spacer so the sticky bar never covers page content on mobile */}
      <div className="print-hide h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}
