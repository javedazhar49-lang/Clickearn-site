import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  index,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull().default('Member'),
  role: text('role').notNull().default('reader'), // super_admin | admin | editor | author | reviewer | reader
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const countries = pgTable('countries', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(), // US | UK | CA | AU | GLOBAL
  name: text('name').notNull(),
  currencyCode: text('currency_code').notNull(),
  currencySymbol: text('currency_symbol').notNull(),
  taxYearLabel: text('tax_year_label').notNull(),
  keyAccountsJson: text('key_accounts_json').notNull(),
  regulatoryNotes: text('regulatory_notes').notNull(),
  isActive: boolean('is_active').notNull().default(true),
});

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  subtopicsJson: text('subtopics_json').notNull(),
  seoTitle: text('seo_title').notNull(),
  seoDescription: text('seo_description').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const authors = pgTable('authors', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  roleTitle: text('role_title').notNull(),
  bio: text('bio').notNull(),
  expertise: text('expertise').notNull(),
  credentialsNote: text('credentials_note').notNull(),
  isReviewer: boolean('is_reviewer').notNull().default(false),
  avatarUrl: text('avatar_url').notNull().default(''),
  socialLinksJson: text('social_links_json').notNull().default('{}'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const articles = pgTable(
  'articles',
  {
    id: serial('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),
    summary: text('summary').notNull(),
    contentMarkdown: text('content_markdown').notNull(),
    featuredImage: text('featured_image').notNull(),
    categorySlug: text('category_slug')
      .references(() => categories.slug)
      .notNull(),
    countryCode: text('country_code')
      .references(() => countries.code)
      .notNull()
      .default('GLOBAL'),
    authorId: integer('author_id')
      .references(() => authors.id)
      .notNull(),
    reviewerId: integer('reviewer_id').references(() => authors.id),
    status: text('status').notNull().default('draft'), // draft | pending_review | approved | published | archived
    readingTimeMinutes: integer('reading_time_minutes').notNull().default(6),
    seoTitle: text('seo_title').notNull(),
    seoDescription: text('seo_description').notNull(),
    canonicalUrl: text('canonical_url').notNull(),
    sourcesJson: text('sources_json').notNull().default('[]'),
    keyTakeawaysJson: text('key_takeaways_json').notNull().default('[]'),
    relatedCalculatorSlug: text('related_calculator_slug').notNull().default('compound-interest'),
    affiliateDisclosure: boolean('affiliate_disclosure').notNull().default(false),
    publishedAt: timestamp('published_at'),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('articles_category_idx').on(table.categorySlug),
    index('articles_status_idx').on(table.status),
    index('articles_country_idx').on(table.countryCode),
  ],
);

export const articleRevisions = pgTable('article_revisions', {
  id: serial('id').primaryKey(),
  articleId: integer('article_id')
    .references(() => articles.id, { onDelete: 'cascade' })
    .notNull(),
  editorEmail: text('editor_email').notNull(),
  changeSummary: text('change_summary').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const affiliateLinks = pgTable('affiliate_links', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  partnerName: text('partner_name').notNull(),
  categorySlug: text('category_slug').notNull(),
  countryCode: text('country_code').notNull().default('GLOBAL'),
  destinationUrl: text('destination_url').notNull(),
  utmCampaign: text('utm_campaign').notNull().default('clickearn_editorial'),
  disclosureText: text('disclosure_text').notNull(),
  status: text('status').notNull().default('pending_approval'), // pending_approval | active | paused
  clickCount: integer('click_count').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const financialProducts = pgTable('financial_products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  provider: text('provider').notNull(),
  categorySlug: text('category_slug')
    .references(() => categories.slug)
    .notNull(),
  countryCode: text('country_code')
    .references(() => countries.code)
    .notNull(),
  annualFee: text('annual_fee').notNull(),
  rateOrApr: text('rate_or_apr').notNull(),
  eligibility: text('eligibility').notNull(),
  benefitsJson: text('benefits_json').notNull(),
  limitationsJson: text('limitations_json').notNull(),
  officialSourceUrl: text('official_source_url').notNull(),
  affiliateLinkId: integer('affiliate_link_id').references(() => affiliateLinks.id),
  lastVerifiedAt: text('last_verified_at').notNull(),
  isPlaceholder: boolean('is_placeholder').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const adPlacements = pgTable('ad_placements', {
  id: serial('id').primaryKey(),
  placementKey: text('placement_key').notNull().unique(),
  label: text('label').notNull(),
  slotId: text('slot_id').notNull(),
  format: text('format').notNull(),
  dimensions: text('dimensions').notNull(),
  deviceTarget: text('device_target').notNull(), // desktop | mobile | responsive
  pageTarget: text('page_target').notNull(),
  enabled: boolean('enabled').notNull().default(true),
  notes: text('notes').notNull().default(''),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  countryCode: text('country_code').notNull().default('US'),
  consentGiven: boolean('consent_given').notNull().default(true),
  status: text('status').notNull().default('active'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const contactMessages = pgTable('contact_messages', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  countryCode: text('country_code').notNull().default('GLOBAL'),
  status: text('status').notNull().default('unread'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteSettings = pgTable('site_settings', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  actorUid: text('actor_uid').notNull(),
  actorEmail: text('actor_email').notNull(),
  action: text('action').notNull(),
  entityType: text('entity_type').notNull(),
  entityId: text('entity_id').notNull(),
  details: text('details').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
