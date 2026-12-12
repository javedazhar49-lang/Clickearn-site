import { Download, Plus, Trash2, Scale } from 'lucide-react';
import {
  EARNING_SOURCES,
  STRATEGY_PRESETS,
  type EarningSource,
} from '../data/earningSources';

export interface PlanAllocation {
  sourceId: string;
  weight: number;
}

interface IncomePlannerProps {
  startingCapital: number;
  monthlyContribution: number;
  horizonYears: number;
  taxRate: number;
  allocations: PlanAllocation[];
  activePresetId: string | null;
  onChangeCapital: (val: number) => void;
  onChangeContribution: (val: number) => void;
  onChangeHorizon: (val: number) => void;
  onChangeTaxRate: (val: number) => void;
  onApplyPreset: (presetId: string) => void;
  onUpdateWeight: (sourceId: string, weight: number) => void;
  onRemoveAllocation: (sourceId: string) => void;
  onAddAllocation: (sourceId: string) => void;
  onNormalizeWeights: () => void;
  onExportCsv: () => void;
}

export function IncomePlanner({
  startingCapital,
  monthlyContribution,
  horizonYears,
  taxRate,
  allocations,
  activePresetId,
  onChangeCapital,
  onChangeContribution,
  onChangeHorizon,
  onChangeTaxRate,
  onApplyPreset,
  onUpdateWeight,
  onRemoveAllocation,
  onAddAllocation,
  onNormalizeWeights,
  onExportCsv,
}: IncomePlannerProps) {
  const sourceMap = new Map<string, EarningSource>(EARNING_SOURCES.map((s) => [s.id, s]));

  const totalWeight = allocations.reduce((acc, item) => acc + item.weight, 0);

  const blendedYield =
    totalWeight > 0
      ? allocations.reduce((acc, item) => {
          const src = sourceMap.get(item.sourceId);
          return acc + (src ? src.typicalYield * (item.weight / totalWeight) : 0);
        }, 0)
      : 0;

  // Compound annual projection
  const annualRate = blendedYield / 100;
  const yearlyPoints: { year: number; principal: number; totalValue: number; annualYield: number }[] = [];
  let balance = startingCapital;
  let totalPrincipal = startingCapital;

  for (let yr = 1; yr <= horizonYears; yr++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + annualRate / 12) + monthlyContribution;
      totalPrincipal += monthlyContribution;
    }
    yearlyPoints.push({
      year: yr,
      principal: Math.round(totalPrincipal),
      totalValue: Math.round(balance),
      annualYield: Math.round(balance * annualRate),
    });
  }

  const finalPoint = yearlyPoints[yearlyPoints.length - 1] ?? {
    year: 1,
    principal: startingCapital,
    totalValue: startingCapital,
    annualYield: Math.round(startingCapital * annualRate),
  };

  const year1GrossAnnual = Math.round(startingCapital * annualRate);
  const year1MonthlyCashflow = Math.round(year1GrossAnnual / 12);
  const finalMonthlyCashflow = Math.round(finalPoint.annualYield / 12);
  const afterTaxMultiplier = 1 - taxRate / 100;
  const finalAfterTaxMonthly = Math.round(finalMonthlyCashflow * afterTaxMultiplier);

  const availableToAdd = EARNING_SOURCES.filter(
    (s) => !allocations.some((a) => a.sourceId === s.id),
  );

  const maxChartVal = Math.max(...yearlyPoints.map((p) => p.totalValue), 1);

  return (
    <section id="planner" className="max-w-[1280px] mx-auto px-6 py-14">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">
            Interactive Capital Modeler · Saved Locally
          </p>
          <h2
            className="font-serif text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Multi-Stream Income &amp; Compounding Planner
          </h2>
        </div>

        <button
          type="button"
          onClick={onExportCsv}
          disabled={allocations.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export Plan CSV</span>
        </button>
      </div>

      {/* Strategy Preset Selector */}
      <div className="py-6 border-b border-slate-200">
        <p className="text-xs font-medium text-slate-500 mb-3">
          Quick-Load Institutional Strategy Presets
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {STRATEGY_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset.id)}
                className={`text-left p-4 rounded-md border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F5132] border-[#0F5132] text-white'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                <p className="text-sm font-semibold mb-1">{preset.name}</p>
                <p className={`text-xs leading-relaxed ${isActive ? 'text-white/85' : 'text-slate-500'}`}>
                  {preset.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Left Inputs + Allocations | Right Live Projection & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
        {/* Left Control Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
            <h3 className="text-sm font-semibold text-slate-900">
              01. Capital &amp; Tax Parameters
            </h3>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="capital-input" className="font-medium text-slate-700">
                  Initial Deployed Capital
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  ${startingCapital.toLocaleString()}
                </span>
              </div>
              <input
                id="capital-input"
                type="range"
                min={5000}
                max={500000}
                step={5000}
                value={startingCapital}
                onChange={(e) => onChangeCapital(Number(e.target.value))}
                className="w-full accent-[#0F5132] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="contrib-input" className="font-medium text-slate-700">
                  Monthly New Contribution
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  ${monthlyContribution.toLocaleString()} / mo
                </span>
              </div>
              <input
                id="contrib-input"
                type="range"
                min={0}
                max={10000}
                step={250}
                value={monthlyContribution}
                onChange={(e) => onChangeContribution(Number(e.target.value))}
                className="w-full accent-[#0F5132] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="horizon-input" className="font-medium text-slate-700">
                    Horizon
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {horizonYears} yrs
                  </span>
                </div>
                <input
                  id="horizon-input"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={horizonYears}
                  onChange={(e) => onChangeHorizon(Number(e.target.value))}
                  className="w-full accent-[#0F5132] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="tax-input" className="font-medium text-slate-700">
                    Est. Tax Rate
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {taxRate}%
                  </span>
                </div>
                <input
                  id="tax-input"
                  type="range"
                  min={0}
                  max={40}
                  step={2}
                  value={taxRate}
                  onChange={(e) => onChangeTaxRate(Number(e.target.value))}
                  className="w-full accent-[#0F5132] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Active Allocation Basket */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                02. Active Earning Streams ({allocations.length})
              </h3>
              {allocations.length > 0 && totalWeight !== 100 && (
                <button
                  type="button"
                  onClick={onNormalizeWeights}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Normalize to 100% ({totalWeight}%)</span>
                </button>
              )}
            </div>

            {allocations.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-slate-200 rounded-md px-4">
                <p className="text-sm font-medium text-slate-800 mb-1">
                  Your income plan is empty.
                </p>
                <p className="text-xs text-slate-500">
                  Add sources from the catalog above or select a strategy preset.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {allocations.map((alloc) => {
                  const src = sourceMap.get(alloc.sourceId);
                  if (!src) return null;
                  const normalizedShare = totalWeight > 0 ? (alloc.weight / totalWeight) * 100 : 0;
                  return (
                    <div key={alloc.sourceId} className="py-3 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-slate-900 leading-snug">
                            {src.title}
                          </p>
                          <p className="text-xs text-slate-500 font-mono tabular-nums">
                            {src.typicalYield.toFixed(1)}% yield · {normalizedShare.toFixed(0)}% effective share
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveAllocation(alloc.sourceId)}
                          aria-label={`Remove ${src.title}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={5}
                          max={100}
                          step={5}
                          value={alloc.weight}
                          onChange={(e) => onUpdateWeight(alloc.sourceId, Number(e.target.value))}
                          aria-label={`Weight for ${src.title}`}
                          className="flex-1 accent-[#0F5132] cursor-pointer"
                        />
                        <span className="font-mono text-xs font-semibold text-slate-800 w-10 text-right tabular-nums">
                          {alloc.weight}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {availableToAdd.length > 0 && (
              <div className="pt-3 border-t border-slate-200 flex items-center gap-2">
                <Plus className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <select
                  aria-label="Add another earning source to your plan"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) {
                      onAddAllocation(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-800 focus:outline-none focus:border-[#0F5132] cursor-pointer"
                >
                  <option value="" disabled>
                    + Add another earning source ({availableToAdd.length} remaining)...
                  </option>
                  {availableToAdd.map((src) => (
                    <option key={src.id} value={src.id}>
                      {src.number}. {src.title} ({src.typicalYield.toFixed(1)}%)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Right Projection Output & Chart */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 lg:p-8 space-y-8">
          {/* 4-Metric Tabular Header */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs text-slate-500">Blended Yield</p>
              <p className="font-mono text-2xl font-semibold text-[#0F5132] tabular-nums mt-1">
                {blendedYield.toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Year-1 Monthly</p>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums mt-1">
                ${year1MonthlyCashflow.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Year-{horizonYears} Capital</p>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums mt-1">
                ${finalPoint.totalValue.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Year-{horizonYears} Net/Mo</p>
              <p className="font-mono text-2xl font-semibold text-[#0F5132] tabular-nums mt-1">
                ${finalAfterTaxMonthly.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Compounding Bar Visualization */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {horizonYears}-Year Principal vs. Compounded Growth Trajectory
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block" aria-hidden="true" />
                  Contributed Principal
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-[#0F5132] inline-block" aria-hidden="true" />
                  Yield &amp; Appreciation
                </span>
              </div>
            </div>

            <div className="h-60 flex items-end gap-1.5 pt-4 pb-2 border-b border-slate-200">
              {yearlyPoints.map((pt) => {
                const totalHeightPct = Math.max((pt.totalValue / maxChartVal) * 100, 4);
                const principalHeightPct = Math.min(
                  (pt.principal / pt.totalValue) * 100,
                  100,
                );
                return (
                  <div
                    key={pt.year}
                    className="flex-1 h-full flex flex-col justify-end group relative"
                    title={`Year ${pt.year}: $${pt.totalValue.toLocaleString()} total ($${pt.principal.toLocaleString()} principal)`}
                  >
                    <div
                      className="w-full rounded-t-xs overflow-hidden flex flex-col justify-end bg-[#0F5132] transition-opacity group-hover:opacity-90"
                      style={{ height: `${totalHeightPct}%` }}
                    >
                      <div
                        className="w-full bg-slate-300"
                        style={{ height: `${principalHeightPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between text-xs font-mono text-slate-500 pt-2 tabular-nums">
              <span>Yr 1</span>
              <span>Yr {Math.ceil(horizonYears / 2)}</span>
              <span>Yr {horizonYears}</span>
            </div>
          </div>

          {/* Summary Breakdown Ledger */}
          <div className="p-5 rounded-md bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <p className="text-slate-500 mb-1">Total Capital Contributed</p>
              <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                ${finalPoint.principal.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Net Compounded Gains</p>
              <p className="font-mono text-base font-semibold text-[#0F5132] tabular-nums">
                +${Math.max(finalPoint.totalValue - finalPoint.principal, 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Gross Year-{horizonYears} Annual Income</p>
              <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                ${finalPoint.annualYield.toLocaleString()} / yr
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
