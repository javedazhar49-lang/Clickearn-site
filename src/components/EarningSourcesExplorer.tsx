import { Search, ArrowUpRight, Plus, Check, RotateCcw } from 'lucide-react';
import {
  EARNING_CATEGORIES,
  type EarningCategory,
  type EarningSource,
  type EffortLevel,
} from '../data/earningSources';

export type SortKey = 'number' | 'yield-desc' | 'capital-asc';

interface EarningSourcesExplorerProps {
  sources: EarningSource[];
  selectedCategory: 'All' | EarningCategory;
  selectedEffort: 'All' | EffortLevel;
  searchQuery: string;
  sortKey: SortKey;
  planSourceIds: Set<string>;
  onCategoryChange: (cat: 'All' | EarningCategory) => void;
  onEffortChange: (effort: 'All' | EffortLevel) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortKey) => void;
  onResetFilters: () => void;
  onInspectSource: (source: EarningSource) => void;
  onTogglePlan: (sourceId: string) => void;
}

export function EarningSourcesExplorer({
  sources,
  selectedCategory,
  selectedEffort,
  searchQuery,
  sortKey,
  planSourceIds,
  onCategoryChange,
  onEffortChange,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onInspectSource,
  onTogglePlan,
}: EarningSourcesExplorerProps) {
  const effortOptions: Array<'All' | EffortLevel> = ['All', 'Passive', 'Semi-Passive', 'Active'];

  return (
    <section id="sources" className="max-w-[1280px] mx-auto px-6 py-14">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">
            Complete Income Taxonomy · 18 Detailed Pillars
          </p>
          <h2
            className="font-serif text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            All Earning Sources &amp; Cashflow Mechanics
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md leading-relaxed">
          Filter by asset class, effort profile, or capital threshold. Open any card to inspect
          step-by-step mechanics, $5k–$100k revenue tiers, and tax treatment.
        </p>
      </div>

      {/* Interactive Filter Bar */}
      <div className="py-6 space-y-4 border-b border-slate-200">
        {/* Category Segmented Controls */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by asset category">
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            All Sources (18)
          </button>
          {EARNING_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#0F5132] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search, Effort & Sort Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search sources, vehicles, or tax rules (e.g. T-Bills, SaaS, REIT)..."
              aria-label="Search earning sources"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F5132]"
            />
          </div>

          <div className="lg:col-span-4 flex items-center gap-1 bg-slate-100 p-1 rounded-md border border-slate-200 overflow-x-auto">
            {effortOptions.map((effort) => (
              <button
                key={effort}
                type="button"
                onClick={() => onEffortChange(effort)}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedEffort === effort
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {effort === 'All' ? 'All Effort' : effort}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
            <label htmlFor="sort-sources" className="text-xs font-medium text-slate-500 whitespace-nowrap">
              Sort by
            </label>
            <select
              id="sort-sources"
              value={sortKey}
              onChange={(e) => onSortChange(e.target.value as SortKey)}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-800 focus:outline-none focus:border-[#0F5132] cursor-pointer"
            >
              <option value="number">Editorial Order (01–18)</option>
              <option value="yield-desc">Highest Expected Yield</option>
              <option value="capital-asc">Lowest Minimum Capital</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {sources.length === 0 ? (
        <div className="py-16 text-center bg-white border border-slate-200 rounded-lg mt-8 px-6">
          <p className="font-serif text-xl font-semibold text-slate-900 mb-2">
            No earning sources match those filters.
          </p>
          <p className="text-sm text-slate-600 mb-6">
            Try clearing your search term or switching back to all asset classes.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {sources.map((source) => {
            const isInPlan = planSourceIds.has(source.id);
            return (
              <article
                key={source.id}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between transition-colors hover:border-slate-300"
              >
                <div>
                  {/* Quiet unboxed metadata row (Zero-Pill Discipline) */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                    <span className="truncate">
                      {source.category} · {source.effort}
                    </span>
                    <span className="font-mono tabular-nums shrink-0 text-slate-400">
                      {source.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-slate-900 leading-snug mb-2.5">
                    {source.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{source.summary}</p>
                </div>

                <div className="space-y-4">
                  {/* Tabular Key Numbers */}
                  <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Return Profile</p>
                      <p className="font-mono text-sm font-semibold text-[#0F5132] tabular-nums mt-0.5">
                        {source.typicalYield.toFixed(1)}% Typical
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Min. Entry</p>
                      <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                        {source.minCapitalDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{source.riskTier}</span>
                    <span aria-hidden="true">·</span>
                    <span>{source.payoutCadence}</span>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectSource(source)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Blueprint</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onTogglePlan(source.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isInPlan
                          ? 'bg-slate-900 text-white hover:bg-slate-800'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      {isInPlan ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>In Plan</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add to Plan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
