import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShieldCheck, UserCheck } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ArticleRecord } from '../types/clickearn';
import { ArticleCard } from '../components/ArticleCard';

export function AuthorsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { authors } = usePlatform();
  const [articles, setArticles] = useState<ArticleRecord[]>([]);

  const selectedAuthor = slug ? authors.find((a) => a.slug === slug) : null;

  useEffect(() => {
    document.title = selectedAuthor
      ? `${selectedAuthor.name} | CLICK EARN Editorial Team`
      : 'Authors & Editorial Review Team | CLICK EARN';
  }, [selectedAuthor]);

  useEffect(() => {
    fetch('/api/articles')
      .then((r) => r.json())
      .then((d) => setArticles(d.articles ?? []))
      .catch(() => setArticles([]));
  }, []);

  if (slug && selectedAuthor) {
    const authored = articles.filter(
      (a) => a.authorId === selectedAuthor.id || a.reviewerId === selectedAuthor.id,
    );
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Link to="/" className="hover:text-[#10B981]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/authors" className="hover:text-[#10B981]">Authors &amp; Review Team</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] dark:text-white font-medium">{selectedAuthor.name}</span>
        </nav>

        <div className="fintech-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-xs font-semibold text-[#10B981] uppercase">
            {selectedAuthor.isReviewer ? (
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <UserCheck className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{selectedAuthor.isReviewer ? 'Financial Accuracy Reviewer' : 'Editorial Author'}</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-[#0B1F3A] dark:text-white">
            {selectedAuthor.name}
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{selectedAuthor.roleTitle}</p>
          <p className="text-base text-[#0F172A] dark:text-slate-200 leading-relaxed max-w-3xl">
            {selectedAuthor.bio}
          </p>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-slate-500 dark:text-slate-400 mb-1">Areas of Coverage</p>
              <p className="font-semibold text-[#0F172A] dark:text-white">{selectedAuthor.expertise}</p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 mb-1">Verification &amp; Credentials Status</p>
              <p className="text-[#0F172A] dark:text-slate-200">{selectedAuthor.credentialsNote}</p>
            </div>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white">
            Guides Authored or Reviewed ({authored.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {authored.map((art) => (
              <ArticleCard key={art.id} article={art} author={selectedAuthor} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] dark:text-white font-medium">Authors &amp; Editorial Team</span>
      </nav>

      <div className="fintech-card p-8 space-y-3">
        <p className="text-xs font-semibold text-[#10B981] uppercase">Editorial Transparency</p>
        <h1 className="font-heading text-3xl font-bold text-[#0B1F3A] dark:text-white">
          Authors &amp; Review Board
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          CLICK EARN maintains strict anti-fabrication standards: we never invent fake author
          personas or unverified professional credentials. Editorial desks below serve as clearly
          labeled placeholders until verified individual contributors and credentialed reviewers are
          assigned in the CMS.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {authors.map((a) => (
          <Link
            key={a.id}
            to={`/authors/${a.slug}`}
            className="fintech-card p-6 hover:border-[#10B981] flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#10B981]">
                {a.isReviewer ? 'Reviewer Desk' : 'Editorial Desk'}
              </p>
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">{a.name}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{a.roleTitle}</p>
              <p className="text-xs text-[#0F172A] dark:text-slate-200 leading-relaxed">{a.bio}</p>
            </div>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              <p>{a.credentialsNote}</p>
              <p className="font-semibold text-[#10B981] mt-2">View Profile &amp; Articles →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
