import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Landmark,
  Percent,
  PieChart,
  Plus,
  Search,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  DEMO_CATEGORIES,
  DEMO_FAQS,
  DEMO_GOALS,
  DEMO_KPI_SUMMARY,
  DEMO_MONTHLY_SERIES,
  DEMO_TIPS,
  DEMO_TRANSACTIONS,
  type DemoTransaction,
  type ExpenseCategory,
  type TransactionStatus,
  formatPKR,
} from '../data/demoFintechData';
import { InteractiveCalculator } from './CalculatorWidgets';

const PERSONAL_LEDGER_STORAGE_KEY = 'clickearn_personal_ledger_v1';

const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Rent',
  'Groceries',
  'Utilities',
  'Transport',
  'Education',
  'Health',
  'Shopping',
  'Other',
];

function useCountUp(target: number, durationMs = 650): number {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const from = Math.round(target * 0.88);

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (target - from) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return display;
}

function MiniSparkline({ data, stroke }: { data: number[]; stroke: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(1, max - min);
  const width = 96;
  const height = 32;
  const points = data
    .map((v, i) => {
      const x = (i / Math.max(1, data.length - 1)) * width;
      const y = height - ((v - min) / span) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function DemoDataPill({ label = 'Demo data' }: { label?: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide bg-[#D4AF37]/15 text-[#9A7B16] dark:text-[#D4AF37] border border-[#D4AF37]/30 whitespace-nowrap shrink-0">
      {label}
    </span>
  );
}

function KpiCard({
  label,
  value,
  changePct,
  positiveIsGood,
  subtitle,
  sparkline,
  accent,
}: {
  label: string;
  value: number;
  changePct: number;
  positiveIsGood: boolean;
  subtitle: string;
  sparkline: number[];
  accent: 'navy' | 'emerald' | 'red' | 'gold';
}) {
  const animated = useCountUp(value);
  const isFavorable = positiveIsGood ? changePct >= 0 : changePct <= 0;
  const sparkStroke =
    accent === 'emerald'
      ? '#10B981'
      : accent === 'red'
        ? '#EF4444'
        : accent === 'gold'
          ? '#D4AF37'
          : '#0B1F3A';

  return (
    <div className="fintech-card p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span>
          </div>
          <p className="font-heading text-2xl font-bold tabular-nums tracking-tight text-[#0F172A] dark:text-white">
            {formatPKR(animated)}
          </p>
        </div>
        <MiniSparkline data={sparkline} stroke={sparkStroke} />
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
            isFavorable ? 'text-[#10B981]' : 'text-[#EF4444]'
          }`}
        >
          {changePct >= 0 ? (
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ArrowDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{`${changePct > 0 ? '+' : ''}${changePct.toFixed(1)}% vs Nov`}</span>
        </span>
        <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{subtitle}</span>
      </div>
    </div>
  );
}

export function KpiCardsRow({ loading = false }: { loading?: boolean }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="fintech-card p-5 h-36 animate-pulse">
            <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-3" />
            <div className="h-7 w-40 bg-slate-200 dark:bg-slate-800 rounded mb-6" />
            <div className="h-3 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard {...DEMO_KPI_SUMMARY.totalBalance} accent="gold" />
      <KpiCard {...DEMO_KPI_SUMMARY.monthlyIncome} accent="emerald" />
      <KpiCard {...DEMO_KPI_SUMMARY.monthlyExpenses} accent="red" />
      <KpiCard {...DEMO_KPI_SUMMARY.monthlySavings} accent="emerald" />
    </div>
  );
}

export function AnalyticsChartsGrid() {
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number>(DEMO_MONTHLY_SERIES.length - 1);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number | null>(null);

  const maxBar = 300000;
  const activeMonth = DEMO_MONTHLY_SERIES[hoveredMonthIdx] ?? DEMO_MONTHLY_SERIES[11];

  // Donut calculations
  const totalCategorySpend = useMemo(
    () => DEMO_CATEGORIES.reduce((sum, c) => sum + c.spent, 0),
    [],
  );
  const donutSegments = useMemo(() => {
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    return DEMO_CATEGORIES.map((item, idx) => {
      const share = totalCategorySpend > 0 ? item.spent / totalCategorySpend : 0;
      const arc = share * circumference;
      const seg = {
        ...item,
        idx,
        sharePct: share * 100,
        dashArray: `${arc.toFixed(2)} ${(circumference - arc).toFixed(2)}`,
        dashOffset: -offset,
      };
      offset += arc;
      return seg;
    });
  }, [totalCategorySpend]);

  const activeSlice = activeCategoryIdx !== null ? donutSegments[activeCategoryIdx] : null;

  // Area chart calculations
  const maxCumulative = 1300000;
  const svgW = 540;
  const svgH = 190;
  const padX = 16;
  const padTop = 14;
  const padBottom = 26;
  const usableW = svgW - padX * 2;
  const usableH = svgH - padTop - padBottom;

  const areaPoints = DEMO_MONTHLY_SERIES.map((pt, i) => {
    const x = padX + (i / (DEMO_MONTHLY_SERIES.length - 1)) * usableW;
    const y = padTop + usableH - (pt.cumulativeBalance / maxCumulative) * usableH;
    return { x, y, pt };
  });

  const linePath = areaPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${areaPoints[areaPoints.length - 1].x.toFixed(1)} ${(padTop + usableH).toFixed(1)} L ${areaPoints[0].x.toFixed(1)} ${(padTop + usableH).toFixed(1)} Z`;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* 1. Income vs Expense (12 months) */}
      <div className="xl:col-span-5 fintech-card p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white">
                Income vs Expense
              </h3>
              <DemoDataPill />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              12-month cashflow breakdown ({activeMonth.month})
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#10B981]" />
              Income
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#0B1F3A] dark:bg-slate-500" />
              Expense
            </span>
          </div>
        </div>

        {/* Active month summary bar */}
        <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/70 dark:border-slate-800 mb-4 text-xs">
          <div>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">{activeMonth.month} Income</span>
            <span className="font-mono font-bold tabular-nums text-[#10B981]">{formatPKR(activeMonth.income)}</span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">{activeMonth.month} Expense</span>
            <span className="font-mono font-bold tabular-nums text-[#0F172A] dark:text-slate-200">{formatPKR(activeMonth.expenses)}</span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">Net Saved</span>
            <span className="font-mono font-bold tabular-nums text-[#D4AF37]">{formatPKR(activeMonth.savings)}</span>
          </div>
        </div>

        <div className="h-44 flex items-end gap-1.5 pt-2 border-b border-slate-200 dark:border-slate-800">
          {DEMO_MONTHLY_SERIES.map((m, i) => {
            const incH = Math.max(8, (m.income / maxBar) * 100);
            const expH = Math.max(8, (m.expenses / maxBar) * 100);
            const isActive = i === hoveredMonthIdx;
            return (
              <button
                key={m.month}
                type="button"
                onMouseEnter={() => setHoveredMonthIdx(i)}
                onFocus={() => setHoveredMonthIdx(i)}
                onClick={() => setHoveredMonthIdx(i)}
                aria-label={`${m.month}: Income ${formatPKR(m.income)}, Expenses ${formatPKR(m.expenses)}`}
                className={`flex-1 h-full flex flex-col justify-end items-center gap-1 rounded-t-lg px-0.5 transition-colors cursor-pointer ${
                  isActive ? 'bg-slate-100/80 dark:bg-slate-800/50' : ''
                }`}
              >
                <div className="w-full h-full flex items-end justify-center gap-0.5 pb-1">
                  <div
                    className="w-2.5 sm:w-3 rounded-t-sm bg-[#10B981] transition-all"
                    style={{ height: `${incH}%` }}
                  />
                  <div
                    className="w-2.5 sm:w-3 rounded-t-sm bg-[#0B1F3A] dark:bg-slate-500 transition-all"
                    style={{ height: `${expH}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 pt-1.5 px-1">
          {DEMO_MONTHLY_SERIES.map((m, i) => (
            <span key={m.month} className={i === hoveredMonthIdx ? 'font-bold text-[#0F172A] dark:text-white' : ''}>
              {m.month}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Spending by Category (Donut) */}
      <div className="xl:col-span-4 fintech-card p-5 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white">
                Spending by Category
              </h3>
              <DemoDataPill />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              December allocation across 8 categories
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row xl:flex-col 2xl:flex-row items-center gap-5 my-auto">
          <div className="relative w-36 h-36 shrink-0">
            <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90" role="img" aria-label="Monthly spending donut chart">
              <circle
                cx="72"
                cy="72"
                r="56"
                fill="none"
                stroke="currentColor"
                className="text-slate-100 dark:text-slate-800"
                strokeWidth="18"
              />
              {donutSegments.map((seg) => (
                <circle
                  key={seg.category}
                  cx="72"
                  cy="72"
                  r="56"
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={activeCategoryIdx === seg.idx ? 21 : 18}
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                  className="transition-all cursor-pointer"
                  onMouseEnter={() => setActiveCategoryIdx(seg.idx)}
                  onMouseLeave={() => setActiveCategoryIdx(null)}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-3">
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                {activeSlice ? activeSlice.category : 'Total Spent'}
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-[#0F172A] dark:text-white">
                {formatPKR(activeSlice ? activeSlice.spent : totalCategorySpend)}
              </span>
              {activeSlice && (
                <span className="text-[10px] font-mono text-[#10B981]">
                  {activeSlice.sharePct.toFixed(1)}%
                </span>
              )}
            </div>
          </div>

          <div className="w-full grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
            {donutSegments.map((seg) => (
              <button
                key={seg.category}
                type="button"
                onMouseEnter={() => setActiveCategoryIdx(seg.idx)}
                onMouseLeave={() => setActiveCategoryIdx(null)}
                onClick={() => setActiveCategoryIdx(activeCategoryIdx === seg.idx ? null : seg.idx)}
                className={`flex items-center justify-between gap-1.5 text-left px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeCategoryIdx === seg.idx
                    ? 'bg-slate-100 dark:bg-slate-800'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate text-[#0F172A] dark:text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                  <span className="truncate">{seg.category}</span>
                </span>
                <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {seg.sharePct.toFixed(0)}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Savings Growth (Area) */}
      <div className="xl:col-span-3 fintech-card p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white">
              Savings Growth
            </h3>
            <DemoDataPill />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cumulative goal & reserve balance
          </p>
          <p className="font-heading text-xl font-bold tabular-nums text-[#10B981] mt-2">
            {formatPKR(DEMO_MONTHLY_SERIES[DEMO_MONTHLY_SERIES.length - 1].cumulativeBalance)}
          </p>
        </div>

        <div className="mt-4">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44 overflow-visible" role="img" aria-label="12 month savings growth area chart">
            <defs>
              <linearGradient id="savingsAreaFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75, 1].map((g) => {
              const y = padTop + usableH * (1 - g);
              return (
                <line
                  key={g}
                  x1={padX}
                  x2={svgW - padX}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              );
            })}
            <path d={areaPath} fill="url(#savingsAreaFill)" />
            <path d={linePath} fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {areaPoints.map((p, idx) => (
              <g key={p.pt.month}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={idx === hoveredMonthIdx ? 5.5 : 3.2}
                  fill={idx === hoveredMonthIdx ? '#D4AF37' : '#10B981'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                {idx % 3 === 0 || idx === areaPoints.length - 1 ? (
                  <text
                    x={p.x}
                    y={svgH - 6}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                  >
                    {p.pt.month}
                  </text>
                ) : null}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

export function BudgetAndGoalsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Category Budget Progress */}
      <div className="lg:col-span-6 fintech-card p-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-white">
                Monthly Budgets
              </h3>
              <DemoDataPill />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              PKR 172,400 spent across PKR 190,000 planned monthly limits
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          {DEMO_CATEGORIES.map((item) => {
            const pct = Math.min(100, (item.spent / item.budget) * 100);
            const remaining = Math.max(0, item.budget - item.spent);
            const isFull = pct >= 98;
            return (
              <div key={item.category}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="font-semibold text-[#0F172A] dark:text-slate-200">{item.category}</span>
                  </div>
                  <div className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-[#0F172A] dark:text-white">{formatPKR(item.spent)}</span>
                    <span className="text-slate-400 dark:text-slate-500"> / {formatPKR(item.budget)}</span>
                    <span className="ml-2 text-[11px] text-slate-500 dark:text-slate-400">
                      ({remaining === 0 ? 'At cap' : `${formatPKR(remaining)} left`})
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${isFull ? 'bg-[#D4AF37]' : 'bg-[#10B981]'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Savings Goals */}
      <div className="lg:col-span-6 fintech-card p-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-white">
                Savings Goals
              </h3>
              <DemoDataPill />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              PKR 1,245,000 allocated across 4 target milestones
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>PKR 112,600 / mo</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DEMO_GOALS.map((goal) => {
            const pct = Math.min(100, (goal.saved / goal.target) * 100);
            return (
              <div
                key={goal.id}
                className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-heading text-sm font-bold text-[#0F172A] dark:text-white">
                      {goal.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Target: {goal.targetDate}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#10B981] tabular-nums">
                    {pct.toFixed(0)}%
                  </span>
                </div>

                <div>
                  <div className="w-full h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full bg-[#10B981]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-[#0F172A] dark:text-white">{formatPKR(goal.saved)}</span>
                    <span className="text-slate-500 dark:text-slate-400">of {formatPKR(goal.target)}</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-800 pt-2">
                  Auto-contribution: <span className="font-mono font-semibold text-[#0F172A] dark:text-slate-200">{formatPKR(goal.monthlyContribution)}/mo</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function TransactionsLedger() {
  const [ledgerMode, setLedgerMode] = useState<'demo' | 'personal'>('demo');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ExpenseCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | TransactionStatus>('All');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  // Separate user-entered local transactions that NEVER mix with or overwrite Demo data
  const [personalTransactions, setPersonalTransactions] = useState<DemoTransaction[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(PERSONAL_LEDGER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DemoTransaction[]) : [];
    } catch {
      return [];
    }
  });

  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<ExpenseCategory>('Groceries');
  const [newType, setNewType] = useState<'expense' | 'income'>('expense');
  const [newAmount, setNewAmount] = useState('');
  const [newStatus, setNewStatus] = useState<TransactionStatus>('Completed');

  const savePersonal = (next: DemoTransaction[]) => {
    setPersonalTransactions(next);
    try {
      localStorage.setItem(PERSONAL_LEDGER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleAddPersonalEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseFloat(newAmount);
    if (!newDesc.trim() || !Number.isFinite(numeric) || numeric <= 0) return;

    const entry: DemoTransaction = {
      id: `USR-${Date.now().toString().slice(-5)}`,
      date: new Date().toISOString().slice(0, 10),
      description: newDesc.trim(),
      category: newCategory,
      amount: Math.round(numeric),
      type: newType,
      status: newStatus,
    };
    savePersonal([entry, ...personalTransactions]);
    setNewDesc('');
    setNewAmount('');
    setPage(1);
  };

  const activeSource = ledgerMode === 'demo' ? DEMO_TRANSACTIONS : personalTransactions;

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeSource.filter((row) => {
      if (categoryFilter !== 'All' && row.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && row.status !== statusFilter) return false;
      if (q && !row.description.toLowerCase().includes(q) && !row.category.toLowerCase().includes(q) && !row.id.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activeSource, categoryFilter, statusFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = filteredRows.slice((safePage - 1) * pageSize, safePage * pageSize);

  const statusClasses = (status: TransactionStatus) => {
    if (status === 'Completed') {
      return 'bg-[#10B981]/12 text-[#0D9468] dark:text-[#10B981] border-[#10B981]/25';
    }
    if (status === 'Pending') {
      return 'bg-[#D4AF37]/15 text-[#9A7B16] dark:text-[#D4AF37] border-[#D4AF37]/30';
    }
    return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  };

  return (
    <div className="fintech-card p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-white">
              Recent Transactions
            </h3>
            {ledgerMode === 'demo' ? (
              <DemoDataPill label="Demo data (25 PKR entries)" />
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#10B981]/15 text-[#0D9468] dark:text-[#10B981] border border-[#10B981]/30">
                My Local Entries ({personalTransactions.length})
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Search, filter by category or settlement status, or switch to your own separate local ledger.
          </p>
        </div>

        {/* Isolated Data Mode Switch */}
        <div className="inline-flex rounded-xl p-1 bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 self-start">
          <button
            type="button"
            onClick={() => {
              setLedgerMode('demo');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              ledgerMode === 'demo'
                ? 'bg-[#0B1F3A] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Demo Snapshot
          </button>
          <button
            type="button"
            onClick={() => {
              setLedgerMode('personal');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              ledgerMode === 'personal'
                ? 'bg-[#10B981] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            My Entries ({personalTransactions.length})
          </button>
        </div>
      </div>

      {/* Add personal entry form when in personal mode */}
      {ledgerMode === 'personal' && (
        <form
          onSubmit={handleAddPersonalEntry}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 p-4 mb-5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800"
        >
          <input
            type="text"
            placeholder="Transaction description"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            required
            className="lg:col-span-2 px-3 py-2 text-xs bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981]"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as ExpenseCategory)}
            className="px-3 py-2 text-xs bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981]"
          >
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as 'expense' | 'income')}
            className="px-3 py-2 text-xs bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981]"
          >
            <option value="expense">Expense (-)</option>
            <option value="income">Income (+)</option>
          </select>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Amount (PKR)"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            required
            className="px-3 py-2 text-xs font-mono bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#0D9F6E] text-white text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Entry</span>
          </button>
        </form>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search description, category, or ID..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 rounded-xl text-[#0F172A] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex items-center">
            <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" aria-hidden="true" />
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as 'All' | ExpenseCategory);
                setPage(1);
              }}
              className="pl-8 pr-7 py-2 text-xs bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981] cursor-pointer"
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'All' | TransactionStatus);
              setPage(1);
            }}
            className="px-3 py-2 text-xs bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 rounded-xl text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#10B981] cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Scheduled">Scheduled</option>
          </select>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
        <table className="w-full text-left text-xs min-w-[640px]">
          <thead className="bg-[#F7F9FC] dark:bg-[#0A0F1C] border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="py-3 px-4 font-semibold">Date</th>
              <th className="py-3 px-4 font-semibold">Description</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Amount</th>
              {ledgerMode === 'personal' && <th className="py-3 px-3 text-right font-semibold">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {paginatedRows.length === 0 ? (
              <tr>
                <td colSpan={ledgerMode === 'personal' ? 6 : 5} className="py-10 px-4 text-center text-slate-500 dark:text-slate-400">
                  {ledgerMode === 'personal' && personalTransactions.length === 0
                    ? 'No personal transactions saved yet. Add your first PKR entry above — demo data remains completely separate.'
                    : 'No transactions match your search or filters.'}
                </td>
              </tr>
            ) : (
              paginatedRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#0F172A] dark:text-slate-100">
                    <div className="flex items-center gap-2">
                      <span>{row.description}</span>
                      <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">{row.id}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${statusClasses(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 font-mono font-bold tabular-nums text-right whitespace-nowrap ${
                      row.type === 'income' ? 'text-[#10B981]' : 'text-[#0F172A] dark:text-slate-100'
                    }`}
                  >
                    {formatPKR(row.type === 'income' ? row.amount : -row.amount, true)}
                  </td>
                  {ledgerMode === 'personal' && (
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => savePersonal(personalTransactions.filter((t) => t.id !== row.id))}
                        aria-label={`Remove ${row.description}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Showing {filteredRows.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–
          {Math.min(safePage * pageSize, filteredRows.length)} of {filteredRows.length} entries
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#10B981]"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span className="px-2.5 font-mono tabular-nums text-[#0F172A] dark:text-white font-semibold">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#10B981]"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ToolsWorkbench({ defaultTool = 'loan-repayment' }: { defaultTool?: 'loan-repayment' | 'savings-goal' | 'zakat' }) {
  const [activeTool, setActiveTool] = useState<'loan-repayment' | 'savings-goal' | 'zakat'>(defaultTool);

  const tabs: { slug: 'loan-repayment' | 'savings-goal' | 'zakat'; label: string }[] = [
    { slug: 'loan-repayment', label: 'Loan / EMI Calculator' },
    { slug: 'savings-goal', label: 'Savings Calculator' },
    { slug: 'zakat', label: 'Zakat Calculator' },
  ];

  return (
    <div className="fintech-card p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-1">
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Financial Calculators</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-[#0F172A] dark:text-white">
            Loan / EMI, Savings &amp; Zakat Workbench
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setActiveTool(tab.slug)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTool === tab.slug
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#10B981]'
                  : 'bg-[#F7F9FC] dark:bg-[#0A0F1C] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#10B981]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <Link
            to="/financial-calculators"
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#10B981] hover:underline whitespace-nowrap shrink-0"
          >
            All 15 Tools →
          </Link>
        </div>
      </div>

      <InteractiveCalculator key={activeTool} slug={activeTool} currencyOverride="PKR " />
    </div>
  );
}

export function FinanceTipsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(DEMO_FAQS[0].id);

  const renderTipIcon = (icon: (typeof DEMO_TIPS)[number]['icon']) => {
    const cls = 'w-5 h-5 text-[#10B981]';
    if (icon === 'shield') return <ShieldCheck className={cls} aria-hidden="true" />;
    if (icon === 'pie') return <PieChart className={cls} aria-hidden="true" />;
    if (icon === 'trending') return <TrendingUp className={cls} aria-hidden="true" />;
    if (icon === 'landmark') return <Landmark className={cls} aria-hidden="true" />;
    if (icon === 'percent') return <Percent className={cls} aria-hidden="true" />;
    return <Wallet className={cls} aria-hidden="true" />;
  };

  return (
    <div className="space-y-12">
      {/* 6 Financial Tips */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-1">
              Practical Playbook
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
              6 Core Money Management Principles
            </h2>
          </div>
          <Link to="/personal-finance" className="text-xs font-semibold text-[#10B981] hover:underline whitespace-nowrap shrink-0">
            Explore Personal Finance Guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEMO_TIPS.map((tip) => (
            <div key={tip.id} className="fintech-card p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 flex items-center justify-center shrink-0">
                  {renderTipIcon(tip.icon)}
                </div>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {tip.tag}
                </span>
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white mb-1.5">
                  {tip.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {tip.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Item FAQ Accordion */}
      <section className="fintech-card p-6 sm:p-8">
        <div className="max-w-3xl mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-1">
            Questions &amp; Methodology
          </p>
          <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {DEMO_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-4 first:pt-0 last:pb-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1"
                >
                  <span className="font-heading text-sm sm:text-base font-semibold text-[#0F172A] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#10B981]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-4xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
