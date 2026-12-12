import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  calculateAmortizedLoan,
  calculateCompoundGrowth,
  calculateCreditCardPayoff,
  calculateInflationImpact,
  calculateSimpleInterest,
  calculateZakat,
} from '../utils/financialMath';

function NumberField({
  id,
  label,
  value,
  onChange,
  min = 0,
  step = 1,
  prefix,
  suffix,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-xs font-mono text-slate-500 dark:text-slate-400 pointer-events-none select-none">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          min={min}
          step={step}
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => {
            const num = parseFloat(e.target.value);
            onChange(Number.isFinite(num) ? Math.max(min, num) : 0);
          }}
          className={`w-full py-2.5 text-sm font-mono tabular-nums bg-white dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-colors ${
            prefix ? (prefix.length > 2 ? 'pl-12' : 'pl-8') : 'pl-3.5'
          } ${suffix ? 'pr-12' : 'pr-3.5'}`}
        />
        {suffix && (
          <span className="absolute right-3 text-xs font-mono text-slate-500 dark:text-slate-400 pointer-events-none select-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function ResultTile({
  label,
  value,
  highlight = false,
  tone,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  tone?: 'emerald' | 'gold' | 'red';
}) {
  const valueClass =
    tone === 'gold'
      ? 'text-[#D4AF37]'
      : tone === 'red'
        ? 'text-[#EF4444]'
        : highlight || tone === 'emerald'
          ? 'text-[#10B981]'
          : 'text-[#0B1F3A] dark:text-white';

  return (
    <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/80 dark:border-slate-800">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
      <p className={`font-mono text-xl font-bold tabular-nums tracking-tight ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}

export function InteractiveCalculator({
  slug,
  currencyOverride,
}: {
  slug: string;
  currencyOverride?: string;
}) {
  const { activeCountry } = usePlatform();
  const sym = currencyOverride ?? activeCountry?.currencySymbol ?? '$';
  const isPkr = sym.trim().toUpperCase() === 'PKR';

  const fmt = (n: number) => `${sym}${Math.round(n).toLocaleString('en-US')}`;
  const fmt2 = (n: number) =>
    `${sym}${n.toLocaleString('en-US', { minimumFractionDigits: isPkr ? 0 : 2, maximumFractionDigits: isPkr ? 0 : 2 })}`;

  const defaultAmount =
    slug === 'mortgage'
      ? isPkr
        ? 12000000
        : 400000
      : slug === 'credit-card'
        ? isPkr
          ? 250000
          : 6500
        : slug === 'zakat'
          ? isPkr
            ? 1245000
            : 25000
          : isPkr
            ? 1500000
            : 25000;

  const defaultDown =
    slug === 'mortgage' ? (isPkr ? 3000000 : 80000) : isPkr ? 25000 : 150;
  const defaultRate =
    slug === 'credit-card'
      ? 21.9
      : slug === 'inflation'
        ? 6.5
        : slug === 'loan-repayment' || slug === 'monthly-payment'
          ? isPkr
            ? 14.5
            : 6.5
          : isPkr
            ? 11.0
            : 6.5;
  const defaultMonthly =
    slug === 'credit-card' ? (isPkr ? 25000 : 260) : isPkr ? 50000 : 500;

  const [amount, setAmount] = useState(defaultAmount);
  const [downOrExtra, setDownOrExtra] = useState(defaultDown);
  const [rate, setRate] = useState(defaultRate);
  const [termYears, setTermYears] = useState(slug === 'mortgage' ? 20 : slug === 'loan-repayment' ? 5 : 10);
  const [monthlyContrib, setMonthlyContrib] = useState(defaultMonthly);
  const [currentAge, setCurrentAge] = useState(32);
  const [retireAge, setRetireAge] = useState(65);
  const [needsSpend, setNeedsSpend] = useState(isPkr ? 115000 : 2800);
  const [wantsSpend, setWantsSpend] = useState(isPkr ? 57400 : 1400);
  const [savingsSpend, setSavingsSpend] = useState(isPkr ? 112600 : 1200);
  const [taxPct, setTaxPct] = useState(18);
  const [pensionPct, setPensionPct] = useState(6);

  // Zakat state
  const [goldSilver, setGoldSilver] = useState(isPkr ? 350000 : 4000);
  const [investmentsVal, setInvestmentsVal] = useState(isPkr ? 450000 : 12000);
  const [businessVal, setBusinessVal] = useState(0);
  const [liabilitiesVal, setLiabilitiesVal] = useState(isPkr ? 85000 : 1500);
  const [nisabVal, setNisabVal] = useState(isPkr ? 179689 : 5500);

  const handleReset = () => {
    setAmount(defaultAmount);
    setDownOrExtra(defaultDown);
    setRate(defaultRate);
    setTermYears(slug === 'mortgage' ? 20 : slug === 'loan-repayment' ? 5 : 10);
    setMonthlyContrib(defaultMonthly);
    setCurrentAge(32);
    setRetireAge(65);
    setNeedsSpend(isPkr ? 115000 : 2800);
    setWantsSpend(isPkr ? 57400 : 1400);
    setSavingsSpend(isPkr ? 112600 : 1200);
    setTaxPct(18);
    setPensionPct(6);
    setGoldSilver(isPkr ? 350000 : 4000);
    setInvestmentsVal(isPkr ? 450000 : 12000);
    setBusinessVal(0);
    setLiabilitiesVal(isPkr ? 85000 : 1500);
    setNisabVal(isPkr ? 179689 : 5500);
  };

  if (slug === 'zakat') {
    const res = calculateZakat({
      cashAndBank: amount,
      goldAndSilver: goldSilver,
      investments: investmentsVal,
      businessAssets: businessVal,
      shortTermLiabilities: liabilitiesVal,
      nisabThreshold: nisabVal,
    });
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <NumberField
            id="zk-cash"
            label="Cash & Bank Balances"
            value={amount}
            onChange={setAmount}
            step={isPkr ? 10000 : 500}
            prefix={sym}
          />
          <NumberField
            id="zk-gold"
            label="Gold & Silver Market Value"
            value={goldSilver}
            onChange={setGoldSilver}
            step={isPkr ? 10000 : 250}
            prefix={sym}
          />
          <NumberField
            id="zk-inv"
            label="Stocks, Funds & Receivables"
            value={investmentsVal}
            onChange={setInvestmentsVal}
            step={isPkr ? 10000 : 500}
            prefix={sym}
          />
          <NumberField
            id="zk-biz"
            label="Business Inventory & Trade Goods"
            value={businessVal}
            onChange={setBusinessVal}
            step={isPkr ? 10000 : 500}
            prefix={sym}
          />
          <NumberField
            id="zk-debt"
            label="Short-Term Liabilities Due"
            value={liabilitiesVal}
            onChange={setLiabilitiesVal}
            step={isPkr ? 5000 : 250}
            prefix={sym}
          />
          <NumberField
            id="zk-nisab"
            label="Applicable Nisab Threshold"
            value={nisabVal}
            onChange={setNisabVal}
            step={isPkr ? 5000 : 250}
            prefix={sym}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <ResultTile label="Zakat Payable (2.5%)" value={fmt(res.zakatPayable)} tone="emerald" />
          <ResultTile label="Net Zakatable Wealth" value={fmt(res.netZakatableWealth)} />
          <ResultTile label="Gross Eligible Assets" value={fmt(res.grossAssets)} />
          <ResultTile
            label="Nisab Eligibility"
            value={res.isEligible ? 'Eligible (Above Nisab)' : `Below by ${fmt(res.shortfallToNisab)}`}
            tone={res.isEligible ? 'gold' : undefined}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Annual 2.5% calculation based on net assets held for one lunar year.</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Inputs</span>
          </button>
        </div>
      </div>
    );
  }

  if (slug === 'loan-repayment' || slug === 'monthly-payment') {
    const principal = slug === 'monthly-payment' ? Math.max(0, amount - downOrExtra) : amount;
    const res = calculateAmortizedLoan(principal, rate, termYears);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NumberField
            id="loan-amount"
            label={slug === 'monthly-payment' ? 'Total Purchase Price' : 'Loan Principal Amount'}
            value={amount}
            onChange={setAmount}
            step={isPkr ? 25000 : 500}
            prefix={sym}
          />
          {slug === 'monthly-payment' && (
            <NumberField
              id="down-pmt"
              label="Down Payment / Trade-In"
              value={downOrExtra}
              onChange={setDownOrExtra}
              step={isPkr ? 10000 : 250}
              prefix={sym}
            />
          )}
          <NumberField id="loan-rate" label="Interest Rate (APR %)" value={rate} onChange={setRate} step={0.1} suffix="%" />
          <NumberField id="loan-term" label="Tenure (Years)" value={termYears} onChange={setTermYears} min={1} step={1} suffix="yrs" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultTile label="Monthly EMI Payment" value={fmt2(res.monthlyPayment)} highlight />
          <ResultTile label="Total Interest Cost" value={fmt(res.totalInterest)} />
          <ResultTile label="Total Loan Repayment" value={fmt(res.totalRepayment)} />
        </div>

        {res.schedule.length > 0 && (
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] dark:bg-[#0A0F1C] border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Year</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Remaining Balance</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Cumulative Interest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono tabular-nums text-[#0F172A] dark:text-slate-200">
                {res.schedule.slice(0, 8).map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2 px-4">Year {row.year}</td>
                    <td className="py-2 px-4 text-right font-medium">{fmt(row.balance)}</td>
                    <td className="py-2 px-4 text-right text-slate-500 dark:text-slate-400">{fmt(row.cumulativeInterest)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Inputs</span>
          </button>
        </div>
      </div>
    );
  }

  if (slug === 'mortgage') {
    const loanPrincipal = Math.max(0, amount - downOrExtra);
    const ltv = amount > 0 ? (loanPrincipal / amount) * 100 : 0;
    const res = calculateAmortizedLoan(loanPrincipal, rate, termYears);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NumberField id="home-price" label="Property Price" value={amount} onChange={setAmount} step={isPkr ? 100000 : 5000} prefix={sym} />
          <NumberField id="down-payment" label="Down Payment" value={downOrExtra} onChange={setDownOrExtra} step={isPkr ? 50000 : 5000} prefix={sym} />
          <NumberField id="mort-rate" label="Interest Rate (%)" value={rate} onChange={setRate} step={0.125} suffix="%" />
          <NumberField id="mort-term" label="Loan Term (Years)" value={termYears} onChange={setTermYears} min={5} step={5} suffix="yrs" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <ResultTile label="Monthly P&I Payment" value={fmt2(res.monthlyPayment)} highlight />
          <ResultTile label="Financed Principal" value={fmt(loanPrincipal)} />
          <ResultTile label="Loan-to-Value (LTV)" value={`${ltv.toFixed(1)}%`} />
          <ResultTile label="Total Mortgage Interest" value={fmt(res.totalInterest)} />
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Inputs</span>
          </button>
        </div>
      </div>
    );
  }

  if (slug === 'compound-interest' || slug === 'savings-goal' || slug === 'investment-growth') {
    const res = calculateCompoundGrowth(amount, monthlyContrib, rate, termYears);
    const maxBal = Math.max(...res.yearlySeries.map((y) => y.balance), 1);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NumberField id="ci-init" label="Initial Savings / Deposit" value={amount} onChange={setAmount} step={isPkr ? 25000 : 500} prefix={sym} />
          <NumberField id="ci-monthly" label="Monthly Deposit" value={monthlyContrib} onChange={setMonthlyContrib} step={isPkr ? 5000 : 50} prefix={sym} />
          <NumberField id="ci-rate" label="Annual Return / Profit (%)" value={rate} onChange={setRate} step={0.25} suffix="%" />
          <NumberField id="ci-years" label="Duration (Years)" value={termYears} onChange={setTermYears} min={1} step={1} suffix="yrs" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <ResultTile label="Projected Final Balance" value={fmt(res.finalBalance)} highlight />
          <ResultTile label="Total Deposits" value={fmt(res.totalContributions)} />
          <ResultTile label="Compound Yield Earned" value={fmt(res.totalInterestEarned)} tone="gold" />
          <ResultTile label="Effective Annual Rate" value={`${res.effectiveAnnualRatePct.toFixed(2)}%`} />
        </div>

        <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0A0F1C]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
            <span>Yearly Growth Trajectory (Deposits vs. Compounded Yield)</span>
            <span className="font-mono">Years 1–{termYears}</span>
          </div>
          <div className="h-40 flex items-end gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-1">
            {res.yearlySeries.map((pt) => {
              const totalH = Math.max((pt.balance / maxBal) * 100, 4);
              const contribH = Math.min((pt.contributions / pt.balance) * 100, 100);
              return (
                <div
                  key={pt.year}
                  className="flex-1 h-full flex flex-col justify-end"
                  title={`Year ${pt.year}: ${fmt(pt.balance)} (${fmt(pt.contributions)} contributed)`}
                >
                  <div
                    className="w-full bg-[#10B981] rounded-t-sm overflow-hidden flex flex-col justify-end transition-all"
                    style={{ height: `${totalH}%` }}
                  >
                    <div className="w-full bg-[#0B1F3A] dark:bg-slate-600" style={{ height: `${contribH}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Inputs</span>
          </button>
        </div>
      </div>
    );
  }

  if (slug === 'retirement') {
    const yearsToRetire = Math.max(1, retireAge - currentAge);
    const res = calculateCompoundGrowth(amount, monthlyContrib, rate, yearsToRetire);
    const monthlyGuidelineDraw = (res.finalBalance * 0.04) / 12;
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <NumberField id="ret-age" label="Current Age" value={currentAge} onChange={setCurrentAge} min={18} step={1} />
          <NumberField id="ret-target" label="Retirement Age" value={retireAge} onChange={setRetireAge} min={currentAge + 1} step={1} />
          <NumberField id="ret-curr" label="Current Savings" value={amount} onChange={setAmount} step={isPkr ? 25000 : 1000} prefix={sym} />
          <NumberField id="ret-pmt" label="Monthly Contribution" value={monthlyContrib} onChange={setMonthlyContrib} step={isPkr ? 5000 : 50} prefix={sym} />
          <NumberField id="ret-rate" label="Expected Return (%)" value={rate} onChange={setRate} step={0.25} suffix="%" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <ResultTile label={`Balance at Age ${retireAge}`} value={fmt(res.finalBalance)} highlight />
          <ResultTile label="Years Compounding" value={`${yearsToRetire} yrs`} />
          <ResultTile label="Total Contributions" value={fmt(res.totalContributions)} />
          <ResultTile label="4% Rule Monthly Draw" value={fmt(monthlyGuidelineDraw)} />
        </div>
      </div>
    );
  }

  if (slug === 'credit-card') {
    const res = calculateCreditCardPayoff(amount, rate, monthlyContrib);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <NumberField id="cc-bal" label="Outstanding Card Balance" value={amount} onChange={setAmount} step={isPkr ? 5000 : 100} prefix={sym} />
          <NumberField id="cc-apr" label="Card Purchase APR (%)" value={rate} onChange={setRate} step={0.5} suffix="%" />
          <NumberField id="cc-pmt" label="Planned Monthly Payment" value={monthlyContrib} onChange={setMonthlyContrib} step={isPkr ? 2000 : 25} prefix={sym} />
        </div>

        {res.warning ? (
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 font-medium">
            {res.warning}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ResultTile label="Months to Payoff" value={`${res.monthsToPayoff ?? 0} months`} highlight />
            <ResultTile label="Estimated Total Interest" value={fmt2(res.totalInterest)} />
            <ResultTile label="Total Outlay" value={fmt2(res.totalPaid)} />
          </div>
        )}
      </div>
    );
  }

  if (slug === 'debt-payoff') {
    const base = calculateAmortizedLoan(amount, rate, termYears);
    const acceleratedPmt = base.monthlyPayment + downOrExtra;
    const accel = calculateCreditCardPayoff(amount, rate, acceleratedPmt);
    const interestSaved = Math.max(0, base.totalInterest - accel.totalInterest);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <NumberField id="dp-bal" label="Total Debt Balance" value={amount} onChange={setAmount} step={isPkr ? 10000 : 500} prefix={sym} />
          <NumberField id="dp-rate" label="Average APR (%)" value={rate} onChange={setRate} step={0.25} suffix="%" />
          <NumberField id="dp-term" label="Current Term (Years)" value={termYears} onChange={setTermYears} min={1} step={1} suffix="yrs" />
          <NumberField id="dp-extra" label="Extra Monthly Principal" value={downOrExtra} onChange={setDownOrExtra} step={isPkr ? 2500 : 25} prefix={sym} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultTile label="Accelerated Payoff" value={`${accel.monthsToPayoff ?? 0} months`} highlight />
          <ResultTile label="Interest Saved" value={fmt(interestSaved)} highlight />
          <ResultTile label="New Monthly Total" value={fmt2(acceleratedPmt)} />
        </div>
      </div>
    );
  }

  if (slug === 'budget-planner') {
    const total = needsSpend + wantsSpend + savingsSpend;
    const needsPct = total > 0 ? (needsSpend / total) * 100 : 0;
    const wantsPct = total > 0 ? (wantsSpend / total) * 100 : 0;
    const savPct = total > 0 ? (savingsSpend / total) * 100 : 0;
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <NumberField id="bg-needs" label="Monthly Needs (Housing, Food, Bills)" value={needsSpend} onChange={setNeedsSpend} step={isPkr ? 5000 : 100} prefix={sym} />
          <NumberField id="bg-wants" label="Monthly Wants (Dining, Shopping)" value={wantsSpend} onChange={setWantsSpend} step={isPkr ? 2500 : 100} prefix={sym} />
          <NumberField id="bg-save" label="Savings & Extra Debt Payoff" value={savingsSpend} onChange={setSavingsSpend} step={isPkr ? 5000 : 100} prefix={sym} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <ResultTile label="Total Monthly Allocation" value={fmt(total)} />
          <ResultTile label="Needs Share (Target ~50%)" value={`${needsPct.toFixed(1)}%`} />
          <ResultTile label="Wants Share (Target ~30%)" value={`${wantsPct.toFixed(1)}%`} />
          <ResultTile label="Savings Share (Target 20%+)" value={`${savPct.toFixed(1)}%`} highlight />
        </div>
      </div>
    );
  }

  if (slug === 'emergency-fund') {
    const targetFund = needsSpend * Math.max(1, termYears);
    const gap = Math.max(0, targetFund - amount);
    const monthsToGoal = monthlyContrib > 0 ? Math.ceil(gap / monthlyContrib) : null;
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <NumberField id="ef-exp" label="Essential Monthly Expenses" value={needsSpend} onChange={setNeedsSpend} step={isPkr ? 5000 : 100} prefix={sym} />
          <NumberField id="ef-months" label="Target Coverage (Months)" value={termYears} onChange={setTermYears} min={1} step={1} suffix="mo" />
          <NumberField id="ef-curr" label="Current Cash Reserve" value={amount} onChange={setAmount} step={isPkr ? 10000 : 500} prefix={sym} />
          <NumberField id="ef-save" label="Monthly Reserve Savings" value={monthlyContrib} onChange={setMonthlyContrib} step={isPkr ? 2500 : 50} prefix={sym} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultTile label="Target Emergency Fund" value={fmt(targetFund)} highlight />
          <ResultTile label="Remaining Gap" value={fmt(gap)} />
          <ResultTile
            label="Months to Target"
            value={gap === 0 ? 'Fully Funded' : monthsToGoal ? `${monthsToGoal} months` : 'Increase Savings'}
          />
        </div>
      </div>
    );
  }

  if (slug === 'inflation') {
    const res = calculateInflationImpact(amount, rate, termYears);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <NumberField id="inf-amt" label="Today's Amount" value={amount} onChange={setAmount} step={isPkr ? 10000 : 500} prefix={sym} />
          <NumberField id="inf-rate" label="Annual Inflation Rate (%)" value={rate} onChange={setRate} step={0.25} suffix="%" />
          <NumberField id="inf-yrs" label="Years Ahead" value={termYears} onChange={setTermYears} min={1} step={1} suffix="yrs" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultTile label={`Cost in ${termYears} Years`} value={fmt(res.futureEquivalentCost)} />
          <ResultTile label="Purchasing Power Retained" value={fmt(res.purchasingPowerInTodayTerms)} highlight />
          <ResultTile label="Cumulative Erosion" value={`-${res.purchasingPowerLossPct.toFixed(1)}%`} tone="red" />
        </div>
      </div>
    );
  }

  if (slug === 'simple-interest') {
    const res = calculateSimpleInterest(amount, rate, termYears);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <NumberField id="si-p" label="Principal Amount" value={amount} onChange={setAmount} step={isPkr ? 10000 : 500} prefix={sym} />
          <NumberField id="si-r" label="Annual Simple Rate (%)" value={rate} onChange={setRate} step={0.25} suffix="%" />
          <NumberField id="si-t" label="Time Period (Years)" value={termYears} onChange={setTermYears} min={1} step={1} suffix="yrs" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultTile label="Total Simple Interest" value={fmt2(res.totalInterest)} />
          <ResultTile label="Final Balance (P + I)" value={fmt2(res.finalAmount)} highlight />
        </div>
      </div>
    );
  }

  const pensionAmt = (amount * pensionPct) / 100;
  const taxableApprox = Math.max(0, amount - pensionAmt);
  const taxAmt = (taxableApprox * taxPct) / 100;
  const netAnnual = Math.max(0, taxableApprox - taxAmt);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <NumberField id="sal-gross" label="Annual Gross Salary" value={amount} onChange={setAmount} step={isPkr ? 50000 : 2500} prefix={sym} />
        <NumberField id="sal-pen" label="Pre-Tax Retirement / Pension (%)" value={pensionPct} onChange={setPensionPct} step={1} suffix="%" />
        <NumberField id="sal-tax" label="Est. Effective Income & Payroll Tax (%)" value={taxPct} onChange={setTaxPct} step={1} suffix="%" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ResultTile label="Est. Annual Take-Home" value={fmt(netAnnual)} highlight />
        <ResultTile label="Est. Monthly Net" value={fmt(netAnnual / 12)} highlight />
        <ResultTile label="Est. Tax Withholding" value={fmt(taxAmt)} />
        <ResultTile label="Pre-Tax Retirement" value={fmt(pensionAmt)} />
      </div>
    </div>
  );
}
