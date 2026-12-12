export type ExpenseCategory =
  | 'Rent'
  | 'Groceries'
  | 'Utilities'
  | 'Transport'
  | 'Education'
  | 'Health'
  | 'Shopping'
  | 'Other';

export type TransactionStatus = 'Completed' | 'Pending' | 'Scheduled';
export type TransactionType = 'income' | 'expense';

export interface DemoTransaction {
  id: string;
  date: string;
  description: string;
  category: ExpenseCategory;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
}

export interface MonthlyCashflowPoint {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  cumulativeBalance: number;
}

export interface CategoryBudgetItem {
  category: ExpenseCategory;
  spent: number;
  budget: number;
  color: string;
}

export interface SavingsGoalItem {
  id: string;
  name: string;
  saved: number;
  target: number;
  monthlyContribution: number;
  targetDate: string;
}

export interface FinanceTipItem {
  id: string;
  title: string;
  summary: string;
  icon: 'shield' | 'pie' | 'trending' | 'wallet' | 'landmark' | 'percent';
  tag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEMO_CURRENCY = 'PKR';

export function formatPKR(amount: number, showSign = false): string {
  const absFormatted = new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(Math.abs(Math.round(amount)));
  const prefix = showSign ? (amount >= 0 ? '+PKR ' : '-PKR ') : amount < 0 ? '-PKR ' : 'PKR ';
  return `${prefix}${absFormatted}`;
}

export const DEMO_KPI_SUMMARY = {
  totalBalance: {
    label: 'Total Balance',
    value: 1245000,
    changePct: 9.9,
    positiveIsGood: true,
    subtitle: 'Liquid & goal reserves',
    sparkline: [915000, 942000, 976000, 1004000, 1031000, 1068000, 1132400, 1245000],
  },
  monthlyIncome: {
    label: 'Monthly Income',
    value: 285000,
    changePct: 1.8,
    positiveIsGood: true,
    subtitle: 'Salary, dividends & retainer',
    sparkline: [255000, 260000, 265000, 270000, 275000, 275000, 280000, 285000],
  },
  monthlyExpenses: {
    label: 'Monthly Expenses',
    value: 172400,
    changePct: -1.2,
    positiveIsGood: false,
    subtitle: '8 budget categories tracked',
    sparkline: [182400, 179000, 176800, 175900, 178100, 173600, 174500, 172400],
  },
  monthlySavings: {
    label: 'Monthly Savings',
    value: 112600,
    changePct: 6.7,
    positiveIsGood: true,
    subtitle: '39.5% net savings rate',
    sparkline: [81000, 88800, 88200, 94100, 96900, 101400, 105500, 112600],
  },
};

export const DEMO_MONTHLY_SERIES: MonthlyCashflowPoint[] = [
  { month: 'Jan', income: 255000, expenses: 180200, savings: 74800, cumulativeBalance: 204600 },
  { month: 'Feb', income: 255000, expenses: 174500, savings: 80500, cumulativeBalance: 285100 },
  { month: 'Mar', income: 260000, expenses: 179000, savings: 81000, cumulativeBalance: 366100 },
  { month: 'Apr', income: 260000, expenses: 171200, savings: 88800, cumulativeBalance: 454900 },
  { month: 'May', income: 265000, expenses: 176800, savings: 88200, cumulativeBalance: 543100 },
  { month: 'Jun', income: 270000, expenses: 182400, savings: 87600, cumulativeBalance: 630700 },
  { month: 'Jul', income: 270000, expenses: 175900, savings: 94100, cumulativeBalance: 724800 },
  { month: 'Aug', income: 275000, expenses: 178100, savings: 96900, cumulativeBalance: 821700 },
  { month: 'Sep', income: 275000, expenses: 173600, savings: 101400, cumulativeBalance: 923100 },
  { month: 'Oct', income: 280000, expenses: 176200, savings: 103800, cumulativeBalance: 1026900 },
  { month: 'Nov', income: 280000, expenses: 174500, savings: 105500, cumulativeBalance: 1132400 },
  { month: 'Dec', income: 285000, expenses: 172400, savings: 112600, cumulativeBalance: 1245000 },
];

export const DEMO_CATEGORIES: CategoryBudgetItem[] = [
  { category: 'Rent', spent: 65000, budget: 65000, color: '#0B1F3A' },
  { category: 'Groceries', spent: 32500, budget: 38000, color: '#10B981' },
  { category: 'Utilities', spent: 18900, budget: 22000, color: '#0EA5E9' },
  { category: 'Transport', spent: 16500, budget: 18000, color: '#D4AF37' },
  { category: 'Education', spent: 15000, budget: 15000, color: '#6366F1' },
  { category: 'Health', spent: 9800, budget: 12000, color: '#14B8A6' },
  { category: 'Shopping', spent: 9200, budget: 12000, color: '#F59E0B' },
  { category: 'Other', spent: 5500, budget: 8000, color: '#64748B' },
];

export const DEMO_TRANSACTIONS: DemoTransaction[] = [
  { id: 'TXN-1025', date: '2025-12-28', description: 'Monthly Residence Rent Transfer', category: 'Rent', amount: 65000, type: 'expense', status: 'Completed' },
  { id: 'TXN-1024', date: '2025-12-27', description: 'Fresh Market Weekly Groceries', category: 'Groceries', amount: 12400, type: 'expense', status: 'Completed' },
  { id: 'TXN-1023', date: '2025-12-26', description: 'IESCO Electricity Utility Bill', category: 'Utilities', amount: 9800, type: 'expense', status: 'Completed' },
  { id: 'TXN-1022', date: '2025-12-24', description: 'Diagnostic Lab Blood Panel', category: 'Health', amount: 4800, type: 'expense', status: 'Completed' },
  { id: 'TXN-1021', date: '2025-12-23', description: 'Highway Fuel Station Refill', category: 'Transport', amount: 7800, type: 'expense', status: 'Completed' },
  { id: 'TXN-1020', date: '2025-12-21', description: 'Winter Apparel Essentials', category: 'Shopping', amount: 4600, type: 'expense', status: 'Completed' },
  { id: 'TXN-1019', date: '2025-12-20', description: 'Pantry Staples & Dairy Order', category: 'Groceries', amount: 8600, type: 'expense', status: 'Completed' },
  { id: 'TXN-1018', date: '2025-12-18', description: 'Financial Advisory Retainer Payout', category: 'Other', amount: 21500, type: 'income', status: 'Completed' },
  { id: 'TXN-1017', date: '2025-12-17', description: 'Fiber Broadband & Mobile Plan', category: 'Utilities', amount: 5600, type: 'expense', status: 'Completed' },
  { id: 'TXN-1016', date: '2025-12-16', description: 'Professional Exam Certification Fee', category: 'Education', amount: 10500, type: 'expense', status: 'Completed' },
  { id: 'TXN-1015', date: '2025-12-15', description: 'Community Welfare Donation', category: 'Other', amount: 2400, type: 'expense', status: 'Completed' },
  { id: 'TXN-1014', date: '2025-12-14', description: 'City Ride-Hailing Commutes', category: 'Transport', amount: 4900, type: 'expense', status: 'Completed' },
  { id: 'TXN-1013', date: '2025-12-13', description: 'Organic Produce & Butcher Market', category: 'Groceries', amount: 6300, type: 'expense', status: 'Completed' },
  { id: 'TXN-1012', date: '2025-12-12', description: 'Home Office Desk Accessories', category: 'Shopping', amount: 2900, type: 'expense', status: 'Completed' },
  { id: 'TXN-1011', date: '2025-12-10', description: 'Quarterly Equity Dividend Credit', category: 'Other', amount: 18500, type: 'income', status: 'Completed' },
  { id: 'TXN-1010', date: '2025-12-09', description: 'Family Pharmacy Prescription', category: 'Health', amount: 3200, type: 'expense', status: 'Completed' },
  { id: 'TXN-1009', date: '2025-12-08', description: 'Sui Gas Monthly Billing', category: 'Utilities', amount: 3500, type: 'expense', status: 'Pending' },
  { id: 'TXN-1008', date: '2025-12-07', description: 'Finance Textbooks & Workbook', category: 'Education', amount: 4500, type: 'expense', status: 'Completed' },
  { id: 'TXN-1007', date: '2025-12-06', description: 'Scheduled Engine Oil Service', category: 'Transport', amount: 3800, type: 'expense', status: 'Scheduled' },
  { id: 'TXN-1006', date: '2025-12-05', description: 'Monthly Bulk Rice & Oil Restock', category: 'Groceries', amount: 5200, type: 'expense', status: 'Completed' },
  { id: 'TXN-1005', date: '2025-12-04', description: 'Dental Checkup & Scaling', category: 'Health', amount: 1800, type: 'expense', status: 'Completed' },
  { id: 'TXN-1004', date: '2025-12-03', description: 'Kitchen Stainless Utensils', category: 'Shopping', amount: 1700, type: 'expense', status: 'Completed' },
  { id: 'TXN-1003', date: '2025-12-02', description: 'Debit Card Annual Maintenance', category: 'Other', amount: 1900, type: 'expense', status: 'Pending' },
  { id: 'TXN-1002', date: '2025-12-01', description: 'Cloud Backup Annual Renewal', category: 'Other', amount: 1200, type: 'expense', status: 'Scheduled' },
  { id: 'TXN-1001', date: '2025-12-01', description: 'Primary Monthly Salary Deposit', category: 'Other', amount: 245000, type: 'income', status: 'Completed' },
];

export const DEMO_GOALS: SavingsGoalItem[] = [
  {
    id: 'goal-emergency',
    name: 'Emergency Fund',
    saved: 480000,
    target: 600000,
    monthlyContribution: 30000,
    targetDate: 'Apr 2026',
  },
  {
    id: 'goal-umrah',
    name: 'Umrah',
    saved: 310000,
    target: 450000,
    monthlyContribution: 25000,
    targetDate: 'Jun 2026',
  },
  {
    id: 'goal-car',
    name: 'New Car',
    saved: 285000,
    target: 1200000,
    monthlyContribution: 35000,
    targetDate: 'Mar 2028',
  },
  {
    id: 'goal-home',
    name: 'Home Down Payment',
    saved: 170000,
    target: 2500000,
    monthlyContribution: 22600,
    targetDate: 'Oct 2030',
  },
];

export const DEMO_TIPS: FinanceTipItem[] = [
  {
    id: 'tip-1',
    title: 'Automate Savings on Payday',
    summary:
      'Transfer your target savings ratio into a dedicated goal reserve on the 1st of each month before discretionary spending begins.',
    icon: 'wallet',
    tag: 'Cash Flow',
  },
  {
    id: 'tip-2',
    title: 'Cap Fixed Costs Below 50%',
    summary:
      'Keep rent, utilities, and core groceries under half of net monthly take-home pay so market or utility spikes never derail goals.',
    icon: 'pie',
    tag: 'Budgeting',
  },
  {
    id: 'tip-3',
    title: 'Maintain a 6-Month Buffer',
    summary:
      'Hold at least six months of essential expenses in liquid savings before committing capital to long-lockup property or vehicles.',
    icon: 'shield',
    tag: 'Resilience',
  },
  {
    id: 'tip-4',
    title: 'Pre-Check Debt Service Ratio',
    summary:
      'Use the Loan / EMI calculator to keep combined monthly debt repayments under 25% of monthly household income.',
    icon: 'percent',
    tag: 'Borrowing',
  },
  {
    id: 'tip-5',
    title: 'Track Annual Zakat Reserves',
    summary:
      'Reconcile cash, gold, and investment holdings annually against current Nisab thresholds so charitable obligations are funded smoothly.',
    icon: 'landmark',
    tag: 'Stewardship',
  },
  {
    id: 'tip-6',
    title: 'Reinvest Yield Consistently',
    summary:
      'Compounding depends more on time in the market and steady monthly additions than attempting to time short-term rate moves.',
    icon: 'trending',
    tag: 'Wealth',
  },
];

export const DEMO_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are the PKR dashboard figures real user records or sample data?',
    answer:
      'Every balance, monthly cashflow series, budget bar, transaction row, and goal figure shown by default is clearly labeled Demo data. If you sign in or record personal entries locally, they are stored separately and never mixed with or overwritten by demo numbers.',
  },
  {
    id: 'faq-2',
    question: 'How does the Zakat Calculator compute the 2.5% obligation?',
    answer:
      'It sums your liquid cash, gold and silver value, zakatable investments, and eligible business inventory, then subtracts short-term liabilities. If net zakatable wealth meets or exceeds your entered Nisab threshold, payable Zakat is calculated at 2.5%.',
  },
  {
    id: 'faq-3',
    question: 'Do the Loan / EMI and Savings calculators adjust automatically for inputs?',
    answer:
      'Yes. Both calculators compute real-time monthly amortization and monthly compound schedules directly from your principal, annual rate, tenure, and monthly contribution inputs.',
  },
  {
    id: 'faq-4',
    question: 'Can I switch between light mode and dark mode across every page?',
    answer:
      'Yes. Clicking the theme toggle in the top navigation or dashboard bar switches cleanly between the light surface palette (#F7F9FC) and dark mode (#0A0F1C / #121A2B) and remembers your preference in your browser.',
  },
  {
    id: 'faq-5',
    question: 'Are all 12 finance topic hubs, editorial guides, and currency tools still available?',
    answer:
      'All existing sections remain active, including the 12 topic hubs, documentary topic video briefings, 15 financial calculators, currency converter, product comparison directory, and admin publishing console.',
  },
  {
    id: 'faq-6',
    question: 'Does CLICK EARN provide personalized investment or tax advice?',
    answer:
      'No. All calculators, editorial guides, and demo dashboard projections are strictly educational tools designed to clarify financial math before you consult a licensed advisor.',
  },
];
