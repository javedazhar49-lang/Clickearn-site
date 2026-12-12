import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ArticleRecord, FinancialProductRecord } from '../types/clickearn';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { ResilientBannerImage } from '../components/ResilientBannerImage';
import { TopicVideoPlayer } from '../components/TopicVideoPlayer';
import { CALCULATORS_LIST } from '../data/calculatorsMeta';
import { getTopicMedia } from '../data/topicMedia';

interface CategoryPageProps {
  categorySlug?: string;
}

const CATEGORY_CALC_MAP: Record<string, string[]> = {
  'personal-finance': ['budget-planner', 'emergency-fund', 'zakat', 'debt-payoff'],
  banking: ['savings-goal', 'simple-interest', 'compound-interest', 'emergency-fund'],
  loans: ['loan-repayment', 'monthly-payment', 'debt-payoff', 'mortgage'],
  mortgages: ['mortgage', 'loan-repayment', 'monthly-payment', 'inflation'],
  'credit-cards': ['credit-card', 'debt-payoff', 'budget-planner', 'loan-repayment'],
  insurance: ['emergency-fund', 'budget-planner', 'retirement', 'inflation'],
  investing: ['compound-interest', 'investment-growth', 'inflation', 'retirement'],
  stocks: ['investment-growth', 'compound-interest', 'inflation', 'retirement'],
  crypto: ['investment-growth', 'compound-interest', 'emergency-fund', 'inflation'],
  'business-finance': ['loan-repayment', 'monthly-payment', 'savings-goal', 'salary-tax-estimator'],
  'tax-planning': ['salary-tax-estimator', 'zakat', 'retirement', 'compound-interest'],
  retirement: ['retirement', 'compound-interest', 'inflation', 'investment-growth'],
};

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  const { categories, authors, market } = usePlatform();
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [products, setProducts] = useState<FinancialProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLibraryVideoTopic, setSelectedLibraryVideoTopic] = useState('personal-finance');

  const category = categorySlug
    ? categories.find((c) => c.slug === categorySlug)
    : null;

  useEffect(() => {
    if (category) {
      document.title = category.seoTitle;
    } else {
      document.title = 'All Financial Guides & Articles | CLICK EARN';
    }
  }, [category]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams();
    if (categorySlug) params.set('category', categorySlug);
    params.set('country', market);

    Promise.all([
      fetch(`/api/articles?${params.toString()}`).then((r) => r.json()),
      categorySlug
        ? fetch(`/api/products?category=${encodeURIComponent(categorySlug)}&country=${encodeURIComponent(market)}`).then((r) => r.json())
        : Promise.resolve({ products: [] }),
    ])
      .then(([artData, prodData]) => {
        if (!active) return;
        setArticles(artData.articles ?? []);
        setProducts(prodData.products ?? []);
      })
      .catch(() => {
        if (!active) return;
        setArticles([]);
        setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [categorySlug, market]);

  const subtopics: string[] = (() => {
    if (!category) return [];
    try {
      return JSON.parse(category.subtopicsJson);
    } catch {
      return [];
    }
  })();

  const authorMap = new Map(authors.map((a) => [a.id, a]));
  const topicMedia = getTopicMedia(categorySlug ?? selectedLibraryVideoTopic);

  const mappedCalcSlugs = categorySlug ? CATEGORY_CALC_MAP[categorySlug] : null;
  const relatedCalcs = mappedCalcSlugs
    ? mappedCalcSlugs
        .map((s) => CALCULATORS_LIST.find((c) => c.slug === s))
        .filter((c): c is NonNullable<typeof c> => Boolean(c))
    : CALCULATORS_LIST.slice(0, 4);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] dark:text-white font-medium">
          {category ? category.name : 'All Financial Articles'}
        </span>
      </nav>

      <div className="fintech-card p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider">
            {category ? `${category.name} Hub · ${market} & Global` : `Editorial Library · ${market} & Global`}
          </p>
          <h1 className="font-heading text-3xl lg:text-4xl font-bold text-[#0B1F3A] dark:text-white">
            {category ? category.name : 'All Financial Guides & Research'}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {category
              ? category.description
              : 'Browse peer-reviewed educational guides, visual video briefings, and financial math tools across all 12 personal finance, banking, investing, tax, and retirement topics.'}
          </p>
          {subtopics.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#0F172A] dark:text-slate-200">
              {subtopics.map((topic) => (
                <span key={topic} className="font-medium">
                  · {topic}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="lg:col-span-5">
          {category ? (
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1F3A]">
              <ResilientBannerImage
                src={topicMedia.imageUrl}
                alt={topicMedia.imageAlt}
                fallbackTitle={category.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="flex justify-center lg:justify-end">
              <AdSlot placementKey="top_content" />
            </div>
          )}
        </div>
      </div>

      {!categorySlug && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/${cat.slug}`}
              className="px-3.5 py-2 text-xs font-semibold bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-xl text-[#0F172A] dark:text-slate-200 hover:border-[#10B981] whitespace-nowrap shrink-0"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}

      <section className="fintech-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider inline-flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Visual Video Briefing</span>
            </p>
            <h2 className="font-heading text-xl font-bold text-[#0B1F3A] dark:text-white mt-0.5">
              {category ? `${category.name}: Core Mechanics in 60 Seconds` : topicMedia.videoTitle}
            </h2>
          </div>
          {!categorySlug && (
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedLibraryVideoTopic(cat.slug)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedLibraryVideoTopic === cat.slug
                      ? 'bg-[#0B1F3A] dark:bg-[#10B981] text-white border-transparent'
                      : 'bg-[#F7F9FC] dark:bg-[#0A0F1C] text-[#0F172A] dark:text-slate-300 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <TopicVideoPlayer topic={topicMedia} />
      </section>

      {category && (
        <div className="flex justify-center">
          <AdSlot placementKey="top_content" />
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-72 bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="fintech-card p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[#0F172A] dark:text-white">
            No published articles in this topic for {market} yet.
          </p>
          <Link to="/articles" className="inline-block text-sm font-semibold text-[#10B981] underline">
            Browse all published financial guides
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <ArticleCard
              key={art.id}
              article={art}
              author={authorMap.get(art.authorId)}
            />
          ))}
        </div>
      )}

      {products.length > 0 && (
        <section className="fintech-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B1F3A] dark:text-white">
                {category?.name} Product Comparison Templates ({market})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Transparent verification placeholders—verify live APR/APY directly on official provider pages.
              </p>
            </div>
            <Link to="/compare" className="text-xs font-semibold text-[#10B981] underline">
              Full Comparison Hub →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((prod) => (
              <div key={prod.id} className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                <p className="font-bold text-sm text-[#0B1F3A] dark:text-white">{prod.name}</p>
                <p className="text-slate-500 dark:text-slate-400">Provider Reference: {prod.provider}</p>
                <p className="text-[#0F172A] dark:text-slate-200">Rate / Fee: {prod.rateOrApr} · {prod.annualFee}</p>
                <a
                  href={prod.officialSourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-semibold text-[#10B981] underline pt-1"
                >
                  Official Regulatory Source ↗
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {relatedCalcs.length > 0 && (
        <section className="fintech-card p-6">
          <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white mb-4">
            Relevant Free Financial Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCalcs.map((calc) => (
              <Link
                key={calc.slug}
                to={`/calculators/${calc.slug}`}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F7F9FC] dark:bg-[#0A0F1C] hover:border-[#10B981] transition-colors"
              >
                <p className="text-sm font-bold text-[#0B1F3A] dark:text-white mb-1">{calc.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{calc.shortDesc}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <AdSlot placementKey="footer_banner" />
    </div>
  );
}
