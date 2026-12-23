import type { Metadata } from 'next';
import ProvinceSalaryPage from '../../components/calculators/ProvinceSalaryPage';
import { pageMetadata } from '../../lib/site';

const PATH = '/punjab-government-salary-calculator';

export const metadata: Metadata = {
  ...pageMetadata(PATH, 'Punjab Government Salary Calculator 2026-27', 'Calculate take-home pay for Punjab government employees, BPS 1 to 22, with special allowance, 7% ad hoc relief, house rent and deductions.'),
  keywords: ['punjab government salary calculator', 'punjab pay scale 2026', 'punjab special allowance 2026', 'teacher salary in punjab bps 14', 'punjab police salary bps 7'],
};

export default function PunjabSalaryPage() {
  return (
    <ProvinceSalaryPage
      path={PATH}
      province="punjab"
      title="Punjab Government Salary Calculator 2026-27"
      intro="Work out monthly pay for Punjab departments, schools, police and secretariat staff in BPS 1 to 22."
      about="Eligible Punjab employees may draw the Special Allowance 2021, which is 25% of initial basic pay under the 2017 scales, and the Special Allowance 2022, which is 15%. They do not apply to cadres that already have their own special allowance, so confirm yours with your accounts office."
      faqs={[
        { question: 'Which special allowances do Punjab employees get?', answer: 'The Special Allowance 2021 (25%) and Special Allowance 2022 (15%) are based on initial basic pay under the 2017 scales. Employees who already get a cadre allowance may not qualify.' },
        { question: 'Which Punjab cities get big city house rent?', answer: 'Lahore, Rawalpindi, Faisalabad, Multan and Gujranwala are treated as specified big cities. Other stations get the standard rate.' },
      ]}
    />
  );
}
