import React from 'react';
import Link from 'next/link';
import commutationTable from '../../data/pension/commutation-table.json';
import { LIFELINE_SLABS, PROTECTED_SLABS, UNPROTECTED_SLABS } from '../../lib/data/electricity-data';
import { SALARIED_TAX_SLABS } from '../../lib/data/tax-slabs-data';
import { computeSalariedTax } from '../../lib/calculators/take-home';

const rs = (value: number, decimals = 0) => `Rs. ${value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

function Table({ title, head, rows, note }: { title: string; head: string[]; rows: React.ReactNode[][]; note?: string }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label={title}>
        <table className="data-table">
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {note && <p className="mt-3 text-[15px] text-slate-600 dark:text-slate-400">{note}</p>}
    </section>
  );
}

const TRIPS = [
  { route: 'Lahore to Islamabad (M-2)', km: 380 },
  { route: 'Lahore to Multan (M-3)', km: 340 },
  { route: 'Karachi to Hyderabad (M-9)', km: 160 },
  { route: 'Islamabad to Peshawar (M-1)', km: 155 },
];
const TRIP_KM_PER_LITRE = 14;

const range = (min: number, max: number) => (max === Infinity ? `Above ${min - 1}` : `${min} to ${max}`);

/** Reference tables for the tools people look up most. All figures come from the data the calculators use. */
export default function ToolGuide({ toolId, fuel }: { toolId: string; fuel?: { petrol: number; diesel: number; date: string } }) {
  switch (toolId) {
    case 'income-tax-calculator':
      return (
        <>
          <Table
            title="Salary tax slabs for 2026-27"
            head={['Yearly income', 'Tax']}
            rows={SALARIED_TAX_SLABS.map((slab) => [
              slab.max === Infinity ? `Above ${rs(slab.min)}` : slab.min === 0 ? `Up to ${rs(slab.max)}` : `${rs(slab.min)} to ${rs(slab.max)}`,
              slab.rate === 0 ? 'No tax' : `${slab.baseTax ? `${rs(slab.baseTax)} + ` : ''}${Math.round(slab.rate * 100)}% of the amount above ${rs(slab.min)}`,
            ])}
          />
          <Table
            title="Monthly tax on common salaries"
            head={['Monthly salary', 'Tax per month', 'Take home']}
            rows={[50000, 75000, 100000, 150000, 200000, 300000, 500000].map((salary) => {
              const tax = computeSalariedTax(salary * 12) / 12;
              return [rs(salary), rs(tax), rs(salary - tax)];
            })}
          />
        </>
      );
    case 'electricity-bill-calculator':
      return (
        <Table
          title="Unit rates for homes in 2026"
          head={['Units a month', 'Protected', 'Unprotected']}
          rows={[
            ...LIFELINE_SLABS.map((s) => [`${range(s.min, s.max)} (lifeline)`, rs(s.rate, 2), 'Not applicable']),
            ...UNPROTECTED_SLABS.map((s) => {
              const match = PROTECTED_SLABS.find((p) => p.min === s.min && p.max === s.max);
              return [range(s.min, s.max), match ? rs(match.rate, 2) : 'Not applicable', rs(s.rate, 2)];
            }),
          ]}
          note="NEPRA uniform tariff for 2026, in rupees per unit, before taxes, fixed charges and monthly adjustments."
        />
      );
    case 'pension-calculator':
      return (
        <Table
          title="Commutation factors by age"
          head={['Age next birthday', 'Factor']}
          rows={[50, 52, 55, 58, 60, 62, 65].map((age) => [age, commutationTable.find((row) => row.age === age)?.factor.toFixed(4) ?? 'Not listed'])}
          note="Use your age on the birthday after you retire."
        />
      );
    case 'fuel-cost-calculator':
      return fuel ? (
        <Table
          title="Petrol cost on popular routes"
          head={['Route', 'Distance', 'One way']}
          rows={TRIPS.map((trip) => [trip.route, `${trip.km} km`, rs((trip.km / TRIP_KM_PER_LITRE) * fuel.petrol)])}
          note={`Based on ${TRIP_KM_PER_LITRE} km per litre and petrol at ${rs(fuel.petrol, 2)}. Diesel is ${rs(fuel.diesel, 2)}. Prices effective ${new Date(`${fuel.date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}. Tolls are not included.`}
        />
      ) : null;
    case 'gold-price-calculator':
      return (
        <Table
          title="Tola to gram"
          head={['Tola', 'Grams', 'Masha', 'Ratti']}
          rows={[0.5, 1, 2, 5, 7.5, 10].map((tola) => [tola, (tola * 11.6638).toFixed(2), tola * 12, tola * 96])}
          note="7.5 tola of gold, about 87.48 grams, is the nisab for zakat on gold."
        />
      );
    case 'property-area-converter':
      return (
        <Table
          title="Marla to square feet chart"
          head={['Plot', 'At 272.25 sq ft', 'At 225 sq ft']}
          rows={[1, 2, 3, 4, 5, 7, 8, 10, 20].map((marla) => [
            marla === 20 ? '1 kanal (20 marla)' : `${marla} marla`,
            (marla * 272.25).toLocaleString('en-US'),
            (marla * 225).toLocaleString('en-US'),
          ])}
          note="Check which marla size your housing society uses before you compare prices."
        />
      );
    case 'bps-salary-calculator':
      return (
        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Provincial employees</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300">
            Provinces add their own allowances. Use the{' '}
            <Link href="/punjab-government-salary-calculator" className="text-link">Punjab salary calculator</Link> or the{' '}
            <Link href="/sindh-government-salary-calculator" className="text-link">Sindh salary calculator</Link>, or choose KPK or Balochistan in the form above.
          </p>
        </section>
      );
    default:
      return null;
  }
}
