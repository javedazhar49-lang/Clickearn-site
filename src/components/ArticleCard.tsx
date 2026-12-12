import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ArticleRecord, AuthorRecord } from '../types/clickearn';
import { ResilientBannerImage } from './ResilientBannerImage';

interface ArticleCardProps {
  article: ArticleRecord;
  author?: AuthorRecord;
}

export function ArticleCard({ article, author }: ArticleCardProps) {
  const updatedStr = new Date(article.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="fintech-card overflow-hidden flex flex-col justify-between">
      <div>
        <Link to={`/articles/${article.slug}`} className="block aspect-[4/3] bg-[#0B1F3A] overflow-hidden">
          <ResilientBannerImage
            src={article.featuredImage}
            alt={article.title}
            fallbackTitle={article.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-[#10B981] font-semibold capitalize">
              {article.categorySlug.replace('-', ' ')}
            </span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{article.countryCode === 'GLOBAL' ? 'Global' : `${article.countryCode} Market`}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </p>

          <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-white leading-snug mb-2">
            <Link to={`/articles/${article.slug}`} className="hover:text-[#10B981] transition-colors">
              {article.title}
            </Link>
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-[#F7F9FC]/70 dark:bg-[#0A0F1C]/60 flex items-center justify-between gap-3 text-xs">
        <div className="text-slate-500 dark:text-slate-400 truncate">
          <span>{author?.name ?? 'CLICK EARN Editorial'}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>Updated {updatedStr}</span>
        </div>
        <Link
          to={`/articles/${article.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] dark:text-white hover:text-[#10B981] whitespace-nowrap shrink-0"
        >
          <span>Read More</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
