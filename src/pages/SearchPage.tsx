import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ArticleRecord } from '../types/clickearn';
import { ArticleCard } from '../components/ArticleCard';
import { CALCULATORS_LIST } from '../data/calculatorsMeta';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);
  const { categories, authors } = usePlatform();
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = query ? `Search: ${query} | CLICK EARN` : 'Search | CLICK EARN';
  }, [query]);

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setQuery(q);
    let active = true;
    setLoading(true);
    fetch(`/api/articles?q=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setArticles(data.articles ?? []);
      })
      .catch(() => {
        if (active) setArticles([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [searchParams]);

  const lower = query.trim().toLowerCase();
  const matchingCalcs = CALCULATORS_LIST.filter(
    (c) =>
      !lower ||
      c.title.toLowerCase().includes(lower) ||
      c.shortDesc.toLowerCase().includes(lower) ||
      c.category.toLowerCase().includes(lower),
  );
  const matchingCats = categories.filter(
    (c) =>
      !lower ||
      c.name.toLowerCase().includes(lower) ||
      c.description.toLowerCase().includes(lower),
  );

  const authorMap = new Map(authors.map((a) => [a.id, a]));

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="fintech-card p-6 lg:p-8 space-y-4">
        <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#0B1F3A] dark:text-white">
          Search Guides, Categories &amp; Calculators
        </h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearchParams({ q: query });
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchParams({ q: e.target.value });
              }}
              placeholder="Search topics (e.g. Zakat, EMI, mortgage, compound interest, emergency fund)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl focus:outline-none focus:border-[#10B981]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {matchingCalcs.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
            Matching Financial Calculators ({matchingCalcs.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {matchingCalcs.slice(0, 8).map((c) => (
              <Link
                key={c.slug}
                to={`/calculators/${c.slug}`}
                className="fintech-card p-4 hover:border-[#10B981]"
              >
                <p className="text-xs font-semibold text-[#10B981] mb-1">{c.category}</p>
                <p className="text-sm font-bold text-[#0B1F3A] dark:text-white">{c.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {matchingCats.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
            Matching Topic Categories ({matchingCats.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {matchingCats.map((c) => (
              <Link
                key={c.slug}
                to={`/${c.slug}`}
                className="px-3.5 py-2 text-xs font-semibold bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-xl text-[#0F172A] dark:text-slate-200 hover:border-[#10B981]"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
          Matching Published Guides ({articles.length})
        </h2>
        {loading ? (
          <div className="h-48 bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-2xl animate-pulse" />
        ) : articles.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No published articles match "{query}".</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((art) => (
              <ArticleCard
                key={art.id}
                article={art}
                author={authorMap.get(art.authorId)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
