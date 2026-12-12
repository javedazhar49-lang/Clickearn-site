import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

type TrustPageKey =
  | 'about'
  | 'contact'
  | 'editorial-policy'
  | 'fact-checking'
  | 'corrections'
  | 'advertising-policy'
  | 'affiliate-disclosure'
  | 'privacy-policy'
  | 'terms'
  | 'financial-disclaimer'
  | 'cookie-policy';

interface TrustDoc {
  title: string;
  kicker: string;
  lead: string;
  sections: { heading: string; body: string }[];
}

const TRUST_DOCS: Record<Exclude<TrustPageKey, 'contact'>, TrustDoc> = {
  about: {
    title: 'About CLICK EARN',
    kicker: 'Mission & Global Scope',
    lead: 'CLICK EARN is an independent international financial education platform built to help readers across the US, UK, Canada, Australia, and global English-speaking markets make clearer money decisions.',
    sections: [
      {
        heading: 'Why CLICK EARN Exists',
        body: 'Personal finance rules vary substantially by country—from 401(k)s and Roth IRAs in the United States to ISAs in the UK, TFSAs and RRSPs in Canada, and Superannuation in Australia. CLICK EARN pairs country-aware educational guides with transparent mathematical calculators so readers can evaluate options without sales pressure.',
      },
      {
        heading: 'Transparency Placeholder Notice',
        body: 'Corporate entity registration, street mailing address, named individual editorial masthead details, and PKR dashboard demo balances are marked clearly until linked to personal accounts.',
      },
    ],
  },
  'editorial-policy': {
    title: 'Editorial Policy',
    kicker: 'YMYL Publishing Standards',
    lead: 'Because financial literacy affects long-term household security ("Your Money or Your Life"), CLICK EARN enforces a multi-stage drafting, citation, and review workflow.',
    sections: [
      {
        heading: '1. Jurisdiction & Audience Clarity',
        body: 'Every guide explicitly states whether its principles are globally applicable or governed by specific national rules (e.g., IRS, HMRC, CRA, or ATO).',
      },
      {
        heading: '2. Pre-Publication Review Gate',
        body: 'Our CMS prevents unreviewed financial articles from moving directly to Published status without a designated reviewer assigned and Editor/Reviewer authorization.',
      },
      {
        heading: '3. Editorial Independence',
        body: 'Advertising placements and future affiliate partners never dictate editorial conclusions, calculator math, or risk warnings.',
      },
    ],
  },
  'fact-checking': {
    title: 'Fact-Checking Policy',
    kicker: 'Accuracy & Primary Sources',
    lead: 'Quantitative statements, tax-wrapper mechanics, and deposit insurance limits must trace back to official regulators, central banks, or statutory documentation.',
    sections: [
      {
        heading: 'Approved Primary Sources',
        body: 'Guides cite primary authorities including Investor.gov (SEC), CFPB, FDIC, IRS, GOV.UK, FCA, MoneyHelper, Bank of Canada, FCAC, CRA, ASIC Moneysmart, and the ATO.',
      },
      {
        heading: 'Mathematical Verification',
        body: 'All 15 calculators distinguish clearly between nominal annual rates and effective annual rates, state assumptions explicitly, and avoid unverified market return promises.',
      },
    ],
  },
  corrections: {
    title: 'Corrections Policy',
    kicker: 'Accountability & Version History',
    lead: 'When tax thresholds change or an editorial inaccuracy is identified, CLICK EARN updates the article promptly and logs revisions transparently.',
    sections: [
      {
        heading: 'How to Report an Error',
        body: 'Readers can submit factual or calculation feedback via the Contact page. Confirmed corrections are updated in the article database along with a timestamped Content Update History entry.',
      },
    ],
  },
  'advertising-policy': {
    title: 'Advertising Policy',
    kicker: 'AdSense & Display Standards',
    lead: 'CLICK EARN is supported by clearly labeled display advertising designed never to interfere with reading comprehension or navigation.',
    sections: [
      {
        heading: 'Strict Separation & Labeling',
        body: 'Every display ad slot is marked "Advertisement", maintains reserved container dimensions to prevent layout shifts, never auto-refreshes, and never masquerades as editorial content.',
      },
      {
        heading: 'Consent-First Delivery',
        body: 'Non-essential advertising tags remain paused until visitors provide explicit consent through our Privacy & Consent preferences.',
      },
    ],
  },
  'affiliate-disclosure': {
    title: 'Affiliate Disclosure',
    kicker: 'Partner Transparency',
    lead: 'CLICK EARN may participate in verified affiliate marketing programs with financial institutions or software providers in the future.',
    sections: [
      {
        heading: 'How Partner Links Work',
        body: 'If a visitor chooses to click an active disclosed partner link, CLICK EARN may earn a referral fee at no additional cost to the user. Affiliate links are currently held in Pending Approval status until verified partner onboarding is completed.',
      },
      {
        heading: 'No Rankings for Sale',
        body: 'We do not guarantee credit approval, fabricate promotional rates, or claim any single financial product is best for every reader.',
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    kicker: 'Data Protection & Rights',
    lead: 'CLICK EARN collects only the minimum data needed to operate interactive features, newsletters, and contact responses.',
    sections: [
      {
        heading: 'Information You Voluntarily Provide',
        body: 'When you subscribe to our newsletter or submit a contact inquiry, we store your email address, market preference, and inquiry text in our PostgreSQL database. Calculator inputs and personal local ledger entries remain in your browser.',
      },
      {
        heading: 'Authentication & Deletion Requests',
        body: 'Editorial sign-in uses Firebase Authentication. You may request export or deletion of your subscriber or contact records via the Contact page.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    kicker: 'Platform Terms of Use',
    lead: 'By accessing CLICK EARN, you agree that all calculators, guides, and comparison templates are provided for general educational purposes.',
    sections: [
      {
        heading: 'Permitted Use',
        body: 'You may use calculators and read guides for personal or educational planning. Automated scraping, credential abuse, or unauthorized access attempts against administrative routes are prohibited.',
      },
    ],
  },
  'financial-disclaimer': {
    title: 'Financial Disclaimer',
    kicker: 'Educational Purpose Notice',
    lead: 'CLICK EARN is a financial publisher and educational calculator platform—not a licensed investment adviser, tax preparer, mortgage broker, or law firm.',
    sections: [
      {
        heading: 'No Fiduciary Relationship',
        body: 'Reading articles or running financial projections on CLICK EARN does not create an advisor-client relationship. Investing involves risk of principal loss, and past performance never guarantees future outcomes.',
      },
    ],
  },
  'cookie-policy': {
    title: 'Cookie & Consent Policy',
    kicker: 'Consent Management (CMP)',
    lead: 'CLICK EARN respects regional privacy frameworks across the EEA, UK, Switzerland, and global markets.',
    sections: [
      {
        heading: 'Essential Storage vs. Optional Consent',
        body: 'Essential local storage remembers your theme mode, selected country market, and privacy decision. Analytics and advertising signals remain disabled unless you opt in.',
      },
    ],
  },
};

export function TrustPage({ pageKey }: { pageKey: TrustPageKey }) {
  const { market, openConsentModal } = usePlatform();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const pageTitle =
      pageKey === 'contact' ? 'Contact Us & Write for Us' : TRUST_DOCS[pageKey].title;
    document.title = `${pageTitle} | CLICK EARN`;
  }, [pageKey]);

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitState('sending');
    setFeedback('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, countryCode: market }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitState('error');
        setFeedback(data.error || 'Could not submit inquiry.');
        return;
      }
      setSubmitState('sent');
      setFeedback(data.message || 'Thank you. Message stored for editorial review.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmitState('error');
      setFeedback('Network error. Please try again.');
    }
  };

  if (pageKey === 'contact') {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Link to="/" className="hover:text-[#10B981]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] dark:text-white font-medium">Contact &amp; Write for Us</span>
        </nav>

        <div className="fintech-card p-6 sm:p-10 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#10B981] uppercase mb-1">
              Editorial Inquiries · Corrections · Contributor Pitches
            </p>
            <h1 className="font-heading text-3xl font-bold text-[#0B1F3A] dark:text-white">
              Contact CLICK EARN
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              Submit factual correction requests, data privacy requests, partnership inquiries, or
              verified financial writer pitches (Write for Us). Submissions are saved securely for
              the editorial team.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
                  Full Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
                  Email Address
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
                Subject (e.g. Correction, Write for Us, Privacy Request)
              </label>
              <input
                id="c-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl focus:outline-none focus:border-[#10B981]"
              />
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
                Message
              </label>
              <textarea
                id="c-msg"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl focus:outline-none focus:border-[#10B981]"
              />
            </div>

            {submitState === 'sent' && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-200 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>{feedback}</span>
              </div>
            )}
            {submitState === 'error' && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 font-medium">
                {feedback}
              </div>
            )}

            <button
              type="submit"
              disabled={submitState === 'sending'}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl transition-colors cursor-pointer"
            >
              {submitState === 'sending' ? 'Submitting...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const doc = TRUST_DOCS[pageKey];

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] dark:text-white font-medium">{doc.title}</span>
      </nav>

      <article className="fintech-card p-6 sm:p-10 space-y-6">
        <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-semibold text-[#10B981] uppercase">{doc.kicker}</p>
          <h1 className="font-heading text-3xl font-bold text-[#0B1F3A] dark:text-white">{doc.title}</h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{doc.lead}</p>
        </div>

        <div className="space-y-6 max-w-2xl">
          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A] dark:text-white mb-2">{sec.heading}</h2>
              <p className="text-sm text-[#0F172A] dark:text-slate-200 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        {pageKey === 'cookie-policy' && (
          <div className="pt-4">
            <button
              type="button"
              onClick={openConsentModal}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl cursor-pointer"
            >
              Open Cookie &amp; Consent Settings
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
