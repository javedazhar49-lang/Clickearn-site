import { useEffect } from 'react';
import { X, Plus, Check, ShieldAlert, Landmark } from 'lucide-react';
import type { EarningSource } from '../data/earningSources';

interface SourceDetailModalProps {
  source: EarningSource | null;
  isInPlan: boolean;
  onClose: () => void;
  onTogglePlan: (sourceId: string) => void;
}

export function SourceDetailModal({
  source,
  isInPlan,
  onClose,
  onTogglePlan,
}: SourceDetailModalProps) {
  useEffect(() => {
    if (!source) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [source, onClose]);

  if (!source) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="source-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-lg border border-slate-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
              <span>{source.number}.</span>
              <span>{source.category}</span>
              <span aria-hidden="true">·</span>
              <span>{source.effort}</span>
              <span aria-hidden="true">·</span>
              <span>{source.riskTier}</span>
            </div>
            <h3 id="source-modal-title" className="font-serif text-2xl font-semibold text-slate-900">
              {source.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail dossier"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Summary + Top Metrics */}
          <div>
            <p className="text-base text-slate-700 leading-relaxed mb-5">{source.summary}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-md overflow-hidden">
              <div className="bg-slate-50 p-3.5">
                <p className="text-xs text-slate-500">Expected Return</p>
                <p className="font-mono text-sm font-semibold text-[#0F5132] tabular-nums mt-0.5">
                  {source.typicalYield.toFixed(1)}% Typical
                </p>
              </div>
              <div className="bg-slate-50 p-3.5">
                <p className="text-xs text-slate-500">Minimum Entry</p>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                  {source.minCapitalDisplay}
                </p>
              </div>
              <div className="bg-slate-50 p-3.5">
                <p className="text-xs text-slate-500">Payout Cadence</p>
                <p className="text-sm font-medium text-slate-900 mt-0.5">{source.payoutCadence}</p>
              </div>
              <div className="bg-slate-50 p-3.5">
                <p className="text-xs text-slate-500">Liquidity</p>
                <p className="text-sm font-medium text-slate-900 mt-0.5">{source.liquidity}</p>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              01. Cashflow &amp; Execution Mechanism
            </h4>
            <ol className="space-y-2.5">
              {source.mechanism.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Capital Tier Projections */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              02. Realistic Income Benchmarks by Capital Tier
            </h4>
            <div className="border border-slate-200 rounded-md overflow-hidden divide-y divide-slate-200">
              {source.capitalTiers.map((tier) => (
                <div
                  key={tier.capitalLabel}
                  className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center"
                >
                  <div className="sm:col-span-4">
                    <p className="text-sm font-semibold text-slate-900 tabular-nums">
                      {tier.capitalLabel}
                    </p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="font-mono text-sm font-semibold text-[#0F5132] tabular-nums">
                      {tier.monthlyIncomeEstimate}
                    </p>
                    <p className="font-mono text-xs text-slate-500 tabular-nums">
                      {tier.annualIncomeEstimate}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-xs text-slate-600 leading-relaxed">{tier.contextNote}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tax & Vehicles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-md border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                <Landmark className="w-4 h-4 text-[#0F5132]" aria-hidden="true" />
                <span>Tax Treatment: {source.taxTreatmentShort}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{source.taxDetail}</p>
            </div>

            <div className="p-4 rounded-md border border-slate-200 bg-slate-50">
              <p className="text-sm font-semibold text-slate-900 mb-2">
                Standard Platforms &amp; Instruments
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {source.vehicles.map((v) => (
                  <li key={v} className="flex items-center gap-2">
                    <span className="text-slate-400" aria-hidden="true">—</span>
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Risks & Mitigations */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-3">
              <ShieldAlert className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>03. Primary Risk Factors &amp; Mitigation Protocol</span>
            </h4>
            <div className="space-y-3">
              {source.risks.map((item, idx) => (
                <div key={idx} className="p-4 rounded-md border border-slate-200">
                  <p className="text-sm font-semibold text-slate-900 mb-1">Risk: {item.risk}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Mitigation: {item.mitigation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Educational yield estimates only. Adjust tax and horizon assumptions inside the planner.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onTogglePlan(source.id)}
              className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                isInPlan
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0F5132] text-white hover:bg-[#0B3D26]'
              }`}
            >
              {isInPlan ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Included in Income Plan</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Income Plan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
