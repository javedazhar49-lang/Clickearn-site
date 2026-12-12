import { Link } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';
import { ClickEarnLogo } from './ClickEarnLogo';

export function SiteFooter() {
  const { openConsentModal } = usePlatform();

  return (
    <footer className="bg-[#0B1F3A] dark:bg-[#070B14] text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <ClickEarnLogo light />
          <p className="text-xs text-slate-300 leading-relaxed">
            Smart Finance. Better Decisions. Modern money management dashboards, transparent
            financial calculators, and independent editorial guides across global markets.
          </p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Educational Content Only: Sample PKR figures are labeled Demo data. CLICK EARN does not
            provide personalized investment, tax, or legal advice.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
            Workspace &amp; Topics
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link to="/dashboard" className="hover:text-[#10B981]">Personal Finance Dashboard</Link></li>
            <li><Link to="/personal-finance" className="hover:text-[#10B981]">Personal Finance</Link></li>
            <li><Link to="/banking" className="hover:text-[#10B981]">Banking &amp; Savings</Link></li>
            <li><Link to="/loans" className="hover:text-[#10B981]">Loans &amp; Amortization</Link></li>
            <li><Link to="/mortgages" className="hover:text-[#10B981]">Mortgages</Link></li>
            <li><Link to="/credit-cards" className="hover:text-[#10B981]">Credit Cards</Link></li>
            <li><Link to="/investing" className="hover:text-[#10B981]">Investing &amp; ETFs</Link></li>
            <li><Link to="/retirement" className="hover:text-[#10B981]">Tax &amp; Retirement</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
            Calculators &amp; Tools
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link to="/financial-calculators" className="hover:text-[#10B981]">All 15 Financial Calculators</Link></li>
            <li><Link to="/calculators/loan-repayment" className="hover:text-[#10B981]">Loan / EMI Calculator</Link></li>
            <li><Link to="/calculators/savings-goal" className="hover:text-[#10B981]">Savings Calculator</Link></li>
            <li><Link to="/calculators/zakat" className="hover:text-[#10B981]">Zakat Calculator</Link></li>
            <li><Link to="/calculators/mortgage" className="hover:text-[#10B981]">Mortgage Calculator</Link></li>
            <li><Link to="/currency-converter" className="hover:text-[#10B981]">Live Currency Converter</Link></li>
            <li><Link to="/compare" className="hover:text-[#10B981]">Product Comparison Hub</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
            Editorial Trust &amp; Compliance
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link to="/about" className="hover:text-[#10B981]">About CLICK EARN</Link></li>
            <li><Link to="/authors" className="hover:text-[#10B981]">Authors &amp; Review Team</Link></li>
            <li><Link to="/editorial-policy" className="hover:text-[#10B981]">Editorial Policy</Link></li>
            <li><Link to="/fact-checking" className="hover:text-[#10B981]">Fact-Checking Policy</Link></li>
            <li><Link to="/corrections" className="hover:text-[#10B981]">Corrections Policy</Link></li>
            <li><Link to="/advertising-policy" className="hover:text-[#10B981]">Advertising Policy</Link></li>
            <li><Link to="/affiliate-disclosure" className="hover:text-[#10B981]">Affiliate Disclosure</Link></li>
            <li><Link to="/financial-disclaimer" className="hover:text-[#10B981]">Financial Disclaimer</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-[#10B981]">Privacy Policy &amp; Terms</Link></li>
            <li><Link to="/contact" className="hover:text-[#10B981]">Contact &amp; Write for Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#071529] dark:bg-[#050810]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} CLICK EARN. Educational Financial Publishing &amp; Planning Platform.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={openConsentModal}
              className="hover:text-[#D4AF37] underline underline-offset-2 cursor-pointer"
            >
              Cookie &amp; Privacy Choices
            </button>
            <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37]">
              XML Sitemap
            </a>
            <a href="/robots.txt" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37]">
              robots.txt
            </a>
            <a href="/ads.txt" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37]">
              ads.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
