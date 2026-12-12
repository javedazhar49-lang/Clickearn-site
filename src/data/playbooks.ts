export interface WealthPlaybook {
  id: string;
  index: string;
  category: string;
  readTime: string;
  title: string;
  deck: string;
  keyTakeaway: string;
  sections: {
    heading: string;
    body: string;
  }[];
  benchmarkMetric: string;
}

export const WEALTH_PLAYBOOKS: WealthPlaybook[] = [
  {
    id: 'three-bucket-liquidity',
    index: '01',
    category: 'Capital Architecture',
    readTime: '6 min read',
    title: 'The Three-Bucket Liquidity Architecture',
    deck: 'How institutional family offices separate immediate cash reserves, contractual income bridges, and multi-decade compounding equity.',
    keyTakeaway: 'Never force a long-term equity or real-estate position to fund an unexpected 90-day liquidity need.',
    benchmarkMetric: 'Bucket 1: 6 Months Cash · Bucket 2: 3 Years Fixed Income · Bucket 3: Perpetual Equity & Real Assets',
    sections: [
      {
        heading: 'Bucket I — Immediate Operating Liquidity (0–12 Months)',
        body: 'Hold 3 to 6 months of core household and business obligations across FDIC-insured high-yield sweep accounts and 4-to-13 week Treasury bill ladders. The objective here is zero duration risk and T+1 availability—never chase extra basis points with credit risk on operating cash.',
      },
      {
        heading: 'Bucket II — Contractual Income Bridge (Years 1–5)',
        body: 'Deploy medium-term capital into laddered 2-to-5 year Treasury notes, investment-grade municipal or corporate bond ladders, and senior-secured private credit. This bucket absorbs market drawdowns by funding planned capital calls or living draws without touching equities during bear cycles.',
      },
      {
        heading: 'Bucket III — Long-Horizon Growth & IP Compounding (Years 5+)',
        body: 'Concentrate surplus capital and active business profits into broad market index ETFs, dividend-growth aristocrats, residential real estate, and proprietary digital assets. Time horizons exceeding five years transform short-term volatility from an enemy into tax-loss and reinvestment opportunity.',
      },
    ],
  },
  {
    id: 'tax-equivalent-yield-math',
    index: '02',
    category: 'Tax Efficiency',
    readTime: '5 min read',
    title: 'Tax-Equivalent Yield: Treasury vs. Municipal vs. Qualified Equity',
    deck: 'Gross yield headlines mislead investors. What compounds your balance sheet is net after-tax real return across Federal, State, and NIIT brackets.',
    keyTakeaway: 'A 4.6% state-exempt Treasury bill or 3.8% federal-exempt municipal bond frequently beats a 5.3% bank CD on an after-tax basis.',
    benchmarkMetric: 'Formula: Tax-Equivalent Yield = Tax-Exempt Yield ÷ (1 − Combined Marginal Tax Rate)',
    sections: [
      {
        heading: 'Asset Location Discipline Across Account Wrappers',
        body: 'Place tax-inefficient ordinary-income generators—such as covered call ELN funds, high-yield private credit, and mortgage REITs—inside tax-deferred or Roth retirement wrappers whenever contribution room permits.',
      },
      {
        heading: 'Taxable Account Optimization',
        body: 'Reserve taxable brokerage accounts for broad-market ETFs (low turnover), qualified dividend aristocrats (0%–20% federal brackets), U.S. Treasury bills (100% state and local tax exempt), and municipal bonds if your federal marginal bracket exceeds 32%.',
      },
    ],
  },
  {
    id: 'active-to-passive-flywheel',
    index: '03',
    category: 'Income Sequencing',
    readTime: '7 min read',
    title: 'Sequencing Active Cashflow into Perpetual Passive Assets',
    deck: 'High-margin active skills (consulting, SaaS, specialized media) generate the velocity; passive capital streams convert that velocity into permanence.',
    keyTakeaway: 'Allocate a fixed 35%–50% sweep of every active consulting or digital product payout directly into durable capital assets.',
    benchmarkMetric: 'Target Flywheel: $10,000/mo Active Surplus × 10 Years at 8.5% = $1.82M Passive Capital Base',
    sections: [
      {
        heading: 'Phase 1 — High-Margin Skill Leverage ($0 to $100k)',
        body: 'Trying to live off 4% dividend yields on a $15,000 balance produces $50 per month. Early wealth acceleration relies on active leverage: high-ticket consulting retainers, Micro-SaaS subscriptions, or specialized digital playbooks where marginal profit margins exceed 75%.',
      },
      {
        heading: 'Phase 2 — Automated Sweep to Passive Engines ($100k+)',
        body: 'Schedule an automatic weekly or monthly sweep shifting active operating surpluses out of your business checking into Treasury ladders, broad equity ETFs, and cash-flowing real assets. Within 7 to 10 years, passive asset distributions cross over core living expenses.',
      },
    ],
  },
];
