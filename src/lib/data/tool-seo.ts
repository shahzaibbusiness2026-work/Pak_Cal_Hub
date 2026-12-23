/**
 * Search titles, descriptions, keywords and on-page help for every calculator.
 * `keywords` lists short terms first, then long-tail phrases. Titles leave out
 * the brand (the page adds it) and stay under about 48 characters.
 */
export interface ToolSeo {
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  how: string;
  faqs?: Array<{ question: string; answer: string }>;
}

const q = (question: string, answer: string) => ({ question, answer });

export const TOOL_SEO: Record<string, ToolSeo> = {
  // Salary and pension
  'bps-salary-calculator': {
    title: 'BPS Salary Calculator 2026-27',
    metaTitle: 'BPS Salary Calculator 2026-27 Pakistan',
    metaDescription: 'Work out your government take-home pay for BPS 1 to 22 with the 2026 pay scales, 7% ad hoc relief, house rent, conveyance, GP Fund and income tax.',
    keywords: ['bps salary calculator', 'pay scale 2026', 'government salary calculator', 'salary calculator for government employees', 'bps 17 salary in pakistan 2026', 'bps 16 salary with allowances', 'punjab government salary calculator'],
    how: 'Basic pay comes from the 2026 scale for your grade and stage. The calculator then adds house rent, conveyance, medical and ad hoc relief, and takes off GP Fund, benevolent fund, group insurance and income tax.',
    faqs: [
      q('What changed in government pay for 2026-27?', 'The Revised Basic Pay Scales 2026 took effect on 1 July 2026. They merge the 15% relief of 2022 and the 10% relief of 2025 into basic pay, add a new 7% ad hoc relief and raise conveyance allowance by 50%.'),
      q('How much GP Fund is deducted?', 'GP Fund is a fixed monthly amount for each grade, not a percentage. For 2026-27 the reference amount is Rs. 7,619 for BPS-17 and Rs. 17,605 for BPS-22. You can choose to pay in more.'),
      q('Who gets the higher house rent?', 'Employees posted in a specified big city get the big city rate. Other stations get the standard rate. If you live in government accommodation, house rent is zero and a 5% maintenance charge applies.'),
      q('Why is my pay slip different?', 'Frozen allowances depend on your own service record. Open "Match my pay slip" and enter the amounts printed on your slip for a closer result.'),
    ],
  },
  'basic-pay-calculator': {
    title: 'Basic Pay Calculator 2026',
    metaTitle: 'Basic Pay Calculator: BPS Stage and Increment',
    metaDescription: 'Find your running basic pay from your BPS grade and number of annual increments under the Revised Basic Pay Scales 2026.',
    keywords: ['basic pay calculator', 'annual increment calculator', 'running basic pay', 'bps increment chart 2026', 'basic pay scale stage calculator'],
    how: 'Running basic pay is the minimum of your scale plus one annual increment for every stage you have completed.',
  },
  'pension-calculator': {
    title: 'Pension Calculator Pakistan 2026-27',
    metaTitle: 'Pension Calculator Pakistan 2026-27',
    metaDescription: 'Estimate your monthly pension and commutation lump sum from last basic pay, years of service and retirement age. Official factor table included.',
    keywords: ['pension calculator', 'pension calculator pakistan', 'commutation calculator', 'gratuity calculator pakistan', 'pension calculator punjab government', 'how to calculate pension of government employee in pakistan'],
    how: 'Gross pension is last basic pay × years of service × 7 ÷ 300, with service counted up to 30 years. You can commute up to 35% as a lump sum, using the factor for your age next birthday.',
    faqs: [
      q('What is the pension formula in Pakistan?', 'Gross pension = last basic pay × qualifying service × 7 ÷ 300. Thirty years or more of service gives 70% of last basic pay.'),
      q('How is commutation calculated?', 'Commuted pension × 12 × the age factor. At age 60 next birthday the factor is 12.3719, and at 55 it is 15.1478.'),
      q('Does this cover new employees?', 'Yes. Choose the contributory scheme to project the fund for federal civil employees who joined under it.'),
    ],
  },
  'family-pension-calculator': {
    title: 'Family Pension Calculator',
    metaTitle: 'Family Pension Calculator Pakistan',
    metaDescription: 'Estimate the monthly family pension for a widow or eligible heir from the pension of a serving or retired government employee.',
    keywords: ['family pension calculator', 'widow pension calculator', 'family pension rules in pakistan', 'family pension after death of government employee'],
    how: 'Family pension is taken as a share of the pension the employee was drawing or had earned. Who qualifies, and for how long, depends on the rules of the federal or provincial government.',
  },
  'leave-encashment-calculator': {
    title: 'Leave Encashment Calculator',
    metaTitle: 'Leave Encashment and LPR Calculator Pakistan',
    metaDescription: 'Calculate leave encashment in place of LPR for up to 365 days from your last pay, with the daily rate and total shown.',
    keywords: ['leave encashment calculator', 'lpr calculator', 'encashment of lpr', 'leave encashment calculator for government employees pakistan'],
    how: 'Daily pay is your monthly pay divided by 30. The calculator multiplies it by the leave days you surrender, up to 365.',
  },
  'promotion-pay-calculator': {
    title: 'Promotion Pay Fixation Calculator',
    metaTitle: 'Pay Fixation on Promotion Calculator 2026',
    metaDescription: 'See your new basic pay after promotion to a higher BPS grade, the stage you will be fixed at and your monthly gain.',
    keywords: ['pay fixation calculator', 'promotion pay calculator', 'pay fixation on promotion', 'pay fixation on promotion from bps 16 to 17'],
    how: 'The calculator finds the stage in the higher scale that sits next above your present pay and adds the promotion increment where it applies.',
  },
  'gp-fund-calculator': {
    title: 'GP Fund Calculator',
    metaTitle: 'GP Fund Calculator Pakistan: Profit and Balance',
    metaDescription: 'Project your GP Fund balance and yearly profit from your opening balance, monthly subscription and the notified rate.',
    keywords: ['gp fund calculator', 'gp fund interest rate', 'gpf calculator pakistan', 'gp fund balance and profit calculator'],
    how: 'Your subscription is added each month and profit is worked out at the yearly rate. Leave the rate on Auto to use the notified one for the year you choose.',
  },
  'increment-arrears-calculator': {
    title: 'Salary Arrears Calculator',
    metaTitle: 'Salary Arrears and Increment Calculator',
    metaDescription: 'Calculate the arrears you are owed for a late increment, pay revision or promotion, month by month.',
    keywords: ['arrears calculator', 'salary arrears calculator', 'annual increment arrears', 'how to calculate salary arrears of government employees'],
    how: 'The calculator takes the monthly difference between the pay you should have received and the pay you got, and multiplies it by the months owed.',
  },
  'salary-slip-generator': {
    title: 'Salary Slip Generator',
    metaTitle: 'Salary Slip Generator Pakistan: Free and Printable',
    metaDescription: 'Create a clean salary slip with earnings, allowances and deductions, then print it or save it as a PDF. Free, with no sign-up.',
    keywords: ['salary slip', 'salary slip generator', 'pay slip maker', 'salary slip format pakistan', 'free salary slip generator online pakistan'],
    how: 'Enter the employee, employer, earnings and deductions. The slip totals them for you. It is a template for employers and is not an official government pay slip.',
  },
  // Tax
  'income-tax-calculator': {
    title: 'Income Tax Calculator Pakistan 2026-27',
    metaTitle: 'Income Tax Calculator Pakistan 2026-27',
    metaDescription: 'Enter your salary to see monthly and yearly income tax and take-home pay under the 2026-27 FBR slabs. Compare with 2025-26 and 2024-25.',
    keywords: ['income tax calculator', 'salary tax calculator', 'income tax calculator pakistan', 'tax calculator pakistan 2026-27', 'salary tax slabs 2026-27', 'fbr income tax calculator for salaried person'],
    how: 'Yearly income is placed in its FBR slab. You pay the fixed amount for that slab plus the slab rate on the part above its starting point. Divide by 12 for the monthly deduction.',
    faqs: [
      q('How much salary is tax free in Pakistan?', 'Income up to Rs. 600,000 a year, which is Rs. 50,000 a month, is not taxed in 2026-27.'),
      q('What changed in the 2026-27 slabs?', 'Rates fell for salaried income between Rs. 2.2 million and Rs. 7 million, two slabs were added, and the 35% rate now starts at Rs. 7 million. The surcharge on salary income was removed.'),
      q('Who counts as salaried?', 'You use the salaried slabs when salary makes up more than 75% of your taxable income. Otherwise the non-salaried slabs apply.'),
      q('How much tax is due on Rs. 100,000 a month?', 'Yearly income is Rs. 1.2 million, so the tax is 1% of the amount above Rs. 600,000. That is Rs. 6,000 a year, or Rs. 500 a month.'),
    ],
  },
  'freelancer-tax-calculator': {
    title: 'Freelancer Tax Calculator Pakistan',
    metaTitle: 'Freelancer Tax Calculator Pakistan 2026-27',
    metaDescription: 'Compare tax on freelance and IT export income: 0.25% if you are registered with PSEB, or 1% if you are not.',
    keywords: ['freelancer tax', 'freelancer tax calculator pakistan', 'tax on freelancing in pakistan', 'pseb registration tax benefit', '0.25 tax on it exports pakistan'],
    how: 'Export income received through a bank is taxed on the full receipt at 0.25% for PSEB-registered exporters and 1% for others, as a final tax under section 154A.',
    faqs: [
      q('What is the tax rate for freelancers in Pakistan?', 'It is 0.25% of export receipts if you are registered with the Pakistan Software Export Board, and 1% if you are not.'),
      q('How long does the 0.25% rate last?', 'The Finance Act 2026 extended it to tax year 2029.'),
    ],
  },
  'property-tax-calculator': {
    title: 'Property Tax Calculator: 236C and 236K',
    metaTitle: 'Property Tax Calculator Pakistan: 236C and 236K',
    metaDescription: 'Calculate advance tax on buying or selling property in 2026-27: 1.25% for filer buyers and 2.75% for filer sellers, plus non-filer rates.',
    keywords: ['property tax calculator', 'property tax calculator pakistan', '236k tax', '236c tax', 'tax on sale of property in pakistan 2026', 'filer and non filer property tax rate'],
    how: 'The tax is a percentage of the property value. Buyers pay it under section 236K and sellers under section 236C, with higher rates for people not on the Active Taxpayers List.',
    faqs: [
      q('What tax does a buyer pay in 2026-27?', 'A filer pays 1.25% of the value under section 236K. Non-filers pay more, and their rate rises with the value of the property.'),
      q('What tax does a seller pay?', 'A filer pays 2.75% under section 236C. Capital gains tax is separate and is not included here.'),
    ],
  },
  'pta-mobile-tax-calculator': {
    title: 'PTA Tax Calculator 2026-27',
    metaTitle: 'PTA Tax Calculator 2026-27: CNIC and Passport',
    metaDescription: 'Estimate PTA tax on any phone from its value in dollars. Compare CNIC and passport, filer and non-filer, using the 2026-27 duty table.',
    keywords: ['pta tax', 'pta tax calculator', 'pta mobile tax calculator', 'pta tax calculator 2026-27', 'iphone pta tax calculator', 'pta tax on passport vs cnic', 'pta tax calculator by phone value'],
    how: 'The estimate adds regulatory duty and the handset levy for the phone\u2019s value band, plus sales tax of 18% up to US$500 or 25% above it. Registering on a CNIC also adds income tax.',
    faqs: [
      q('Is this the exact amount I will pay?', 'No. FBR sets the value for each model and the exchange rate on the day, and some CNIC registrations carry extra customs duty. Use the DIRBS website to see the final amount for your IMEI.'),
      q('Is PTA tax lower on a passport?', 'Yes. Income tax is charged only on the CNIC route. Above US$500 that saves a filer Rs. 11,500 and a non-filer Rs. 23,000. You must register within 60 days of arriving.'),
      q('Why does the tax jump above US$500?', 'Sales tax rises from 18% to 25% on the whole value, and the fixed duty and levy also go up.'),
    ],
  },
  // Electricity
  'electricity-bill-calculator': {
    title: 'Electricity Bill Calculator Pakistan 2026',
    metaTitle: 'Electricity Bill Calculator Pakistan 2026',
    metaDescription: 'Enter your units to estimate your bijli bill for LESCO, IESCO, MEPCO, FESCO or K-Electric, with slab rate, fixed charges, duty and GST.',
    keywords: ['electricity bill calculator', 'bijli bill calculator', 'lesco bill calculator', 'electricity unit price in pakistan 2026', 'mepco bill calculator by units', 'k electric bill calculator'],
    how: 'Unprotected homes pay one rate on every unit, set by the slab the month falls in. The calculator adds fixed charges per kW of sanctioned load, the financing surcharge, electricity duty and 18% GST.',
    faqs: [
      q('Why does the bill jump after 200 units?', 'A protected home uses 200 units or fewer for six months in a row and pays a much lower rate. One month above 200 moves the whole bill to the unprotected rate.'),
      q('Is the rate the same for LESCO, MEPCO and K-Electric?', 'Yes. NEPRA\u2019s uniform tariff sets the same home rates for every distribution company. Monthly adjustments can differ.'),
      q('What are FPA and QTA on my bill?', 'They are fuel and quarterly adjustments that change through the year. Copy the per-unit figures from your bill to include them.'),
    ],
  },
  'solar-system-calculator': {
    title: 'Solar Calculator Pakistan',
    metaTitle: 'Solar Calculator Pakistan: Size, Cost, Payback',
    metaDescription: 'Work out the solar system size, number of panels, cost and payback for your home from your monthly units, with 2026 net billing.',
    keywords: ['solar calculator', 'solar calculator pakistan', 'solar panel calculator', 'net billing calculator pakistan', 'how many solar panels for 500 units', '5kw solar system payback pakistan'],
    how: 'The calculator sizes the system from your monthly units and typical sunlight, then compares the bill you save with the price of the system.',
  },
  'appliance-electricity-cost-calculator': {
    title: 'Appliance Electricity Cost Calculator',
    metaTitle: 'AC and Appliance Electricity Cost Calculator',
    metaDescription: 'See how many units an inverter AC, fridge, heater or water pump uses each month and what it adds to your bill.',
    keywords: ['electricity consumption calculator', 'ac electricity cost', 'ac units per hour', '1.5 ton inverter ac electricity consumption per month pakistan'],
    how: 'Units are watts × hours ÷ 1,000. The calculator multiplies the monthly units by your rate per unit.',
  },
  'duplicate-electricity-bill-checker': {
    title: 'Duplicate Electricity Bill Check',
    metaTitle: 'Duplicate Bill Check: LESCO, MEPCO, FESCO, IESCO',
    metaDescription: 'Check your reference number format and go straight to the official page to view or download your duplicate electricity bill.',
    keywords: ['duplicate bill', 'electricity bill check', 'lesco duplicate bill', 'mepco duplicate bill', 'check electricity bill online by reference number'],
    how: 'Choose your company and enter the reference number from an old bill. This page checks the number of digits and links you to the official bill website. It does not collect your bill.',
  },
  'tenant-bill-splitter': {
    title: 'Sub-Meter Bill Splitter',
    metaTitle: 'Sub-Meter Electricity Bill Calculator',
    metaDescription: 'Split one electricity bill fairly between tenants or portions using sub-meter readings, including shared units.',
    keywords: ['sub meter bill calculator', 'sub meter calculator', 'split electricity bill between tenants', 'how to divide electricity bill between two portions'],
    how: 'The bill total is divided by its units to get an average rate. Each portion pays for its own units plus an equal share of common units.',
  },
  // Property
  'property-area-converter': {
    title: 'Marla to Square Feet Converter',
    metaTitle: 'Marla to Square Feet Calculator: Kanal, Acre',
    metaDescription: 'Convert marla to square feet, kanal, acre, square yards and square metres, using 272.25 or 225 sq ft per marla.',
    keywords: ['marla to square feet', 'marla calculator', 'kanal to marla', '5 marla in square feet', '10 marla in square feet', '1 kanal in square feet', '1 marla kitne square feet'],
    how: 'Choose the marla size used in your area first. Revenue records use 272.25 square feet, and many housing societies use 225 or 250.',
    faqs: [
      q('How many square feet are in 1 marla?', 'The revenue record marla is 272.25 square feet. LDA and many housing societies use 225 square feet.'),
      q('How many square feet is a 5 marla plot?', '1,361.25 square feet at 272.25 per marla, or 1,125 square feet at 225 per marla.'),
      q('How many marlas are in a kanal?', 'There are 20 marlas in 1 kanal, and 8 kanals in 1 acre.'),
    ],
  },
  'construction-cost-calculator': {
    title: 'House Construction Cost Calculator',
    metaTitle: 'House Construction Cost Calculator Pakistan',
    metaDescription: 'Estimate grey structure and finishing cost for a 3, 5, 7 or 10 marla house from covered area and quality level.',
    keywords: ['construction cost calculator', 'house construction cost', 'construction cost calculator pakistan', '5 marla house construction cost in pakistan', '10 marla grey structure cost'],
    how: 'The estimate multiplies covered area by material quantities, labour and finishing rates for the quality you choose. Rates are editable planning figures, so get local quotes before you build.',
  },
  'cement-calculator': {
    title: 'Cement Calculator',
    metaTitle: 'Cement Calculator Pakistan: Bags and Cost',
    metaDescription: 'Find how many cement bags your house, slab or wall needs and what they will cost at today\u2019s bag price.',
    keywords: ['cement calculator', 'cement bags calculator', 'how many cement bags for 5 marla house', 'cement required per square foot'],
    how: 'Bags are covered area × a typical use per square foot. Enter your local price per bag for the cost.',
  },
  'bricks-calculator': {
    title: 'Bricks Calculator',
    metaTitle: 'Bricks Calculator Pakistan: Quantity and Cost',
    metaDescription: 'Calculate how many bricks you need for a house or wall, with wastage and total cost.',
    keywords: ['bricks calculator', 'brick calculator', 'how many bricks for 5 marla house', 'bricks required per square foot'],
    how: 'The calculator uses a typical number of bricks per square foot and multiplies it by your area and the price per thousand.',
  },
  'steel-rebar-calculator': {
    title: 'Steel (Sarya) Calculator',
    metaTitle: 'Steel Calculator Pakistan: Sarya Weight and Cost',
    metaDescription: 'Estimate the steel your house or slab needs in kilograms and tons, with the cost at your local sarya rate.',
    keywords: ['steel calculator', 'sarya calculator', 'steel weight calculator', 'steel required for 5 marla house', 'sarya rate per kg calculator'],
    how: 'Steel is covered area × a typical weight per square foot. Your structural drawings give the final quantity.',
  },
  'tiles-calculator': {
    title: 'Tiles Calculator',
    metaTitle: 'Tiles Calculator: Floor Tiles and Boxes Needed',
    metaDescription: 'Work out how many tiles and boxes a room needs from its length, width and tile size, with cutting wastage.',
    keywords: ['tiles calculator', 'floor tiles calculator', 'how many tiles do i need', 'tiles required for 12x14 room'],
    how: 'Room area is divided by the area of one tile, then a wastage allowance is added for cuts and breakage.',
  },
  'property-transfer-cost-calculator': {
    title: 'Property Transfer Fee Calculator Punjab',
    metaTitle: 'Property Transfer Fee Calculator Punjab 2026',
    metaDescription: 'Add up stamp duty, registration fee and FBR advance tax for a property transfer in Punjab, for buyer and seller.',
    keywords: ['property transfer fee', 'stamp duty calculator', 'registry fee in punjab 2026', 'property transfer fee in punjab 2026', 'plot transfer fee calculator'],
    how: 'The calculator applies Punjab stamp duty and deed fee to the property value and adds the FBR advance tax for your filer status.',
  },
  // Education
  'mdcat-aggregate-calculator': {
    title: 'MDCAT Aggregate Calculator 2026',
    metaTitle: 'MDCAT Aggregate Calculator 2026: MBBS and BDS',
    metaDescription: 'Calculate your MBBS or BDS aggregate with the PM&DC formula: 50% MDCAT, 40% FSc and 10% Matric. See each part of your score.',
    keywords: ['mdcat aggregate calculator', 'aggregate calculator', 'mbbs aggregate calculator', 'mdcat aggregate calculator 2026', 'how to calculate aggregate for mbbs in pakistan', 'uhs aggregate calculator'],
    how: 'Each score is turned into a percentage and weighted: MDCAT counts for 50%, FSc for 40% and Matric for 10%.',
    faqs: [
      q('What is the MDCAT aggregate formula?', '(MDCAT ÷ 180 × 50) + (FSc ÷ 1,100 × 40) + (Matric ÷ 1,100 × 10). Change the totals if yours are different.'),
      q('What are the passing marks?', 'You need 55% in MDCAT for MBBS and 50% for BDS, plus at least 60% in FSc Pre-Medical.'),
      q('Does a pass mean I will get admission?', 'No. Seats go in merit order, so closing merit changes each year and by college.'),
    ],
  },
  'university-merit-calculator': {
    title: 'University Aggregate Calculator',
    metaTitle: 'Aggregate Calculator: NUST, UET, FAST, COMSATS',
    metaDescription: 'Calculate your admission aggregate for NUST, UET, FAST, GIKI, COMSATS, Punjab University and Karachi University.',
    keywords: ['aggregate calculator', 'merit calculator', 'ecat aggregate calculator', 'nust aggregate calculator', 'uet aggregate calculator 2026', 'fast aggregate calculator', 'comsats aggregate calculator'],
    how: 'Pick a university and the calculator applies its weighting for Matric, FSc and the entry test. Marks fields reset to the totals that university uses.',
    faqs: [
      q('How is the UET aggregate calculated?', 'UET counts the ECAT for 33% and your academic marks for 67%.'),
      q('How is the NUST aggregate calculated?', 'NUST counts the NET for 75%, FSc for 15% and Matric for 10%.'),
    ],
  },
  'gpa-calculator': {
    title: 'GPA and CGPA Calculator',
    metaTitle: 'CGPA Calculator: GPA and CGPA to Percentage',
    metaDescription: 'Add your courses and grades to get your semester GPA on the 4.00 scale, with the matching percentage.',
    keywords: ['cgpa calculator', 'gpa calculator', 'cgpa to percentage', 'gpa calculator pakistan', 'cgpa to percentage calculator', 'how to calculate gpa in university pakistan'],
    how: 'Grade points × credit hours are added for every course and divided by total credit hours. Universities use different percentage tables, so treat the percentage as a guide.',
    faqs: [
      q('How do I calculate GPA?', 'Multiply each course\u2019s grade points by its credit hours, add the results, then divide by your total credit hours.'),
      q('How do I use this for CGPA?', 'Enter the courses from all your semesters, or add one row per semester with its credit hours and its GPA as the grade.'),
    ],
  },
  'percentage-calculator': {
    title: 'Percentage Calculator',
    metaTitle: 'Percentage Calculator: Marks and Percent Change',
    metaDescription: 'Turn marks into a percentage, find a percent of any number, or work out a percentage increase or decrease.',
    keywords: ['percentage calculator', 'marks percentage calculator', 'percentage calculator for marks', 'how to calculate percentage of marks', 'matric marks percentage out of 1100'],
    how: 'Marks percentage is obtained marks ÷ total marks × 100. Switch the mode for the other three calculations.',
  },
  // Loans
  'loan-emi-calculator': {
    title: 'Loan Calculator Pakistan',
    metaTitle: 'Loan Calculator Pakistan: Car and Home EMI',
    metaDescription: 'Calculate the monthly instalment, total mark-up and year-by-year balance for a car, home or personal loan.',
    keywords: ['loan calculator', 'emi calculator', 'car loan calculator pakistan', 'home loan calculator pakistan', 'car financing calculator pakistan monthly instalment'],
    how: 'The instalment uses the reducing-balance formula, so each payment covers the month\u2019s mark-up first and the rest lowers the loan.',
  },
  'loan-affordability-calculator': {
    title: 'Loan Eligibility Calculator',
    metaTitle: 'Loan Eligibility Calculator Pakistan',
    metaDescription: 'See how much you could borrow from your income and current instalments, using the usual debt burden limits.',
    keywords: ['loan eligibility calculator', 'how much loan can i get', 'debt burden ratio calculator', 'loan eligibility calculator pakistan salary based'],
    how: 'Banks limit total instalments to a share of income. The calculator takes away what you already pay and turns the rest into a loan amount.',
  },
  // Islamic
  'zakat-calculator': {
    title: 'Zakat Calculator Pakistan',
    metaTitle: 'Zakat Calculator Pakistan 2027: Gold and Cash',
    metaDescription: 'Calculate zakat on gold, silver, cash, savings and business stock. Checks your wealth against nisab and works out 2.5%.',
    keywords: ['zakat calculator', 'zakat calculator pakistan', 'zakat on gold', 'nisab for zakat 2027', 'zakat calculator on gold and cash', 'how to calculate zakat on gold in pakistan'],
    how: 'The calculator adds your zakatable assets and takes off debts due now. If the total reaches nisab, zakat is 2.5% of it.',
    faqs: [
      q('What is the nisab for zakat?', 'Nisab is 7.5 tola of gold or 52.5 tola of silver. For cash or mixed wealth, most scholars in Pakistan use the silver value.'),
      q('How much zakat is due on gold?', '2.5% of its market value, once you have owned at least nisab for one lunar year. That is Rs. 2,500 on every Rs. 100,000.'),
      q('Do I pay zakat on my house or car?', 'Not on a home you live in or a car you use. Property bought to resell is treated as trade stock.'),
      q('Which gold price should I use?', 'Use the price on the day your zakat is due. Check the date shown under the price and type in today\u2019s local rate.'),
    ],
  },
  'islamic-inheritance-calculator': {
    title: 'Islamic Inheritance Calculator',
    metaTitle: 'Inheritance Calculator Pakistan: Wirasat Shares',
    metaDescription: 'Divide an estate among spouse, sons, daughters and parents under Islamic law, after debts and any will.',
    keywords: ['inheritance calculator', 'islamic inheritance calculator', 'wirasat calculator', 'property distribution in islam', 'inheritance shares of wife son and daughter in islam'],
    how: 'Funeral costs, debts and a will of up to one third come off first. Fixed shares follow, and the rest goes to children with a son receiving twice a daughter\u2019s share. Confirm complex cases with a scholar or lawyer.',
  },
  'hijri-date-converter': {
    title: 'Hijri Date Converter',
    metaTitle: 'Islamic Date Today and Hijri Date Converter',
    metaDescription: 'See today\u2019s Islamic date and convert any date between the Hijri and Gregorian calendars.',
    keywords: ['islamic date today', 'hijri date today', 'hijri date converter', 'islamic date today in pakistan', 'convert date of birth to islamic date'],
    how: 'The converter uses the tabular Islamic calendar. Pakistan follows moon sighting, so the official date can be a day different.',
  },
  // Business
  'profit-margin-calculator': {
    title: 'Profit Margin Calculator',
    metaTitle: 'Profit Margin Calculator: Margin and Markup',
    metaDescription: 'Work out profit, margin and markup from your cost and selling price, for one item or a full order.',
    keywords: ['profit calculator', 'profit margin calculator', 'markup calculator', 'profit percentage calculator', 'difference between margin and markup'],
    how: 'Margin is profit ÷ selling price. Markup is profit ÷ cost. The same profit always gives a higher markup than margin.',
  },
  'break-even-calculator': {
    title: 'Break-Even Calculator',
    metaTitle: 'Break-Even Calculator: Units and Sales Needed',
    metaDescription: 'Find how many units you must sell to cover your costs, and the sales needed to reach a target profit.',
    keywords: ['break even calculator', 'break even point calculator', 'break even point in units', 'how to calculate break even sales'],
    how: 'Break-even units are fixed costs ÷ (selling price − cost per unit).',
  },
  'freelancer-hourly-rate-calculator': {
    title: 'Freelance Hourly Rate Calculator',
    metaTitle: 'Freelance Hourly Rate Calculator in USD and PKR',
    metaDescription: 'Set an hourly rate that covers your income goal, platform fees, costs and unpaid hours, shown in dollars and rupees.',
    keywords: ['hourly rate calculator', 'freelance rate calculator', 'upwork hourly rate calculator', 'how much should i charge as a freelancer in pakistan'],
    how: 'Your yearly income goal plus costs and fees is divided by the hours you can bill in a year.',
  },
  // Vehicles
  'fuel-cost-calculator': {
    title: 'Fuel Cost Calculator Pakistan',
    metaTitle: 'Fuel Cost Calculator Pakistan: Petrol per Trip',
    metaDescription: 'Work out petrol or diesel cost for any trip from distance and fuel average, using the latest price per litre.',
    keywords: ['fuel calculator', 'fuel cost calculator', 'petrol calculator', 'car fuel average calculator', 'lahore to islamabad petrol cost', 'petrol cost per km calculator pakistan'],
    how: 'Litres needed are distance ÷ your fuel average. Multiply by the price per litre for the trip cost.',
  },
  'ev-charging-cost-calculator': {
    title: 'EV Charging Cost Calculator',
    metaTitle: 'EV Charging Cost Calculator Pakistan',
    metaDescription: 'Compare the monthly cost of charging an electric car or bike with petrol, at home or at a public charger.',
    keywords: ['ev charging cost', 'ev charging cost calculator', 'electric car charging cost in pakistan', 'electric bike charging cost per month'],
    how: 'Battery size and range give the units used per kilometre. The calculator multiplies them by your rate and compares the result with a petrol car.',
  },
  'car-depreciation-calculator': {
    title: 'Car Depreciation Calculator',
    metaTitle: 'Car Depreciation Calculator: Resale Value',
    metaDescription: 'Estimate what your car will be worth after a few years and how much value it loses each year.',
    keywords: ['car depreciation calculator', 'car resale value calculator', 'car value calculator pakistan', 'how much does a car depreciate per year in pakistan'],
    how: 'The calculator applies a yearly drop to the remaining value. Real prices depend on model, condition and demand.',
  },
  'token-tax-calculator': {
    title: 'Token Tax Calculator',
    metaTitle: 'Token Tax Calculator 2026-27: Punjab and Sindh',
    metaDescription: 'Estimate yearly car token tax by engine size, province and filer status, with vehicle transfer fees.',
    keywords: ['token tax', 'token tax calculator', 'token tax punjab', 'car token tax 2026', 'token tax for 1300cc car in punjab', 'token tax islamabad filer and non filer'],
    how: 'The amount depends on province, engine size or value, and whether you are a filer. Check the challan on your excise department\u2019s app before you pay.',
  },
  'driving-licence-fee-calculator': {
    title: 'Driving Licence Fee Calculator Punjab',
    metaTitle: 'Driving Licence Fee Punjab 2026 Calculator',
    metaDescription: 'Add up the Punjab driving licence fee for a learner permit, new licence or renewal, with test and courier charges.',
    keywords: ['driving licence fee', 'driving license fee punjab', 'learner licence fee', 'driving license renewal fee in punjab 2026'],
    how: 'The calculator adds the DLIMS fee for your licence type and years to the test and delivery charges.',
  },
  'vehicle-verification-checker': {
    title: 'Vehicle Verification Online',
    metaTitle: 'Vehicle Verification Online: MTMIS Punjab, Sindh',
    metaDescription: 'Find the official vehicle verification website or app for your province and see what to check before buying a car.',
    keywords: ['vehicle verification', 'mtmis', 'mtmis punjab', 'online vehicle verification punjab', 'check car owner by number plate pakistan'],
    how: 'Choose a province to get its official excise website and the details it asks for. Records are shown only on that official site.',
  },
  // Currency
  'pkr-currency-converter': {
    title: 'PKR Currency Converter',
    metaTitle: 'Currency Converter: USD, AED, SAR, GBP to PKR',
    metaDescription: 'Convert dollars, dirhams, riyals, pounds and euros to Pakistani rupees with a recent reference rate.',
    keywords: ['currency converter', 'usd to pkr', 'aed to pkr', 'sar to pkr', 'gbp to pkr', '100 dollars in pakistani rupees'],
    how: 'The converter uses a mid-market reference rate. Banks and exchange companies add their own margin, so you may get slightly less.',
  },
  'pakistan-iban-checker': {
    title: 'IBAN Checker Pakistan',
    metaTitle: 'IBAN Checker Pakistan: Check IBAN Number Online',
    metaDescription: 'Check whether a Pakistani IBAN has the right length, format and check digits. The check runs in your browser.',
    keywords: ['iban checker', 'iban checker pakistan', 'iban number check', 'iban validator', 'check iban number online pakistan bank name'],
    how: 'A Pakistani IBAN has 24 characters starting with PK. The checker tests the structure and the MOD-97 check digits. It cannot confirm that an account exists or who owns it.',
    faqs: [
      q('How long is a Pakistani IBAN?', '24 characters: PK, two check digits, a four-letter bank code and 16 characters for the account.'),
      q('Is it safe to enter my IBAN here?', 'The check runs in your browser and the number is not sent to this website.'),
    ],
  },
  'prize-bond-draw-checker': {
    title: 'Prize Bond Draw Schedule',
    metaTitle: 'Prize Bond Schedule: Draw Months and Prizes',
    metaDescription: 'See the draw months and first prize for every National Savings prize bond, from Rs. 100 to Rs. 40,000 premium.',
    keywords: ['prize bond', 'prize bond schedule', 'prize bond draw', '750 prize bond draw', 'prize bond schedule 2027', '1500 prize bond first prize amount'],
    how: 'Choose a denomination to see its draw months and prizes. Check winning numbers only on the official National Savings website.',
  },
  // Investment
  'compound-interest-calculator': {
    title: 'Investment Calculator Pakistan',
    metaTitle: 'Investment and Compound Interest Calculator',
    metaDescription: 'See how a lump sum and monthly savings could grow with compound returns in mutual funds, savings or stocks.',
    keywords: ['investment calculator', 'compound interest calculator', 'sip calculator', 'mutual fund calculator pakistan', 'monthly investment calculator pakistan'],
    how: 'Returns are added every month and earn returns of their own. The yearly rate is your assumption, and real returns go up and down.',
  },
  'inflation-calculator': {
    title: 'Inflation Calculator Pakistan',
    metaTitle: 'Inflation Calculator Pakistan: Value of Money',
    metaDescription: 'See what today\u2019s money will be worth in future years and how much more you will need to buy the same things.',
    keywords: ['inflation calculator', 'inflation calculator pakistan', 'value of money calculator', 'how much will 1 million rupees be worth in 5 years'],
    how: 'The amount is divided by (1 + inflation) for each year. Change the rate to test a better or worse case.',
  },
  // Date
  'age-calculator': {
    title: 'Age Calculator',
    metaTitle: 'Age Calculator: Exact Age by Date of Birth',
    metaDescription: 'Find your exact age in years, months and days from your date of birth, today or on any date.',
    keywords: ['age calculator', 'age calculator by date of birth', 'date of birth calculator', 'calculate age on a specific date', 'exact age in years months and days'],
    how: 'The calculator counts full years, then full months, then the days left between the two dates.',
  },
  'css-age-eligibility-calculator': {
    title: 'CSS Age Calculator',
    metaTitle: 'CSS Age Limit Calculator 2027 and Govt Jobs',
    metaDescription: 'Check whether you meet the age limit for the CSS exam or a federal government job, with age relaxation.',
    keywords: ['css age limit', 'css age calculator', 'css 2027 age limit', 'age relaxation in government jobs pakistan', 'fpsc age calculator'],
    how: 'Your age is counted on the cut-off date for the exam or job and compared with the limit, plus any relaxation you choose.',
  },
  // Data tools
  'gold-price-calculator': {
    title: 'Gold Price Calculator Pakistan',
    metaTitle: 'Gold Calculator Pakistan: 24K, 22K, 21K Tola',
    metaDescription: 'Calculate the price of gold by tola or gram for 24K, 22K, 21K and 18K, including the jeweller\u2019s making charges.',
    keywords: ['gold calculator', 'gold price calculator', 'gold rate calculator pakistan', '22k gold price per tola', '1 tola gold price in pakistan 22k', 'tola to gram'],
    how: 'The 24K rate per tola is adjusted for weight and purity, then making charges are added. Check the date under the rate and enter today\u2019s local sarafa price.',
    faqs: [
      q('How many grams are in 1 tola?', 'One tola is 11.6638 grams, or 12 masha, or 96 ratti.'),
      q('How do I get the 22K price from 24K?', 'Multiply the 24K rate by 22 ÷ 24, which is 0.9167. For 21K, multiply by 0.875.'),
      q('Can I bargain on making charges?', 'Making charges are set by each jeweller, so compare shops. Ask for the gold value and making charges as separate lines on the bill.'),
    ],
  },
  'passport-fee-calculator': {
    title: 'Passport Fee Calculator Pakistan',
    metaTitle: 'Passport Fee Pakistan 2026: Normal and Urgent',
    metaDescription: 'Find the fee for a 5 or 10 year Pakistani passport or e-passport by pages and normal, urgent or fast track service.',
    keywords: ['passport fee', 'passport fee in pakistan', 'e passport fee', 'urgent passport fee in pakistan 2026', '10 year passport fee pakistan 36 pages'],
    how: 'Choose the passport type, pages, validity and speed to see the published fee and expected delivery time.',
  },
  'nadra-fee-calculator': {
    title: 'NADRA Fee Guide: CNIC, NICOP and FRC',
    metaTitle: 'NADRA Fee: CNIC, Smart Card, NICOP and FRC',
    metaDescription: 'See how to get the current NADRA fee for a new CNIC, renewal, smart card, NICOP or family registration certificate.',
    keywords: ['nadra fee', 'cnic fee', 'cnic renewal fee', 'smart card fee nadra', 'nadra cnic urgent fee 2026'],
    how: 'Choose the document and speed. This page shows the steps to see the current fee in the Pak-ID app or at a NADRA centre.',
  },
  // Overseas (keyed by tool id)
  'remittance-calculator': {
    title: 'Remittance Calculator: Send Money to Pakistan',
    metaTitle: 'Send Money to Pakistan: Remittance Calculator',
    metaDescription: 'Compare what your family receives after fees and exchange rate when you send money to Pakistan or any other country.',
    keywords: ['remittance calculator', 'send money to pakistan', 'money transfer calculator', 'compare money transfer to pakistan', 'best way to send money to pakistan from uk'],
    how: 'The amount left after fees is multiplied by the provider\u2019s exchange rate. Enter two quotes to compare them.',
  },
  'pta-visitor-tax-calculator': {
    title: 'PTA Tax for Overseas Pakistanis',
    metaTitle: 'PTA Tax for Overseas Pakistanis on Passport',
    metaDescription: 'Bringing a phone to Pakistan? See the passport tax, the 60-day rule and the free 120-day temporary registration.',
    keywords: ['pta tax on passport', 'pta tax for overseas pakistanis', 'pta temporary registration', 'pta 120 days free registration overseas pakistani'],
    how: 'The estimate uses the passport route, which has no income tax. A phone used for less than 120 days can be registered for free.',
  },
  'nicop-fee-calculator': {
    title: 'NICOP Fee Calculator',
    metaTitle: 'NICOP Fee 2026: New Card and Renewal Cost',
    metaDescription: 'Find the NICOP fee for your country and speed, with processing days and the documents you need.',
    keywords: ['nicop fee', 'nicop renewal fee', 'nicop renewal online', 'nicop fee in uae', 'nicop renewal fee uk 2026'],
    how: 'NADRA charges by zone. USA and Europe are Zone A, and the Middle East and Africa are Zone B. Faster service costs more.',
  },
  'roshan-digital-account-guide': {
    title: 'Roshan Digital Account Calculator',
    metaTitle: 'Roshan Digital Account: Naya Pakistan Profit',
    metaDescription: 'Check whether you can open a Roshan Digital Account and estimate Naya Pakistan Certificate profit after 10% tax.',
    keywords: ['roshan digital account', 'naya pakistan certificate', 'npc profit calculator', 'roshan digital account profit rates 2026', 'naya pakistan certificate profit calculator usd'],
    how: 'Profit is the amount invested × yearly rate × term, less 10% final tax. Rates apply to certificates issued from 1 June 2026.',
  },
  'umrah-cost-estimator': {
    title: 'Umrah Cost Calculator Pakistan',
    metaTitle: 'Umrah Cost Calculator from Pakistan in PKR',
    metaDescription: 'Estimate the cost of Umrah from Pakistan for your family, with flights, hotels, visa, transport and meals in rupees.',
    keywords: ['umrah cost', 'umrah cost calculator', 'umrah package price in pakistan', 'umrah cost from pakistan 2026', 'umrah visa fee for pakistani'],
    how: 'The estimate adds flights, hotel nights, the visa and transport bundle and meals, plus a 10% buffer. It shows a range because prices change daily.',
  },
  'overseas-property-cost-estimator': {
    title: 'Property Tax for Overseas Pakistanis',
    metaTitle: 'Property Tax for Overseas Pakistanis Calculator',
    metaDescription: 'Estimate the full cost of buying or selling property in Pakistan from abroad: stamp duty, 236K, 236C, gains tax and rental yield.',
    keywords: ['overseas pakistani property tax', 'property tax for overseas pakistanis', 'capital gains tax on property for overseas pakistanis', '236c tax overseas pakistani'],
    how: 'Tax is charged on the highest of the agreed price, the FBR value and the DC rate. Buyers pay stamp duty, registration and 236K. Sellers pay 236C and any gains tax.',
  },
};
