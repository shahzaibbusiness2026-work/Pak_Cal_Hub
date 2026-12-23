import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

/** Native disclosure rows, so the answers are in the page source and work without JavaScript. */
export default function FAQSection({ faqs, title = 'Common questions' }: { faqs: FAQItem[]; title?: string }) {
  if (!faqs || faqs.length === 0) return null;
  return (
    <section>
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      <div className="mt-3 border-t border-slate-200 dark:border-slate-800">
        {faqs.map((faq, idx) => (
          <details key={faq.question} open={idx === 0} className="group border-b border-slate-200 dark:border-slate-800">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{faq.question}</h3>
              <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="max-w-[68ch] pb-4 text-slate-700 dark:text-slate-300">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
