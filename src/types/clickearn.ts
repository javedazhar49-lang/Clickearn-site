export type MarketCode = 'US' | 'UK' | 'CA' | 'AU' | 'GLOBAL';

export interface CountryMarket {
  id: number;
  code: MarketCode;
  name: string;
  currencyCode: string;
  currencySymbol: string;
  taxYearLabel: string;
  keyAccountsJson: string;
  regulatoryNotes: string;
  isActive: boolean;
}

export interface CategoryRecord {
  id: number;
  slug: string;
  name: string;
  description: string;
  subtopicsJson: string;
  seoTitle: string;
  seoDescription: string;
  sortOrder: number;
}

export interface AuthorRecord {
  id: number;
  slug: string;
  name: string;
  roleTitle: string;
  bio: string;
  expertise: string;
  credentialsNote: string;
  isReviewer: boolean;
  avatarUrl: string;
  socialLinksJson: string;
}

export interface ArticleRecord {
  id: number;
  slug: string;
  title: string;
  summary: string;
  contentMarkdown: string;
  featuredImage: string;
  categorySlug: string;
  countryCode: MarketCode;
  authorId: number;
  reviewerId: number | null;
  status: 'draft' | 'pending_review' | 'approved' | 'published' | 'archived';
  readingTimeMinutes: number;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  sourcesJson: string;
  keyTakeawaysJson: string;
  relatedCalculatorSlug: string;
  affiliateDisclosure: boolean;
  publishedAt: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface FinancialProductRecord {
  id: number;
  slug: string;
  name: string;
  provider: string;
  categorySlug: string;
  countryCode: MarketCode;
  annualFee: string;
  rateOrApr: string;
  eligibility: string;
  benefitsJson: string;
  limitationsJson: string;
  officialSourceUrl: string;
  affiliateLinkId: number | null;
  lastVerifiedAt: string;
  isPlaceholder: boolean;
}

export interface AdPlacementRecord {
  id: number;
  placementKey: string;
  label: string;
  slotId: string;
  format: string;
  dimensions: string;
  deviceTarget: 'desktop' | 'mobile' | 'responsive';
  pageTarget: string;
  enabled: boolean;
  notes: string;
}

export interface AffiliateLinkRecord {
  id: number;
  slug: string;
  partnerName: string;
  categorySlug: string;
  countryCode: string;
  destinationUrl: string;
  utmCampaign: string;
  disclosureText: string;
  status: 'pending_approval' | 'active' | 'paused';
  clickCount: number;
}

export interface SiteSettingRecord {
  id: number;
  key: string;
  value: string;
}

export interface DbUserRecord {
  id: number;
  uid: string;
  email: string;
  displayName: string;
  role: 'super_admin' | 'admin' | 'editor' | 'author' | 'reviewer' | 'reader';
  createdAt?: string;
}
