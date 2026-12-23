import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_CALCULATORS, getCalculatorBySlug, getCategoryById } from '../../../lib/data/categories-meta';
import { formatVerifiedDate, getToolSource } from '../../../lib/data/tool-sources';
import { applyToolOverride, isToolDisabled, parseToolOverrides } from '../../../lib/cms/overrides';
import { getSiteSettings } from '../../../lib/cms/settings';
import { loadFuelPrices } from '../../../lib/fuel-prices';
import { authorSchema, canonicalUrl, pageMetadata, SITE_AUTHOR, SITE_NAME, SITE_URL } from '../../../lib/site';
import DynamicCalculator from '../../../components/calculators/DynamicCalculator';
import Breadcrumb from '../../../components/ui/Breadcrumb';
import DataSource from '../../../components/ui/DataSource';
import FAQSection from '../../../components/ui/FAQSection';
import ToolGuide from '../../../components/ui/ToolGuide';
import ToolList from '../../../components/ui/ToolList';

export const revalidate = 1800; // fuel prices and admin edits

interface CalculatorPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return ALL_CALCULATORS.map((calc) => ({ category: calc.category, slug: calc.slug }));
}

export async function generateMetadata({ params }: CalculatorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculatorBySlug(slug);
  if (!calculator) return { title: 'Calculator not found' };

  const override = parseToolOverrides(await getSiteSettings()).titles[calculator.id];
  const title = (override?.metaTitle?.trim() || calculator.metaTitle).replace(/\s*\|\s*Pak Calc Hub\s*$/, '');
  const description = override?.metaDescription?.trim() || calculator.metaDescription;
  return {
    ...pageMetadata(`/${calculator.category}/${calculator.slug}`, title, description),
    title: { absolute: `${title} | ${SITE_NAME}` },
    keywords: calculator.tags,
  };
}

export default async function CalculatorPage({ params }: CalculatorPageProps) {
  const { category: categorySlug, slug } = await params;
  const base = getCalculatorBySlug(slug);
  const category = getCategoryById(categorySlug);
  if (!base || !category || base.category !== category.id) notFound();

  const overrides = parseToolOverrides(await getSiteSettings());
  const calculator = applyToolOverride(base, overrides);
  const disabled = isToolDisabled(base.id, overrides);
  const path = `/${calculator.category}/${calculator.slug}`;
  const source = getToolSource(calculator.id);
  const fuel = calculator.id === 'fuel-cost-calculator' ? await loadFuelPrices() : undefined;
  const related = category.tools.filter((tool) => tool.id !== calculator.id && !isToolDisabled(tool.id, overrides)).slice(0, 6);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: calculator.title,
      description: calculator.description,
      url: canonicalUrl(path),
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
      author: authorSchema(),
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    },
    ...(calculator.faqs?.length
      ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: calculator.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
        }]
      : []),
  ];

  return (
    <div className="wrap py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb items={[{ label: category.name, href: `/${category.slug}` }, { label: calculator.title, href: path }]} />

      <header className="mb-8 mt-5 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">{calculator.title}</h1>
        <p className="print-hide mt-3 text-lg text-slate-700 dark:text-slate-300">{calculator.description}</p>
        {source && <p className="print-hide mt-2 text-[15px] text-slate-500 dark:text-slate-400">By <Link href="/about" className="underline underline-offset-2 hover:text-emerald-800 dark:hover:text-emerald-300">{SITE_AUTHOR}</Link>. Checked on {formatVerifiedDate(source.ratesVerifiedOn)}.</p>}
      </header>

      {disabled ? (
        <div className="card-surface p-6">
          <h2 className="text-xl font-semibold">This calculator is being updated</h2>
          <p className="mt-1 text-slate-600 dark:text-slate-300">We are adding the latest figures. Try a related calculator below for now.</p>
        </div>
      ) : (
        <DynamicCalculator slug={calculator.slug} preset={fuel ? { fuelPricePerLiter: fuel.petrol } : undefined} />
      )}

      <div className="print-hide mt-14 max-w-3xl space-y-12">
        {calculator.formulaExplainer && (
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">How it works</h2>
            <p className="mt-3 text-slate-700 dark:text-slate-300">{calculator.formulaExplainer}</p>
          </section>
        )}
        <ToolGuide toolId={calculator.id} fuel={fuel} />
        <FAQSection faqs={calculator.faqs ?? []} />
        <DataSource toolId={calculator.id} />
      </div>

      {related.length > 0 && (
        <section className="print-hide mt-14">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">Related calculators</h2>
          <ToolList tools={related} headingLevel="h3" />
        </section>
      )}
    </div>
  );
}
