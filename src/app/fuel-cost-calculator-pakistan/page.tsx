import { canonicalUrl, pageMetadata } from '../../lib/site';
import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { unstable_cache } from 'next/cache';
import { fetchLiveFuel } from '../../lib/sync/live/fuelLive';
import { LIVE_RATES_FALLBACKS } from '../../lib/sync/live/liveRatesPayload';
import DynamicCalculator from '../../components/calculators/DynamicCalculator';
import DataSource from '../../components/ui/DataSource';
import ShareButtons from '../../components/ui/ShareButtons';
import FAQSection from '../../components/ui/FAQSection';
import { BookOpen, ChevronRight, Home, Fuel } from 'lucide-react';

export const metadata: Metadata = {
  ...pageMetadata(
    '/fuel-cost-calculator-pakistan',
    'Pakistan Fuel Cost Calculator 2026 | Petrol & Diesel Trip Cost',
    'Calculate car and bike trip fuel expense, distance cost per kilometer, and daily/monthly commute budgets in Pakistan using the latest petrol and diesel prices.'
  ),
  keywords: [
    'Fuel Cost Calculator Pakistan',
    'Petrol Cost Calculator Pakistan',
    'Diesel Cost Calculator Pakistan',
    'Lahore to Islamabad Fuel Cost',
    'Car Fuel Average Calculator',
  ],
};

export const revalidate = 1800; // fuel prices are revised daily

const getFuelPrices = unstable_cache(() => fetchLiveFuel(), ['fuel-page-prices'], { revalidate: 1800 });

const TRIPS = [
  { route: 'Lahore ➔ Islamabad (M-2)', km: 380 },
  { route: 'Islamabad ➔ Peshawar (M-1)', km: 155 },
  { route: 'Karachi ➔ Hyderabad (M-9)', km: 160 },
  { route: 'Lahore ➔ Multan (M-3)', km: 340 },
];
const TRIP_KM_PER_LITRE = 14;

/** Latest prices, or the dated saved reference when the feed is unavailable. */
async function loadPrices(): Promise<{ petrol: number; diesel: number; date: string }> {
  try {
    const live = await getFuelPrices();
    return { petrol: live.petrol, diesel: live.diesel, date: live.effectiveDate };
  } catch {
    return { petrol: LIVE_RATES_FALLBACKS.petrol, diesel: LIVE_RATES_FALLBACKS.diesel, date: '2026-11-05' };
  }
}

const rs = (value: number) => `Rs. ${Math.round(value).toLocaleString('en-US')}`;

function buildFaqs(petrol: string, diesel: string, date: string, petrolPrice: number) {
  return [
    {
      question: 'What is the petrol and diesel price used on this page?',
      answer: `Petrol is ${petrol} per litre and high-speed diesel is ${diesel} per litre, effective ${date}. Prices change often, so check the pump price before you travel.`,
    },
    {
      question: 'How do I calculate fuel cost for a road trip in Pakistan?',
      answer: `Divide the trip distance in km by your vehicle’s fuel average (km/litre) to get the litres needed. Then multiply by the fuel price per litre, for example ${petrol}.`,
    },
    {
      question: 'How much fuel does a 1000cc car consume between Lahore and Islamabad?',
      answer: `For a 380 km motorway drive (M-2) at 15 km/litre, a 1000cc car uses about 25.33 litres of petrol. That costs about ${rs((380 / 15) * petrolPrice)} each way at ${petrol} per litre.`,
    },
  ];
}

export default async function FuelCostCalculatorPakistanPage() {
  const prices = await loadPrices();
  const petrol = `Rs. ${prices.petrol.toFixed(2)}`;
  const diesel = `Rs. ${prices.diesel.toFixed(2)}`;
  const priceDate = new Date(`${prices.date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const faqs = buildFaqs(petrol, diesel, priceDate, prices.petrol);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Pakistan Fuel Cost Calculator',
    url: canonicalUrl('/fuel-cost-calculator-pakistan'),
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
    dateModified: '2026-08-28',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-emerald-800 flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/vehicles" className="hover:text-emerald-800">
            Vehicles & Transport
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900 font-semibold dark:text-white">
            Fuel Cost Calculator
          </span>
        </nav>

        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-300 flex items-center gap-1">
              <Fuel className="h-3.5 w-3.5" />
              Prices effective {priceDate}
            </span>
            <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-mono">
              Petrol: {petrol} • Diesel: {diesel}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Pakistan Fuel Cost &amp; Trip Expense Calculator
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            Calculate your journey fuel expense, running cost per kilometer, and daily commute budget based on distance, your vehicle&apos;s mileage, and latest official fuel rates.
          </p>
        </div>

        <DynamicCalculator slug="fuel-cost-calculator" initialRates={{ fuelPricePerLiter: prices.petrol }} />

        <DataSource toolId="fuel-cost-calculator" />

        <ShareButtons title="Pakistan Fuel Cost & Trip Expense Calculator" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pt-4">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Intercity Road Trip Distances &amp; Fuel Estimates (At {petrol}/Litre)
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                  <thead className="border-b border-slate-100 bg-slate-50 text-[11px] font-bold uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/40">
                    <tr>
                      <th className="py-2.5 px-3">Route (Motorway / Highway)</th>
                      <th className="py-2.5 px-3">Distance</th>
                      <th className="py-2.5 px-3">Car Fuel (14 km/L)</th>
                      <th className="py-2.5 px-3">Estimated Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {TRIPS.map((trip) => (
                      <tr key={trip.route}>
                        <td className="py-2 px-3 font-semibold">{trip.route}</td>
                        <td className="py-2 px-3">{trip.km} km</td>
                        <td className="py-2 px-3 font-mono">{(trip.km / TRIP_KM_PER_LITRE).toFixed(1)} Litres</td>
                        <td className="py-2 px-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          {rs((trip.km / TRIP_KM_PER_LITRE) * prices.petrol)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <FAQSection faqs={faqs} />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Related Vehicle Tools</h3>
              <div className="space-y-2">
                <Link href="/vehicles/token-tax-calculator" className="block p-2.5 rounded-xl border border-slate-100 hover:border-emerald-600/40 hover:bg-slate-50 text-xs font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                  Motor Vehicle Token Tax Calculator
                </Link>
                <Link href="/loans/loan-emi-calculator" className="block p-2.5 rounded-xl border border-slate-100 hover:border-emerald-600/40 hover:bg-slate-50 text-xs font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                  Auto Financing EMI Calculator
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
