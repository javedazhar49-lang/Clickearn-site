import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeftRight, RefreshCw } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'CHF', name: 'Swiss Franc' },
  { code: 'SGD', name: 'Singapore Dollar' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'NZD', name: 'New Zealand Dollar' },
];

export function CurrencyConverterPage() {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('GBP');
  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [lastUpdatedUtc, setLastUpdatedUtc] = useState<string | null>(null);
  const [provider, setProvider] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Live Currency Converter | CLICK EARN';
  }, []);

  const fetchRates = useCallback(async (baseCurrency: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/currency-rates?base=${encodeURIComponent(baseCurrency)}`);
      const data = await res.json();
      if (!res.ok || !data.available || !data.rates) {
        setRates(null);
        setError(
          data.error ||
            'Live exchange rate data is unavailable right now. CLICK EARN never fabricates synthetic rates.',
        );
        return;
      }
      setRates(data.rates);
      setLastUpdatedUtc(data.lastUpdatedUtc ?? null);
      setProvider(data.provider ?? null);
    } catch {
      setRates(null);
      setError('Unable to reach exchange rate service. Live rates are currently unavailable.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchRates(from);
  }, [from, fetchRates]);

  const unitRate = rates && typeof rates[to] === 'number' ? rates[to] : null;
  const converted = unitRate !== null ? amount * unitRate : null;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-[#10B981]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/financial-calculators" className="hover:text-[#10B981]">Calculators</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] dark:text-white font-medium">Live Currency Converter</span>
      </nav>

      <div className="fintech-card p-6 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#10B981] uppercase mb-1">
              Server-Side FX Integration
            </p>
            <h1 className="font-heading text-3xl font-bold text-[#0B1F3A] dark:text-white">
              Live Currency Converter
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Fetches live reference exchange rates via backend API with explicit update timestamps.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void fetchRates(from)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-200 dark:border-slate-700 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] text-[#0F172A] dark:text-slate-200 hover:border-[#10B981] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh Rates</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label htmlFor="fx-amount" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
              Amount
            </label>
            <input
              id="fx-amount"
              type="number"
              min={0}
              step="any"
              value={Number.isNaN(amount) ? '' : amount}
              onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white rounded-xl focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="fx-from" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
              From Currency
            </label>
            <select
              id="fx-from"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setFrom(to);
                setTo(from);
              }}
              aria-label="Swap currencies"
              className="w-10 h-10 inline-flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-[#F7F9FC] dark:bg-[#0A0F1C] rounded-xl hover:border-[#10B981] cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4 text-[#0B1F3A] dark:text-white" />
            </button>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="fx-to" className="block text-xs font-semibold text-[#0F172A] dark:text-slate-200 mb-1.5">
              To Currency
            </label>
            <select
              id="fx-to"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-[#0A0F1C] text-[#0F172A] dark:text-white cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-6 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
            Fetching live exchange rates...
          </div>
        ) : error ? (
          <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Live Exchange Rate Data Unavailable</p>
              <p className="text-xs mt-1">{error}</p>
            </div>
          </div>
        ) : converted !== null && unitRate !== null ? (
          <div className="p-6 rounded-xl bg-[#F7F9FC] dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {amount.toLocaleString()} {from} =
            </p>
            <p className="font-mono text-3xl font-bold text-[#10B981] tabular-nums">
              {converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {to}
            </p>
            <p className="text-xs text-[#0F172A] dark:text-slate-200 font-mono tabular-nums">
              1 {from} = {unitRate.toFixed(6)} {to} · 1 {to} = {(1 / unitRate).toFixed(6)} {from}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2">
              Source: {provider} · Last Updated: {lastUpdatedUtc}
            </p>
          </div>
        ) : null}
      </div>

      <AdSlot placementKey="bottom_article" />
    </div>
  );
}
