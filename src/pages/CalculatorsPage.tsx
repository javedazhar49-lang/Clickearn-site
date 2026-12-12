import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calculator } from 'lucide-react';
import { CALCULATORS_LIST } from '../data/calculatorsMeta';
import { InteractiveCalculator } from '../components/CalculatorWidgets';
import { AdSlot } from '../components/AdSlot';

export function CalculatorsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const activeMeta =
    CALCULATORS_LIST.find((c) => c.slug === slug) ?? CALCULATORS_LIST[0];

  useEffect(() => {
    if (slug) {
      document.title = `${activeMeta.title} | CLICK EARN Calculators`;
    } else {
      document.title = 'Financial Calculator Center — 15 Free Tools | CLICK EARN';
    }
  }, [slug, activeMeta.title]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/financial-calculators" className="hover:text-[#10B981]">
          Financial Calculators
        </Link>
        {slug && (
          <>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F172A] dark:text-white font-medium">{activeMeta.title}</span>
          </>
        )}
      </nav>

      <div className="bg-[#0B1F3A] dark:bg-[#121A2B] border border-slate-800 text-white rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>CLICK EARN Financial Calculator Center</span>
          </div>
          <h1 className="font-heading text-3xl lg:text-4xl font-extrabold tracking-tight">
            {slug ? activeMeta.title : '15 Verified Financial Calculators & Tools'}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {slug
              ? activeMeta.shortDesc
              : 'Model loans, mortgages, compound interest, savings, Zakat, retirement targets, debt payoff, budgets, inflation, and live currency conversions.'}
          </p>
        </div>
        <Link
          to="/currency-converter"
          className="px-5 py-2.5 text-xs font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl whitespace-nowrap shrink-0"
        >
          Open Live Currency Converter →
        </Link>
      </div>

      <section className="fintech-card p-6 lg:p-8 space-y-6">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#10B981] uppercase">{activeMeta.category}</p>
            <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white">{activeMeta.title}</h2>
          </div>
        </div>

        <InteractiveCalculator key={activeMeta.slug} slug={activeMeta.slug} />

        <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1">
          <p>
            <strong className="text-[#0F172A] dark:text-white">Formula Assumptions:</strong> {activeMeta.assumptions}
          </p>
          <p>
            <strong className="text-[#0F172A] dark:text-white">Educational Disclaimer:</strong> Results are estimates
            for financial literacy and planning only and do not represent a loan offer or investment guarantee.
          </p>
        </div>
      </section>

      <AdSlot placementKey="bottom_article" />

      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white">
          All Calculators &amp; Financial Utilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CALCULATORS_LIST.map((calc) => {
            const isCurrent = calc.slug === activeMeta.slug;
            return (
              <Link
                key={calc.slug}
                to={`/calculators/${calc.slug}`}
                className={`p-5 rounded-2xl border transition-colors ${
                  isCurrent
                    ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                    : 'bg-white dark:bg-[#121A2B] border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-100 hover:border-[#10B981]'
                }`}
              >
                <p className={`text-xs mb-1 font-semibold ${isCurrent ? 'text-[#D4AF37]' : 'text-[#10B981]'}`}>
                  {calc.category}
                </p>
                <p className="font-heading text-base font-bold mb-1">{calc.title}</p>
                <p className={`text-xs leading-relaxed ${isCurrent ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                  {calc.shortDesc}
                </p>
              </Link>
            );
          })}
          <Link
            to="/currency-converter"
            className="p-5 rounded-2xl border bg-white dark:bg-[#121A2B] border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-100 hover:border-[#10B981] transition-colors"
          >
            <p className="text-xs mb-1 text-[#10B981] font-semibold">Global Markets</p>
            <p className="font-heading text-base font-bold mb-1">Live Currency Converter</p>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Server-fetched live exchange rates with UTC timestamp and error transparency.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
