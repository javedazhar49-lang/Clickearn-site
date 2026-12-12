import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Calculator,
  Coins,
  CreditCard,
  Film,
  Globe2,
  Home,
  Landmark,
  LineChart,
  PiggyBank,
  Receipt,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ArticleRecord } from '../types/clickearn';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterBlock } from '../components/NewsletterBlock';
import { ResilientBannerImage } from '../components/ResilientBannerImage';
import { TopicVideoPlayer } from '../components/TopicVideoPlayer';
import {
  AnalyticsChartsGrid,
  BudgetAndGoalsSection,
  DemoDataPill,
  FinanceTipsAndFaq,
  KpiCardsRow,
  ToolsWorkbench,
  TransactionsLedger,
} from '../components/FintechOverviewWidgets';
import { DEMO_GOALS, DEMO_KPI_SUMMARY, formatPKR } from '../data/demoFintechData';
import { getTopicMedia } from '../data/topicMedia';

const CATEGORY_ICONS: Record<string, typeof PiggyBank> = {
  'personal-finance': PiggyBank,
  banking: Landmark,
  loans: Banknote,
  mortgages: Home,
  'credit-cards': CreditCard,
  insurance: ShieldCheck,
  investing: TrendingUp,
  stocks: LineChart,
  crypto: Coins,
  'business-finance': Building2,
  'tax-planning': Receipt,
  retirement: Globe2,
};

const TOPIC_DEFAULT_CALC: Record<string, string> = {
  'personal-finance': 'budget-planner',
  banking: 'savings-goal',
  loans: 'loan-repayment',
  mortgages: 'mortgage',
  'credit-cards': 'credit-card',
  insurance: 'emergency-fund',
  investing: 'compound-interest',
  stocks: 'investment-growth',
  crypto: 'investment-growth',
  'business-finance': 'loan-repayment',
  'tax-planning': 'salary-tax-estimator',
  retirement: 'retirement',
};

export function HomePage() {
  const { market, activeCountry, categories, authors } = usePlatform();
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [loadingArticles, setLoadingArticles] = useState(true);
  const [videoTopicSlug, setVideoTopicSlug] = useState('personal-finance');
  const [articleTopicFilter, setArticleTopicFilter] = useState('all');
  const [showAllArticles, setShowAllArticles] = useState(false);

  useEffect(() => {
    document.title = 'CLICK EARN — Take Control of Your Money';
  }, []);

  useEffect(() => {
    let active = true;
    setLoadingArticles(true);
    fetch(`/api/articles?country=${encodeURIComponent(market)}`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setArticles(data.articles ?? []);
      })
      .catch(() => {
        if (active) setArticles([]);
      })
      .finally(() => {
        if (active) setLoadingArticles(false);
      });
    return () => {
      active = false;
    };
  }, [market]);

  const authorMap = new Map(authors.map((a) => [a.id, a]));
  const activeVideoTopic = getTopicMedia(videoTopicSlug);
  const activeVideoCat = categories.find((c) => c.slug === videoTopicSlug);
  const filteredArticles =
    articleTopicFilter === 'all'
      ? articles
      : articles.filter((a) => a.categorySlug === articleTopicFilter);
  const visibleArticles =
    articleTopicFilter === 'all' && !showAllArticles
      ? filteredArticles.slice(0, 6)
      : filteredArticles;

  return (
    <div className="bg-[#F7F9FC] dark:bg-[#0A0F1C]">
      {/* Dark Green Architectural Fintech Hero */}
      <section className="relative overflow-hidden hero-fintech-surface text-white border-b border-emerald-900/80">
        {/* Precision Architectural Grid */}
        <div className="pointer-events-none absolute inset-0 hero-fintech-grid" aria-hidden="true" />

        {/* Architectural Financial Curves & Geometric Design */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#04241B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroLineStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.12" />
              <stop offset="55%" stopColor="#10B981" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Concentric Orbital Financial Rings */}
          <circle cx="1120" cy="240" r="340" fill="none" stroke="#34D399" strokeOpacity="0.09" strokeWidth="1" />
          <circle cx="1120" cy="240" r="250" fill="none" stroke="#D4AF37" strokeOpacity="0.10" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="1120" cy="240" r="165" fill="none" stroke="#10B981" strokeOpacity="0.14" strokeWidth="1" />

          {/* Sweeping Growth Area & Primary Trend Trajectory */}
          <path
            d="M0 455 C 240 430, 410 345, 650 360 C 890 375, 1110 215, 1440 115 L 1440 520 L 0 520 Z"
            fill="url(#heroCurveFill)"
          />
          <path
            d="M0 455 C 240 430, 410 345, 650 360 C 890 375, 1110 215, 1440 115"
            fill="none"
            stroke="url(#heroLineStroke)"
            strokeWidth="2"
          />
          <path
            d="M0 490 C 310 465, 510 395, 760 405 C 980 412, 1190 275, 1440 190"
            fill="none"
            stroke="#6EE7B7"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />

          {/* Subtle Coordinate Node Markers */}
          <circle cx="650" cy="360" r="4" fill="#10B981" fillOpacity="0.45" />
          <circle cx="1120" cy="222" r="4.5" fill="#D4AF37" fillOpacity="0.55" />
          <circle cx="1120" cy="222" r="11" fill="none" stroke="#D4AF37" strokeOpacity="0.28" strokeWidth="1" />
        </svg>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
                <span className="w-7 h-[2px] bg-[#D4AF37]" aria-hidden="true" />
                <span>{activeCountry?.name ?? 'Global'} Edition · CLICK EARN</span>
              </div>

              <h1
                className="font-heading font-extrabold text-white tracking-tight leading-[1.06]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.7rem)', textWrap: 'balance' }}
              >
                Take Control of{' '}
                <span className="text-[#34D399]">Your Money</span>
              </h1>

              <p className="text-base sm:text-lg text-emerald-50/85 leading-relaxed max-w-xl">
                Track household cashflow, organize budgets and savings milestones, run EMI,
                compound savings, and Zakat math, and explore independent finance research.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl shadow-[0_10px_25px_-6px_rgba(16,185,129,0.45)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Live Dashboard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#tools-workbench"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-emerald-200/25 backdrop-blur-xs rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Try Calculators</span>
                </a>
                <Link
                  to="/articles"
                  className="px-2 py-2 text-sm font-semibold text-emerald-100 hover:text-[#D4AF37] whitespace-nowrap shrink-0 transition-colors"
                >
                  Browse Guides →
                </Link>
              </div>
            </div>

            {/* Interactive Dashboard Preview Card */}
            <div className="lg:col-span-6 animate-fade-up">
              <div className="fintech-card p-6 sm:p-7 space-y-5 bg-white dark:bg-[#121A2B] border-emerald-950/15 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Total Liquid Balance
                      </span>
                      <DemoDataPill />
                    </div>
                    <p className="font-heading text-3xl sm:text-4xl font-extrabold tabular-nums tracking-tight text-[#0B1F3A] dark:text-white">
                      {formatPKR(DEMO_KPI_SUMMARY.totalBalance.value)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#10B981]/10 text-[#10B981] text-xs font-bold tabular-nums shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>+9.9%</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/70 dark:border-slate-800">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Monthly Income
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold tabular-nums text-[#10B981]">
                      {formatPKR(DEMO_KPI_SUMMARY.monthlyIncome.value)}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/70 dark:border-slate-800">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Expenses
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold tabular-nums text-[#0F172A] dark:text-white">
                      {formatPKR(DEMO_KPI_SUMMARY.monthlyExpenses.value)}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/70 dark:border-slate-800">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Monthly Savings
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold tabular-nums text-[#D4AF37]">
                      {formatPKR(DEMO_KPI_SUMMARY.monthlySavings.value)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {DEMO_GOALS.slice(0, 2).map((g) => {
                    const pct = Math.round((g.saved / g.target) * 100);
                    return (
                      <div key={g.id}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-semibold text-[#0F172A] dark:text-slate-200">
                            {g.name}
                          </span>
                          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {formatPKR(g.saved)} / {formatPKR(g.target)} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div className="h-full rounded-full bg-[#10B981]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    8 budget categories · 25 sample PKR entries
                  </span>
                  <Link
                    to="/dashboard"
                    className="font-semibold text-[#10B981] hover:underline whitespace-nowrap shrink-0"
                  >
                    Open Full Workspace →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Snapshot: KPIs, Charts, Budgets & Goals, Transactions */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                Cashflow &amp; Analytics
              </p>
              <DemoDataPill label="Demo data · PKR" />
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
              Complete Household Money Overview
            </h2>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-[#10B981] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open Sidebar Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <KpiCardsRow />
        <AnalyticsChartsGrid />
        <BudgetAndGoalsSection />
        <TransactionsLedger />
      </section>

      {/* Loan / EMI, Savings & Zakat Workbench */}
      <section id="tools-workbench" className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6">
        <ToolsWorkbench />
      </section>

      {/* Sponsored Ad Placements */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 space-y-4">
        <AdSlot placementKey="header_leaderboard" />
        <AdSlot placementKey="mobile_top" />
        <AdSlot placementKey="hero_banner" />
      </div>

      {/* All 12 Featured Finance Categories */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider mb-1">
              Knowledge Directory · All 12 Topics
            </p>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-[#0F172A] dark:text-white">
              Explore Core Financial Categories
            </h2>
          </div>
          <Link
            to="/compare"
            className="text-sm font-semibold text-[#0B1F3A] dark:text-[#10B981] hover:underline whitespace-nowrap shrink-0"
          >
            View Product Comparison Hub →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.slug] ?? PiggyBank;
            const topicMedia = getTopicMedia(cat.slug);
            return (
              <Link
                key={cat.slug}
                to={`/${cat.slug}`}
                className="fintech-card overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#0B1F3A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
                    <ResilientBannerImage
                      src={topicMedia.imageUrl}
                      alt={topicMedia.imageAlt}
                      fallbackTitle={cat.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                      <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white">
                        {cat.name}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 group-hover:text-[#10B981]">
                  <span className="inline-flex items-center gap-1">
                    <span>Explore Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {topicMedia.durationLabel}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Interactive Financial Video Academy */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
        <div className="fintech-card p-6 lg:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider mb-1 inline-flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interactive Financial Video Academy</span>
              </p>
              <h2 className="font-heading text-2xl lg:text-3xl font-bold text-[#0F172A] dark:text-white">
                Topic Briefings Across Every Finance Category
              </h2>
            </div>
            <Link
              to={`/${videoTopicSlug}`}
              className="text-xs font-semibold text-[#0B1F3A] dark:text-[#10B981] underline whitespace-nowrap shrink-0"
            >
              Open Full {activeVideoCat?.name ?? activeVideoTopic.topicName} Hub →
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const selected = videoTopicSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setVideoTopicSlug(cat.slug)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#0B1F3A] dark:bg-[#10B981] text-white border-transparent'
                      : 'bg-[#F7F9FC] dark:bg-[#0A0F1C] text-[#0F172A] dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#10B981]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <TopicVideoPlayer topic={activeVideoTopic} />
            </div>
            <div className="lg:col-span-4 bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1F3A]">
                <ResilientBannerImage
                  src={activeVideoTopic.imageUrl}
                  alt={activeVideoTopic.imageAlt}
                  fallbackTitle={activeVideoTopic.topicName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#10B981]">
                  {activeVideoTopic.topicName} · {activeVideoTopic.durationLabel}
                </p>
                <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white mt-1">
                  {activeVideoTopic.videoTitle}
                </h3>
                {activeVideoCat && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {activeVideoCat.description}
                  </p>
                )}
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Link
                  to={`/${videoTopicSlug}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-[#10B981] hover:opacity-95 rounded-xl transition-opacity"
                >
                  <span>Read {activeVideoTopic.topicName} Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to={`/calculators/${TOPIC_DEFAULT_CALC[videoTopicSlug] ?? 'compound-interest'}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F172A] dark:text-slate-200 bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-700 hover:border-[#10B981] rounded-xl transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>Open Companion Calculator</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 flex flex-col items-center gap-4">
        <AdSlot placementKey="mobile_in_content" />
        <AdSlot placementKey="sidebar_1" />
      </div>

      {/* Published Editorial Research & Guides */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider mb-1">
              Editorial Guides · {market} &amp; Global
            </p>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-[#0F172A] dark:text-white">
              Featured Financial Research &amp; Guides
            </h2>
          </div>
          <Link to="/articles" className="text-sm font-semibold text-[#0B1F3A] dark:text-[#10B981] hover:underline">
            Browse All Published Articles →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            onClick={() => setArticleTopicFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              articleTopicFilter === 'all'
                ? 'bg-[#0B1F3A] dark:bg-[#10B981] text-white border-transparent'
                : 'bg-white dark:bg-[#121A2B] text-[#0F172A] dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#10B981]'
            }`}
          >
            All Topics ({articles.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setArticleTopicFilter(cat.slug)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                articleTopicFilter === cat.slug
                  ? 'bg-[#0B1F3A] dark:bg-[#10B981] text-white border-transparent'
                  : 'bg-white dark:bg-[#121A2B] text-[#0F172A] dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#10B981]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="flex-1 min-w-0 w-full">
            {loadingArticles ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-80 rounded-2xl bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 animate-pulse" />
                ))}
              </div>
            ) : visibleArticles.length === 0 ? (
              <div className="fintech-card p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  No published guides matched this filter in {market} view.
                </p>
                <button
                  type="button"
                  onClick={() => setArticleTopicFilter('all')}
                  className="text-xs font-semibold text-[#10B981] underline cursor-pointer"
                >
                  Show all available guides
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {visibleArticles.map((art) => (
                    <ArticleCard
                      key={art.id}
                      article={art}
                      author={authorMap.get(art.authorId)}
                    />
                  ))}
                </div>
                {articleTopicFilter === 'all' && filteredArticles.length > 6 && (
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAllArticles((prev) => !prev)}
                      className="px-5 py-2.5 text-xs font-semibold text-[#0B1F3A] dark:text-white bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-700 hover:border-[#10B981] rounded-xl cursor-pointer"
                    >
                      {showAllArticles
                        ? 'Show Fewer Guides'
                        : `Show All ${filteredArticles.length} Topic Guides`}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
          <div className="hidden lg:block w-[190px] shrink-0 lg:sticky lg:top-28">
            <AdSlot placementKey="sidebar_2" />
          </div>
        </div>
      </section>

      {/* 6 Financial Tips & 6-Item FAQ Accordion */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
        <FinanceTipsAndFaq />
      </section>

      {/* Editorial Standards & Newsletter */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-8">
        <div className="fintech-card p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider">
              Editorial Integrity
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
              How CLICK EARN Researches, Reviews &amp; Updates Content
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every guide identifies its jurisdiction, cites primary public rules, separates
              factual regulations from planning assumptions, and passes editorial review. Sample
              balances are strictly labeled as demo data.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/editorial-policy"
              className="px-4 py-2.5 text-xs font-semibold text-[#0F172A] dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-[#F7F9FC] dark:bg-[#0A0F1C] hover:border-[#10B981] rounded-xl"
            >
              Editorial Policy
            </Link>
            <Link
              to="/fact-checking"
              className="px-4 py-2.5 text-xs font-semibold text-[#0F172A] dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-[#F7F9FC] dark:bg-[#0A0F1C] hover:border-[#10B981] rounded-xl"
            >
              Fact-Checking Process
            </Link>
            <Link
              to="/authors"
              className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-[#10B981] hover:opacity-95 rounded-xl"
            >
              Editorial Team
            </Link>
          </div>
        </div>

        <NewsletterBlock />
        <AdSlot placementKey="footer_banner" />
      </section>
    </div>
  );
}
