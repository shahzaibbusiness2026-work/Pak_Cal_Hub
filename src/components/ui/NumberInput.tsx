'use client';

import React from 'react';
import { getPKRWordRepresentation } from '../../lib/utils/formatters';
import { Plus, Minus } from 'lucide-react';

interface NumberInputProps {
  id: string;
  label: string;
  value: any;
  onChange: (val: any) => void;
  type?: 'number' | 'currency';
  placeholder?: string;
  helpText?: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  showWordPreview?: boolean;
  /** Sentinel meaning "use the calculator's own figure". Shown as an empty box. */
  autoValue?: number;
}

export default function NumberInput({
  id,
  label,
  value,
  onChange,
  type = 'number',
  placeholder,
  helpText,
  min,
  max,
  step = 1,
  unit,
  showWordPreview = true,
  autoValue,
}: NumberInputProps) {
  const isAuto = autoValue !== undefined && value === autoValue;
  const isCurrency = type === 'currency';
  const numValue = typeof value === 'number' ? value : parseFloat(String(value).replace(/,/g, '')) || 0;
  const wordPreview = isCurrency && showWordPreview && !isAuto ? getPKRWordRepresentation(numValue) : '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let rawVal = e.target.value;

    if (/^0[0-9]+/.test(rawVal)) {
      rawVal = rawVal.replace(/^0+/, '');
    }

    if (rawVal === '') {
      onChange(autoValue !== undefined ? autoValue : '');
      return;
    }

    const parsed = parseFloat(rawVal);
    if (!isNaN(parsed)) {
      onChange(parsed);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  const handleBlur = () => {
    if (value === '' || value === undefined || value === null) {
      onChange(min !== undefined ? min : 0);
    }
  };

  const handleStep = (delta: number) => {
    const current = isAuto ? 0 : numValue;
    const effectiveMin = autoValue !== undefined ? 0 : min !== undefined ? min : 0;
    const effectiveMax = max !== undefined ? max : Infinity;
    const nextVal = Math.min(effectiveMax, Math.max(effectiveMin, current + delta));
    onChange(nextVal);
  };

  const canDecrement = numValue > (min !== undefined ? min : 0);
  const canIncrement = max === undefined || numValue < max;
  const stepAmount = step || (isCurrency ? 1000 : 1);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        {wordPreview && (
          <span className="shrink-0 text-sm text-slate-500 dark:text-slate-400">
            {wordPreview}
          </span>
        )}
      </div>

      <div className="relative flex items-center">
        {isCurrency && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 z-10">
            <span className="text-base font-medium text-slate-500">Rs.</span>
          </div>
        )}

        <input
          id={id}
          type="number"
          value={isAuto || (value === 0 && placeholder) ? '' : value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={autoValue !== undefined ? 'Auto' : placeholder || (isCurrency ? '0' : 'Enter amount')}
          min={min}
          max={max}
          step={step}
          className={`w-full rounded-xl border border-slate-300 bg-white py-2.5 sm:py-3 text-lg font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white ${
            isCurrency ? 'pl-11 pr-24' : unit ? 'pl-4 pr-24' : 'px-4 pr-20'
          }`}
        />

        {/* Increment / Decrement Stepper Buttons */}
        <div className="absolute right-1.5 flex items-center gap-1.5 z-10">
          <button
            type="button"
            onClick={() => handleStep(-stepAmount)}
            disabled={!canDecrement}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all touch-manipulation"
            aria-label={`Decrease ${label}`}
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(stepAmount)}
            disabled={!canIncrement}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all touch-manipulation"
            aria-label={`Increase ${label}`}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {helpText && (
        <p className="form-help mt-0.5">
          {helpText}
        </p>
      )}
    </div>
  );
}
