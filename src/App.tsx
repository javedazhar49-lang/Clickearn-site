/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ConsentBanner } from './components/ConsentBanner';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { CurrencyConverterPage } from './pages/CurrencyConverterPage';
import { CompareProductsPage } from './pages/CompareProductsPage';
import { SearchPage } from './pages/SearchPage';
import { AuthorsPage } from './pages/AuthorsPage';
import { TrustPage } from './pages/TrustPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { DashboardPage } from './pages/DashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const CATEGORY_SLUGS = [
  'personal-finance',
  'banking',
  'loans',
  'mortgages',
  'credit-cards',
  'insurance',
  'investing',
  'stocks',
  'crypto',
  'business-finance',
  'tax-planning',
  'retirement',
];

export default function App() {
  return (
    <PlatformProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F7F9FC] dark:bg-[#0A0F1C] text-[#0F172A] dark:text-slate-100 transition-colors">
          <SiteHeader />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              {CATEGORY_SLUGS.map((slug) => (
                <Route
                  key={slug}
                  path={`/${slug}`}
                  element={<CategoryPage categorySlug={slug} />}
                />
              ))}

              <Route path="/articles" element={<CategoryPage />} />
              <Route path="/articles/:slug" element={<ArticleDetailPage />} />

              <Route path="/financial-calculators" element={<CalculatorsPage />} />
              <Route path="/calculators/:slug" element={<CalculatorsPage />} />
              <Route path="/currency-converter" element={<CurrencyConverterPage />} />
              <Route path="/compare" element={<CompareProductsPage />} />
              <Route path="/search" element={<SearchPage />} />

              <Route path="/authors" element={<AuthorsPage />} />
              <Route path="/authors/:slug" element={<AuthorsPage />} />

              <Route path="/about" element={<TrustPage pageKey="about" />} />
              <Route path="/contact" element={<TrustPage pageKey="contact" />} />
              <Route path="/editorial-policy" element={<TrustPage pageKey="editorial-policy" />} />
              <Route path="/fact-checking" element={<TrustPage pageKey="fact-checking" />} />
              <Route path="/corrections" element={<TrustPage pageKey="corrections" />} />
              <Route path="/advertising-policy" element={<TrustPage pageKey="advertising-policy" />} />
              <Route path="/affiliate-disclosure" element={<TrustPage pageKey="affiliate-disclosure" />} />
              <Route path="/privacy-policy" element={<TrustPage pageKey="privacy-policy" />} />
              <Route path="/terms" element={<TrustPage pageKey="terms" />} />
              <Route path="/financial-disclaimer" element={<TrustPage pageKey="financial-disclaimer" />} />
              <Route path="/cookie-policy" element={<TrustPage pageKey="cookie-policy" />} />

              <Route path="/admin" element={<AdminDashboardPage />} />

              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <SiteFooter />
          <ConsentBanner />
        </div>
      </BrowserRouter>
    </PlatformProvider>
  );
}
