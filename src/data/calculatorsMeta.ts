export interface CalculatorMeta {
  slug: string;
  title: string;
  shortDesc: string;
  category: string;
  assumptions: string;
}

export const CALCULATORS_LIST: CalculatorMeta[] = [
  {
    slug: 'loan-repayment',
    title: 'Loan Repayment Calculator',
    shortDesc: 'Compute fixed monthly payments, cumulative interest, and total loan repayment.',
    category: 'Loans',
    assumptions:
      'Assumes fixed nominal APR compounded monthly with equal end-of-month payments and no origination fees rolled in.',
  },
  {
    slug: 'mortgage',
    title: 'Mortgage Calculator',
    shortDesc: 'Estimate monthly principal & interest payments, LTV ratio, and lifetime borrowing cost.',
    category: 'Mortgages',
    assumptions:
      'Calculates principal and interest only. Property taxes, homeowners insurance, HOA dues, and PMI/LMI vary by jurisdiction.',
  },
  {
    slug: 'compound-interest',
    title: 'Compound Interest Calculator',
    shortDesc: 'Project future portfolio balance with monthly contributions and effective annual yield.',
    category: 'Investing',
    assumptions:
      'Compounds monthly using nominal annual return divided by 12. Real-world returns fluctuate and are not guaranteed.',
  },
  {
    slug: 'savings-goal',
    title: 'Savings Calculator',
    shortDesc: 'See how consistent monthly deposits and APY compound toward a cash reserve.',
    category: 'Banking',
    assumptions:
      'Assumes constant APY compounded monthly before income taxes on deposit interest.',
  },
  {
    slug: 'retirement',
    title: 'Retirement Savings Calculator',
    shortDesc: 'Model projected retirement nest egg from current age through target retirement age.',
    category: 'Retirement',
    assumptions:
      'Educational projection before inflation and taxes; verify contribution caps for 401(k), IRA, ISA, RRSP, or Super.',
  },
  {
    slug: 'credit-card',
    title: 'Credit Card Interest Calculator',
    shortDesc: 'Calculate payoff timeline and total APR interest across different monthly payments.',
    category: 'Credit Cards',
    assumptions:
      'Assumes fixed APR compounded monthly and no new charges added during the payoff period.',
  },
  {
    slug: 'investment-growth',
    title: 'Investment Return Calculator',
    shortDesc: 'Evaluate lump-sum plus recurring investment growth over multi-year horizons.',
    category: 'Investing',
    assumptions:
      'Illustrates steady compound growth; equity and bond portfolios experience annual volatility.',
  },
  {
    slug: 'debt-payoff',
    title: 'Debt Payoff Calculator',
    shortDesc: 'Compare standard debt repayment against adding an extra monthly principal payment.',
    category: 'Personal Finance',
    assumptions:
      'Confirms how extra principal payments reduce total interest and shorten payoff months assuming zero prepayment penalty.',
  },
  {
    slug: 'budget-planner',
    title: '50/30/20 Budget Planner',
    shortDesc: 'Allocate monthly take-home pay across Needs, Wants, and Savings/Debt goals.',
    category: 'Personal Finance',
    assumptions:
      'Uses the 50% Needs / 30% Wants / 20% Savings guideline as a flexible starting benchmark.',
  },
  {
    slug: 'emergency-fund',
    title: 'Emergency Fund Calculator',
    shortDesc: 'Determine your 3-to-12 month liquidity target and monthly funding timeline.',
    category: 'Personal Finance',
    assumptions:
      'Targets essential monthly living costs rather than gross income.',
  },
  {
    slug: 'inflation',
    title: 'Inflation Calculator',
    shortDesc: 'Measure how annual price inflation erodes future cash purchasing power.',
    category: 'Personal Finance',
    assumptions:
      'Applies constant annual CPI inflation rate; historical inflation varies year to year.',
  },
  {
    slug: 'simple-interest',
    title: 'Simple Interest Calculator',
    shortDesc: 'Calculate non-compounding linear interest on short-term notes or deposits.',
    category: 'Banking',
    assumptions:
      'Uses standard simple interest formula I = P × r × t without compounding.',
  },
  {
    slug: 'salary-tax-estimator',
    title: 'Salary After-Tax Estimator',
    shortDesc: 'Illustrative net take-home pay estimator using user-entered effective tax & pension rates.',
    category: 'Tax Planning',
    assumptions:
      'Uses your entered effective tax and retirement withholding percentages for educational budgeting—consult official tax tables for exact payroll filings.',
  },
  {
    slug: 'monthly-payment',
    title: 'Monthly Payment Calculator',
    shortDesc: 'Calculate installment payments for auto purchases, equipment, or personal financing.',
    category: 'Loans',
    assumptions:
      'Fixed monthly installment math excluding dealer documentation fees or sales taxes unless entered in price.',
  },
  {
    slug: 'zakat',
    title: 'Zakat Calculator',
    shortDesc: 'Compute annual 2.5% Zakat obligation on net zakatable cash, gold, investments, and business assets.',
    category: 'Personal Finance',
    assumptions:
      'Applies the standard 2.5% rate over net eligible wealth held for one lunar year above your chosen Nisab threshold.',
  },
];

