import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function ConsentBanner() {
  const { consent, updateConsent, consentModalOpen, setConsentModalOpen } = usePlatform();
  const [analytics, setAnalytics] = useState(consent.analytics);
  const [advertising, setAdvertising] = useState(consent.advertising);

  const showFloatingNotice = !consent.decided && !consentModalOpen;

  return (
    <>
      {showFloatingNotice && (
        <div
          role="region"
          aria-label="Privacy and Cookie Consent"
          className="fixed bottom-4 left-4 right-4 z-50 max-w-4xl mx-auto bg-[#0B1F3A] dark:bg-[#121A2B] text-white border border-slate-700 rounded-2xl shadow-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Privacy &amp; Consent Settings (EEA / UK / Global)</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              CLICK EARN uses essential storage for theme, market selection, and session security.
              Analytics and advertising technologies remain off unless you opt in.{' '}
              <Link to="/cookie-policy" className="underline text-[#10B981]">
                Cookie Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => updateConsent({ analytics: false, advertising: false })}
              className="px-3 py-2 text-xs font-medium text-slate-200 border border-white/25 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => {
                setAnalytics(consent.analytics);
                setAdvertising(consent.advertising);
                setConsentModalOpen(true);
              }}
              className="px-3 py-2 text-xs font-medium text-white border border-white/25 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => updateConsent({ analytics: true, advertising: true })}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl transition-colors cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      )}

      {consentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cmp-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setConsentModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-[#121A2B] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#0B1F3A] text-white flex items-center justify-between">
              <h2 id="cmp-title" className="font-heading text-base font-bold">
                Manage Privacy &amp; Cookie Consent
              </h2>
              <button
                type="button"
                onClick={() => setConsentModalOpen(false)}
                aria-label="Close privacy preferences"
                className="p-1.5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-white">Essential Functional Storage</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Required for theme preference, country selector, calculator inputs, and
                    authenticated session security. Always active.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#10B981] shrink-0">Always Active</span>
              </div>

              <label className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-white">Privacy-Conscious Analytics</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Helps measure guide usefulness and calculator performance when GA4 is configured.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#10B981]"
                />
              </label>

              <label className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-white">Advertising &amp; AdSense Delivery</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Enables policy-compliant display advertising slots via Google-certified CMP
                    signals.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#10B981]"
                />
              </label>
            </div>

            <div className="px-6 py-4 bg-[#F7F9FC] dark:bg-[#0A0F1C] border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => updateConsent({ analytics: false, advertising: false })}
                className="px-4 py-2 text-xs font-medium text-[#0F172A] dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#121A2B] rounded-xl hover:bg-slate-50 cursor-pointer"
              >
                Save Essential Only
              </button>
              <button
                type="button"
                onClick={() => updateConsent({ analytics, advertising })}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
