import { ArrowRight, Download } from 'lucide-react';
import { ResilientBannerImage } from './ResilientBannerImage';
import type { EarningCategory } from '../data/earningSources';

interface HeroBannerProps {
  onExploreSources: () => void;
  onJumpToPlanner: () => void;
}

export function HeroBanner({ onExploreSources, onJumpToPlanner }: HeroBannerProps) {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 mb-4">
                Institutional Wealth Compendium · 2026 Edition
              </p>
              <h1
                className="font-serif font-semibold text-slate-900 tracking-tight leading-[1.08] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
              >
                Every Verified Earning Source, Modeled With Clarity.
              </h1>
              <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Analyze 18 institutional and independent income streams across equities, sovereign
                fixed income, real assets, digital intellectual property, business equity, and
                private credit—with real yield spreads, tax mechanics, and 10-year compounding math.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onExploreSources}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                >
                  <span>Explore All 18 Sources</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onJumpToPlanner}
                  className="inline-flex items-center px-4 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Multi-Stream Planner
                </button>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>Coverage: 6 Asset Classes</span>
              <span aria-hidden="true">·</span>
              <span>Cashflow Tiers: $5k to $100k+</span>
              <span aria-hidden="true">·</span>
              <span>After-Tax Yield Modeling</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[430px] rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
              <ResilientBannerImage
                src="/src/assets/images/banner_hero_wealth_1797069322307.jpg"
                alt="Private wealth advisory library with walnut paneling and natural daylight across travertine desk"
                fallbackTitle="Meridian Capital Advisory Library"
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-xs text-white/80 mb-1">
                  Fig. 01 · Multi-Bucket Capital Architecture
                </p>
                <p className="font-serif text-lg font-medium leading-snug text-white">
                  Sequence active cashflow into resilient sovereign and equity compounders.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column benchmark KPI strip below hero split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden mt-10">
          <div className="bg-white p-5">
            <p className="text-xs text-slate-500 mb-1">Verified Income Pillars</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">18 Streams</p>
            <p className="text-xs text-slate-500 mt-1">Across 6 asset categories</p>
          </div>
          <div className="bg-white p-5">
            <p className="text-xs text-slate-500 mb-1">Nominal Yield Spectrum</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">3.8% – 45%</p>
            <p className="text-xs text-slate-500 mt-1">Treasuries to Micro-SaaS IP</p>
          </div>
          <div className="bg-white p-5">
            <p className="text-xs text-slate-500 mb-1">Minimum Capital Entry</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">$1 – $25k</p>
            <p className="text-xs text-slate-500 mt-1">Liquid ETFs to Direct Deeds</p>
          </div>
          <div className="bg-white p-5">
            <p className="text-xs text-slate-500 mb-1">Liquidity Cadence</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">T+1 to 7 Yr</p>
            <p className="text-xs text-slate-500 mt-1">Matched to 3-bucket horizons</p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PresetBannerProps {
  onApplyPreset: (presetId: string) => void;
  onFilterCategory: (category: EarningCategory) => void;
}

export function TreasurySpotlightBanner({ onApplyPreset, onFilterCategory }: PresetBannerProps) {
  return (
    <section aria-label="Sovereign Fixed Income Spotlight" className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-[#0B1215] min-h-[340px] flex items-center">
        <ResilientBannerImage
          src="/src/assets/images/banner_treasury_bonds_1797069322681.jpg"
          alt="Classical limestone financial exchange facade in crisp morning light"
          fallbackTitle="Sovereign Fixed Income & Treasury Laddering"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1215]/95 via-[#0B1215]/82 to-[#0B1215]/40" />

        <div className="relative z-10 w-full p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-emerald-300 tracking-wide mb-3">
              Capital Preservation Banner · Sovereign &amp; Municipal Ladder
            </p>
            <h2
              className="font-serif text-2xl lg:text-4xl font-semibold text-white tracking-tight leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Lock Predictable Sovereign Yield With Zero State Income Tax.
            </h2>
            <p className="text-sm lg:text-base text-slate-200 leading-relaxed max-w-2xl mb-6">
              Staggered U.S. Treasury Bills, Treasury-only money markets, and investment-grade
              municipal bonds protect operating capital while generating contractual monthly and
              quarterly cashflow.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onApplyPreset('capital-preservation')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Load Treasury Strategy in Planner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onFilterCategory('Fixed Income & Cash')}
                className="px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Fixed Income Sources
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md p-4">
              <p className="text-xs text-slate-300 mb-1">T-Bill Ladder</p>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">4.60%</p>
              <p className="text-xs text-slate-300 mt-1">State Exempt</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md p-4">
              <p className="text-xs text-slate-300 mb-1">Muni Tax-Eq.</p>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">6.40%</p>
              <p className="text-xs text-slate-300 mt-1">35% Bracket</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md p-4">
              <p className="text-xs text-slate-300 mb-1">Settlement</p>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">T+1</p>
              <p className="text-xs text-slate-300 mt-1">Daily Liquid</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DigitalEquityBanner({ onApplyPreset, onFilterCategory }: PresetBannerProps) {
  return (
    <section aria-label="Digital IP and Equity Growth Banner" className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-lg overflow-hidden border border-slate-200 bg-white items-stretch">
        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] bg-slate-900">
          <ResilientBannerImage
            src="/src/assets/images/banner_digital_studio_1797069323760.jpg"
            alt="Minimalist digital product studio with solid oak desk and natural window shadows"
            fallbackTitle="Digital Product & Micro-SaaS Studio"
            className="w-full h-full object-cover lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs text-white/85">
              Zero Marginal Distribution Cost · 65%–92% Gross Margins
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309] mb-2">
              High-Margin Growth Banner · Digital IP &amp; Equity Flywheel
            </p>
            <h2
              className="font-serif text-2xl lg:text-3xl font-semibold text-slate-900 tracking-tight leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Pair High-Margin Digital Products With Automated Index Compounding.
            </h2>
            <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
              Micro-SaaS subscriptions, technical playbooks, and B2B newsletters convert expertise
              into recurring cashflow without physical inventory—creating surplus capital you can
              sweep monthly into broad equity ETFs.
            </p>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div>
                <p className="text-xs text-slate-500">SaaS Margin</p>
                <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">65%–85%</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Exit Multiple</p>
                <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">3x–5x ARR</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Index Sweep</p>
                <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">9.0% CAGR</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onApplyPreset('digital-equity-growth')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Load Digital &amp; Equity Preset</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onFilterCategory('Digital & Creator IP')}
                className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse Digital IP Streams
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RealAssetsBanner({ onApplyPreset, onFilterCategory }: PresetBannerProps) {
  return (
    <section aria-label="Real Assets and Private Credit Banner" className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-[#101820] min-h-[340px] flex items-center">
        <ResilientBannerImage
          src="/src/assets/images/banner_real_assets_1797069322943.jpg"
          alt="Contemporary glass and travertine commercial real estate complex at twilight"
          fallbackTitle="Commercial Real Estate, REITs & Real Assets"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1215]/95 via-[#0B1215]/80 to-[#0B1215]/35" />

        <div className="relative z-10 w-full p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-amber-300 tracking-wide mb-3">
              Inflation-Resistant Yield Banner · Real Assets &amp; Private Credit
            </p>
            <h2
              className="font-serif text-2xl lg:text-4xl font-semibold text-white tracking-tight leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Anchor Your Portfolio With Cash-Flowing Property &amp; Senior Secured Credit.
            </h2>
            <p className="text-sm lg:text-base text-slate-200 leading-relaxed max-w-2xl mb-6">
              Balance public stock volatility with residential deeds, triple-net commercial REITs,
              agricultural land leases, and first-lien private lending offering 6%–13% contractual
              yields and depreciation advantages.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onApplyPreset('real-asset-income')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Load Real-Asset Strategy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onFilterCategory('Real Assets & Property')}
                className="px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Filter Real Assets
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md p-4">
              <p className="text-xs text-slate-300 mb-1">Rental CoC</p>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">8.5%</p>
              <p className="text-xs text-slate-300 mt-1">+ Debt Paydown</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md p-4">
              <p className="text-xs text-slate-300 mb-1">NNN REITs</p>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">6.2%</p>
              <p className="text-xs text-slate-300 mt-1">199A QBI Eligible</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md p-4">
              <p className="text-xs text-slate-300 mb-1">1st-Lien Debt</p>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">10.6%</p>
              <p className="text-xs text-slate-300 mt-1">Floating Spread</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ClosingBlueprintBannerProps {
  onExportCsv: () => void;
  onJumpToPlanner: () => void;
}

export function ClosingBlueprintBanner({
  onExportCsv,
  onJumpToPlanner,
}: ClosingBlueprintBannerProps) {
  return (
    <section aria-label="Download Capital Blueprint Banner" className="max-w-[1280px] mx-auto px-6 py-12">
      <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-[#0B1215]">
        <ResilientBannerImage
          src="/src/assets/images/banner_blueprint_closing_1797069325464.jpg"
          alt="Linen-bound financial ledger, architectural grid sheet, fountain pen, and brass divider on slate"
          fallbackTitle="Meridian Capital Allocation Blueprint"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1215]/95 via-[#0B1215]/88 to-[#0B1215]/75" />

        <div className="relative z-10 p-8 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-300 mb-2">
              Capital Execution · Exportable Multi-Stream Ledger
            </p>
            <h2
              className="font-serif text-2xl lg:text-4xl font-semibold text-white tracking-tight leading-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Turn Earning Research Into a Concrete 10-Year Allocation Ledger.
            </h2>
            <p className="text-sm lg:text-base text-slate-200 leading-relaxed">
              Download your customized multi-stream weights, after-tax yield projections, and
              annualized compounding schedule directly as a clean CSV spreadsheet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Plan CSV</span>
            </button>
            <button
              type="button"
              onClick={onJumpToPlanner}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Refine Weights</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
