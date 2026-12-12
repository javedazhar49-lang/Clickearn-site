import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Globe,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { MarketCode } from '../types/clickearn';
import { ClickEarnLogo } from './ClickEarnLogo';

const MEGA_MENU_GROUPS = [
  {
    label: 'Personal & Banking',
    links: [
      { to: '/personal-finance', title: 'Personal Finance', desc: 'Budgeting, emergency reserves & debt' },
      { to: '/banking', title: 'Banking & Savings', desc: 'Online banks, savings & deposit limits' },
      { to: '/credit-cards', title: 'Credit Cards', desc: 'Credit scores, cashback & APR math' },
    ],
  },
  {
    label: 'Borrowing & Protection',
    links: [
      { to: '/loans', title: 'Loans', desc: 'Personal, auto, student & business loans' },
      { to: '/mortgages', title: 'Mortgages', desc: 'Home financing, amortization & offsets' },
      { to: '/insurance', title: 'Insurance', desc: 'Term life, health, auto & home coverage' },
    ],
  },
  {
    label: 'Wealth & Business',
    links: [
      { to: '/investing', title: 'Investing', desc: 'ETFs, mutual funds, bonds & asset mix' },
      { to: '/stocks', title: 'Stocks', desc: 'Equity fundamentals & dividend safety' },
      { to: '/crypto', title: 'Cryptocurrency', desc: 'Blockchain mechanics, custody & risks' },
      { to: '/business-finance', title: 'Business Finance', desc: 'Working capital & startup cashflow' },
      { to: '/tax-planning', title: 'Tax Planning', desc: 'Marginal brackets & tax wrappers' },
      { to: '/retirement', title: 'Retirement', desc: '401(k), IRA, ISA, RRSP & Superannuation' },
    ],
  },
];

export function SiteHeader() {
  const {
    market,
    setMarket,
    countries,
    firebaseUser,
    dbUser,
    signIn,
    signOutUser,
    theme,
    toggleTheme,
  } = usePlatform();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) return;
    setMobileOpen(false);
    setMegaOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const isStaff =
    dbUser && ['super_admin', 'admin', 'editor', 'author', 'reviewer'].includes(dbUser.role);

  return (
    <header className="sticky top-0 z-40">
      {/* Compact Market & Account Utility Strip */}
      <div className="bg-[#0B1F3A] dark:bg-[#070B14] text-slate-300 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-3 truncate">
            <span className="font-semibold tracking-[0.1em] uppercase text-[#D4AF37] whitespace-nowrap">
              Smart Finance. Better Decisions.
            </span>
            <span className="hidden md:inline text-slate-500" aria-hidden="true">|</span>
            <span className="hidden md:inline text-slate-300">
              US · UK · Canada · Australia · Global Edition
            </span>
          </div>

          <div className="flex items-center gap-3.5 shrink-0">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3 h-3 text-[#10B981]" aria-hidden="true" />
              <label htmlFor="market-selector" className="sr-only">
                Select Country Market
              </label>
              <select
                id="market-selector"
                value={market}
                onChange={(e) => setMarket(e.target.value as MarketCode)}
                className="bg-transparent text-white border border-white/15 rounded-lg px-2 py-0.5 text-[11px] font-medium focus:outline-none focus:border-[#10B981] cursor-pointer"
              >
                {(countries.length > 0
                  ? countries
                  : [
                      { code: 'US', name: 'United States', currencyCode: 'USD' },
                      { code: 'UK', name: 'United Kingdom', currencyCode: 'GBP' },
                      { code: 'CA', name: 'Canada', currencyCode: 'CAD' },
                      { code: 'AU', name: 'Australia', currencyCode: 'AUD' },
                      { code: 'GLOBAL', name: 'Global', currencyCode: 'USD' },
                    ]
                ).map((c) => (
                  <option key={c.code} value={c.code} className="bg-[#0B1F3A] text-white">
                    {c.code} ({c.currencyCode})
                  </option>
                ))}
              </select>
            </div>

            {firebaseUser ? (
              <div className="flex items-center gap-3">
                {isStaff && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1 text-[#D4AF37] hover:underline font-medium whitespace-nowrap"
                  >
                    <Shield className="w-3 h-3" aria-hidden="true" />
                    <span>Admin CMS</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  <LogOut className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void signIn()}
                className="inline-flex items-center gap-1 text-slate-200 hover:text-[#10B981] font-medium whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3 h-3" aria-hidden="true" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Fintech Navigation Bar */}
      <div className="bg-white/95 dark:bg-[#121A2B]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-[0_2px_12px_rgba(11,31,58,0.04)]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0" onClick={() => setMegaOpen(false)}>
            <ClickEarnLogo />
          </Link>

          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-6 text-[13px] font-semibold">
            <Link
              to="/dashboard"
              onClick={() => setMegaOpen(false)}
              className="text-[#0F172A] dark:text-slate-100 hover:text-[#10B981] transition-colors whitespace-nowrap shrink-0"
            >
              Dashboard
            </Link>
            <Link
              to="/financial-calculators"
              onClick={() => setMegaOpen(false)}
              className="text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Calculators
            </Link>
            <Link
              to="/currency-converter"
              onClick={() => setMegaOpen(false)}
              className="text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Currency FX
            </Link>
            <Link
              to="/compare"
              onClick={() => setMegaOpen(false)}
              className="text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Compare
            </Link>
            <Link
              to="/articles"
              onClick={() => setMegaOpen(false)}
              className="text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Guides
            </Link>
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                megaOpen
                  ? 'text-[#10B981]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
              }`}
            >
              <span>All Topics</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tools & guides..."
                aria-label="Search CLICK EARN"
                className="w-44 lg:w-52 pl-8 pr-3 py-1.5 text-xs bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#10B981] transition-colors"
              />
            </form>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F9FC] dark:bg-[#0A0F1C] text-slate-700 dark:text-slate-200 hover:border-[#10B981] transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#0B1F3A]" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/dashboard"
              onClick={() => setMegaOpen(false)}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close mobile menu' : 'Open mobile menu'}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 text-[#0B1F3A] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {megaOpen && (
        <div className="hidden xl:block bg-white dark:bg-[#121A2B] text-[#0F172A] dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="max-w-[1360px] mx-auto px-6 py-8 grid grid-cols-4 gap-8">
            {MEGA_MENU_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="text-xs font-bold tracking-wide text-slate-400 uppercase mb-3">
                  {group.label}
                </p>
                <div className="space-y-2">
                  {group.links.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMegaOpen(false)}
                      className="block p-2 -mx-2 rounded-xl hover:bg-[#F7F9FC] dark:hover:bg-[#0A0F1C] transition-colors"
                    >
                      <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#10B981] uppercase mb-2">Tools &amp; Trust</p>
                <div className="space-y-2 text-sm font-medium text-[#0B1F3A] dark:text-slate-200">
                  <Link
                    to="/dashboard"
                    onClick={() => setMegaOpen(false)}
                    className="block hover:text-[#10B981]"
                  >
                    Personal Finance Dashboard
                  </Link>
                  <Link
                    to="/calculators/zakat"
                    onClick={() => setMegaOpen(false)}
                    className="block hover:text-[#10B981]"
                  >
                    Zakat Calculator
                  </Link>
                  <Link
                    to="/currency-converter"
                    onClick={() => setMegaOpen(false)}
                    className="block hover:text-[#10B981]"
                  >
                    Live Currency Converter
                  </Link>
                  <Link
                    to="/authors"
                    onClick={() => setMegaOpen(false)}
                    className="block hover:text-[#10B981]"
                  >
                    Authors &amp; Review Board
                  </Link>
                  <Link
                    to="/editorial-policy"
                    onClick={() => setMegaOpen(false)}
                    className="block hover:text-[#10B981]"
                  >
                    Editorial &amp; Fact-Checking Policy
                  </Link>
                </div>
              </div>
              <Link
                to="/admin"
                onClick={() => setMegaOpen(false)}
                className="mt-4 inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-[#10B981] hover:opacity-95 rounded-xl"
              >
                Editorial CMS &amp; Admin
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white dark:bg-[#121A2B] border-t border-slate-200 dark:border-slate-800 px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto shadow-lg">
          <form onSubmit={handleSearch} className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search guides, calculators..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-slate-100 placeholder:text-slate-400"
            />
          </form>

          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-2.5 text-sm font-semibold text-white bg-[#10B981] rounded-xl"
          >
            Get Started — Open Dashboard
          </Link>

          <div className="grid grid-cols-2 gap-2 text-xs font-medium">
            {[
              ['/personal-finance', 'Personal Finance'],
              ['/banking', 'Banking'],
              ['/loans', 'Loans'],
              ['/mortgages', 'Mortgages'],
              ['/credit-cards', 'Credit Cards'],
              ['/insurance', 'Insurance'],
              ['/investing', 'Investing'],
              ['/stocks', 'Stocks'],
              ['/crypto', 'Cryptocurrency'],
              ['/business-finance', 'Business Finance'],
              ['/tax-planning', 'Tax Planning'],
              ['/retirement', 'Retirement'],
              ['/financial-calculators', 'Calculators'],
              ['/calculators/zakat', 'Zakat Calculator'],
              ['/currency-converter', 'Currency FX'],
              ['/compare', 'Compare Products'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-200 hover:border-[#10B981]"
              >
                {label}
              </Link>
            ))}
          </div>

          {isStaff && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-xl"
            >
              Open Admin CMS
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
