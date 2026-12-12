import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Moon,
  PieChart,
  Search,
  Sun,
  UserCircle2,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  AnalyticsChartsGrid,
  BudgetAndGoalsSection,
  DemoDataPill,
  FinanceTipsAndFaq,
  KpiCardsRow,
  ToolsWorkbench,
  TransactionsLedger,
} from '../components/FintechOverviewWidgets';

type DashboardTab = 'overview' | 'transactions' | 'budgets' | 'calculators' | 'guides';

export function DashboardPage() {
  const { theme, toggleTheme, firebaseUser, signIn, dbUser } = usePlatform();
  const navigate = useNavigate();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [topSearch, setTopSearch] = useState('');
  const [loadingSkeleton, setLoadingSkeleton] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadingSkeleton(false), 260);
    return () => window.clearTimeout(timer);
  }, [activeTab]);

  const navItems: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'budgets', label: 'Budgets & Goals', icon: PieChart },
    { id: 'calculators', label: 'Calculators', icon: Calculator },
    { id: 'guides', label: 'Tips & FAQ', icon: BookOpen },
  ];

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = topSearch.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] pb-20 md:pb-8 bg-[#F7F9FC] dark:bg-[#0A0F1C]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Collapsible Desktop Sidebar */}
          <aside
            className={`hidden md:flex flex-col justify-between shrink-0 sticky top-20 fintech-card p-3 transition-all duration-200 ${
              sidebarCollapsed ? 'w-[74px]' : 'w-60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-2 py-1.5 mb-2">
                {!sidebarCollapsed && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Workspace
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((c) => !c)}
                  aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ml-auto"
                >
                  {sidebarCollapsed ? (
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0B1F3A] text-white dark:bg-[#10B981]'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>

            {!sidebarCollapsed && (
              <div className="mt-6 p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200/80 dark:border-slate-800 space-y-2">
                <DemoDataPill label="Demo data" />
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  PKR sample figures are read-only reference balances. User entries save separately.
                </p>
                <Link
                  to="/currency-converter"
                  className="block text-[11px] font-semibold text-[#10B981] hover:underline"
                >
                  Open FX Converter →
                </Link>
              </div>
            )}
          </aside>

          {/* Main Dashboard Area */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {/* Workspace Top Bar with Search & Profile */}
            <div className="fintech-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading text-xl font-bold text-[#0F172A] dark:text-white">
                    Personal Finance Dashboard
                  </h1>
                  <DemoDataPill label="Demo data · PKR" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Balance PKR 1,245,000 · Net Savings Rate 39.5%
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <form onSubmit={handleGlobalSearch} className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={topSearch}
                    onChange={(e) => setTopSearch(e.target.value)}
                    placeholder="Search guides & tools..."
                    className="w-48 sm:w-56 pl-8 pr-3 py-2 text-xs rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                  />
                </form>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle dark mode"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F7F9FC] dark:bg-[#0A0F1C] text-slate-600 dark:text-slate-300 hover:border-[#10B981] cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  ) : (
                    <Moon className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                {firebaseUser ? (
                  <Link
                    to={dbUser?.role === 'admin' ? '/admin' : '/authors'}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-[#0F172A] dark:text-white whitespace-nowrap shrink-0"
                  >
                    <UserCircle2 className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                    <span className="max-w-[110px] truncate">
                      {firebaseUser.displayName || firebaseUser.email}
                    </span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => void signIn()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1F3A] dark:bg-[#10B981] text-white text-xs font-semibold cursor-pointer hover:opacity-95 whitespace-nowrap shrink-0"
                  >
                    <UserCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Sign In</span>
                  </button>
                )}
              </div>
            </div>

            {/* Active Workspace Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fade-up">
                <KpiCardsRow loading={loadingSkeleton} />
                <AnalyticsChartsGrid />
                <BudgetAndGoalsSection />
                <TransactionsLedger />
                <ToolsWorkbench />
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="space-y-6 animate-fade-up">
                <KpiCardsRow loading={loadingSkeleton} />
                <TransactionsLedger />
              </div>
            )}

            {activeTab === 'budgets' && (
              <div className="space-y-6 animate-fade-up">
                <BudgetAndGoalsSection />
                <AnalyticsChartsGrid />
              </div>
            )}

            {activeTab === 'calculators' && (
              <div className="space-y-6 animate-fade-up">
                <ToolsWorkbench />
              </div>
            )}

            {activeTab === 'guides' && (
              <div className="space-y-6 animate-fade-up">
                <FinanceTipsAndFaq />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Mobile Navigation Bar */}
      <nav
        aria-label="Dashboard mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#121A2B]/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 px-2 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-semibold cursor-pointer ${
                  active
                    ? 'text-[#10B981] bg-[#10B981]/10'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="truncate max-w-full px-1">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
