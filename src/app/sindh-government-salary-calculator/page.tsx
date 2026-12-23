import type { Metadata } from 'next';
import ProvinceSalaryPage from '../../components/calculators/ProvinceSalaryPage';
import { pageMetadata } from '../../lib/site';

const PATH = '/sindh-government-salary-calculator';

export const metadata: Metadata = {
  ...pageMetadata(PATH, 'Sindh Government Salary Calculator 2026-27', 'Calculate take-home pay for Sindh government employees, BPS 1 to 22, with ad hoc relief, Karachi and Hyderabad house rent and deductions.'),
  keywords: ['sindh government salary calculator', 'sindh pay scale 2026', 'sindh differential allowance', 'karachi government employee salary', 'jest and pst salary sindh'],
};

export default function SindhSalaryPage() {
  return (
    <ProvinceSalaryPage
      path={PATH}
      province="sindh"
      title="Sindh Government Salary Calculator 2026-27"
      intro="Work out monthly pay for Sindh secretariat, police, teachers and other staff in BPS 1 to 22."
      about="Some Sindh departments pay a Differential Allowance. It depends on your department and post, so enter it from your own pay slip under Match my pay slip."
      faqs={[
        { question: 'How is house rent worked out in Sindh?', answer: 'Staff posted in Karachi and Hyderabad get the big city rate. Other districts, such as Sukkur, Larkana and Mirpurkhas, get the standard rate.' },
        { question: 'Does everyone get the Differential Allowance?', answer: 'No. It is paid only in eligible departments. Check your pay slip or ask your accounts office before you include it.' },
      ]}
    />
  );
}
