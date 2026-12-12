import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { and, desc, eq, ilike, or, sql } from 'drizzle-orm';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import {
  adPlacements,
  affiliateLinks,
  articleRevisions,
  articles,
  auditLogs,
  authors,
  categories,
  contactMessages,
  countries,
  financialProducts,
  newsletterSubscribers,
  siteSettings,
  users,
} from './src/db/schema.ts';
import { ensureDatabaseSeeded } from './src/db/seed.ts';
import { requireAuth, requireStaffRole, type AuthRequest } from './src/middleware/auth.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env['PORT'] || 3000);
const IS_PROD = process.env['NODE_ENV'] === 'production';

// Simple in-memory rate limit for public form endpoints
const rateBucket = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests = 12, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateBucket.get(key);
  if (!entry || entry.resetAt < now) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}

// Currency cache (15 min TTL, no fabricated fallback rates)
const ALLOWED_CURRENCIES = new Set([
  'USD',
  'GBP',
  'CAD',
  'AUD',
  'EUR',
  'JPY',
  'CHF',
  'SGD',
  'INR',
  'NZD',
]);
const fxCache = new Map<
  string,
  { rates: Record<string, number>; lastUpdatedUtc: string; provider: string; expiresAt: number }
>();

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '1mb' }));

  // Basic security headers (avoiding X-Frame-Options so AI Studio preview iframe works)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Lazily ensure seed on first API call
  app.use('/api', async (_req, res, next) => {
    try {
      await ensureDatabaseSeeded();
      next();
    } catch (error) {
      console.error('Database initialization error:', error);
      res.status(500).json({ error: 'Database service temporarily unavailable.' });
    }
  });

  // ---------------------------------------------------------------------------
  // PUBLIC READ ENDPOINTS
  // ---------------------------------------------------------------------------

  app.get('/api/bootstrap', async (_req, res) => {
    try {
      const [allCountries, allCategories, allAuthors, placements, settings] = await Promise.all([
        db.select().from(countries).where(eq(countries.isActive, true)),
        db.select().from(categories).orderBy(categories.sortOrder),
        db.select().from(authors),
        db.select().from(adPlacements),
        db.select().from(siteSettings),
      ]);
      res.json({
        countries: allCountries,
        categories: allCategories,
        authors: allAuthors,
        adPlacements: placements,
        settings,
      });
    } catch (error) {
      console.error('Bootstrap fetch error:', error);
      res.status(500).json({ error: 'Failed to load platform configuration.' });
    }
  });

  app.get('/api/articles', async (req, res) => {
    try {
      const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
      const country = typeof req.query.country === 'string' ? req.query.country.trim() : '';
      const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';

      const conditions = [eq(articles.status, 'published')];
      if (category) conditions.push(eq(articles.categorySlug, category));
      if (country && country !== 'ALL') {
        conditions.push(or(eq(articles.countryCode, country), eq(articles.countryCode, 'GLOBAL'))!);
      }
      if (q) {
        const pattern = `%${q}%`;
        conditions.push(
          or(
            ilike(articles.title, pattern),
            ilike(articles.summary, pattern),
            ilike(articles.categorySlug, pattern),
          )!,
        );
      }

      const rows = await db
        .select()
        .from(articles)
        .where(and(...conditions))
        .orderBy(desc(articles.updatedAt));

      res.json({ articles: rows });
    } catch (error) {
      console.error('Articles query failed:', error);
      res.status(500).json({ error: 'Failed to load articles.' });
    }
  });

  app.get('/api/articles/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      const rows = await db
        .select()
        .from(articles)
        .where(and(eq(articles.slug, slug), eq(articles.status, 'published')))
        .limit(1);

      if (rows.length === 0) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }

      const article = rows[0];
      const [authorRows, reviewerRows, revisions, relatedRows] = await Promise.all([
        db.select().from(authors).where(eq(authors.id, article.authorId)).limit(1),
        article.reviewerId
          ? db.select().from(authors).where(eq(authors.id, article.reviewerId)).limit(1)
          : Promise.resolve([]),
        db
          .select()
          .from(articleRevisions)
          .where(eq(articleRevisions.articleId, article.id))
          .orderBy(desc(articleRevisions.createdAt)),
        db
          .select()
          .from(articles)
          .where(
            and(
              eq(articles.status, 'published'),
              eq(articles.categorySlug, article.categorySlug),
            ),
          )
          .limit(4),
      ]);

      res.json({
        article,
        author: authorRows[0] ?? null,
        reviewer: reviewerRows[0] ?? null,
        revisions,
        related: relatedRows.filter((r) => r.id !== article.id).slice(0, 3),
      });
    } catch (error) {
      console.error('Single article fetch error:', error);
      res.status(500).json({ error: 'Failed to load article.' });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const country = typeof req.query.country === 'string' ? req.query.country.trim() : '';
      const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';

      const conditions = [];
      if (country && country !== 'ALL' && country !== 'GLOBAL') {
        conditions.push(eq(financialProducts.countryCode, country));
      }
      if (category && category !== 'ALL') {
        conditions.push(eq(financialProducts.categorySlug, category));
      }

      const rows =
        conditions.length > 0
          ? await db.select().from(financialProducts).where(and(...conditions))
          : await db.select().from(financialProducts);

      res.json({ products: rows });
    } catch (error) {
      console.error('Products fetch failed:', error);
      res.status(500).json({ error: 'Failed to load financial products.' });
    }
  });

  // Real Currency Exchange Rate Proxy (Never invents rates)
  app.get('/api/currency-rates', async (req, res) => {
    const requestedBase =
      typeof req.query.base === 'string' ? req.query.base.toUpperCase().trim() : 'USD';
    const base = ALLOWED_CURRENCIES.has(requestedBase) ? requestedBase : 'USD';

    const cached = fxCache.get(base);
    if (cached && cached.expiresAt > Date.now()) {
      res.json({
        available: true,
        base,
        rates: cached.rates,
        lastUpdatedUtc: cached.lastUpdatedUtc,
        provider: cached.provider,
      });
      return;
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const upstream = await fetch(`https://open.er-api.com/v6/latest/${base}`, {
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!upstream.ok) {
        throw new Error(`Upstream FX status ${upstream.status}`);
      }

      const data = (await upstream.json()) as {
        result?: string;
        time_last_update_utc?: string;
        rates?: Record<string, number>;
      };

      if (data.result !== 'success' || !data.rates) {
        throw new Error('Malformed FX payload');
      }

      const filteredRates: Record<string, number> = {};
      for (const code of ALLOWED_CURRENCIES) {
        if (typeof data.rates[code] === 'number') {
          filteredRates[code] = data.rates[code];
        }
      }

      const payload = {
        rates: filteredRates,
        lastUpdatedUtc: data.time_last_update_utc || new Date().toUTCString(),
        provider: 'ExchangeRate-API Open Access (open.er-api.com)',
        expiresAt: Date.now() + 15 * 60 * 1000,
      };
      fxCache.set(base, payload);

      res.json({
        available: true,
        base,
        rates: payload.rates,
        lastUpdatedUtc: payload.lastUpdatedUtc,
        provider: payload.provider,
      });
    } catch (error) {
      console.error('Live currency rate fetch failed:', error);
      res.status(503).json({
        available: false,
        base,
        error:
          'Live exchange rate data is currently unavailable from external provider. Synthetic rates are never substituted.',
      });
    }
  });

  // Public Newsletter Subscription
  app.post('/api/newsletter', async (req, res) => {
    const ipKey = `nl:${req.ip}`;
    if (!checkRateLimit(ipKey, 10)) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute.' });
      return;
    }

    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const countryCode =
      typeof req.body?.countryCode === 'string' ? req.body.countryCode.trim().toUpperCase() : 'US';
    const consentGiven = req.body?.consentGiven === true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!consentGiven) {
      res.status(400).json({ error: 'Explicit email consent is required before subscribing.' });
      return;
    }

    try {
      await db
        .insert(newsletterSubscribers)
        .values({ email, countryCode, consentGiven, status: 'active' })
        .onConflictDoUpdate({
          target: newsletterSubscribers.email,
          set: { countryCode, consentGiven, status: 'active' },
        });
      res.status(201).json({ ok: true, message: 'Subscribed to CLICK EARN weekly briefings.' });
    } catch (error) {
      console.error('Newsletter insert failed:', error);
      res.status(500).json({ error: 'Unable to save subscription right now.' });
    }
  });

  // Public Contact Form
  app.post('/api/contact', async (req, res) => {
    const ipKey = `contact:${req.ip}`;
    if (!checkRateLimit(ipKey, 8)) {
      res.status(429).json({ error: 'Too many submissions. Please try again shortly.' });
      return;
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const countryCode =
      typeof req.body?.countryCode === 'string' ? req.body.countryCode.trim().toUpperCase() : 'GLOBAL';

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length < 3 || message.length < 10) {
      res.status(400).json({
        error: 'Please provide your name, a valid email, a subject, and a message (min 10 characters).',
      });
      return;
    }

    try {
      await db.insert(contactMessages).values({
        name: name.slice(0, 120),
        email: email.slice(0, 160),
        subject: subject.slice(0, 200),
        message: message.slice(0, 4000),
        countryCode,
        status: 'unread',
      });
      res.status(201).json({ ok: true, message: 'Message received by our editorial desk.' });
    } catch (error) {
      console.error('Contact save failed:', error);
      res.status(500).json({ error: 'Failed to submit contact message.' });
    }
  });

  // Public Affiliate Click Counter (Only increments active links, redirects safely)
  app.post('/api/affiliate/click/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      const updated = await db
        .update(affiliateLinks)
        .set({ clickCount: sql`${affiliateLinks.clickCount} + 1` })
        .where(and(eq(affiliateLinks.slug, slug), eq(affiliateLinks.status, 'active')))
        .returning({ destinationUrl: affiliateLinks.destinationUrl });

      if (updated.length === 0) {
        res.status(404).json({ error: 'Affiliate link is inactive or pending approval.' });
        return;
      }
      res.json({ destinationUrl: updated[0].destinationUrl });
    } catch (error) {
      console.error('Affiliate click log failed:', error);
      res.status(500).json({ error: 'Unable to process outbound partner link.' });
    }
  });

  // ---------------------------------------------------------------------------
  // AUTH & PROTECTED ADMIN / EDITORIAL ROUTES
  // ---------------------------------------------------------------------------

  app.get('/api/me', requireAuth, (req: AuthRequest, res) => {
    res.json({ user: req.dbUser });
  });

  app.get(
    '/api/admin/overview',
    requireAuth,
    requireStaffRole(['super_admin', 'admin', 'editor', 'author', 'reviewer']),
    async (_req: AuthRequest, res) => {
      try {
        const [
          allArticles,
          allCategories,
          allAuthors,
          allAds,
          allAffiliates,
          subscribers,
          messages,
          allUsers,
          logs,
          settings,
          products,
        ] = await Promise.all([
          db.select().from(articles).orderBy(desc(articles.updatedAt)),
          db.select().from(categories).orderBy(categories.sortOrder),
          db.select().from(authors),
          db.select().from(adPlacements).orderBy(adPlacements.id),
          db.select().from(affiliateLinks).orderBy(affiliateLinks.id),
          db.select().from(newsletterSubscribers).orderBy(desc(newsletterSubscribers.createdAt)),
          db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)),
          db.select().from(users).orderBy(users.id),
          db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(40),
          db.select().from(siteSettings),
          db.select().from(financialProducts),
        ]);

        res.json({
          articles: allArticles,
          categories: allCategories,
          authors: allAuthors,
          adPlacements: allAds,
          affiliateLinks: allAffiliates,
          subscribers,
          messages,
          users: allUsers,
          auditLogs: logs,
          settings,
          products,
        });
      } catch (error) {
        console.error('Admin overview failed:', error);
        res.status(500).json({ error: 'Failed to load administrative overview.' });
      }
    },
  );

  // Create or update article with editorial review enforcement
  app.post(
    '/api/admin/articles',
    requireAuth,
    requireStaffRole(['super_admin', 'admin', 'editor', 'author', 'reviewer']),
    async (req: AuthRequest, res) => {
      try {
        const body = req.body ?? {};
        const title = typeof body.title === 'string' ? body.title.trim() : '';
        const slug = typeof body.slug === 'string' ? body.slug.trim().toLowerCase() : '';
        const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
        const contentMarkdown =
          typeof body.contentMarkdown === 'string' ? body.contentMarkdown.trim() : '';
        const categorySlug =
          typeof body.categorySlug === 'string' ? body.categorySlug.trim() : 'personal-finance';
        const countryCode =
          typeof body.countryCode === 'string' ? body.countryCode.trim().toUpperCase() : 'GLOBAL';
        const requestedStatus =
          typeof body.status === 'string' ? body.status.trim() : 'draft';
        const reviewerId =
          typeof body.reviewerId === 'number' ? body.reviewerId : null;
        const authorId = typeof body.authorId === 'number' ? body.authorId : 1;

        if (!title || !slug || !summary || !contentMarkdown) {
          res.status(400).json({ error: 'Title, slug, summary, and article content are required.' });
          return;
        }

        // Enforce editorial workflow: cannot publish without reviewer assigned & Editor/Reviewer/Admin role
        const canPublish = ['super_admin', 'admin', 'editor', 'reviewer'].includes(
          req.dbUser?.role ?? '',
        );
        if (requestedStatus === 'published' && (!canPublish || !reviewerId)) {
          res.status(400).json({
            error:
              'Editorial policy requires an assigned reviewer and Editor/Reviewer/Admin permissions before publishing.',
          });
          return;
        }

        const inserted = await db
          .insert(articles)
          .values({
            title,
            slug,
            summary,
            contentMarkdown,
            featuredImage:
              typeof body.featuredImage === 'string' && body.featuredImage
                ? body.featuredImage
                : '/src/assets/images/clickearn_banking_savings_1797069829517.jpg',
            categorySlug,
            countryCode,
            authorId,
            reviewerId,
            status: requestedStatus,
            readingTimeMinutes: Math.max(2, Math.ceil(contentMarkdown.split(/\s+/).length / 180)),
            seoTitle: typeof body.seoTitle === 'string' && body.seoTitle ? body.seoTitle : `${title} | CLICK EARN`,
            seoDescription:
              typeof body.seoDescription === 'string' && body.seoDescription
                ? body.seoDescription
                : summary,
            canonicalUrl: `/articles/${slug}`,
            sourcesJson: Array.isArray(body.sources) ? JSON.stringify(body.sources) : '[]',
            keyTakeawaysJson: Array.isArray(body.keyTakeaways)
              ? JSON.stringify(body.keyTakeaways)
              : '[]',
            relatedCalculatorSlug:
              typeof body.relatedCalculatorSlug === 'string'
                ? body.relatedCalculatorSlug
                : 'compound-interest',
            affiliateDisclosure: Boolean(body.affiliateDisclosure),
            publishedAt: requestedStatus === 'published' ? new Date() : null,
          })
          .returning();

        await db.insert(articleRevisions).values({
          articleId: inserted[0].id,
          editorEmail: req.dbUser?.email ?? 'staff',
          changeSummary: `Created article (${requestedStatus})`,
        });

        await db.insert(auditLogs).values({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'CREATE_ARTICLE',
          entityType: 'article',
          entityId: String(inserted[0].id),
          details: `Created "${title}" with status ${requestedStatus}`,
        });

        res.status(201).json({ article: inserted[0] });
      } catch (error) {
        console.error('Create article failed:', error);
        res.status(500).json({ error: 'Failed to create article.' });
      }
    },
  );

  // Transition article editorial status
  app.patch(
    '/api/admin/articles/:id/status',
    requireAuth,
    requireStaffRole(['super_admin', 'admin', 'editor', 'reviewer']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';
        if (!['draft', 'pending_review', 'approved', 'published', 'archived'].includes(status)) {
          res.status(400).json({ error: 'Invalid article status.' });
          return;
        }

        const existing = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
        if (existing.length === 0) {
          res.status(404).json({ error: 'Article not found.' });
          return;
        }

        if (status === 'published' && !existing[0].reviewerId) {
          res.status(400).json({
            error: 'Cannot publish unreviewed financial content without a designated reviewer.',
          });
          return;
        }

        const updated = await db
          .update(articles)
          .set({
            status,
            updatedAt: new Date(),
            publishedAt: status === 'published' ? existing[0].publishedAt ?? new Date() : existing[0].publishedAt,
          })
          .where(eq(articles.id, id))
          .returning();

        await db.insert(articleRevisions).values({
          articleId: id,
          editorEmail: req.dbUser!.email,
          changeSummary: `Status updated to ${status}`,
        });

        await db.insert(auditLogs).values({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'UPDATE_ARTICLE_STATUS',
          entityType: 'article',
          entityId: String(id),
          details: `Changed status of "${existing[0].title}" to ${status}`,
        });

        res.json({ article: updated[0] });
      } catch (error) {
        console.error('Update article status error:', error);
        res.status(500).json({ error: 'Failed to update article status.' });
      }
    },
  );

  // Toggle or update AdSense placement unit
  app.patch(
    '/api/admin/ads/:id',
    requireAuth,
    requireStaffRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        const enabled = typeof req.body?.enabled === 'boolean' ? req.body.enabled : undefined;
        const slotId = typeof req.body?.slotId === 'string' ? req.body.slotId.trim() : undefined;

        const updates: Partial<typeof adPlacements.$inferInsert> = { updatedAt: new Date() };
        if (enabled !== undefined) updates.enabled = enabled;
        if (slotId) updates.slotId = slotId;

        const updated = await db
          .update(adPlacements)
          .set(updates)
          .where(eq(adPlacements.id, id))
          .returning();

        if (updated.length === 0) {
          res.status(404).json({ error: 'Ad placement not found.' });
          return;
        }

        await db.insert(auditLogs).values({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'UPDATE_AD_PLACEMENT',
          entityType: 'ad_placement',
          entityId: String(id),
          details: `Updated ${updated[0].placementKey} (enabled=${updated[0].enabled})`,
        });

        res.json({ placement: updated[0] });
      } catch (error) {
        console.error('Update ad placement failed:', error);
        res.status(500).json({ error: 'Failed to update ad placement.' });
      }
    },
  );

  // Update Affiliate link status
  app.patch(
    '/api/admin/affiliates/:id',
    requireAuth,
    requireStaffRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        const status = typeof req.body?.status === 'string' ? req.body.status : '';
        if (!['pending_approval', 'active', 'paused'].includes(status)) {
          res.status(400).json({ error: 'Invalid affiliate status.' });
          return;
        }
        const updated = await db
          .update(affiliateLinks)
          .set({ status })
          .where(eq(affiliateLinks.id, id))
          .returning();

        if (updated.length === 0) {
          res.status(404).json({ error: 'Affiliate link not found.' });
          return;
        }

        await db.insert(auditLogs).values({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'UPDATE_AFFILIATE_STATUS',
          entityType: 'affiliate_link',
          entityId: String(id),
          details: `Set ${updated[0].slug} status to ${status}`,
        });

        res.json({ affiliate: updated[0] });
      } catch (error) {
        console.error('Update affiliate failed:', error);
        res.status(500).json({ error: 'Failed to update affiliate link.' });
      }
    },
  );

  // Update Site Setting (e.g. AdSense Publisher ID, GA4)
  app.patch(
    '/api/admin/settings',
    requireAuth,
    requireStaffRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const key = typeof req.body?.key === 'string' ? req.body.key.trim() : '';
        const value = typeof req.body?.value === 'string' ? req.body.value.trim() : '';
        if (!key) {
          res.status(400).json({ error: 'Setting key is required.' });
          return;
        }
        const result = await db
          .insert(siteSettings)
          .values({ key, value, updatedAt: new Date() })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value, updatedAt: new Date() },
          })
          .returning();

        await db.insert(auditLogs).values({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'UPDATE_SETTING',
          entityType: 'site_setting',
          entityId: key,
          details: `Updated setting ${key}`,
        });

        res.json({ setting: result[0] });
      } catch (error) {
        console.error('Update site setting failed:', error);
        res.status(500).json({ error: 'Failed to save setting.' });
      }
    },
  );

  // Update User Role (Super Admin only)
  app.patch(
    '/api/admin/users/:id/role',
    requireAuth,
    requireStaffRole(['super_admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        const role = typeof req.body?.role === 'string' ? req.body.role : '';
        if (!['super_admin', 'admin', 'editor', 'author', 'reviewer', 'reader'].includes(role)) {
          res.status(400).json({ error: 'Invalid role.' });
          return;
        }
        const updated = await db
          .update(users)
          .set({ role })
          .where(eq(users.id, id))
          .returning();
        if (updated.length === 0) {
          res.status(404).json({ error: 'User not found.' });
          return;
        }
        await db.insert(auditLogs).values({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'UPDATE_USER_ROLE',
          entityType: 'user',
          entityId: String(id),
          details: `Assigned role ${role} to ${updated[0].email}`,
        });
        res.json({ user: updated[0] });
      } catch (error) {
        console.error('Update role failed:', error);
        res.status(500).json({ error: 'Failed to update user role.' });
      }
    },
  );

  // ---------------------------------------------------------------------------
  // TECHNICAL SEO ROUTES (XML Sitemap, robots.txt, ads.txt)
  // ---------------------------------------------------------------------------

  app.get('/robots.txt', (_req, res) => {
    const baseUrl = process.env['APP_URL'] || 'https://clickearn.example';
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`,
    );
  });

  app.get('/ads.txt', (_req, res) => {
    res
      .type('text/plain')
      .send(
        '# Placeholder ads.txt — Replace pub-XXXXXXXXXXXXXXXX with your verified Google AdSense Publisher ID before production launch.\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n',
      );
  });

  app.get('/sitemap.xml', async (_req, res) => {
    try {
      await ensureDatabaseSeeded();
      const baseUrl = process.env['APP_URL'] || 'https://clickearn.example';
      const [publishedArticles, allCats, allAuthors] = await Promise.all([
        db.select().from(articles).where(eq(articles.status, 'published')),
        db.select().from(categories),
        db.select().from(authors),
      ]);

      const staticPaths = [
        '/',
        '/about',
        '/contact',
        '/financial-calculators',
        '/currency-converter',
        '/compare',
        '/articles',
        '/authors',
        '/editorial-policy',
        '/fact-checking',
        '/corrections',
        '/advertising-policy',
        '/affiliate-disclosure',
        '/privacy-policy',
        '/terms',
        '/financial-disclaimer',
        '/cookie-policy',
      ];

      const urls = [
        ...staticPaths.map((p) => `${baseUrl}${p}`),
        ...allCats.map((c) => `${baseUrl}/${c.slug}`),
        ...allAuthors.map((a) => `${baseUrl}/authors/${a.slug}`),
        ...publishedArticles.map((a) => `${baseUrl}/articles/${a.slug}`),
      ];

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${u}</loc></url>`)
        .join('\n')}\n</urlset>`;

      res.type('application/xml').send(xml);
    } catch (error) {
      console.error('Sitemap generation failed:', error);
      res.status(500).send('Sitemap unavailable');
    }
  });

  // ---------------------------------------------------------------------------
  // VITE / STATIC SPA MIDDLEWARE
  // ---------------------------------------------------------------------------
  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CLICK EARN server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
