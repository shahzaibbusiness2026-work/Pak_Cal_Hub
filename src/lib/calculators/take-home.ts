import { SALARIED_TAX_SLABS } from '../data/tax-slabs-data';

/** Yearly income tax for a salaried person, tax year 2027 (2026-27). No surcharge applies to salaries. */
export function computeSalariedTax(annualIncome: number): number {
  const slab = SALARIED_TAX_SLABS.find((s) => annualIncome <= s.max);
  if (!slab || annualIncome <= 0) return 0;
  return slab.baseTax + (annualIncome - slab.min) * slab.rate;
}
