import { count } from 'drizzle-orm';
import { db } from './index.ts';
import {
  adPlacements,
  affiliateLinks,
  articles,
  authors,
  categories,
  countries,
  financialProducts,
  siteSettings,
} from './schema.ts';

let seededOnce = false;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (seededOnce) return;

  const existingCountries = await db.select({ value: count() }).from(countries);
  if (Number(existingCountries[0]?.value ?? 0) > 0) {
    seededOnce = true;
    return;
  }

  // 1. Seed Countries / International Markets
  await db
    .insert(countries)
    .values([
      {
        code: 'US',
        name: 'United States',
        currencyCode: 'USD',
        currencySymbol: '$',
        taxYearLabel: 'Calendar Year (Jan 1 – Dec 31)',
        keyAccountsJson: JSON.stringify([
          '401(k) & Roth 401(k)',
          'Traditional & Roth IRA',
          'Health Savings Account (HSA)',
          'FDIC-Insured High-Yield Savings',
        ]),
        regulatoryNotes:
          'Educational references follow US Federal Reserve, CFPB, IRS, FDIC, and SEC frameworks.',
        isActive: true,
      },
      {
        code: 'UK',
        name: 'United Kingdom',
        currencyCode: 'GBP',
        currencySymbol: '£',
        taxYearLabel: 'UK Tax Year (Apr 6 – Apr 5)',
        keyAccountsJson: JSON.stringify([
          'Stocks & Shares ISA',
          'Cash & Lifetime ISA (LISA)',
          'Self-Invested Personal Pension (SIPP)',
          'FSCS-Protected Bank Accounts',
        ]),
        regulatoryNotes:
          'Educational references follow FCA, Bank of England, HMRC, MoneyHelper, and FSCS frameworks.',
        isActive: true,
      },
      {
        code: 'CA',
        name: 'Canada',
        currencyCode: 'CAD',
        currencySymbol: 'CA$',
        taxYearLabel: 'Calendar Year (Jan 1 – Dec 31)',
        keyAccountsJson: JSON.stringify([
          'Tax-Free Savings Account (TFSA)',
          'Registered Retirement Savings Plan (RRSP)',
          'First Home Savings Account (FHSA)',
          'CDIC-Insured Deposit Accounts',
        ]),
        regulatoryNotes:
          'Educational references follow Bank of Canada, FCAC, CRA, and CDIC frameworks.',
        isActive: true,
      },
      {
        code: 'AU',
        name: 'Australia',
        currencyCode: 'AUD',
        currencySymbol: 'A$',
        taxYearLabel: 'Financial Year (Jul 1 – Jun 30)',
        keyAccountsJson: JSON.stringify([
          'Superannuation Guarantee & Voluntary Contributions',
          'First Home Super Saver Scheme (FHSSS)',
          'Mortgage Offset Accounts',
          'FCS-Protected Deposit Institutions',
        ]),
        regulatoryNotes:
          'Educational references follow ASIC Moneysmart, ATO, RBA, and APRA FCS frameworks.',
        isActive: true,
      },
      {
        code: 'GLOBAL',
        name: 'Global (International)',
        currencyCode: 'USD',
        currencySymbol: '$',
        taxYearLabel: 'Varies by Tax Residency',
        keyAccountsJson: JSON.stringify([
          'Multi-Currency Cash Reserves',
          'Broad Global Equity Index Funds',
          'Term Life & Health Protection',
          'Cross-Border Tax Residency Planning',
        ]),
        regulatoryNotes:
          'Universal financial principles. Always verify domestic tax treaties, deposit insurance, and local licensing.',
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  // 2. Seed Categories
  await db
    .insert(categories)
    .values([
      {
        slug: 'personal-finance',
        name: 'Personal Finance',
        description:
          'Foundational frameworks for household budgeting, emergency liquidity, debt elimination, and long-term net-worth tracking.',
        subtopicsJson: JSON.stringify([
          'Budgeting',
          'Saving Money',
          'Emergency Funds',
          'Debt Management',
          'Money Management',
          'Financial Planning',
        ]),
        seoTitle: 'Personal Finance Guides: Budgeting, Saving & Debt Management | CLICK EARN',
        seoDescription:
          'Practical personal finance frameworks covering budgeting systems, emergency reserves, and structured debt payoff.',
        sortOrder: 1,
      },
      {
        slug: 'banking',
        name: 'Banking',
        description:
          'Understand online banking, high-yield savings structures, checking accounts, deposit insurance limits, and fee comparison.',
        subtopicsJson: JSON.stringify([
          'Online Banking',
          'Savings Accounts',
          'Checking Accounts',
          'Bank Comparisons',
          'Banking Guides',
        ]),
        seoTitle: 'Banking & Savings Guides: High-Yield Accounts & Deposit Safety | CLICK EARN',
        seoDescription:
          'Compare banking account structures, understand APY vs APR, and protect cash reserves under regional deposit insurance.',
        sortOrder: 2,
      },
      {
        slug: 'loans',
        name: 'Loans',
        description:
          'Clear education on personal loans, student financing, auto loans, amortization math, and borrowing cost evaluation.',
        subtopicsJson: JSON.stringify([
          'Personal Loans',
          'Student Loans',
          'Home Loans',
          'Auto Loans',
          'Business Loans',
          'Loan Interest Guides',
        ]),
        seoTitle: 'Loans & Borrowing Education: Interest, Terms & Repayment Math | CLICK EARN',
        seoDescription:
          'Learn how loan APR, origination fees, and repayment duration impact total borrowing cost.',
        sortOrder: 3,
      },
      {
        slug: 'mortgages',
        name: 'Mortgages',
        description:
          'Home loan structures, fixed vs. variable rate trade-offs, down payment sizing, offset accounts, and refinancing break-even analysis.',
        subtopicsJson: JSON.stringify([
          'Fixed vs. Variable Rates',
          'Down Payment Planning',
          'Amortization Schedules',
          'Refinancing Analysis',
        ]),
        seoTitle: 'Mortgage Guides: Home Loans, Amortization & Refinancing | CLICK EARN',
        seoDescription:
          'Understand mortgage structures, down payments, and long-term interest costs across US, UK, Canada, and Australia.',
        sortOrder: 4,
      },
      {
        slug: 'credit-cards',
        name: 'Credit Cards',
        description:
          'Credit utilization mechanics, credit score factors, cashback vs. travel rewards math, and avoiding revolving APR interest.',
        subtopicsJson: JSON.stringify([
          'Credit Card Comparisons',
          'Credit Scores',
          'Cashback Cards',
          'Rewards Programs',
          'Credit Card Education',
        ]),
        seoTitle: 'Credit Cards & Credit Scores: Responsible Usage & APR Math | CLICK EARN',
        seoDescription:
          'Learn how credit utilization, billing cycles, grace periods, and rewards structures work.',
        sortOrder: 5,
      },
      {
        slug: 'insurance',
        name: 'Insurance',
        description:
          'Risk transfer fundamentals across term life insurance, health coverage, auto policies, home protection, and small business liability.',
        subtopicsJson: JSON.stringify([
          'Life Insurance',
          'Health Insurance',
          'Auto Insurance',
          'Home Insurance',
          'Business Insurance',
        ]),
        seoTitle: 'Insurance Guides: Life, Health, Auto, Home & Business Coverage | CLICK EARN',
        seoDescription:
          'Objective education on coverage deductibles, term life vs whole life, and household risk protection.',
        sortOrder: 6,
      },
      {
        slug: 'investing',
        name: 'Investing',
        description:
          'Long-term capital allocation across diversified ETFs, mutual funds, sovereign bonds, dividend equities, and risk management.',
        subtopicsJson: JSON.stringify([
          'Stock Market',
          'ETFs',
          'Mutual Funds',
          'Bonds',
          'Dividend Investing',
          'Investment Strategies',
          'Risk Management',
        ]),
        seoTitle: 'Investing Education: ETFs, Bonds, Dividends & Asset Allocation | CLICK EARN',
        seoDescription:
          'Evidence-based investing education on index funds, fixed income, compounding, and portfolio risk control.',
        sortOrder: 7,
      },
      {
        slug: 'stocks',
        name: 'Stocks',
        description:
          'Equity fundamentals, index tracking vs. individual stock analysis, dividend sustainability, and brokerage cost discipline.',
        subtopicsJson: JSON.stringify([
          'Equity Valuation',
          'Broad Index Funds',
          'Dividend Sustainability',
          'Brokerage Accounts',
        ]),
        seoTitle: 'Stock Market Education: Valuation, Index Investing & Dividends | CLICK EARN',
        seoDescription:
          'Understand corporate earnings, valuation multiples, dividend payout ratios, and diversified equity investing.',
        sortOrder: 8,
      },
      {
        slug: 'crypto',
        name: 'Cryptocurrency',
        description:
          'Objective technical and risk education on Bitcoin, Ethereum, blockchain settlement, custody security, and volatility sizing.',
        subtopicsJson: JSON.stringify([
          'Bitcoin',
          'Ethereum',
          'Blockchain',
          'Crypto Education',
          'Cryptocurrency Security',
          'Market Analysis',
        ]),
        seoTitle: 'Cryptocurrency Education: Blockchain, Security & Risk Management | CLICK EARN',
        seoDescription:
          'Balanced education on digital assets, hardware self-custody security, and high-volatility portfolio risk.',
        sortOrder: 9,
      },
      {
        slug: 'business-finance',
        name: 'Business Finance',
        description:
          'Small business cashflow management, working capital ratios, startup funding options, commercial credit, and operating budgets.',
        subtopicsJson: JSON.stringify([
          'Small Business Finance',
          'Startup Funding',
          'Business Loans',
          'Cash Flow Management',
          'Business Budgeting',
        ]),
        seoTitle: 'Business Finance: Cash Flow, Budgeting & Commercial Funding | CLICK EARN',
        seoDescription:
          'Practical financial management guides for founders and small business operators.',
        sortOrder: 10,
      },
      {
        slug: 'tax-planning',
        name: 'Tax Planning',
        description:
          'Marginal vs. effective tax bracket mechanics, capital gains timing, and legal tax-advantaged account placement.',
        subtopicsJson: JSON.stringify([
          'Tax Planning',
          'Tax Education',
          'Marginal Tax Brackets',
          'Capital Gains Timing',
        ]),
        seoTitle: 'Tax Planning Education: Brackets, Deductions & Tax-Advantaged Accounts | CLICK EARN',
        seoDescription:
          'Understand tax brackets, capital gains holding periods, and regional tax-advantaged accounts.',
        sortOrder: 11,
      },
      {
        slug: 'retirement',
        name: 'Retirement',
        description:
          'Long-horizon retirement accumulation, workplace pension matching, tax-deferred vs. tax-free wrappers, and withdrawal sequencing.',
        subtopicsJson: JSON.stringify([
          'Retirement Accounts',
          'Pension Planning',
          'Retirement Savings',
          'Withdrawal Sequencing',
        ]),
        seoTitle: 'Retirement Planning: Pensions, 401(k), ISA, RRSP & Superannuation | CLICK EARN',
        seoDescription:
          'Plan long-term retirement savings across global workplace pensions and personal tax-advantaged accounts.',
        sortOrder: 12,
      },
    ])
    .onConflictDoNothing();

  // 3. Seed Transparent Editorial Team (No fabricated experts/credentials)
  const insertedAuthors = await db
    .insert(authors)
    .values([
      {
        slug: 'click-earn-personal-finance-desk',
        name: 'CLICK EARN Personal Finance Desk',
        roleTitle: 'Editorial Staff · Household & Banking Education',
        bio: 'Produces plain-English educational guides covering household cashflow systems, deposit safety, emergency reserves, and debt amortization across major English-speaking markets.',
        expertise: 'Budgeting, Banking Structures, Emergency Reserves, Debt Repayment',
        credentialsNote:
          'Editorial Staff Placeholder — Verified individual author credentials are added once assigned.',
        isReviewer: false,
        avatarUrl: '',
        socialLinksJson: JSON.stringify({ website: '/about' }),
      },
      {
        slug: 'click-earn-markets-research-desk',
        name: 'CLICK EARN Markets & Retirement Desk',
        roleTitle: 'Editorial Staff · Investing, Tax & Pensions',
        bio: 'Researches index fund mechanics, sovereign fixed income, tax-advantaged wrappers (401(k), ISA, TFSA, Superannuation), and long-horizon compounding mathematics.',
        expertise: 'Index Investing, Fixed Income, Retirement Wrappers, Risk Management',
        credentialsNote:
          'Editorial Staff Placeholder — Subject to independent financial reviewer sign-off prior to publication.',
        isReviewer: false,
        avatarUrl: '',
        socialLinksJson: JSON.stringify({ website: '/editorial-policy' }),
      },
      {
        slug: 'click-earn-independent-review-board',
        name: 'Editorial Accuracy Review Desk (Placeholder)',
        roleTitle: 'Pre-Publication Fact-Checking & Policy Review',
        bio: 'Verifies mathematical formulas, official regulator citations, jurisdiction applicability labels, and risk disclosures before educational guides move from Pending Review to Published.',
        expertise: 'Formula Verification, Regulatory Citations, Fact-Checking Standards',
        credentialsNote:
          'Verification Placeholder — Assign qualified CFP / CPA / FCA-regulated reviewer identity prior to regulated advice publication.',
        isReviewer: true,
        avatarUrl: '',
        socialLinksJson: JSON.stringify({ website: '/fact-checking' }),
      },
    ])
    .onConflictDoNothing()
    .returning();

  const allAuthors =
    insertedAuthors.length > 0 ? insertedAuthors : await db.select().from(authors);
  const pfDeskId = allAuthors[0]?.id ?? 1;
  const marketsDeskId = allAuthors[1]?.id ?? pfDeskId;
  const reviewerId = allAuthors[2]?.id ?? pfDeskId;

  // 4. Seed Published Articles + 1 Pending Review Workflow Article
  const now = new Date();
  await db
    .insert(articles)
    .values([
      {
        slug: 'emergency-fund-architecture-three-to-six-months',
        title: 'How to Structure a 3-to-6 Month Emergency Fund Without Losing Liquidity',
        summary:
          'Learn how to size an emergency cash reserve based on household fixed obligations, income stability, and regional deposit insurance limits.',
        contentMarkdown: `## Why Emergency Liquidity Comes Before Investing

An emergency reserve prevents temporary income disruptions or unexpected medical and home repairs from forcing you to sell long-term investments at a market trough or carry high-APR credit card debt.

### Sizing Your Target Reserve

Most personal finance frameworks recommend holding **3 to 6 months of essential living expenses**—not gross income. Essential expenses include housing, utilities, groceries, healthcare premiums, minimum debt payments, and core transportation.

- **3 months**: Generally suited to dual-income households with stable salaried employment and low fixed overhead.
- **6+ months**: Better suited to single-income households, commission-based roles, freelancers, or small business owners.

### Where to Keep Emergency Funds

Emergency cash requires **principal safety** and **same-day to next-business-day access**. Avoid locking emergency reserves into volatile equities, cryptocurrencies, or multi-year illiquid certificates with steep early withdrawal penalties.

1. **United States**: FDIC-insured high-yield savings accounts or NCUA-insured credit unions (standard coverage up to $250,000 per depositor, per insured institution).
2. **United Kingdom**: FSCS-protected instant-access savings accounts (up to £85,000 per authorised firm).
3. **Canada**: CDIC-insured high-interest savings accounts (up to CA$100,000 per eligible category).
4. **Australia**: APRA-regulated Financial Claims Scheme (FCS) savings accounts (up to A$250,000 per account-holder, per ADI).

### Important Assumptions & Risks

Inflation gradually erodes idle cash sitting in near-zero interest checking accounts. Reviewing account interest rates twice a year helps preserve purchasing power without sacrificing immediate liquidity.`,
        featuredImage: '/src/assets/images/banner_blueprint_closing_1797069325464.jpg',
        categorySlug: 'personal-finance',
        countryCode: 'GLOBAL',
        authorId: pfDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 6,
        seoTitle: 'Emergency Fund Guide: Sizing & Liquidity Architecture | CLICK EARN',
        seoDescription:
          'Learn how to calculate your 3-to-6 month emergency reserve and hold it safely across US, UK, Canada, and Australia.',
        canonicalUrl: '/articles/emergency-fund-architecture-three-to-six-months',
        sourcesJson: JSON.stringify([
          { label: 'Consumer Financial Protection Bureau (CFPB) — Savings Guide', url: 'https://www.consumerfinance.gov/' },
          { label: 'MoneyHelper UK — Emergency Savings Guidance', url: 'https://www.moneyhelper.org.uk/' },
          { label: 'FDIC Deposit Insurance Overview', url: 'https://www.fdic.gov/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Calculate targets from essential monthly expenses, not gross salary.',
          'Prioritize principal safety and T+1 liquidity over chasing extra yield.',
          'Confirm regional deposit insurance caps (FDIC, FSCS, CDIC, FCS).',
        ]),
        relatedCalculatorSlug: 'emergency-fund',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'compound-interest-and-low-cost-index-etfs',
        title: 'Understanding Compound Interest and Broad Index ETF Mechanics',
        summary:
          'A clear breakdown of how expense ratios, dividend reinvestment, and time horizon interact in long-term diversified equity portfolios.',
        contentMarkdown: `## How Compounding Works Over Multi-Decade Horizons

Compound growth occurs when investment returns begin generating returns of their own. While annual returns vary widely in equity markets, time in the market and low ongoing fees consistently drive long-term outcomes.

### The Core Compounding Formula

When making regular monthly additions alongside an initial principal, future balance is governed by:

- **Initial Principal ($P$)**: Starting invested capital.
- **Periodic Contribution ($PMT$)**: Consistent monthly additions.
- **Compounding Rate ($r$)**: Nominal annual return divided by compounding periods.

### Why Expense Ratios Matter

Every 0.50% difference in annual fund fees compounds against you over 25 years. Broad market index ETFs typically maintain minimal turnover, helping reduce both management drag and unexpected taxable capital-gain distributions.

### Risk Disclosure

Equity markets experience periodic 20%–50% drawdowns. Diversified index funds carry market risk and are intended for money you will not need for at least 5 to 10 years.`,
        featuredImage: '/src/assets/images/clickearn_investing_markets_1797069830019.jpg',
        categorySlug: 'investing',
        countryCode: 'GLOBAL',
        authorId: marketsDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 7,
        seoTitle: 'Compound Interest & Index ETF Mechanics Explained | CLICK EARN',
        seoDescription:
          'Understand compounding math, fee drag, and diversification principles for long-term index investing.',
        canonicalUrl: '/articles/compound-interest-and-low-cost-index-etfs',
        sourcesJson: JSON.stringify([
          { label: 'U.S. SEC Investor.gov — Compound Interest & Mutual Funds/ETFs', url: 'https://www.investor.gov/' },
          { label: 'ASIC Moneysmart — Investing Basics', url: 'https://moneysmart.gov.au/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Consistent monthly contributions often outweigh initial lump sums over 20+ years.',
          'Low fund expense ratios protect compounding efficiency.',
          'Equity allocations require multi-year horizons to weather market drawdowns.',
        ]),
        relatedCalculatorSlug: 'compound-interest',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'us-401k-vs-roth-ira-tax-planning-guide',
        title: 'US Retirement Accounts: Comparing 401(k), Traditional IRA, and Roth IRA Rules',
        summary:
          'How US workplace plans and individual retirement accounts treat upfront tax deductions versus tax-free qualified withdrawals.',
        contentMarkdown: `## Traditional Pre-Tax vs. Roth Post-Tax Treatment

In the United States, choosing between Traditional and Roth contributions depends primarily on whether your marginal federal and state tax rate is higher today or expected to be higher in retirement.

### Key Structural Differences

1. **Workplace 401(k) / 403(b)**: Often includes employer matching contributions. Always verify vesting schedules and annual IRS elective deferral limits on IRS.gov, as limits adjust periodically for inflation.
2. **Traditional IRA**: Contributions may be tax-deductible depending on income and workplace plan coverage; withdrawals in retirement are taxed as ordinary income.
3. **Roth IRA**: Funded with after-tax dollars. Qualified withdrawals of contributions and earnings in retirement are federally tax-free, subject to five-year and age rules.

### Jurisdiction Note

This educational guide applies specifically to **United States federal tax law (IRS)**. Consult official IRS publications or a qualified US tax professional for current-year income phaseout thresholds.`,
        featuredImage: '/src/assets/images/banner_treasury_bonds_1797069322681.jpg',
        categorySlug: 'retirement',
        countryCode: 'US',
        authorId: marketsDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 8,
        seoTitle: 'US 401(k) vs Traditional & Roth IRA Guide | CLICK EARN',
        seoDescription:
          'Compare US pre-tax 401(k) accounts, Traditional IRAs, and Roth IRAs to optimize long-term retirement planning.',
        canonicalUrl: '/articles/us-401k-vs-roth-ira-tax-planning-guide',
        sourcesJson: JSON.stringify([
          { label: 'IRS.gov — Retirement Plans & Contribution Limits', url: 'https://www.irs.gov/retirement-plans' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Prioritize capturing full employer 401(k) matching before unmatched contributions.',
          'Roth accounts shelter future investment growth from ordinary retirement tax brackets.',
          'Always verify current-year IRS income limits on IRS.gov.',
        ]),
        relatedCalculatorSlug: 'retirement',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'uk-isa-and-sipp-pension-guide',
        title: 'UK Savings & Investing: Understanding Cash ISAs, Stocks & Shares ISAs, and SIPPs',
        summary:
          'An objective guide to UK tax-efficient allowances, pension tax relief mechanics, and FSCS protection rules.',
        contentMarkdown: `## Navigating UK Tax-Efficient Wrappers

UK residents have access to Individual Savings Accounts (ISAs) and pension wrappers designed to shield savings interest, dividends, and capital gains from UK Income Tax and Capital Gains Tax.

### Core UK Accounts

- **Cash ISA**: Holds cash deposits free of UK tax on interest, useful if annual interest exceeds the Personal Savings Allowance.
- **Stocks & Shares ISA**: Allows holding qualifying shares, ETFs, and funds without UK capital gains or dividend tax on growth.
- **SIPP (Self-Invested Personal Pension)**: Contributions typically receive basic-rate tax relief automatically added by HMRC, with access restricted until minimum normal pension age.

### Jurisdiction Note

Applies strictly to **United Kingdom (HMRC / FCA)** regulations. Check GOV.UK for current tax-year ISA subscription allowances.`,
        featuredImage: '/src/assets/images/topic_tax_planning_1797070368859.jpg',
        categorySlug: 'tax-planning',
        countryCode: 'UK',
        authorId: marketsDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 7,
        seoTitle: 'UK ISA & SIPP Guide: Tax-Efficient Saving and Investing | CLICK EARN',
        seoDescription:
          'Learn how UK Cash ISAs, Stocks & Shares ISAs, and SIPPs work under HMRC rules.',
        canonicalUrl: '/articles/uk-isa-and-sipp-pension-guide',
        sourcesJson: JSON.stringify([
          { label: 'GOV.UK — Individual Savings Accounts (ISAs)', url: 'https://www.gov.uk/individual-savings-accounts' },
          { label: 'MoneyHelper UK — Pensions & Retirement', url: 'https://www.moneyhelper.org.uk/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'ISAs preserve liquidity while shielding gains from UK Income and Capital Gains Tax.',
          'Pensions offer upfront tax relief in exchange for locking funds until retirement age.',
          'Confirm annual HMRC allowances at the start of each April 6 tax year.',
        ]),
        relatedCalculatorSlug: 'savings-goal',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'canada-tfsa-vs-rrsp-comparison-guide',
        title: 'Canada Tax-Advantaged Accounts: TFSA vs. RRSP vs. FHSA Explained',
        summary:
          'Understand how Canadian savers balance Tax-Free Savings Accounts, Registered Retirement Savings Plans, and First Home Savings Accounts.',
        contentMarkdown: `## Comparing Canada's Three Core Registered Accounts

Canadian residents benefit from three distinct tax-sheltered vehicles administered under Canada Revenue Agency (CRA) rules.

### Account Mechanics

1. **TFSA (Tax-Free Savings Account)**: Contributions are made with after-tax dollars, investment growth is tax-free, and withdrawals are not taxed or clawed back from OAS benefits.
2. **RRSP (Registered Retirement Savings Plan)**: Contributions reduce taxable income in the year deducted; funds grow tax-deferred and are taxed upon withdrawal in retirement.
3. **FHSA (First Home Savings Account)**: Combines RRSP-style tax deductibility on contributions with TFSA-style tax-free withdrawals when used for a qualifying first home purchase.

### Jurisdiction Note

Applies to **Canadian residents** under CRA guidelines. Verify your personal contribution room via CRA My Account before contributing.`,
        featuredImage: '/src/assets/images/clickearn_banking_savings_1797069829517.jpg',
        categorySlug: 'banking',
        countryCode: 'CA',
        authorId: pfDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 6,
        seoTitle: 'Canada TFSA vs RRSP vs FHSA Guide | CLICK EARN',
        seoDescription:
          'Compare Canadian TFSA, RRSP, and FHSA tax rules, contribution room, and withdrawal mechanics.',
        canonicalUrl: '/articles/canada-tfsa-vs-rrsp-comparison-guide',
        sourcesJson: JSON.stringify([
          { label: 'Canada.ca — Tax-Free Savings Account (TFSA) & RRSP', url: 'https://www.canada.ca/en/services/taxes/savings-and-pension-plans.html' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'RRSPs tend to shine when your current marginal tax bracket exceeds expected retirement brackets.',
          'TFSAs provide flexible tax-free withdrawals with room restored the following calendar year.',
          'Always verify personal unused contribution room via CRA My Account.',
        ]),
        relatedCalculatorSlug: 'compound-interest',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'australia-superannuation-and-mortgage-offset-guide',
        title: 'Australia Wealth Guide: Superannuation Contributions vs. Mortgage Offset Accounts',
        summary:
          'Evaluate guaranteed after-tax interest savings in an Australian mortgage offset account against concessional superannuation contributions.',
        contentMarkdown: `## Balancing Liquidity and Retirement Tax Efficiency in Australia

Australian homeowners frequently weigh putting surplus savings into a **100% mortgage offset account** versus making additional **concessional (pre-tax) superannuation contributions**.

### How Offset Accounts Work

Money held in a linked transaction offset account reduces the daily loan balance on which mortgage interest is calculated. Because saved mortgage interest is not taxable income, an offset account at a 6% mortgage rate delivers an effective guaranteed 6% after-tax return while preserving immediate cash access.

### Superannuation Considerations

Concessional super contributions are generally taxed at 15% inside the fund (below most marginal PAYG income brackets), up to ATO annual caps—though capital remains preserved until you meet a condition of release.

### Jurisdiction Note

Applies to **Australian (ATO / ASIC)** tax and superannuation rules.`,
        featuredImage: '/src/assets/images/clickearn_mortgages_home_1797069830813.jpg',
        categorySlug: 'mortgages',
        countryCode: 'AU',
        authorId: marketsDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 7,
        seoTitle: 'Australia Superannuation vs Mortgage Offset Guide | CLICK EARN',
        seoDescription:
          'Compare after-tax returns and liquidity between Australian mortgage offset accounts and voluntary superannuation.',
        canonicalUrl: '/articles/australia-superannuation-and-mortgage-offset-guide',
        sourcesJson: JSON.stringify([
          { label: 'ASIC Moneysmart — Superannuation & Home Loans', url: 'https://moneysmart.gov.au/' },
          { label: 'Australian Taxation Office (ATO) — Super Caps', url: 'https://www.ato.gov.au/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Mortgage offset accounts generate tax-free effective returns while remaining 100% liquid.',
          'Voluntary concessional super contributions benefit from lower fund tax rates over long horizons.',
          'Check current ATO concessional caps before making salary-sacrifice elections.',
        ]),
        relatedCalculatorSlug: 'mortgage',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'mortgage-amortization-and-extra-principal-payments',
        title: 'How Mortgage Amortization Works—and What Extra Principal Payments Save',
        summary:
          'See why early loan payments are weighted heavily toward interest and how modest extra principal reductions shorten your payoff timeline.',
        contentMarkdown: `## Reading an Amortization Schedule

In a standard fixed-rate mortgage, your monthly principal-and-interest payment remains constant, but the internal split shifts every month. In year one, the vast majority of each payment covers interest on the remaining principal balance.

### Impact of Extra Principal

Even one additional monthly payment per year applied directly to **principal** (confirming zero prepayment penalties with your lender) can shave several years off a 30-year loan and save tens of thousands in cumulative interest.

### Before Prepaying Your Mortgage

Compare your mortgage interest rate against your emergency reserve adequacy, high-APR consumer debt, and employer retirement matching before committing extra cash to illiquid home equity.`,
        featuredImage: '/src/assets/images/topic_loans_financing_1797070368894.jpg',
        categorySlug: 'loans',
        countryCode: 'GLOBAL',
        authorId: pfDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 5,
        seoTitle: 'Mortgage Amortization & Extra Principal Strategy | CLICK EARN',
        seoDescription:
          'Learn how amortization schedules allocate interest versus principal and test extra payments with our calculator.',
        canonicalUrl: '/articles/mortgage-amortization-and-extra-principal-payments',
        sourcesJson: JSON.stringify([
          { label: 'CFPB — Understanding Loan Amortization & Closing Disclosures', url: 'https://www.consumerfinance.gov/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Verify with your servicer that extra payments apply strictly to principal, not future interest.',
          'Maintain liquid emergency cash before accelerating low-rate fixed mortgage payoff.',
        ]),
        relatedCalculatorSlug: 'mortgage',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'credit-card-apr-utilization-and-grace-periods',
        title: 'Credit Card Mechanics: Utilization Ratios, Statement Dates, and Avoiding APR',
        summary:
          'Understand the difference between statement balance and minimum due, why utilization affects credit scoring, and how grace periods protect you.',
        contentMarkdown: `## How Credit Card Interest Is Actually Charged

Most credit cards offer an interest-free **grace period** on new purchases only when you pay the full **statement balance** by the due date every month. Carrying even a small balance past the due date typically forfeits that grace period on new charges.

### Credit Utilization & Scoring

Credit bureaus weigh **revolving utilization**—your reported statement balance divided by total credit limit—heavily. Keeping utilization under **10% to 30%** before your statement closing date supports stronger credit health.

### Paying Down Existing Balances

Use our Credit Card Interest Calculator to compare minimum payments against fixed accelerated payments and see how quickly total interest drops.`,
        featuredImage: '/src/assets/images/topic_credit_cards_1797070367527.jpg',
        categorySlug: 'credit-cards',
        countryCode: 'GLOBAL',
        authorId: pfDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 5,
        seoTitle: 'Credit Card APR, Utilization & Grace Periods Explained | CLICK EARN',
        seoDescription:
          'Avoid revolving credit card interest and optimize credit utilization with clear statement-cycle habits.',
        canonicalUrl: '/articles/credit-card-apr-utilization-and-grace-periods',
        sourcesJson: JSON.stringify([
          { label: 'FCAC — How Credit Cards and Interest Work', url: 'https://www.canada.ca/en/financial-consumer-agency.html' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Paying the full statement balance on time preserves your interest-free grace period.',
          'Minimum payments stretch principal payoff over years at compounding APR rates.',
        ]),
        relatedCalculatorSlug: 'credit-card',
        affiliateDisclosure: true,
        publishedAt: now,
      },
      {
        slug: 'term-life-vs-whole-life-insurance-essentials',
        title: 'Insurance Fundamentals: Term Life vs. Permanent Coverage and Deductible Sizing',
        summary:
          'Evaluate household income-replacement needs, pure term life policies, and how higher deductibles can lower annual property premiums.',
        contentMarkdown: `## Purpose of Insurance: Transferring Catastrophic Risk

Insurance exists to protect against low-probability, high-severity financial losses—such as premature loss of household income, major liability claims, or severe residential property damage.

### Term Life vs. Permanent Life Insurance

- **Term Life Insurance**: Provides pure death-benefit protection for a fixed 10-, 20-, or 30-year window when dependents rely on your income. Cost per dollar of coverage is substantially lower than permanent policies.
- **Permanent / Cash-Value Life Insurance**: Bundles insurance with a savings component at higher ongoing premiums; primarily relevant for specialized estate liquidity needs.

### Balancing Deductibles With Emergency Cash

Raising auto or home deductibles from $500 to $1,000+ often lowers annual premiums—provided your emergency fund comfortably covers the deductible.`,
        featuredImage: '/src/assets/images/topic_insurance_family_1797070368447.jpg',
        categorySlug: 'insurance',
        countryCode: 'GLOBAL',
        authorId: pfDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 6,
        seoTitle: 'Term Life vs Permanent Insurance & Deductible Strategy | CLICK EARN',
        seoDescription:
          'Objective comparison of term life coverage, health protection, and deductible planning.',
        canonicalUrl: '/articles/term-life-vs-whole-life-insurance-essentials',
        sourcesJson: JSON.stringify([
          { label: 'NAIC Consumer Insurance Guides', url: 'https://content.naic.org/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Match term life length to the years dependents or mortgages rely on your earnings.',
          'Self-insure minor repairs via emergency savings rather than overpaying for ultra-low deductibles.',
        ]),
        relatedCalculatorSlug: 'budget-planner',
        affiliateDisclosure: true,
        publishedAt: now,
      },
      {
        slug: 'cryptocurrency-custody-security-and-volatility-sizing',
        title: 'Cryptocurrency Education: Self-Custody Security, Stablecoins, and Risk Sizing',
        summary:
          'A sober look at blockchain asset risks, hardware wallet cold storage, exchange counterparty risk, and position sizing discipline.',
        contentMarkdown: `## Understanding Digital Asset Risk Before Capital Allocation

Cryptocurrencies such as Bitcoin and Ethereum operate on decentralized public ledgers without sovereign deposit insurance (FDIC/FSCS/CDIC). Historical drawdowns of 70%–85% have occurred across multiple market cycles.

### Custody & Security Basics

1. **Exchange Custody vs. Self-Custody**: Leaving balances on centralized trading platforms introduces exchange solvency risk. Hardware wallets isolate private signing keys offline.
2. **Seed Phrase Hygiene**: Never type recovery phrases into websites, cloud drives, or support chats. Legitimate protocol teams never request your seed phrase.
3. **Position Sizing**: Treat high-volatility speculative assets as a strictly capped sleeve inside risk capital—never emergency reserves or near-term house down payments.`,
        featuredImage: '/src/assets/images/topic_crypto_security_1797070367604.jpg',
        categorySlug: 'crypto',
        countryCode: 'GLOBAL',
        authorId: marketsDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 6,
        seoTitle: 'Cryptocurrency Security & Risk Management Guide | CLICK EARN',
        seoDescription:
          'Objective education on blockchain custody security, hardware wallets, and managing high-volatility risk.',
        canonicalUrl: '/articles/cryptocurrency-custody-security-and-volatility-sizing',
        sourcesJson: JSON.stringify([
          { label: 'FINRA Investor Alerts — Digital Assets & Custody', url: 'https://www.finra.org/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Crypto assets carry no sovereign deposit insurance and experience severe volatility.',
          'Never store recovery seed phrases digitally or share them with any third party.',
        ]),
        relatedCalculatorSlug: 'investment-growth',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'small-business-cashflow-runway-and-working-capital',
        title: 'Small Business Finance: Managing Working Capital, Margins, and Tax Reserves',
        summary:
          'How founders separate operating accounts, forecast 13-week cash runway, and avoid profitable businesses running out of cash.',
        contentMarkdown: `## Profit on Paper vs. Cash in the Bank

Many growing small businesses fail not from lack of revenue, but from **working capital timing gaps**—paying suppliers and payroll weeks before customer invoices settle.

### Core Small Business Controls

- **Separate Entity Banking**: Never commingle personal expenses and business operating cashflow.
- **Automated Tax Reserve Account**: Sweep 25%–30% of net operating profit into a dedicated tax savings account monthly.
- **13-Week Rolling Cash Forecast**: Track weekly expected inflows against fixed payroll, rent, and tax obligations.

Use our Loan Repayment and Savings calculators to stress-test commercial credit lines before drawing funds.`,
        featuredImage: '/src/assets/images/banner_digital_studio_1797069323760.jpg',
        categorySlug: 'business-finance',
        countryCode: 'GLOBAL',
        authorId: pfDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 6,
        seoTitle: 'Small Business Cash Flow & Working Capital Guide | CLICK EARN',
        seoDescription:
          'Practical small business budgeting, working capital timing, and tax reserve systems.',
        canonicalUrl: '/articles/small-business-cashflow-runway-and-working-capital',
        sourcesJson: JSON.stringify([
          { label: 'U.S. Small Business Administration (SBA) — Manage Finances', url: 'https://www.sba.gov/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Maintain a rolling 13-week cash forecast to spot receivable gaps early.',
          'Segregate tax reserves immediately so quarterly filings never strain payroll.',
        ]),
        relatedCalculatorSlug: 'loan-repayment',
        affiliateDisclosure: false,
        publishedAt: now,
      },
      {
        slug: 'dividend-aristocrats-vs-total-return-stocks',
        title: 'Stock Market Strategy: Dividend Growth vs. Total-Return Equity Investing',
        summary:
          'Compare dividend payout ratios and sustainable cashflow yields against total-return broad equity strategies.',
        contentMarkdown: `## Total Return = Price Appreciation + Reinvested Dividends

Whether a company pays out free cash flow as quarterly dividends or reinvests it into high-return operations, total shareholder return governs long-term wealth creation.

### Evaluating Dividend Safety

High headline dividend yields (above 8%–10%) can signal market skepticism about payout sustainability. Always inspect **free-cash-flow payout ratio**, **debt-to-EBITDA**, and **multi-year dividend consistency** rather than chasing yield alone.`,
        featuredImage: '/src/assets/images/banner_real_assets_1797069322943.jpg',
        categorySlug: 'stocks',
        countryCode: 'GLOBAL',
        authorId: marketsDeskId,
        reviewerId,
        status: 'pending_review',
        readingTimeMinutes: 5,
        seoTitle: 'Dividend Growth vs Total Return Stock Investing | CLICK EARN',
        seoDescription:
          'Analyze free-cash-flow payout safety and total return trade-offs in equity investing.',
        canonicalUrl: '/articles/dividend-aristocrats-vs-total-return-stocks',
        sourcesJson: JSON.stringify([
          { label: 'SEC Investor.gov — Evaluating Equity Dividends', url: 'https://www.investor.gov/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Verify free-cash-flow coverage before relying on high-yield dividend equities.',
          'Total return accounts for both share appreciation and reinvested cash distributions.',
        ]),
        relatedCalculatorSlug: 'investment-growth',
        affiliateDisclosure: false,
        publishedAt: null,
      },
      {
        slug: 'stocks-valuation-and-index-fundamentals',
        title: 'Stock Market Basics: Free Cash Flow Valuation, Index Funds, and Concentration Control',
        summary:
          'Understand how corporate earnings, P/E and free-cash-flow multiples, and diversified equity ownership work over multi-year horizons.',
        contentMarkdown: `## What Buying a Stock Actually Represents

Purchasing shares in a publicly traded company means owning a fractional claim on that business's future **free cash flow** and net assets—not merely watching ticker symbols fluctuate.

### Core Equity Evaluation Concepts

1. **Free Cash Flow (FCF)**: Operating cash minus capital expenditures shows how much real cash a company generates to reinvest, repay debt, or pay dividends.
2. **Diversification vs. Single-Stock Risk**: Even financially strong companies face competitive disruption. Broad low-cost index funds spread risk across hundreds of businesses.
3. **Holding Horizon Discipline**: Short-term equity prices react to sentiment and interest rates; 5-to-10+ year horizons allow business fundamentals to dominate outcomes.

### Risk Disclosure

Equity prices fluctuate daily and can decline substantially during recessions. Never allocate short-term emergency savings to stock market assets.`,
        featuredImage: '/src/assets/images/banner_real_assets_1797069322943.jpg',
        categorySlug: 'stocks',
        countryCode: 'GLOBAL',
        authorId: marketsDeskId,
        reviewerId,
        status: 'published',
        readingTimeMinutes: 6,
        seoTitle: 'Stock Market Basics & Equity Valuation Fundamentals | CLICK EARN',
        seoDescription:
          'Learn how free cash flow valuation, equity diversification, and long-term holding horizons shape stock market outcomes.',
        canonicalUrl: '/articles/stocks-valuation-and-index-fundamentals',
        sourcesJson: JSON.stringify([
          { label: 'U.S. SEC Investor.gov — Stocks & Equities Overview', url: 'https://www.investor.gov/' },
          { label: 'MoneyHelper UK — Investing in Shares Basics', url: 'https://www.moneyhelper.org.uk/' },
        ]),
        keyTakeawaysJson: JSON.stringify([
          'Stocks represent long-term ownership in real business earnings and cashflows.',
          'Diversified index exposure mitigates individual corporate disruption risk.',
          'Reserve equity allocations strictly for 5-to-10+ year capital.',
        ]),
        relatedCalculatorSlug: 'investment-growth',
        affiliateDisclosure: false,
        publishedAt: now,
      },
    ])
    .onConflictDoNothing();

  // 5. Seed Affiliate Link Placeholders (Pending Approval)
  const insertedAffiliates = await db
    .insert(affiliateLinks)
    .values([
      {
        slug: 'partner-us-savings-directory',
        partnerName: 'Partner Placeholder — US Deposit Institution',
        categorySlug: 'banking',
        countryCode: 'US',
        destinationUrl: 'https://www.fdic.gov/resources/consumers/',
        utmCampaign: 'clickearn_banking_us',
        disclosureText:
          'Affiliate Disclosure Placeholder: Partner link inactive pending verified network approval.',
        status: 'pending_approval',
        clickCount: 0,
      },
      {
        slug: 'partner-uk-isa-directory',
        partnerName: 'Partner Placeholder — UK ISA Provider',
        categorySlug: 'investing',
        countryCode: 'UK',
        destinationUrl: 'https://www.moneyhelper.org.uk/',
        utmCampaign: 'clickearn_investing_uk',
        disclosureText:
          'Affiliate Disclosure Placeholder: Partner link inactive pending FCA-compliant partner verification.',
        status: 'pending_approval',
        clickCount: 0,
      },
    ])
    .onConflictDoNothing()
    .returning();

  const affId = insertedAffiliates[0]?.id ?? null;

  // 6. Seed Transparent Financial Comparison Placeholders (Zero Fabricated APRs/Products)
  await db
    .insert(financialProducts)
    .values([
      {
        slug: 'us-hysa-comparison-placeholder',
        name: '[Template] High-Yield Online Savings Account',
        provider: 'Verify via FDIC BankFind / Official Provider',
        categorySlug: 'banking',
        countryCode: 'US',
        annualFee: 'Verify ($0 typical)',
        rateOrApr: 'Verify current variable APY with institution',
        eligibility: 'US residents; verify minimum opening deposit & FDIC coverage',
        benefitsJson: JSON.stringify([
          'Verify FDIC insurance up to $250,000 per depositor',
          'Check for monthly maintenance fee waivers',
        ]),
        limitationsJson: JSON.stringify([
          'Variable APY changes with Federal Reserve policy rates',
          'Placeholder entry — live product feed not yet connected',
        ]),
        officialSourceUrl: 'https://banks.data.fdic.gov/bankfind-suite/bankfind',
        affiliateLinkId: affId,
        lastVerifiedAt: 'Placeholder — Pending Verification',
        isPlaceholder: true,
      },
      {
        slug: 'uk-cash-isa-comparison-placeholder',
        name: '[Template] Flexible Cash ISA Account',
        provider: 'Verify via FCA Register / Official Provider',
        categorySlug: 'banking',
        countryCode: 'UK',
        annualFee: 'Verify (£0 typical)',
        rateOrApr: 'Verify current AER with UK provider',
        eligibility: 'UK tax residents aged 18+; subject to annual HMRC ISA allowance',
        benefitsJson: JSON.stringify([
          'Interest earned inside ISA wrapper is free of UK Income Tax',
          'Confirm FSCS protection up to £85,000',
        ]),
        limitationsJson: JSON.stringify([
          'Bonus introductory rates may drop after 12 months',
          'Placeholder entry — live product feed not yet connected',
        ]),
        officialSourceUrl: 'https://register.fca.org.uk/',
        affiliateLinkId: null,
        lastVerifiedAt: 'Placeholder — Pending Verification',
        isPlaceholder: true,
      },
      {
        slug: 'ca-tfsa-savings-placeholder',
        name: '[Template] Tax-Free Savings Account (TFSA)',
        provider: 'Verify via CDIC Member Directory',
        categorySlug: 'investing',
        countryCode: 'CA',
        annualFee: 'Verify account admin fee',
        rateOrApr: 'Market-dependent (or GIC/HISA rate)',
        eligibility: 'Canadian residents 18+ with valid SIN and CRA room',
        benefitsJson: JSON.stringify([
          'Tax-free compounding and withdrawals under CRA rules',
          'Confirm CDIC member coverage limits',
        ]),
        limitationsJson: JSON.stringify([
          'Over-contributions incur monthly CRA penalty tax',
          'Placeholder entry — live product feed not yet connected',
        ]),
        officialSourceUrl: 'https://www.cdic.ca/your-coverage/list-of-member-institutions/',
        affiliateLinkId: null,
        lastVerifiedAt: 'Placeholder — Pending Verification',
        isPlaceholder: true,
      },
      {
        slug: 'au-offset-home-loan-placeholder',
        name: '[Template] Variable Home Loan with 100% Offset',
        provider: 'Verify via ASIC Moneysmart / Australian ADI',
        categorySlug: 'mortgages',
        countryCode: 'AU',
        annualFee: 'Verify package annual fee',
        rateOrApr: 'Verify comparison rate (includes fees) on provider KID',
        eligibility: 'Australian borrowers; subject to APRA serviceability assessment',
        benefitsJson: JSON.stringify([
          'Offset balance lowers daily mortgage interest charged',
          'Retains cash liquidity in linked transaction account',
        ]),
        limitationsJson: JSON.stringify([
          'Package loans may charge annual fees outweighing small balances',
          'Placeholder entry — live product feed not yet connected',
        ]),
        officialSourceUrl: 'https://moneysmart.gov.au/home-loans',
        affiliateLinkId: null,
        lastVerifiedAt: 'Placeholder — Pending Verification',
        isPlaceholder: true,
      },
      {
        slug: 'us-cashback-credit-card-placeholder',
        name: '[Template] Flat-Rate Cashback Credit Card',
        provider: 'Verify via CFPB Terms / Issuer Schumer Box',
        categorySlug: 'credit-cards',
        countryCode: 'US',
        annualFee: 'Verify annual fee ($0 typical)',
        rateOrApr: 'Verify variable purchase APR range in issuer Schumer Box',
        eligibility: 'Subject to issuer credit underwriting; never guaranteed',
        benefitsJson: JSON.stringify([
          'Predictable flat cashback structure without rotating categories',
          'Interest-free grace period when full statement balance is paid',
        ]),
        limitationsJson: JSON.stringify([
          'High variable APR eliminates rewards value if balance is carried',
          'Placeholder entry — live product feed not yet connected',
        ]),
        officialSourceUrl: 'https://www.consumerfinance.gov/credit-cards/',
        affiliateLinkId: null,
        lastVerifiedAt: 'Placeholder — Pending Verification',
        isPlaceholder: true,
      },
    ])
    .onConflictDoNothing();

  // 7. Seed Policy-Compliant Ad Placements (Desktop + Mobile)
  await db
    .insert(adPlacements)
    .values([
      {
        placementKey: 'header_leaderboard',
        label: 'Desktop Header Leaderboard',
        slotId: 'ca-pub-placeholder-728x90',
        format: 'horizontal',
        dimensions: '728x90',
        deviceTarget: 'desktop',
        pageTarget: 'all',
        enabled: true,
        notes: 'Appears neatly below header navigation on desktop viewports only.',
      },
      {
        placementKey: 'hero_banner',
        label: 'Homepage Wide Banner',
        slotId: 'ca-pub-placeholder-970x250',
        format: 'billboard',
        dimensions: '970x250',
        deviceTarget: 'desktop',
        pageTarget: 'home',
        enabled: true,
        notes: 'Positioned below hero section with reserved height to avoid CLS.',
      },
      {
        placementKey: 'top_content',
        label: 'Top Content Rectangle',
        slotId: 'ca-pub-placeholder-336x280',
        format: 'rectangle',
        dimensions: '336x280',
        deviceTarget: 'desktop',
        pageTarget: 'category',
        enabled: true,
        notes: 'Category hub upper placement.',
      },
      {
        placementKey: 'sidebar_1',
        label: 'Sidebar Medium Rectangle',
        slotId: 'ca-pub-placeholder-300x250',
        format: 'rectangle',
        dimensions: '300x250',
        deviceTarget: 'desktop',
        pageTarget: 'article',
        enabled: true,
        notes: 'Upper article sidebar unit.',
      },
      {
        placementKey: 'sidebar_2',
        label: 'Sidebar Half-Page Skyscraper',
        slotId: 'ca-pub-placeholder-300x600',
        format: 'vertical',
        dimensions: '300x600',
        deviceTarget: 'desktop',
        pageTarget: 'article',
        enabled: true,
        notes: 'Lower sticky-safe article sidebar unit.',
      },
      {
        placementKey: 'in_article_1',
        label: 'In-Article Responsive Unit 1',
        slotId: 'ca-pub-placeholder-inarticle-1',
        format: 'fluid',
        dimensions: 'Responsive',
        deviceTarget: 'responsive',
        pageTarget: 'article',
        enabled: true,
        notes: 'Mid-article spacing with explicit Advertisement label.',
      },
      {
        placementKey: 'in_article_2',
        label: 'In-Article Responsive Unit 2',
        slotId: 'ca-pub-placeholder-inarticle-2',
        format: 'fluid',
        dimensions: 'Responsive',
        deviceTarget: 'responsive',
        pageTarget: 'article',
        enabled: false,
        notes: 'Optional secondary in-article unit for long-form guides.',
      },
      {
        placementKey: 'bottom_article',
        label: 'Bottom Content / Calculator Unit',
        slotId: 'ca-pub-placeholder-bottom',
        format: 'auto',
        dimensions: 'Responsive',
        deviceTarget: 'responsive',
        pageTarget: 'article,calculator',
        enabled: true,
        notes: 'Displayed cleanly after main content body.',
      },
      {
        placementKey: 'footer_banner',
        label: 'Footer Responsive Display',
        slotId: 'ca-pub-placeholder-footer',
        format: 'horizontal',
        dimensions: 'Responsive',
        deviceTarget: 'responsive',
        pageTarget: 'all',
        enabled: true,
        notes: 'Above global trust footer.',
      },
      {
        placementKey: 'mobile_top',
        label: 'Mobile Top Responsive Unit',
        slotId: 'ca-pub-placeholder-mobile-top',
        format: 'auto',
        dimensions: '320x100 / Responsive',
        deviceTarget: 'mobile',
        pageTarget: 'all',
        enabled: true,
        notes: 'Mobile-only non-overlapping unit below hero/header.',
      },
      {
        placementKey: 'mobile_in_content',
        label: 'Mobile In-Content Unit',
        slotId: 'ca-pub-placeholder-mobile-mid',
        format: 'rectangle',
        dimensions: '300x250 / Responsive',
        deviceTarget: 'mobile',
        pageTarget: 'home,article,category',
        enabled: true,
        notes: 'Mobile mid-content placement.',
      },
    ])
    .onConflictDoNothing();

  // 8. Seed Site Settings
  await db
    .insert(siteSettings)
    .values([
      { key: 'adsense_publisher_id', value: 'ca-pub-XXXXXXXXXXXXXXXX (Placeholder)' },
      { key: 'ga4_measurement_id', value: 'G-XXXXXXXXXX (Not Configured)' },
      { key: 'editorial_require_review', value: 'true' },
      { key: 'cmp_consent_required_regions', value: 'EEA,UK,CH' },
    ])
    .onConflictDoNothing();

  seededOnce = true;
}
