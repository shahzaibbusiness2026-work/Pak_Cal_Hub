import React from 'react';
import { authorSchema, canonicalUrl } from '../../lib/site';
import { getCategoryById } from '../../lib/data/categories-meta';
import Breadcrumb from '../ui/Breadcrumb';
import DataSource from '../ui/DataSource';
import FAQSection, { type FAQItem } from '../ui/FAQSection';
import ToolList from '../ui/ToolList';
import DynamicCalculator from './DynamicCalculator';

interface ProvinceSalaryPageProps {
  path: string;
  province: 'punjab' | 'sindh';
  title: string;
  intro: string;
  about: string;
  faqs: FAQItem[];
}

/** The BPS calculator opened on one province, with that province's allowance rules. */
export default function ProvinceSalaryPage({ path, province, title, intro, about, faqs }: ProvinceSalaryPageProps) {
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: title, url: canonicalUrl(path), applicationCategory: 'FinanceApplication', operatingSystem: 'All', offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' }, author: authorSchema() },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  ];
  const related = (getCategoryById('salary')?.tools ?? []).slice(0, 6);
  return (
    <div className="wrap py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb items={[{ label: 'Salary and pension', href: '/salary' }, { label: title, href: path }]} />
      <header className="mb-8 mt-5 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">{title}</h1>
        <p className="print-hide mt-3 text-lg text-slate-700 dark:text-slate-300">{intro}</p>
      </header>
      <DynamicCalculator slug="bps-salary-calculator" preset={{ government: province }} />
      <div className="print-hide mt-14 max-w-3xl space-y-12">
        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Allowances to check</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300">{about}</p>
        </section>
        <FAQSection faqs={faqs} />
        <DataSource toolId="bps-salary-calculator" />
      </div>
      <section className="print-hide mt-14">
        <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">Related calculators</h2>
        <ToolList tools={related} headingLevel="h3" />
      </section>
    </div>
  );
}
