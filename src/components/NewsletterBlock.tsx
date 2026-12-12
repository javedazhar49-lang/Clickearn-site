import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function NewsletterBlock() {
  const { market } = usePlatform();
  const [email, setEmail] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, countryCode: market, consentGiven }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not complete subscription.');
        return;
      }
      setStatus('success');
      setFeedback(data.message || 'Subscribed.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <section className="bg-[#0B1F3A] dark:bg-[#121A2B] text-white rounded-2xl border border-slate-800 p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>CLICK EARN Weekly Briefing</span>
          </div>
          <h2 className="font-heading text-2xl font-bold tracking-tight">
            Practical Financial Research, Zero Noise.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Receive weekly guides on savings yields, budgeting systems, and calculator updates
            tailored to your selected market ({market}). Unsubscribe any time.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email Address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-[#0A0F1C] border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {status === 'submitting' ? 'Subscribing...' : 'Subscribe Free'}
            </button>
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              className="mt-0.5 accent-[#10B981]"
            />
            <span>
              I agree to receive educational finance emails from CLICK EARN in accordance with the{' '}
              <a href="/privacy-policy" className="underline text-[#10B981]">
                Privacy Policy
              </a>
              .
            </span>
          </label>

          {status === 'success' && (
            <p className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{feedback}</span>
            </p>
          )}
          {status === 'error' && (
            <p className="text-xs text-amber-300 font-medium">{feedback}</p>
          )}
        </form>
      </div>
    </section>
  );
}
