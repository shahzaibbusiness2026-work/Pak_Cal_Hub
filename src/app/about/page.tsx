import type { Metadata } from 'next';
import { CONTACT_EMAIL, pageMetadata, SITE_AUTHOR } from '../../lib/site';
import Link from 'next/link';

export const metadata: Metadata = pageMetadata(
  '/about',
  'About Us',
  'Pak Calc Hub is a free calculator website built by Shah Zaib in Pakistan. See how the rates are sourced and checked, and how to report a mistake.'
);

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const { getSiteSettings } = await import('../../lib/cms/settings');
  const settingsRaw = await getSiteSettings();
  const customAbout = typeof settingsRaw.about_content === 'string' ? settingsRaw.about_content.trim() : '';
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold sm:text-5xl text-slate-900 dark:text-white">About Pak Calc Hub</h1>
      <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">
        Pak Calc Hub is built and run by <strong className="font-semibold text-slate-900 dark:text-white">{SITE_AUTHOR}</strong> in Pakistan. It is independent and is not a government website. Email <a className="text-link break-all" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      {customAbout ? (
        <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {customAbout.split(/\n\s*\n/).map((para, i) => (
            <p key={i} className="whitespace-pre-line">{para}</p>
          ))}
        </div>
      ) : (
      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <p>Pak Calc Hub is a free calculator hub built only for Pakistan. Government employees, students, car owners, freelancers and families were doing the same calculations by hand — BPS salary and pension, FBR income tax, electricity units, MDCAT aggregate, vehicle token tax — so we built each one against the official notification behind it and put the verified date on the tool.</p>
        <section><h2 className="text-2xl font-semibold text-slate-900 dark:text-white">How we work</h2><p className="mt-2">Every engine starts from a published source: a Finance Act slab table, a Finance Division pay notification, a NEPRA tariff schedule, an OGRA price notification or a PM&amp;DC formula. Each calculator is unit-tested with worked examples, and when a rate is uncertain we say so on the tool instead of guessing. Calculations run in your browser — your figures are never stored.</p></section>
        <section><h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Start with the most-used tools</h2><p className="mt-2">Try the <Link className="text-link" href="/salary/bps-salary-calculator">Government Salary Calculator</Link>, the <Link className="text-link" href="/tax/income-tax-calculator">FBR Income Tax Calculator</Link>, the <Link className="text-link" href="/electricity/electricity-bill-calculator">Electricity Bill Calculator</Link> and the <Link className="text-link" href="/education/mdcat-aggregate-calculator">MDCAT Aggregate Calculator</Link>.</p></section>
        <section><h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Corrections</h2><p className="mt-2">Rates change every budget. If a number here disagrees with an official notification, send us the notification through the <Link className="text-link" href="/contact">Contact page</Link> — corrections with a source are fixed first.</p></section>
      </div>
      )}
    </div>
  );
}
