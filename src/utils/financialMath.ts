// Pure financial computation formulas (nominal monthly compounding unless stated otherwise)

export interface AmortizationResult {
  monthlyPayment: number;
  totalRepayment: number;
  totalInterest: number;
  schedule: { year: number; balance: number; cumulativeInterest: number }[];
}

export function calculateAmortizedLoan(
  principal: number,
  annualNominalRatePct: number,
  years: number,
): AmortizationResult {
  const p = Math.max(0, principal);
  const n = Math.max(1, Math.round(years * 12));
  const r = Math.max(0, annualNominalRatePct) / 100 / 12;

  if (p === 0) {
    return { monthlyPayment: 0, totalRepayment: 0, totalInterest: 0, schedule: [] };
  }

  const monthlyPayment =
    r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  let balance = p;
  let cumulativeInterest = 0;
  const schedule: { year: number; balance: number; cumulativeInterest: number }[] = [];

  for (let m = 1; m <= n; m++) {
    const interestForMonth = balance * r;
    const principalPaid = monthlyPayment - interestForMonth;
    balance = Math.max(0, balance - principalPaid);
    cumulativeInterest += interestForMonth;
    if (m % 12 === 0 || m === n) {
      schedule.push({
        year: Math.ceil(m / 12),
        balance: Math.round(balance),
        cumulativeInterest: Math.round(cumulativeInterest),
      });
    }
  }

  const totalRepayment = monthlyPayment * n;
  const totalInterest = Math.max(0, totalRepayment - p);

  return {
    monthlyPayment,
    totalRepayment,
    totalInterest,
    schedule,
  };
}

export interface CompoundResult {
  finalBalance: number;
  totalContributions: number;
  totalInterestEarned: number;
  effectiveAnnualRatePct: number;
  yearlySeries: { year: number; contributions: number; balance: number }[];
}

export function calculateCompoundGrowth(
  initialAmount: number,
  monthlyContribution: number,
  nominalAnnualRatePct: number,
  years: number,
): CompoundResult {
  const p = Math.max(0, initialAmount);
  const pmt = Math.max(0, monthlyContribution);
  const rAnnual = Math.max(0, nominalAnnualRatePct) / 100;
  const rMonthly = rAnnual / 12;
  const yrs = Math.max(1, Math.round(years));

  let balance = p;
  let totalContributions = p;
  const yearlySeries: { year: number; contributions: number; balance: number }[] = [];

  for (let y = 1; y <= yrs; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + rMonthly) + pmt;
      totalContributions += pmt;
    }
    yearlySeries.push({
      year: y,
      contributions: Math.round(totalContributions),
      balance: Math.round(balance),
    });
  }

  const effectiveAnnualRatePct = (Math.pow(1 + rMonthly, 12) - 1) * 100;

  return {
    finalBalance: balance,
    totalContributions,
    totalInterestEarned: Math.max(0, balance - totalContributions),
    effectiveAnnualRatePct,
    yearlySeries,
  };
}

export interface CreditCardPayoffResult {
  monthsToPayoff: number | null;
  totalInterest: number;
  totalPaid: number;
  warning: string | null;
}

export function calculateCreditCardPayoff(
  balance: number,
  aprPct: number,
  monthlyPayment: number,
): CreditCardPayoffResult {
  const b0 = Math.max(0, balance);
  const r = Math.max(0, aprPct) / 100 / 12;
  const pmt = Math.max(0, monthlyPayment);

  if (b0 === 0) {
    return { monthsToPayoff: 0, totalInterest: 0, totalPaid: 0, warning: null };
  }

  const firstMonthInterest = b0 * r;
  if (pmt <= firstMonthInterest) {
    return {
      monthsToPayoff: null,
      totalInterest: 0,
      totalPaid: 0,
      warning: `Monthly payment must exceed first-month interest (${firstMonthInterest.toFixed(2)}) or the balance will never amortize.`,
    };
  }

  let bal = b0;
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;

  while (bal > 0.01 && months < 600) {
    const interest = bal * r;
    const actualPayment = Math.min(pmt, bal + interest);
    bal = bal + interest - actualPayment;
    totalInterest += interest;
    totalPaid += actualPayment;
    months += 1;
  }

  return {
    monthsToPayoff: months,
    totalInterest,
    totalPaid,
    warning: null,
  };
}

export function calculateSimpleInterest(
  principal: number,
  annualRatePct: number,
  years: number,
) {
  const p = Math.max(0, principal);
  const r = Math.max(0, annualRatePct) / 100;
  const t = Math.max(0, years);
  const interest = p * r * t;
  return {
    totalInterest: interest,
    finalAmount: p + interest,
  };
}

export function calculateInflationImpact(
  currentAmount: number,
  annualInflationPct: number,
  years: number,
) {
  const amt = Math.max(0, currentAmount);
  const inf = Math.max(0, annualInflationPct) / 100;
  const y = Math.max(0, years);
  const futureEquivalentCost = amt * Math.pow(1 + inf, y);
  const purchasingPowerInTodayTerms = amt / Math.pow(1 + inf, y);
  return {
    futureEquivalentCost,
    purchasingPowerInTodayTerms,
    purchasingPowerLossPct:
      amt > 0 ? ((amt - purchasingPowerInTodayTerms) / amt) * 100 : 0,
  };
}

export interface ZakatInput {
  cashAndBank: number;
  goldAndSilver: number;
  investments: number;
  businessAssets: number;
  shortTermLiabilities: number;
  nisabThreshold: number;
}

export interface ZakatResult {
  grossAssets: number;
  netZakatableWealth: number;
  isEligible: boolean;
  zakatPayable: number;
  shortfallToNisab: number;
}

export function calculateZakat(input: ZakatInput): ZakatResult {
  const cash = Math.max(0, input.cashAndBank);
  const metals = Math.max(0, input.goldAndSilver);
  const inv = Math.max(0, input.investments);
  const biz = Math.max(0, input.businessAssets);
  const debt = Math.max(0, input.shortTermLiabilities);
  const nisab = Math.max(0, input.nisabThreshold);

  const grossAssets = cash + metals + inv + biz;
  const netZakatableWealth = Math.max(0, grossAssets - debt);
  const isEligible = netZakatableWealth >= nisab && nisab > 0 ? true : netZakatableWealth > 0 && nisab === 0;
  const zakatPayable = isEligible ? netZakatableWealth * 0.025 : 0;
  const shortfallToNisab = isEligible ? 0 : Math.max(0, nisab - netZakatableWealth);

  return {
    grossAssets,
    netZakatableWealth,
    isEligible,
    zakatPayable,
    shortfallToNisab,
  };
}

