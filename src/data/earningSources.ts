export type EarningCategory =
  | 'Equities & Dividends'
  | 'Fixed Income & Cash'
  | 'Real Assets & Property'
  | 'Digital & Creator IP'
  | 'Active & Business Equity'
  | 'Alternative & Private Credit';

export type EffortLevel = 'Passive' | 'Semi-Passive' | 'Active';

export type RiskTier =
  | 'Capital Preservation'
  | 'Low Volatility'
  | 'Moderate Growth'
  | 'Operating Risk';

export interface CapitalTierProjection {
  capitalLabel: string;
  capitalAmount: number;
  monthlyIncomeEstimate: string;
  annualIncomeEstimate: string;
  contextNote: string;
}

export interface RiskItem {
  risk: string;
  mitigation: string;
}

export interface EarningSource {
  id: string;
  number: string;
  title: string;
  category: EarningCategory;
  effort: EffortLevel;
  riskTier: RiskTier;
  annualYieldMin: number;
  annualYieldMax: number;
  typicalYield: number;
  yieldDisplay: string;
  minCapital: number;
  minCapitalDisplay: string;
  liquidity: string;
  payoutCadence: string;
  taxTreatmentShort: string;
  taxDetail: string;
  summary: string;
  mechanism: string[];
  capitalTiers: CapitalTierProjection[];
  risks: RiskItem[];
  vehicles: string[];
}

export const EARNING_CATEGORIES: EarningCategory[] = [
  'Equities & Dividends',
  'Fixed Income & Cash',
  'Real Assets & Property',
  'Digital & Creator IP',
  'Active & Business Equity',
  'Alternative & Private Credit',
];

export const EARNING_SOURCES: EarningSource[] = [
  {
    id: 'dividend-growth-equities',
    number: '01',
    title: 'Dividend Growth Equities & Aristocrats',
    category: 'Equities & Dividends',
    effort: 'Passive',
    riskTier: 'Moderate Growth',
    annualYieldMin: 3.2,
    annualYieldMax: 5.8,
    typicalYield: 4.4,
    yieldDisplay: '3.2% – 5.8% Yield + Appreciation',
    minCapital: 100,
    minCapitalDisplay: '$100',
    liquidity: 'T+1 Market Settlement',
    payoutCadence: 'Quarterly',
    taxTreatmentShort: 'Qualified Dividends (0%–20%)',
    taxDetail:
      'Dividends held beyond 60 days around the ex-dividend date generally qualify for preferential long-term capital gains tax rates (0%, 15%, or 20%) rather than ordinary income brackets.',
    summary:
      'Own profitable, cash-generative public companies with 25+ year track records of raising annual shareholder distributions faster than inflation.',
    mechanism: [
      'Allocate capital across dividend-growth ETFs or individual blue-chip equities with payout ratios below 60% of free cash flow.',
      'Reinvest quarterly distributions automatically through DRIP during accumulation years to compound share count.',
      'Transition distributions to cash payout during distribution phases without selling underlying equity shares.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$18 / mo',
        annualIncomeEstimate: '$220 / yr',
        contextNote: 'Best reinvested automatically via DRIP for compounding.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$92 / mo',
        annualIncomeEstimate: '$1,100 / yr',
        contextNote: 'Covers recurring utility bills while growing principal 6%–8% long-term.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$367 / mo',
        annualIncomeEstimate: '$4,400 / yr',
        contextNote: 'Produces rising inflation-hedged quarterly cashflow.',
      },
    ],
    risks: [
      {
        risk: 'Dividend cuts during sector recessions',
        mitigation: 'Require free-cash-flow coverage above 1.6x and cap single-sector exposure under 20%.',
      },
      {
        risk: 'Drawdowns in equity market valuations',
        mitigation: 'Maintain a 12-month cash reserve so distributions are never forced sellers.',
      },
    ],
    vehicles: ['SCHD / VIG / NOBL ETFs', 'Individual Dividend Aristocrats', 'Taxable & Roth Brokerage Accounts'],
  },
  {
    id: 'broad-index-etfs',
    number: '02',
    title: 'Broad Market Index ETFs & Core Compounding',
    category: 'Equities & Dividends',
    effort: 'Passive',
    riskTier: 'Moderate Growth',
    annualYieldMin: 7.5,
    annualYieldMax: 10.5,
    typicalYield: 9.0,
    yieldDisplay: '8.0% – 10.5% Historical CAGR',
    minCapital: 50,
    minCapitalDisplay: '$50',
    liquidity: 'T+1 Market Settlement',
    payoutCadence: 'Quarterly + Capital Gain',
    taxTreatmentShort: 'Long-Term Capital Gains',
    taxDetail:
      'Index ETFs exhibit ultra-low portfolio turnover (2%–4%), deferring capital gains taxes until shares are sold after 12+ months at preferential long-term rates.',
    summary:
      'Capture global corporate earnings growth through low-cost market-cap weighted index funds charging 0.03% to 0.09% annual expense ratios.',
    mechanism: [
      'Automate bi-weekly or monthly purchases across total domestic and developed international equity benchmarks.',
      'Rebalance annually back to target equity weights to systematically trim outperformers and buy lagging markets.',
      'Draw down 3.5%–4.0% annually in retirement or harvest tax losses during market corrections.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$38 / mo equiv.',
        annualIncomeEstimate: '$450 / yr total return',
        contextNote: 'Primarily capital appreciation (~1.5% cash dividend + ~7.5% growth).',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$188 / mo equiv.',
        annualIncomeEstimate: '$2,250 / yr total return',
        contextNote: 'Doubles roughly every 8 years at 9% nominal CAGR.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$750 / mo equiv.',
        annualIncomeEstimate: '$9,000 / yr total return',
        contextNote: 'Anchor wealth engine for multi-decade financial independence.',
      },
    ],
    risks: [
      {
        risk: 'Sequence-of-returns risk near retirement',
        mitigation: 'Pair equity core with a 2–3 year Treasury ladder before initiating withdrawals.',
      },
      {
        risk: 'Top-heavy mega-cap concentration',
        mitigation: 'Blend market-cap index with equal-weight or small-cap value exposure.',
      },
    ],
    vehicles: ['VTI / VOO / VT ETFs', '401(k) & IRA Institutional Index Funds', 'Direct Indexing Portfolios'],
  },
  {
    id: 'covered-call-income-etfs',
    number: '03',
    title: 'Covered Call & Option-Income Strategies',
    category: 'Equities & Dividends',
    effort: 'Semi-Passive',
    riskTier: 'Moderate Growth',
    annualYieldMin: 7.0,
    annualYieldMax: 11.5,
    typicalYield: 8.8,
    yieldDisplay: '7.0% – 11.5% Option Premium Yield',
    minCapital: 500,
    minCapitalDisplay: '$500',
    liquidity: 'T+1 Market Settlement',
    payoutCadence: 'Monthly',
    taxTreatmentShort: 'Ordinary / Section 1256 (60/40)',
    taxDetail:
      'Equity-linked notes (ELNs) inside covered call funds are typically taxed as ordinary income, whereas index-option ETFs using SPX/NDX options qualify for 60% long-term / 40% short-term Section 1256 treatment.',
    summary:
      'Monetize equity market volatility by writing out-of-the-money call options against underlying stock portfolios to harvest monthly option premiums.',
    mechanism: [
      'Hold a diversified basket of large-cap equities or buy-write ETFs selling 30-day call options 2%–4% above spot.',
      'Collect option premium upfront regardless of whether the market moves sideways or modestly downward.',
      'Reinvest surplus monthly cash distributions when net yields exceed immediate living needs.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$37 / mo',
        annualIncomeEstimate: '$440 / yr',
        contextNote: 'Accessible through single-share ETFs without managing option chains.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$183 / mo',
        annualIncomeEstimate: '$2,200 / yr',
        contextNote: 'Monthly cashflow smooths portfolio volatility during flat markets.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$733 / mo',
        annualIncomeEstimate: '$8,800 / yr',
        contextNote: 'Caps upside participation during rapid bull rallies; size under 20% of equities.',
      },
    ],
    risks: [
      {
        risk: 'Upside price rallies get called away',
        mitigation: 'Write calls on only 40%–60% of share holdings or select funds with dynamic strike spacing.',
      },
      {
        risk: 'Full downside exposure in sharp crashes',
        mitigation: 'Combine with core Treasuries and avoid levered single-stock option yield traps.',
      },
    ],
    vehicles: ['JEPI / JEPQ / SPYI ETFs', 'Manual 100-Share Wheel Strategy', 'Tax-Advantaged IRA Accounts'],
  },
  {
    id: 'treasury-bills-ladder',
    number: '04',
    title: 'U.S. Treasury Bills & Laddered Sovereign Bonds',
    category: 'Fixed Income & Cash',
    effort: 'Passive',
    riskTier: 'Capital Preservation',
    annualYieldMin: 4.1,
    annualYieldMax: 5.2,
    typicalYield: 4.6,
    yieldDisplay: '4.1% – 5.2% State-Tax-Exempt APY',
    minCapital: 100,
    minCapitalDisplay: '$100',
    liquidity: 'Weekly / T+1 Secondary Market',
    payoutCadence: 'Maturity / Semi-Annual',
    taxTreatmentShort: 'Federal Only (State/Local Exempt)',
    taxDetail:
      'Interest from U.S. Treasury bills, notes, and bonds is exempt from all state and local income taxes, boosting effective after-tax yield in high-tax states like CA, NY, and NJ.',
    summary:
      'Lend directly to the U.S. Treasury across staggered 4-week, 13-week, 26-week, and 2-year maturities for sovereign principal safety and predictable liquidity.',
    mechanism: [
      'Split cash reserves into 4 or 6 staggered maturity rungs (e.g., 1-, 3-, 6-, and 12-month T-Bills).',
      'Purchase new-issue auctions at zero commission through a brokerage or TreasuryDirect.',
      'Auto-roll maturing rungs or redirect cash into higher-yielding opportunities as liquidity events arise.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$19 / mo',
        annualIncomeEstimate: '$230 / yr',
        contextNote: 'Ideal for emergency funds and near-term tax reserves.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$96 / mo',
        annualIncomeEstimate: '$1,150 / yr',
        contextNote: 'Equivalent to ~5.1% bank CD in a 9% state income tax bracket.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$383 / mo',
        annualIncomeEstimate: '$4,600 / yr',
        contextNote: 'Zero credit default risk when held to maturity.',
      },
    ],
    risks: [
      {
        risk: 'Reinvestment rate drops when central banks cut rates',
        mitigation: 'Extend part of the ladder into 2-year to 5-year Treasury notes to lock yields.',
      },
      {
        risk: 'Inflation eroding real purchasing power',
        mitigation: 'Pair nominal Treasuries with TIPS (Treasury Inflation-Protected Securities).',
      },
    ],
    vehicles: ['Brokerage Auto-Roll T-Bills', 'SGOV / USFR Treasury ETFs', 'TreasuryDirect.gov'],
  },
  {
    id: 'high-yield-money-market',
    number: '05',
    title: 'High-Yield Savings & Treasury Money Market Reserves',
    category: 'Fixed Income & Cash',
    effort: 'Passive',
    riskTier: 'Capital Preservation',
    annualYieldMin: 3.8,
    annualYieldMax: 4.9,
    typicalYield: 4.3,
    yieldDisplay: '3.8% – 4.9% Daily Liquid APY',
    minCapital: 1,
    minCapitalDisplay: '$1',
    liquidity: 'Same-Day / Next-Day ACH',
    payoutCadence: 'Monthly',
    taxTreatmentShort: 'Ordinary Interest (1099-INT)',
    taxDetail:
      'Bank HYSAs are taxed at federal and state ordinary rates; Treasury-only money market mutual funds preserve state tax exemption on the Treasury portion.',
    summary:
      'Park operating cash, emergency buffers, and short-horizon capital in FDIC-insured sweep accounts or institutional money market funds paying near-benchmark policy rates.',
    mechanism: [
      'Hold 3–6 months of core living expenses in an FDIC-insured HYSA or Treasury-backed settlement fund.',
      'Sweep idle brokerage dividends and business tax reserves automatically into daily-accruing money market shares.',
      'Audit APY spreads quarterly to prevent bank rate-lag erosion.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$18 / mo',
        annualIncomeEstimate: '$215 / yr',
        contextNote: 'Zero lockup; immediate access for household emergencies.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$90 / mo',
        annualIncomeEstimate: '$1,075 / yr',
        contextNote: 'Beats traditional 0.05% big-bank savings by over $1,060/year.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$358 / mo',
        annualIncomeEstimate: '$4,300 / yr',
        contextNote: 'Use multi-bank FDIC sweep networks if exceeding $250k per institution.',
      },
    ],
    risks: [
      {
        risk: 'Variable rate resets downward immediately on rate cuts',
        mitigation: 'Keep only operational cash here; shift excess cash into fixed-term ladders.',
      },
      {
        risk: 'Deposit concentration above FDIC limits',
        mitigation: 'Split balances across multi-bank sweep programs or SIPC-held Treasury funds.',
      },
    ],
    vehicles: ['FDIC-Insured High-Yield Savings', 'SPAXX / VMFXX / FDLXX Money Markets', 'Cash Sweep Accounts'],
  },
  {
    id: 'corporate-municipal-bonds',
    number: '06',
    title: 'Investment-Grade Corporate & Municipal Bonds',
    category: 'Fixed Income & Cash',
    effort: 'Passive',
    riskTier: 'Low Volatility',
    annualYieldMin: 4.5,
    annualYieldMax: 6.4,
    typicalYield: 5.4,
    yieldDisplay: '4.5% – 6.4% Coupon (Tax-Adj.)',
    minCapital: 1000,
    minCapitalDisplay: '$1,000',
    liquidity: 'T+1 Bond Desk / ETF',
    payoutCadence: 'Monthly / Semi-Annual',
    taxTreatmentShort: 'Federal-Exempt (Munis)',
    taxDetail:
      'Municipal bond coupons are generally exempt from federal income tax—and state tax if issued in your state of residence—yielding up to 7.8% tax-equivalent return for top brackets.',
    summary:
      'Collect predictable contractual interest coupons from investment-grade corporations (BBB+ and above) or state and municipal infrastructure issuers.',
    mechanism: [
      'Compare after-tax yield using Tax-Equivalent Yield = Muni Yield / (1 - Marginal Tax Rate).',
      'Ladder individual bonds to maturity or use defined-maturity bond ETFs (BulletShares / iBonds) to eliminate perpetual duration risk.',
      'Hold corporate bonds inside tax-deferred IRAs and municipal bonds inside taxable accounts.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$23 / mo',
        annualIncomeEstimate: '$270 / yr',
        contextNote: 'Best accessed via low-cost bond ETFs for instant diversification.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$113 / mo',
        annualIncomeEstimate: '$1,350 / yr',
        contextNote: 'Substantial tax savings if in the 32%+ federal bracket via munis.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$450 / mo',
        annualIncomeEstimate: '$5,400 / yr',
        contextNote: 'Can build custom 10-bond individual CUSIP maturity ladders.',
      },
    ],
    risks: [
      {
        risk: 'Interest-rate sensitivity on long durations',
        mitigation: 'Keep average effective duration between 3 and 7 years.',
      },
      {
        risk: 'Issuer credit downgrades',
        mitigation: 'Restrict allocation to A/AA-rated essential-service revenue munis and investment-grade corporates.',
      },
    ],
    vehicles: ['MUB / VTEB Municipal ETFs', 'LQD / VCIT Corporate Bond ETFs', 'iShares iBonds Defined-Maturity'],
  },
  {
    id: 'residential-long-term-rentals',
    number: '07',
    title: 'Residential Long-Term Rental Real Estate',
    category: 'Real Assets & Property',
    effort: 'Semi-Passive',
    riskTier: 'Moderate Growth',
    annualYieldMin: 6.5,
    annualYieldMax: 11.5,
    typicalYield: 8.5,
    yieldDisplay: '6.5% – 11.5% Cash-on-Cash + Equity',
    minCapital: 25000,
    minCapitalDisplay: '$25,000',
    liquidity: 'Illiquid (60–120 Day Sale)',
    payoutCadence: 'Monthly Rent',
    taxTreatmentShort: 'Depreciation & 1031 Deferral',
    taxDetail:
      '27.5-year straight-line depreciation, mortgage interest deductions, and 1031 like-kind exchanges frequently shelter 70%–100% of net cashflow from current income taxes.',
    summary:
      'Acquire single-family or 2–4 unit residential properties in job-growing metros where tenant rent services fixed-rate debt while building long-term equity.',
    mechanism: [
      'Underwrite deals conservatively using 8% vacancy, 10% cap-ex/repairs, and 8% property management reserves.',
      'Finance with 30-year fixed-rate debt to lock housing expenses while market rents adjust with inflation.',
      'Reinvest net monthly cashflow into reserve accounts until reaching 6 months PITI per door.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: 'Capital Pool',
        annualIncomeEstimate: 'Down-payment Seed',
        contextNote: 'Too small for direct ownership; accumulate or pair with House Hacking (3.5%–5% down).',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$177 / mo net',
        annualIncomeEstimate: '$2,125 / yr + Loan Paydown',
        contextNote: 'Covers entry duplex/townhome down payment in Midwest/Sunbelt markets.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$708 / mo net',
        annualIncomeEstimate: '$8,500 / yr + Amortization',
        contextNote: 'Supports 2–3 financed doors or a small multi-unit asset with ~4%–6% annual equity buildup.',
      },
    ],
    risks: [
      {
        risk: 'Major capital expenditures (roof, HVAC, foundation)',
        mitigation: 'Complete full sewer/roof inspections pre-close and fund a dedicated $5,000+ reserve per unit.',
      },
      {
        risk: 'Tenant non-payment or prolonged vacancy',
        mitigation: 'Enforce strict 3x income-to-rent screening and hire vetted local property management.',
      },
    ],
    vehicles: ['Direct 1–4 Unit Deeds', 'FHA / Conventional House Hacking', 'DSCR Investment Mortgages'],
  },
  {
    id: 'commercial-public-reits',
    number: '08',
    title: 'Public & Fractional Commercial REITs',
    category: 'Real Assets & Property',
    effort: 'Passive',
    riskTier: 'Moderate Growth',
    annualYieldMin: 4.8,
    annualYieldMax: 8.2,
    typicalYield: 6.2,
    yieldDisplay: '4.8% – 8.2% Dividend Distribution',
    minCapital: 100,
    minCapitalDisplay: '$100',
    liquidity: 'T+1 (Public) / Quarterly (Private)',
    payoutCadence: 'Monthly / Quarterly',
    taxTreatmentShort: 'Section 199A (20% QBI Deduction)',
    taxDetail:
      'REITs are required by law to distribute 90% of taxable income. Most ordinary REIT dividends qualify for the 20% Section 199A QBI deduction, lowering top marginal tax impact.',
    summary:
      'Collect institutional lease income from industrial logistics warehouses, data centers, medical offices, and triple-net retail properties without tenant headaches.',
    mechanism: [
      'Allocate across diversified equity REIT indexes or blue-chip net-lease operators with 98%+ occupancy.',
      'Prioritize sectors with structural demand tailwinds (cold storage, data centers, cell towers, logistics).',
      'Hold high-yielding REITs inside Roth or Traditional IRAs to shelter ordinary-rate dividends.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$26 / mo',
        annualIncomeEstimate: '$310 / yr',
        contextNote: 'Instant real-estate exposure across thousands of commercial properties.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$129 / mo',
        annualIncomeEstimate: '$1,550 / yr',
        contextNote: 'Monthly payers like Realty Income (O) provide steady predictable cashflow.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$517 / mo',
        annualIncomeEstimate: '$6,200 / yr',
        contextNote: 'Zero property management calls or personal mortgage liability.',
      },
    ],
    risks: [
      {
        risk: 'Refinancing pressure during elevated interest rates',
        mitigation: 'Select REITs with Net Debt/EBITDA below 5.5x and staggered debt maturities.',
      },
      {
        risk: 'Legacy office sector obsolescence',
        mitigation: 'Avoid traditional urban Class-B office REITs; focus on industrial, residential, and digital infra.',
      },
    ],
    vehicles: ['VNQ / SCHH REIT ETFs', 'Triple-Net Lease REITs (O, ADC)', 'Institutional Private REITs'],
  },
  {
    id: 'short-mid-term-hospitality',
    number: '09',
    title: 'Short-Term Hospitality & Mid-Term Furnished Rentals',
    category: 'Real Assets & Property',
    effort: 'Active',
    riskTier: 'Operating Risk',
    annualYieldMin: 10.0,
    annualYieldMax: 16.5,
    typicalYield: 12.8,
    yieldDisplay: '10.0% – 16.5% Gross Net-Operating Yield',
    minCapital: 15000,
    minCapitalDisplay: '$15,000',
    liquidity: 'Illiquid / Lease-Based',
    payoutCadence: 'Per-Booking / Bi-Weekly',
    taxTreatmentShort: 'Active Business / Bonus Depreciation',
    taxDetail:
      'Properties with average stays under 7 days and material participation may qualify for active-loss depreciation rules, offsetting W-2 or business income when structured with a CPA.',
    summary:
      'Operate furnished 30-day corporate/medical stays or destination vacation properties capturing higher nightly ADRs than standard annual leases.',
    mechanism: [
      'Target high-demand medical, corporate, or year-round leisure corridors with clear zoning compliance.',
      'Automate dynamic pricing, smart-lock check-ins, and turnover housekeeping teams.',
      'Maintain dual-strategy flexibility (ability to pivot from short-term to 30+ day furnished corporate leases).',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: 'Co-Hosting Fee',
        annualIncomeEstimate: '20% Management Share',
        contextNote: 'Enter with low capital via co-hosting existing owners’ properties before buying.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$267 / mo net',
        annualIncomeEstimate: '$3,200 / yr net',
        contextNote: 'Covers furnishing & startup for rental arbitrage or mid-term furnished unit.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$1,067 / mo net',
        annualIncomeEstimate: '$12,800 / yr net',
        contextNote: 'Direct acquisition with cost-segregation potential and high seasonal upside.',
      },
    ],
    risks: [
      {
        risk: 'Municipal short-term rental regulation bans',
        mitigation: 'Verify municipal permitting in writing and ensure deals still cashflow as 30+ day rentals.',
      },
      {
        risk: 'Seasonal occupancy swings',
        mitigation: 'Hold 4 months of fixed expenses in operating cash and use dynamic nightly pricing tools.',
      },
    ],
    vehicles: ['Furnished Finder (30+ Day Medical/Corp)', 'Direct Booking Engines + Airbnb/VRBO', 'Co-Hosting Partnerships'],
  },
  {
    id: 'micro-saas-software',
    number: '10',
    title: 'Micro-SaaS & Recurring Software Subscriptions',
    category: 'Digital & Creator IP',
    effort: 'Semi-Passive',
    riskTier: 'Operating Risk',
    annualYieldMin: 18.0,
    annualYieldMax: 45.0,
    typicalYield: 28.0,
    yieldDisplay: '65%–85% Gross Margin · 3x–5x Exit Value',
    minCapital: 500,
    minCapitalDisplay: '$500',
    liquidity: 'Monthly MRR / 3x–5x Marketplace Sale',
    payoutCadence: 'Monthly Recurring (MRR)',
    taxTreatmentShort: 'Pass-Through Business / QSBS Exit',
    taxDetail:
      'Operating profits flow through LLC/S-Corp deductions (software, contractors, home office); qualifying C-Corp stock held 5+ years may access Section 1202 QSBS capital gains exclusion.',
    summary:
      'Build or acquire focused B2B software utilities solving narrow workflow bottlenecks for recurring monthly subscriptions with near-zero marginal distribution cost.',
    mechanism: [
      'Validate an acute B2B pain point (compliance reporting, Shopify plugins, vertical CRMs) with 10 paying pilot users.',
      'Price on value ($29–$299/mo) rather than race-to-the-bottom consumer pricing to keep churn under 4%.',
      'Compound monthly recurring revenue (MRR) or exit the asset on SaaS acquisition marketplaces at 36x–54x monthly profit.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$350–$1,200 / mo',
        annualIncomeEstimate: '$4,200–$14,400 / yr',
        contextNote: 'Bootstrapped build: capital funds hosting, legal formation, and initial search ads.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$650–$1,400 / mo',
        annualIncomeEstimate: '$7,800–$16,800 / yr',
        contextNote: 'Acquiring an existing micro-SaaS doing $800–$1,200/mo profit on Acquire.com.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$2,300–$3,500 / mo',
        annualIncomeEstimate: '$28,000–$42,000 / yr',
        contextNote: 'Acquiring an established B2B SaaS with 24+ months clean Stripe history and low support load.',
      },
    ],
    risks: [
      {
        risk: 'Platform API dependency (e.g., single marketplace risk)',
        mitigation: 'Build direct web billing and diversify acquisition channels beyond one app store.',
      },
      {
        risk: 'High subscriber churn before product-market fit',
        mitigation: 'Interview churned accounts monthly and prioritize onboarding activation.',
      },
    ],
    vehicles: ['Stripe Billing / Paddle', 'Acquire.com / Flippa Verified SaaS', 'B2B Niche Web Apps & Extensions'],
  },
  {
    id: 'digital-products-playbooks',
    number: '11',
    title: 'Digital Courses, Templates & Technical Playbooks',
    category: 'Digital & Creator IP',
    effort: 'Semi-Passive',
    riskTier: 'Low Volatility',
    annualYieldMin: 15.0,
    annualYieldMax: 35.0,
    typicalYield: 22.0,
    yieldDisplay: '80%–92% Net Margin Per Sale',
    minCapital: 150,
    minCapitalDisplay: '$150',
    liquidity: 'Instant Settlement (T+2)',
    payoutCadence: 'Daily / Weekly Payouts',
    taxTreatmentShort: 'Schedule C / S-Corp Net Profit',
    taxDetail:
      'Production equipment, software subscriptions, and contractor editing are deductible business expenses; global VAT/sales tax should be handled via Merchant-of-Record platforms.',
    summary:
      'Package specialized professional expertise into evergreen financial models, Notion/Figma systems, code kits, or structured video curricula sold globally 24/7.',
    mechanism: [
      'Identify a repeatable, high-ROI transformation (e.g., underwriting templates, CAD libraries, certification prep).',
      'Use automated email welcome sequences and organic search/YouTube tutorials to convert readers into buyers.',
      'Bundle tiered pricing (Core Template $49, Complete System $149, Team License $499) to lift average order value.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$250–$900 / mo',
        annualIncomeEstimate: '$3,000–$10,800 / yr',
        contextNote: 'High labor upfront; capital covers studio mic, site, and email infrastructure.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$850–$2,000 / mo',
        annualIncomeEstimate: '$10,200–$24,000 / yr',
        contextNote: 'Supports paid traffic testing and affiliate partner commissions.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$1,800–$4,500 / mo',
        annualIncomeEstimate: '$22,000–$54,000 / yr',
        contextNote: 'Buying established content catalogs or scaling B2B team licensing.',
      },
    ],
    risks: [
      {
        risk: 'Rapid curriculum obsolescence in fast-moving fields',
        mitigation: 'Build evergreen fundamentals and schedule quarterly 2-hour material updates.',
      },
      {
        risk: 'Audience fatigue without top-of-funnel distribution',
        mitigation: 'Pair every product with evergreen SEO guides and B2B bulk licensing.',
      },
    ],
    vehicles: ['Lemon Squeezy / Gumroad / Stripe', 'ConvertKit / Beehiiv Funnels', 'Corporate Team Licensing'],
  },
  {
    id: 'newsletters-content-media',
    number: '12',
    title: 'Content Monetization, Newsletters & Sponsorships',
    category: 'Digital & Creator IP',
    effort: 'Active',
    riskTier: 'Operating Risk',
    annualYieldMin: 12.0,
    annualYieldMax: 30.0,
    typicalYield: 18.0,
    yieldDisplay: '$25–$85 CPM + Paid Subscriptions',
    minCapital: 200,
    minCapitalDisplay: '$200',
    liquidity: 'Monthly Ad & Subscriber Payouts',
    payoutCadence: 'Monthly',
    taxTreatmentShort: 'Self-Employed / S-Corp Pass-Through',
    taxDetail:
      'Eligible for QBI 20% pass-through deduction and Solo 401(k) retirement sheltering up to $69,000+ annually once profitable.',
    summary:
      'Build an owned B2B or financial media publication monetized via targeted brand sponsorships, paid member tiers, and programmatic ad networks.',
    mechanism: [
      'Publish high-signal weekly briefings in an affluent vertical (finance, SaaS, healthcare, logistics).',
      'Capture direct email subscribers so distribution is owned rather than rented from social algorithms.',
      'Monetize at 5,000+ engaged subscribers via $400–$1,500 per-issue native sponsorships and $15/mo pro tiers.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$200–$750 / mo',
        annualIncomeEstimate: '$2,400–$9,000 / yr',
        contextNote: 'Funds newsletter growth ads ($1.50–$3.00 per subscriber) to cross sponsor threshold.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$900–$2,400 / mo',
        annualIncomeEstimate: '$10,800–$28,800 / yr',
        contextNote: 'Acquires 10,000+ niche B2B subscribers supporting weekly sponsor slots.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$2,500–$6,000 / mo',
        annualIncomeEstimate: '$30,000–$72,000 / yr',
        contextNote: 'Media roll-up with dedicated ad sales and paid research membership.',
      },
    ],
    risks: [
      {
        risk: 'Sponsor budget pullbacks during ad recessions',
        mitigation: 'Maintain a 50/50 revenue split between brand sponsorships and recurring paid memberships.',
      },
      {
        risk: 'Creator burnout from solo publishing cadence',
        mitigation: 'Establish editorial templates and hire part-time research editors once profitable.',
      },
    ],
    vehicles: ['Beehiiv / Substack / Ghost', 'YouTube Partner & Podcast Host-Reads', 'Direct B2B Newsletter Sponsorships'],
  },
  {
    id: 'licensing-ip-royalties',
    number: '13',
    title: 'Stock Media, Music Licensing & Patent Royalties',
    category: 'Digital & Creator IP',
    effort: 'Passive',
    riskTier: 'Low Volatility',
    annualYieldMin: 7.0,
    annualYieldMax: 14.0,
    typicalYield: 10.2,
    yieldDisplay: '7.0% – 14.0% Perpetual Royalty Yield',
    minCapital: 1000,
    minCapitalDisplay: '$1,000',
    liquidity: 'Illiquid Catalog / Quarterly Royalties',
    payoutCadence: 'Monthly / Quarterly',
    taxTreatmentShort: 'Royalty Income / Capital Gains on Sale',
    taxDetail:
      'Licensing royalties report on Schedule E; acquired music or IP catalogs may also be amortized over statutory useful lives depending on structure.',
    summary:
      'Earn recurring micro-royalties from evergreen photography, 3D/CAD assets, commercial music catalogs, book publishing, or acquired royalty streams.',
    mechanism: [
      'Create high-demand commercial visual/audio assets or purchase seasoned music/book royalty catalogs with 5+ years of decay curve data.',
      'Distribute non-exclusively across global licensing syndicates and Performing Rights Organizations (PROs).',
      'Collect quarterly streaming, sync, and commercial usage royalties automatically.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$42 / mo',
        annualIncomeEstimate: '$510 / yr',
        contextNote: 'Entry fractional shares on Royalty Exchange or studio gear for original asset creation.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$213 / mo',
        annualIncomeEstimate: '$2,550 / yr',
        contextNote: 'Seasoned catalog acquisitions with predictable trailing 36-month cashflow.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$850 / mo',
        annualIncomeEstimate: '$10,200 / yr',
        contextNote: 'Diversified across 5–10 uncorrelated audio, publishing, and industrial IP streams.',
      },
    ],
    risks: [
      {
        risk: 'Royalty decay over time on newer hit catalogs',
        mitigation: 'Underwrite catalogs older than 5 years where annual decay has flattened below 5%.',
      },
      {
        risk: 'Generative AI disruption in generic stock photography',
        mitigation: 'Focus on authenticated editorial footage, PRO-protected sync music, or patent royalties.',
      },
    ],
    vehicles: ['Royalty Exchange / SongVest', 'ASCAP / BMI Sync Catalogs', 'KDP & Audible Evergreen Publishing'],
  },
  {
    id: 'fractional-consulting-retainers',
    number: '14',
    title: 'High-Ticket Fractional Consulting & Retainers',
    category: 'Active & Business Equity',
    effort: 'Active',
    riskTier: 'Low Volatility',
    annualYieldMin: 20.0,
    annualYieldMax: 50.0,
    typicalYield: 32.0,
    yieldDisplay: '$150–$450/hr · $3k–$12k/mo Retainers',
    minCapital: 500,
    minCapitalDisplay: '$500',
    liquidity: 'Immediate Net-15 / Net-30 Invoices',
    payoutCadence: 'Monthly Retainer',
    taxTreatmentShort: 'S-Corp Salary + Distribution Split',
    taxDetail:
      'At $100k+ net profit, electing S-Corp status allows splitting reasonable W-2 compensation from owner distributions, materially reducing self-employment tax.',
    summary:
      'Deploy specialized domain mastery (finance, engineering, operations, growth) as a fractional executive on recurring monthly retainers for 2–4 client companies.',
    mechanism: [
      'Productize a clear executive deliverable (e.g., Fractional CFO monthly close + cashflow forecasting).',
      'Replace unpredictable hourly billing with fixed monthly retainers ($3,500–$8,000/mo per client).',
      'Sweep 40%–60% of high-margin consulting cashflow directly into passive equity and Treasury assets.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$3,000–$6,000 / mo',
        annualIncomeEstimate: '$36,000–$72,000 / yr',
        contextNote: 'Skill-leveraged active stream; capital covers LLC, E&O insurance, and outbound CRM.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$6,000–$14,000 / mo',
        annualIncomeEstimate: '$72,000–$168,000 / yr',
        contextNote: 'Supports part-time research analysts to multiply billable capacity.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$12,000–$25,000+ / mo',
        annualIncomeEstimate: '$144,000–$300,000+ / yr',
        contextNote: 'Boutique multi-consultant advisory practice with delegable delivery.',
      },
    ],
    risks: [
      {
        risk: 'Single-client revenue concentration (>40% of income)',
        mitigation: 'Maintain 3–4 concurrent retainers and require 30-to-60 day cancellation notices.',
      },
      {
        risk: 'Income stops if you step away for 60 days',
        mitigation: 'Systematically convert consulting surpluses into dividend and Treasury portfolios.',
      },
    ],
    vehicles: ['Fractional CFO / CTO / CMO Retainers', 'Specialized B2B Advisory LLCs', 'Executive Board Stipends'],
  },
  {
    id: 'ecommerce-specialized-3pl',
    number: '15',
    title: 'E-Commerce Brands & Specialized 3PL Fulfillment',
    category: 'Active & Business Equity',
    effort: 'Active',
    riskTier: 'Operating Risk',
    annualYieldMin: 18.0,
    annualYieldMax: 34.0,
    typicalYield: 24.0,
    yieldDisplay: '18% – 32% EBITDA Operating Margin',
    minCapital: 5000,
    minCapitalDisplay: '$5,000',
    liquidity: 'Inventory Cycle (45–90 Days)',
    payoutCadence: 'Bi-Weekly Marketplace Settlement',
    taxTreatmentShort: 'COGS Inventory Accounting / Section 179',
    taxDetail:
      'Cost of Goods Sold (COGS) is deducted as inventory sells; properly managed inventory turns protect working capital and maximize cashflow velocity.',
    summary:
      'Develop proprietary physical products with repeat replenishment cycles, outsourced 3PL warehousing, and omnichannel retail/D2C checkout.',
    mechanism: [
      'Source differentiated, high-margin consumables or specialized hardware with >65% landed gross margin.',
      'Outsource pick-pack-ship logistics to regional 3PL warehouses so operations scale without manual packing.',
      'Drive repeat customer lifetime value (LTV) via subscribe-and-save replenishment bundles.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$150–$400 / mo',
        annualIncomeEstimate: '$1,800–$4,800 / yr',
        contextNote: 'Lean single-SKU launch validating demand before scaling purchase orders.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$750–$1,800 / mo',
        annualIncomeEstimate: '$9,000–$21,600 / yr',
        contextNote: 'Supports 3–4 core SKUs, MOQ factory pricing, and 3PL buffer stock.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$2,000–$3,800 / mo',
        annualIncomeEstimate: '$24,000–$45,600 / yr',
        contextNote: 'Established omnichannel brand (Shopify + Amazon + Wholesale) with 3PL automation.',
      },
    ],
    risks: [
      {
        risk: 'Working capital trapped in slow-moving inventory',
        mitigation: 'Target 4x+ annual inventory turns and avoid seasonal apparel sizing complexity.',
      },
      {
        risk: 'Rising customer acquisition costs (CAC) on paid social',
        mitigation: 'Focus on consumable repeat purchases and organic search / retail wholesale accounts.',
      },
    ],
    vehicles: ['Shopify + ShipBob / Regional 3PL', 'Amazon FBA Brand Registry', 'B2B Specialty Retail Wholesale'],
  },
  {
    id: 'affiliate-performance-networks',
    number: '16',
    title: 'Affiliate & Recurring B2B Partner Networks',
    category: 'Active & Business Equity',
    effort: 'Semi-Passive',
    riskTier: 'Low Volatility',
    annualYieldMin: 12.0,
    annualYieldMax: 28.0,
    typicalYield: 18.5,
    yieldDisplay: '15% – 35% Recurring RevShare',
    minCapital: 300,
    minCapitalDisplay: '$300',
    liquidity: 'Monthly Net-30 Partner Payouts',
    payoutCadence: 'Monthly',
    taxTreatmentShort: '1099-NEC Business Income',
    taxDetail:
      'Partner commissions are taxed as active business income; SEO site assets held over 12 months can be sold as capital assets at 30x–40x monthly net profit.',
    summary:
      'Earn recurring software and financial referral commissions by publishing authoritative product comparisons, calculators, and technical integration guides.',
    mechanism: [
      'Target high-LTV B2B software and financial partners offering 20%–30% recurring monthly revenue share.',
      'Build comparison tools, interactive calculators, and unbiased implementation tutorials ranking in search.',
      'Stack recurring monthly commissions so past editorial work pays compounding referral revenue.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$150–$500 / mo',
        annualIncomeEstimate: '$1,800–$6,000 / yr',
        contextNote: 'Funds domain authority content, comparison tools, and technical SEO.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$550–$1,300 / mo',
        annualIncomeEstimate: '$6,600–$15,600 / yr',
        contextNote: 'Acquires an established comparison publication with existing organic traffic.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$1,600–$3,200 / mo',
        annualIncomeEstimate: '$19,200–$38,400 / yr',
        contextNote: 'Portfolio of vertical review sites and financial calculators with diversified partners.',
      },
    ],
    risks: [
      {
        risk: 'Search engine core algorithm traffic drops',
        mitigation: 'Capture email subscribers and build direct YouTube/community referral channels.',
      },
      {
        risk: 'Partner commission program rate reductions',
        mitigation: 'Diversify across at least 8–12 competing B2B partner programs.',
      },
    ],
    vehicles: ['Impact / PartnerStack B2B SaaS', 'Recurring Software RevShare Programs', 'Financial Comparison Portals'],
  },
  {
    id: 'private-credit-smb-debt',
    number: '17',
    title: 'Private Credit, SMB Debt & Invoice Factoring',
    category: 'Alternative & Private Credit',
    effort: 'Passive',
    riskTier: 'Moderate Growth',
    annualYieldMin: 8.5,
    annualYieldMax: 13.5,
    typicalYield: 10.6,
    yieldDisplay: '8.5% – 13.5% Senior Secured Yield',
    minCapital: 5000,
    minCapitalDisplay: '$5,000',
    liquidity: 'Quarterly Redemption / 1–3 Yr Term',
    payoutCadence: 'Monthly / Quarterly',
    taxTreatmentShort: 'Ordinary Interest Income',
    taxDetail:
      'Private credit distributions are predominantly ordinary interest; holding interval funds or BDCs inside tax-advantaged accounts maximizes after-tax compounding.',
    summary:
      'Provide senior-secured floating-rate loans to middle-market businesses, real estate bridge borrowers, or short-duration B2B receivables via institutional funds.',
    mechanism: [
      'Invest at the top of the capital stack (first-lien senior secured debt) with 50%–65% loan-to-value covenants.',
      'Capture floating SOFR + 450–650 bps spreads that adjust upward when benchmark rates remain elevated.',
      'Diversify across 50+ underlying borrowers through vetted interval funds or public Business Development Companies (BDCs).',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$44 / mo',
        annualIncomeEstimate: '$530 / yr',
        contextNote: 'Accessible via publicly traded BDCs or fractional senior-credit notes.',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$221 / mo',
        annualIncomeEstimate: '$2,650 / yr',
        contextNote: 'High cash yield without equity valuation multiples risk.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$883 / mo',
        annualIncomeEstimate: '$10,600 / yr',
        contextNote: 'Provides institutional direct-lending access for accredited investors.',
      },
    ],
    risks: [
      {
        risk: 'Borrower default during credit crunches',
        mitigation: 'Stick strictly to first-lien senior secured loans with low LTV and audited collateral.',
      },
      {
        risk: 'Gated quarterly redemptions in private funds',
        mitigation: 'Treat private credit as a 3-to-5 year committed sleeve, never emergency liquidity.',
      },
    ],
    vehicles: ['First-Lien BDCs (ARCC, MAIN)', 'Interval Private Credit Funds', 'Short-Term Real Estate Bridge Notes'],
  },
  {
    id: 'farmland-infrastructure-yield',
    number: '18',
    title: 'Farmland, Timber & Infrastructure Syndications',
    category: 'Alternative & Private Credit',
    effort: 'Passive',
    riskTier: 'Low Volatility',
    annualYieldMin: 6.5,
    annualYieldMax: 11.5,
    typicalYield: 8.4,
    yieldDisplay: '3.5% Cash Lease + 5% Land Appreciation',
    minCapital: 5000,
    minCapitalDisplay: '$5,000',
    liquidity: '3–7 Year Hold / Public Timber REITs',
    payoutCadence: 'Annual / Semi-Annual',
    taxTreatmentShort: 'Long-Term Gains + Depletion Allowances',
    taxDetail:
      'Timber harvests often qualify for long-term capital gains and depletion deductions, while farmland appreciation compounds tax-deferred until exit.',
    summary:
      'Own productive agricultural acreage, renewable energy land leases, or managed timberland delivering inflation-correlated cash leases and uncorrelated asset appreciation.',
    mechanism: [
      'Lease irrigated row-crop or specialty permanent-crop acreage to experienced commercial farm operators.',
      'Combine annual fixed cash rent (3%–5%) with long-term biological/land appreciation (4%–6%).',
      'Reduce correlation to stock and bond drawdowns with essential real-economy production.',
    ],
    capitalTiers: [
      {
        capitalLabel: 'Starter Tier ($5,000)',
        capitalAmount: 5000,
        monthlyIncomeEstimate: '$35 / mo equiv.',
        annualIncomeEstimate: '$420 / yr total return',
        contextNote: 'Accessible via public farmland/timber REITs (FPI, LAND, WY, RYN).',
      },
      {
        capitalLabel: 'Core Tier ($25,000)',
        capitalAmount: 25000,
        monthlyIncomeEstimate: '$175 / mo equiv.',
        annualIncomeEstimate: '$2,100 / yr total return',
        contextNote: 'Minimum entry for fractional farmland crowdfunding offerings.',
      },
      {
        capitalLabel: 'Institutional Tier ($100,000)',
        capitalAmount: 100000,
        monthlyIncomeEstimate: '$700 / mo equiv.',
        annualIncomeEstimate: '$8,400 / yr total return',
        contextNote: 'Multi-region acreage diversification reducing single-weather exposure.',
      },
    ],
    risks: [
      {
        risk: 'Regional drought, frost, or commodity price drops',
        mitigation: 'Prioritize irrigated farmland with senior water rights and fixed cash-rent leases.',
      },
      {
        risk: 'Multi-year illiquidity on private syndications',
        mitigation: 'Cap illiquid real-asset syndications at 10%–15% of total net worth.',
      },
    ],
    vehicles: ['AcreTrader / FarmTogether (Accredited)', 'Public Farmland & Timber REITs', 'Solar/Energy Land Lease Royalties'],
  },
];

export interface StrategyPreset {
  id: string;
  name: string;
  subtitle: string;
  allocations: { sourceId: string; weight: number }[];
}

export const STRATEGY_PRESETS: StrategyPreset[] = [
  {
    id: 'capital-preservation',
    name: 'Treasury & Liquidity Reserve',
    subtitle: 'State-tax-exempt sovereign yield paired with investment-grade corporate coupons and zero-volatility cash.',
    allocations: [
      { sourceId: 'treasury-bills-ladder', weight: 50 },
      { sourceId: 'high-yield-money-market', weight: 25 },
      { sourceId: 'corporate-municipal-bonds', weight: 25 },
    ],
  },
  {
    id: 'balanced-cashflow',
    name: 'Balanced Multi-Asset Cashflow',
    subtitle: 'Combines dividend aristocrats, Treasury stability, commercial REIT leases, and senior private credit.',
    allocations: [
      { sourceId: 'dividend-growth-equities', weight: 30 },
      { sourceId: 'broad-index-etfs', weight: 25 },
      { sourceId: 'treasury-bills-ladder', weight: 20 },
      { sourceId: 'commercial-public-reits', weight: 15 },
      { sourceId: 'private-credit-smb-debt', weight: 10 },
    ],
  },
  {
    id: 'digital-equity-growth',
    name: 'Digital IP & Equity Compounding',
    subtitle: 'High-margin Micro-SaaS and digital playbook cashflow swept systematically into broad equity indexes.',
    allocations: [
      { sourceId: 'broad-index-etfs', weight: 40 },
      { sourceId: 'micro-saas-software', weight: 25 },
      { sourceId: 'digital-products-playbooks', weight: 20 },
      { sourceId: 'dividend-growth-equities', weight: 15 },
    ],
  },
  {
    id: 'real-asset-income',
    name: 'Real Assets & Hard-Asset Yield',
    subtitle: 'Inflation-resistant property rentals, triple-net REITs, farmland, and senior private debt.',
    allocations: [
      { sourceId: 'residential-long-term-rentals', weight: 35 },
      { sourceId: 'commercial-public-reits', weight: 25 },
      { sourceId: 'private-credit-smb-debt', weight: 20 },
      { sourceId: 'farmland-infrastructure-yield', weight: 20 },
    ],
  },
];
