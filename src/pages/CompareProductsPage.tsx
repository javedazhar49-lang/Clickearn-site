import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Info } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { FinancialProductRecord } from '../types/clickearn';
import { AdSlot } from '../components/AdSlot';

export function CompareProductsPage() {
  const { market, categories } = usePlatform();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [products, setProducts] = useState<FinancialProductRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Compare Financial Products Transparently | CLICK EARN';
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams();
    params.set('country', market);
    if (selectedCategory !== 'ALL') params.set('category', selectedCategory);

    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setProducts(data.products ?? []);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [market, selectedCategory]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] dark:text-white font-medium">Product Comparison Hub</span>
      </nav>

      <div className="fintech-card p-6 lg:p-10 space-y-4">
        <p className="text-xs font-semibold text-[#10B981] uppercase">
          Transparent Comparison Architecture · {market}
        </p>
        <h1 className="font-heading text-3xl font-bold text-[#0B1F3A] dark:text-white">
          Financial Product Comparison Framework
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          CLICK EARN does not fabricate financial products, live bank APYs, card APRs, or approval
          probabilities. Below are structured verification templates linked to official regulatory
          directories until verified partner data feeds are connected.
        </p>

        <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 flex items-start gap-3 text-xs text-[#0F172A] dark:text-slate-200">
          <Info className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Affiliate &amp; Suitability Notice:</strong> Future partner comparisons may
            contain affiliate links disclosed clearly before any outbound click. No single financial
            product is suitable for every household. Read our{' '}
            <Link to="/affiliate-disclosure" className="underline font-semibold text-[#10B981]">
              Affiliate Disclosure
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-xl cursor-pointer transition-colors ${
            selectedCategory === 'ALL'
              ? 'bg-[#0B1F3A] dark:bg-[#10B981] text-white'
              : 'bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-200'
          }`}
        >
          All Product Categories
        </button>
        {categories
          .filter((c) => ['banking', 'credit-cards', 'loans', 'mortgages', 'investing', 'insurance'].includes(c.slug))
          .map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl cursor-pointer transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-[#0B1F3A] dark:bg-[#10B981] text-white'
                  : 'bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
      </div>

      {loading ? (
        <div className="h-48 bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-2xl animate-pulse" />
      ) : products.length === 0 ? (
        <div className="fintech-card p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No comparison templates match the selected market and category yet. Try switching to US,
          UK, CA, or AU in the top market selector.
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((prod) => {
            const benefits: string[] = (() => {
              try {
                return JSON.parse(prod.benefitsJson);
              } catch {
                return [];
              }
            })();
            const limitations: string[] = (() => {
              try {
                return JSON.parse(prod.limitationsJson);
              } catch {
                return [];
              }
            })();

            return (
              <div
                key={prod.id}
                className="fintech-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {prod.countryCode} · {prod.categorySlug.replace('-', ' ')} ·{' '}
                    {prod.isPlaceholder ? 'Verification Template' : 'Verified'}
                  </p>
                  <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">{prod.name}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{prod.provider}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">Status: {prod.lastVerifiedAt}</p>
                </div>

                <div className="lg:col-span-3 space-y-2 text-xs">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Rate / APR</p>
                    <p className="font-semibold text-[#0F172A] dark:text-white">{prod.rateOrApr}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Annual Fee</p>
                    <p className="font-semibold text-[#0F172A] dark:text-white">{prod.annualFee}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Eligibility</p>
                    <p className="text-[#0F172A] dark:text-slate-200">{prod.eligibility}</p>
                  </div>
                </div>

                <div className="lg:col-span-3 space-y-2 text-xs">
                  <p className="font-semibold text-[#10B981]">Key Features to Verify</p>
                  <ul className="space-y-1 text-[#0F172A] dark:text-slate-200">
                    {benefits.map((b, i) => (
                      <li key={i}>· {b}</li>
                    ))}
                  </ul>
                  <p className="font-semibold text-slate-500 dark:text-slate-400 pt-1">Limitations</p>
                  <ul className="space-y-1 text-slate-500 dark:text-slate-400">
                    {limitations.map((l, i) => (
                      <li key={i}>· {l}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-2">
                  <a
                    href={prod.officialSourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-[#10B981] hover:opacity-95 rounded-xl"
                  >
                    <span>Official Directory</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AdSlot placementKey="footer_banner" />
    </div>
  );
}
