import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Film, Share2, ShieldCheck } from 'lucide-react';
import type { ArticleRecord, AuthorRecord } from '../types/clickearn';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { InteractiveCalculator } from '../components/CalculatorWidgets';
import { NewsletterBlock } from '../components/NewsletterBlock';
import { ResilientBannerImage } from '../components/ResilientBannerImage';
import { TopicVideoPlayer } from '../components/TopicVideoPlayer';
import { CALCULATORS_LIST } from '../data/calculatorsMeta';
import { getTopicMedia } from '../data/topicMedia';

interface RevisionRecord {
  id: number;
  editorEmail: string;
  changeSummary: string;
  createdAt: string;
}

function renderSafeMarkdown(md: string): { nodes: ReactNode[]; toc: { id: string; text: string }[] } {
  const lines = md.split('\n');
  const nodes: ReactNode[] = [];
  const toc: { id: string; text: string }[] = [];
  let listItems: { ordered: boolean; items: string[] } | null = null;

  const flushList = (key: string) => {
    if (!listItems) return;
    if (listItems.ordered) {
      nodes.push(
        <ol key={key} className="list-decimal pl-6 space-y-2 text-[#0F172A] dark:text-slate-200 leading-relaxed my-4">
          {listItems.items.map((item, i) => (
            <li key={i}>{formatInline(item)}</li>
          ))}
        </ol>,
      );
    } else {
      nodes.push(
        <ul key={key} className="list-disc pl-6 space-y-2 text-[#0F172A] dark:text-slate-200 leading-relaxed my-4">
          {listItems.items.map((item, i) => (
            <li key={i}>{formatInline(item)}</li>
          ))}
        </ul>,
      );
    }
    listItems = null;
  };

  function formatInline(text: string): ReactNode[] {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="font-semibold text-[#0B1F3A] dark:text-white">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  }

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`list-${idx}`);
      return;
    }

    if (line.startsWith('## ')) {
      flushList(`list-${idx}`);
      const text = line.slice(3).trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      toc.push({ id, text });
      nodes.push(
        <h2 key={idx} id={id} className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white mt-8 mb-3 scroll-mt-24">
          {text}
        </h2>,
      );
      return;
    }

    if (line.startsWith('### ')) {
      flushList(`list-${idx}`);
      const text = line.slice(4).trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      toc.push({ id, text });
      nodes.push(
        <h3 key={idx} id={id} className="font-heading text-lg font-bold text-[#0F172A] dark:text-slate-100 mt-6 mb-2 scroll-mt-24">
          {text}
        </h3>,
      );
      return;
    }

    if (/^\d+\.\s+/.test(line)) {
      const content = line.replace(/^\d+\.\s+/, '');
      if (!listItems || !listItems.ordered) {
        flushList(`list-${idx}`);
        listItems = { ordered: true, items: [] };
      }
      listItems.items.push(content);
      return;
    }

    if (line.startsWith('- ')) {
      const content = line.slice(2);
      if (!listItems || listItems.ordered) {
        flushList(`list-${idx}`);
        listItems = { ordered: false, items: [] };
      }
      listItems.items.push(content);
      return;
    }

    flushList(`list-${idx}`);
    nodes.push(
      <p key={idx} className="text-base text-[#0F172A] dark:text-slate-200 leading-[1.75] my-3.5">
        {formatInline(line)}
      </p>,
    );
  });

  flushList('list-end');
  return { nodes, toc };
}

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<ArticleRecord | null>(null);
  const [author, setAuthor] = useState<AuthorRecord | null>(null);
  const [reviewer, setReviewer] = useState<AuthorRecord | null>(null);
  const [revisions, setRevisions] = useState<RevisionRecord[]>([]);
  const [related, setRelated] = useState<ArticleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setError(null);

    fetch(`/api/articles/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Article not found.');
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setArticle(data.article);
        setAuthor(data.author);
        setReviewer(data.reviewer);
        setRevisions(data.revisions ?? []);
        setRelated(data.related ?? []);
        document.title = data.article.seoTitle || data.article.title;
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load article.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12">
        <div className="h-96 bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white">Guide Not Found</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{error ?? 'This article may still be pending editorial review.'}</p>
        <Link to="/articles" className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-[#10B981] rounded-xl">
          Browse Published Guides
        </Link>
      </div>
    );
  }

  const { nodes, toc } = renderSafeMarkdown(article.contentMarkdown);
  const sources: { label: string; url: string }[] = (() => {
    try {
      return JSON.parse(article.sourcesJson);
    } catch {
      return [];
    }
  })();
  const takeaways: string[] = (() => {
    try {
      return JSON.parse(article.keyTakeawaysJson);
    } catch {
      return [];
    }
  })();

  const relatedCalc = CALCULATORS_LIST.find((c) => c.slug === article.relatedCalculatorSlug);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2 mb-6">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/${article.categorySlug}`} className="hover:text-[#10B981] capitalize">
          {article.categorySlug.replace('-', ' ')}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] dark:text-white font-medium truncate max-w-md">{article.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <article className="lg:col-span-8 fintech-card p-6 sm:p-10 space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[#10B981] uppercase">
                {article.categorySlug.replace('-', ' ')}
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Applicable Market: {article.countryCode === 'GLOBAL' ? 'Global Principles' : article.countryCode}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{article.readingTimeMinutes} min read</span>
            </p>

            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] dark:text-white leading-tight">
              {article.title}
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{article.summary}</p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <p className="text-[#0F172A] dark:text-slate-200">
                  Written by{' '}
                  <Link to={`/authors/${author?.slug ?? ''}`} className="font-semibold text-[#0B1F3A] dark:text-[#10B981] underline">
                    {author?.name ?? 'CLICK EARN Editorial'}
                  </Link>
                  {reviewer && (
                    <>
                      {' · '}Reviewed by{' '}
                      <Link to={`/authors/${reviewer.slug}`} className="font-semibold text-[#0B1F3A] dark:text-[#10B981] underline">
                        {reviewer.name}
                      </Link>
                    </>
                  )}
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Published {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : '—'}
                  {' · '}Last Updated {new Date(article.updatedAt).toLocaleDateString()}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#10B981] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link Copied' : 'Share Guide'}</span>
              </button>
            </div>
          </div>

          {article.affiliateDisclosure && (
            <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-[#0F172A] dark:text-white">Editorial &amp; Affiliate Notice:</strong>{' '}
              This topic area may reference financial product categories where CLICK EARN maintains
              disclosed partner relationships. Editorial reviews remain independent. See our{' '}
              <Link to="/affiliate-disclosure" className="underline text-[#10B981]">
                Affiliate Disclosure
              </Link>
              .
            </div>
          )}

          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1F3A]">
            <ResilientBannerImage
              src={article.featuredImage}
              alt={article.title}
              fallbackTitle={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {takeaways.length > 0 && (
            <div className="p-5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B1F3A] dark:text-white">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>Key Takeaways</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[#0F172A] dark:text-slate-200">
                {takeaways.map((tk, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#10B981] font-bold" aria-hidden="true">•</span>
                    <span>{tk}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {toc.length > 0 && (
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                In This Guide
              </p>
              <ul className="space-y-1 text-sm">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-[#0B1F3A] dark:text-[#10B981] hover:underline">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <AdSlot placementKey="in_article_1" />

          <div className="max-w-2xl">{nodes}</div>

          <div className="p-5 rounded-2xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#10B981] uppercase inline-flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Topic Video Briefing</span>
                </p>
                <h2 className="font-heading text-xl font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                  {getTopicMedia(article.categorySlug).videoTitle}
                </h2>
              </div>
              <Link
                to={`/${article.categorySlug}`}
                className="text-xs font-semibold text-[#10B981] underline"
              >
                Explore {article.categorySlug.replace('-', ' ')} hub →
              </Link>
            </div>
            <TopicVideoPlayer topic={getTopicMedia(article.categorySlug)} />
          </div>

          {relatedCalc && (
            <div className="p-6 rounded-2xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#10B981] uppercase">
                    Interactive Companion Tool
                  </p>
                  <h2 className="font-heading text-xl font-bold text-[#0B1F3A] dark:text-white">
                    {relatedCalc.title}
                  </h2>
                </div>
                <Link
                  to={`/calculators/${relatedCalc.slug}`}
                  className="text-xs font-semibold text-[#10B981] underline"
                >
                  Open Full Calculator Page →
                </Link>
              </div>
              <InteractiveCalculator slug={relatedCalc.slug} />
            </div>
          )}

          {sources.length > 0 && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <h2 className="font-heading text-base font-bold text-[#0B1F3A] dark:text-white mb-3">
                Sources &amp; Official References
              </h2>
              <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                {sources.map((src, i) => (
                  <li key={i}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0B1F3A] dark:text-[#10B981] underline"
                    >
                      {src.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {revisions.length > 0 && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-[#0F172A] dark:text-white mb-2">Content Update History</p>
              <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                {revisions.map((rev) => (
                  <li key={rev.id}>
                    {new Date(rev.createdAt).toLocaleDateString()} — {rev.changeSummary}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            <strong className="text-[#0F172A] dark:text-white">Financial Disclaimer:</strong> Content on CLICK EARN
            is provided strictly for educational purposes and does not constitute personalized
            financial, tax, legal, or investment advice. Consult a qualified professional licensed in
            your jurisdiction before making financial commitments.
          </div>

          <AdSlot placementKey="bottom_article" />
        </article>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <AdSlot placementKey="sidebar_1" />

          {author && (
            <div className="fintech-card p-5 space-y-2">
              <p className="text-xs font-semibold text-[#10B981] uppercase">Editorial Authorship</p>
              <p className="font-heading text-base font-bold text-[#0B1F3A] dark:text-white">{author.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{author.roleTitle}</p>
              <p className="text-xs text-[#0F172A] dark:text-slate-200 leading-relaxed">{author.bio}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">{author.credentialsNote}</p>
              <Link to={`/authors/${author.slug}`} className="inline-block text-xs font-semibold text-[#10B981] underline pt-1">
                View Editorial Profile →
              </Link>
            </div>
          )}

          <AdSlot placementKey="sidebar_2" />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-12 space-y-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white">Related Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <ArticleCard key={r.id} article={r} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12">
        <NewsletterBlock />
      </div>
    </div>
  );
}
