import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { LogIn, Shield, Plus } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { authFetch } from '../lib/firebase';
import type {
  AdPlacementRecord,
  AffiliateLinkRecord,
  ArticleRecord,
  AuthorRecord,
  CategoryRecord,
  DbUserRecord,
  SiteSettingRecord,
} from '../types/clickearn';

interface OverviewPayload {
  articles: ArticleRecord[];
  categories: CategoryRecord[];
  authors: AuthorRecord[];
  adPlacements: AdPlacementRecord[];
  affiliateLinks: AffiliateLinkRecord[];
  subscribers: { id: number; email: string; countryCode: string; createdAt: string }[];
  messages: { id: number; name: string; email: string; subject: string; message: string; createdAt: string }[];
  users: DbUserRecord[];
  auditLogs: { id: number; actorEmail: string; action: string; details: string; createdAt: string }[];
  settings: SiteSettingRecord[];
}

export function AdminDashboardPage() {
  const { firebaseUser, dbUser, authLoading, signIn, reloadBootstrap } = usePlatform();
  const [tab, setTab] = useState<'articles' | 'ads' | 'affiliates' | 'inbox' | 'roles' | 'audit'>('articles');
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newCategory, setNewCategory] = useState('personal-finance');
  const [newCountry, setNewCountry] = useState('GLOBAL');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    document.title = 'Admin & Editorial CMS | CLICK EARN';
  }, []);

  const fetchOverview = useCallback(async () => {
    if (!firebaseUser) return;
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch('/api/admin/overview');
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Access denied.');
        setData(null);
        return;
      }
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin console.');
    } finally {
      setLoading(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    if (firebaseUser && dbUser) {
      void fetchOverview();
    }
  }, [firebaseUser, dbUser, fetchOverview]);

  const handleStatusChange = async (articleId: number, status: string) => {
    setError(null);
    setNotice(null);
    const res = await authFetch(`/api/admin/articles/${articleId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || 'Unable to update status.');
      return;
    }
    setNotice(`Updated article status to ${status}.`);
    await fetchOverview();
  };

  const handleCreateDraft = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const reviewer = data?.authors.find((a) => a.isReviewer);
    const author = data?.authors[0];
    const res = await authFetch('/api/admin/articles', {
      method: 'POST',
      body: JSON.stringify({
        title: newTitle,
        slug: newSlug || newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        summary: newSummary,
        categorySlug: newCategory,
        countryCode: newCountry,
        contentMarkdown: newContent,
        status: 'pending_review',
        authorId: author?.id ?? 1,
        reviewerId: reviewer?.id ?? null,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || 'Failed to save draft.');
      return;
    }
    setNewTitle('');
    setNewSlug('');
    setNewSummary('');
    setNewContent('');
    setNotice('Article created in Pending Review queue.');
    await fetchOverview();
  };

  const handleToggleAd = async (ad: AdPlacementRecord) => {
    const res = await authFetch(`/api/admin/ads/${ad.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ enabled: !ad.enabled }),
    });
    if (res.ok) {
      setNotice(`${ad.label} ${!ad.enabled ? 'enabled' : 'disabled'}.`);
      await fetchOverview();
      await reloadBootstrap();
    }
  };

  const handleAffiliateStatus = async (affId: number, status: string) => {
    const res = await authFetch(`/api/admin/affiliates/${affId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || 'Only Super Admin / Admin can change affiliate status.');
      return;
    }
    setNotice(`Updated affiliate link status to ${status}.`);
    await fetchOverview();
  };

  const handleRoleChange = async (userId: number, role: string) => {
    const res = await authFetch(`/api/admin/users/${userId}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || 'Only Super Admin can modify roles.');
      return;
    }
    setNotice(`Updated user role to ${role}.`);
    await fetchOverview();
  };

  if (authLoading) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16 text-center text-sm text-slate-500 dark:text-slate-400">
        Verifying session...
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="fintech-card p-8 text-center space-y-4">
          <Shield className="w-10 h-10 text-[#10B981] mx-auto" aria-hidden="true" />
          <h1 className="font-heading text-2xl font-bold text-[#0B1F3A] dark:text-white">
            Protected Editorial &amp; Admin Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Sign in with an authorized Google account to manage articles, review queues, AdSense
            placements, affiliate links, and role permissions.
          </p>
          <button
            type="button"
            onClick={() => void signIn()}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Sign In With Google</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-[#0B1F3A] dark:bg-[#121A2B] border border-slate-800 text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#D4AF37]">
            Authenticated Role: {dbUser?.role ?? 'reader'} · {dbUser?.email}
          </p>
          <h1 className="font-heading text-2xl font-bold mt-1">
            CLICK EARN Editorial &amp; Monetization CMS
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ['articles', 'Articles & Workflow'],
            ['ads', 'Ad Placements'],
            ['affiliates', 'Affiliates'],
            ['inbox', 'Subscribers & Inbox'],
            ['roles', 'User Roles'],
            ['audit', 'Audit Logs'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key as typeof tab)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                tab === key
                  ? 'bg-[#10B981] text-white'
                  : 'bg-[#0A0F1C]/60 text-slate-200 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 font-medium">
          {error}
        </div>
      )}
      {notice && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 font-medium">
          {notice}
        </div>
      )}

      {loading || !data ? (
        <div className="h-64 bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-2xl animate-pulse" />
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="fintech-card p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Published Articles</p>
              <p className="font-mono text-2xl font-bold text-[#0B1F3A] dark:text-white tabular-nums">
                {data.articles.filter((a) => a.status === 'published').length}
              </p>
            </div>
            <div className="fintech-card p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Pending Review</p>
              <p className="font-mono text-2xl font-bold text-[#D4AF37] tabular-nums">
                {data.articles.filter((a) => a.status === 'pending_review').length}
              </p>
            </div>
            <div className="fintech-card p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Active Ad Units</p>
              <p className="font-mono text-2xl font-bold text-[#10B981] tabular-nums">
                {data.adPlacements.filter((a) => a.enabled).length}/{data.adPlacements.length}
              </p>
            </div>
            <div className="fintech-card p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Subscribers</p>
              <p className="font-mono text-2xl font-bold text-[#0B1F3A] dark:text-white tabular-nums">
                {data.subscribers.length}
              </p>
            </div>
            <div className="fintech-card p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Contact Messages</p>
              <p className="font-mono text-2xl font-bold text-[#0B1F3A] dark:text-white tabular-nums">
                {data.messages.length}
              </p>
            </div>
          </div>

          {tab === 'articles' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 fintech-card p-6 space-y-4">
                <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                  Editorial Workflow Queue
                </h2>
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {data.articles.map((art) => (
                    <div key={art.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#0F172A] dark:text-white">{art.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {art.categorySlug} · {art.countryCode} · Status: <strong>{art.status}</strong>
                        </p>
                      </div>
                      <select
                        value={art.status}
                        onChange={(e) => void handleStatusChange(art.id, e.target.value)}
                        aria-label={`Change status for ${art.title}`}
                        className="px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white cursor-pointer"
                      >
                        <option value="draft">Draft</option>
                        <option value="pending_review">Pending Review</option>
                        <option value="approved">Approved</option>
                        <option value="published">Published</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleCreateDraft} className="lg:col-span-5 fintech-card p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                    Submit New Article to Review Queue
                  </h2>
                </div>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Article Title"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl"
                />
                <input
                  type="text"
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value)}
                  placeholder="URL Slug (auto-generated if blank)"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="px-3 py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white"
                  >
                    {data.categories.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                  <select
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="px-3 py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white"
                  >
                    {['GLOBAL', 'US', 'UK', 'CA', 'AU'].map((cc) => (
                      <option key={cc} value={cc}>{cc}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Short SEO Summary"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl"
                />
                <textarea
                  required
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Markdown article body (## Headings supported)..."
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl cursor-pointer"
                >
                  Save to Pending Review Queue
                </button>
              </form>
            </div>
          )}

          {tab === 'ads' && (
            <div className="fintech-card p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                AdSense Placement Configuration
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {data.adPlacements.map((ad) => (
                  <div key={ad.id} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                        {ad.label} ({ad.dimensions})
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                        Key: {ad.placementKey} · Slot: {ad.slotId} · Device: {ad.deviceTarget} · Pages: {ad.pageTarget}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleToggleAd(ad)}
                      className={`px-4 py-1.5 text-xs font-semibold rounded-xl cursor-pointer ${
                        ad.enabled
                          ? 'bg-[#10B981] text-white'
                          : 'bg-[#F7F9FC] dark:bg-[#0A0F1C] text-slate-500 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {ad.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'affiliates' && (
            <div className="fintech-card p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                Affiliate Partner Inventory
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {data.affiliateLinks.map((aff) => (
                  <div key={aff.id} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white">{aff.partnerName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {aff.countryCode} · {aff.categorySlug} · Clicks: {aff.clickCount}
                      </p>
                    </div>
                    <select
                      value={aff.status}
                      onChange={(e) => void handleAffiliateStatus(aff.id, e.target.value)}
                      className="px-3 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white cursor-pointer"
                    >
                      <option value="pending_approval">Pending Approval</option>
                      <option value="active">Active</option>
                      <option value="paused">Paused</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'inbox' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="fintech-card p-6 space-y-3">
                <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                  Newsletter Subscribers ({data.subscribers.length})
                </h2>
                {data.subscribers.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">No subscribers yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                    {data.subscribers.map((s) => (
                      <li key={s.id} className="py-2 flex justify-between">
                        <span className="font-medium text-[#0F172A] dark:text-slate-200">{s.email}</span>
                        <span className="text-slate-500 dark:text-slate-400">{s.countryCode}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="fintech-card p-6 space-y-3">
                <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                  Contact &amp; Write-For-Us Messages ({data.messages.length})
                </h2>
                {data.messages.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">No messages received yet.</p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs space-y-2">
                    {data.messages.map((m) => (
                      <div key={m.id} className="pt-2">
                        <p className="font-bold text-[#0F172A] dark:text-white">{m.subject}</p>
                        <p className="text-slate-500 dark:text-slate-400">{m.name} ({m.email})</p>
                        <p className="text-[#0F172A] dark:text-slate-200 mt-1">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'roles' && (
            <div className="fintech-card p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                User Roles &amp; Permissions
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {data.users.map((u) => (
                  <div key={u.id} className="py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-bold text-sm text-[#0F172A] dark:text-white">{u.displayName}</p>
                      <p className="text-slate-500 dark:text-slate-400">{u.email}</p>
                    </div>
                    <select
                      value={u.role}
                      onChange={(e) => void handleRoleChange(u.id, e.target.value)}
                      className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white cursor-pointer"
                    >
                      <option value="super_admin">Super Admin</option>
                      <option value="admin">Administrator</option>
                      <option value="editor">Editor</option>
                      <option value="author">Author</option>
                      <option value="reviewer">Financial Reviewer</option>
                      <option value="reader">Reader</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'audit' && (
            <div className="fintech-card p-6 space-y-3">
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white">
                System Audit Trail
              </h2>
              <ul className="divide-y divide-slate-200 dark:divide-slate-800 text-xs font-mono">
                {data.auditLogs.map((log) => (
                  <li key={log.id} className="py-2 flex flex-wrap justify-between gap-2 text-[#0F172A] dark:text-slate-200">
                    <span>
                      <strong>{log.action}</strong> · {log.details} ({log.actorEmail})
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {new Date(log.createdAt).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
