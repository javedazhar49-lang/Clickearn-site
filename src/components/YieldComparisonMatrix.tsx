import { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import type { EarningSource } from '../data/earningSources';

interface YieldComparisonMatrixProps {
  allSources: EarningSource[];
  onInspectSource: (source: EarningSource) => void;
}

type MatrixSortField = 'number' | 'typicalYield' | 'minCapital';

export function YieldComparisonMatrix({
  allSources,
  onInspectSource,
}: YieldComparisonMatrixProps) {
  const [sortField, setSortField] = useState<MatrixSortField>('number');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field: MatrixSortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(field !== 'typicalYield');
    }
  };

  const sorted = [...allSources].sort((a, b) => {
    const dir = sortAsc ? 1 : -1;
    if (sortField === 'typicalYield') {
      return (a.typicalYield - b.typicalYield) * dir;
    }
    if (sortField === 'minCapital') {
      return (a.minCapital - b.minCapital) * dir;
    }
    return a.number.localeCompare(b.number) * dir;
  });

  return (
    <section id="matrix" className="bg-white border-y border-slate-200 py-14">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              Comparative Benchmark Schedule · Tabular View
            </p>
            <h2
              className="font-serif text-3xl font-semibold text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Yield, Liquidity &amp; Tax Comparison Matrix
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Click any column header to sort, or select any row to inspect its capital-tier dossier.
          </p>
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('number')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>Source</span>
                      <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Asset Class</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Effort</th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('typicalYield')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>Typical Yield</span>
                      <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('minCapital')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>Min. Capital</span>
                      <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Liquidity</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Risk Tier</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Tax Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {sorted.map((source) => (
                  <tr
                    key={source.id}
                    onClick={() => onInspectSource(source)}
                    className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4 font-medium text-slate-900">
                      <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                        {source.number}
                      </span>
                      {source.title}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {source.category}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {source.effort}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0F5132] text-right tabular-nums whitespace-nowrap">
                      {source.typicalYield.toFixed(1)}%
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-800 text-right tabular-nums whitespace-nowrap">
                      {source.minCapitalDisplay}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {source.liquidity}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                      {source.riskTier}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {source.taxTreatmentShort}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
