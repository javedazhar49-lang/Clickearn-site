import { useState } from 'react';
import { WEALTH_PLAYBOOKS } from '../data/playbooks';

export function PlaybooksSection() {
  const [activeId, setActiveId] = useState(WEALTH_PLAYBOOKS[0].id);
  const activePlaybook =
    WEALTH_PLAYBOOKS.find((p) => p.id === activeId) ?? WEALTH_PLAYBOOKS[0];

  return (
    <section id="playbooks" className="bg-white border-t border-slate-200 py-14">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="pb-8 border-b border-slate-200">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Institutional Strategy Briefings · Editorial Playbooks
          </p>
          <h2
            className="font-serif text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Capital Sequencing, Liquidity &amp; Tax Discipline
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Playbook Selector Rail */}
          <div className="lg:col-span-4 space-y-3" role="tablist" aria-label="Wealth Playbooks">
            {WEALTH_PLAYBOOKS.map((book) => {
              const isSelected = book.id === activePlaybook.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(book.id)}
                  className={`w-full text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <p
                    className={`text-xs mb-1.5 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {book.index}. {book.category} · {book.readTime}
                  </p>
                  <p className="font-serif text-lg font-semibold leading-snug">{book.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Briefing Reading Column */}
          <article className="lg:col-span-8 bg-[#F8F9FA] border border-slate-200 rounded-lg p-8 lg:p-10">
            <p className="text-xs text-slate-500 mb-2">
              Briefing {activePlaybook.index} · {activePlaybook.category} · {activePlaybook.readTime}
            </p>
            <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-slate-900 tracking-tight mb-4">
              {activePlaybook.title}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed mb-6 max-w-2xl">
              {activePlaybook.deck}
            </p>

            <div className="p-4 rounded-md bg-white border border-slate-200 mb-8">
              <p className="text-xs font-semibold text-[#0F5132] mb-1">Core Allocation Rule</p>
              <p className="text-sm font-medium text-slate-900">{activePlaybook.keyTakeaway}</p>
              <p className="font-mono text-xs text-slate-500 mt-2 tabular-nums">
                {activePlaybook.benchmarkMetric}
              </p>
            </div>

            <div className="space-y-6 max-w-2xl">
              {activePlaybook.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="text-base font-semibold text-slate-900 mb-2">{sec.heading}</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
