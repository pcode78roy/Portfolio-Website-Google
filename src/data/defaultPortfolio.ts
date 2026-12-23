import type { SiteData } from '../types/portfolio';

export const STORAGE_KEY = 'piyush_paikroy_finance_site_v3';

export const PROFILE_IMAGE = '';
export const MA_BOARDROOM_IMAGE =
  '/src/assets/images/finance_ma_advisory_1798006796069.jpg';
export const STRATEGY_RESEARCH_IMAGE =
  '/src/assets/images/finance_strategy_research_1798006800268.jpg';
export const INSIGHTS_COVER_IMAGE =
  '/src/assets/images/finance_insights_cover_1798006800323.jpg';

export const DEFAULT_SITE_DATA: SiteData = {
  name: 'Piyush Paikroy',
  roleLine: 'MBA Candidate (Finance), IIM Raipur · Ex-Business Analyst, Accordion',
  headline:
    'Analytical rigor across M&A, private equity, and corporate finance.',
  shortBio:
    'MBA (Finance) candidate at IIM Raipur (2025–27) with prior experience as a Business Analyst at Accordion (2024–25) and a BTech in Mechanical Engineering from NIT Rourkela (2020–24). Focused on turning complex financial statements, operating drivers, and deal structures into clear investment insights.',
  profileImageUrl: PROFILE_IMAGE,
  profileImageAlt: '',
  insightsCoverUrl: INSIGHTS_COVER_IMAGE,
  email: 'piyushpaikroy2002@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/piyush-paikroy-a3a5a4201/',
  location: 'India · Open to global opportunities',
  availability:
    'Open to conversations with investment banking recruiters, private equity teams, corporate development desks, and consulting practitioners.',
  disclaimer:
    'Disclaimer: Piyush Paikroy is not a SEBI-registered Investment Adviser or Research Analyst. All financial research, deal analyses, valuations, financial models, and articles published on this website (and linked Substack newsletter) are prepared strictly for educational and informational purposes. Nothing herein constitutes investment advice, a solicitation, or a recommendation to buy, sell, or hold any security.',
  aboutIntro:
    'I combine engineering-trained quantitative discipline with graduate finance training to unpack how businesses generate cash, allocate capital, and compound value across cycles.',
  education: [
    {
      id: 'edu-iim',
      degree: 'MBA — Finance',
      institution: 'Indian Institute of Management Raipur',
      period: '2025 — 2027 (Current)',
      highlight:
        'Pursuing coursework in Corporate Finance, Mergers & Acquisitions, Equity Valuation, Fixed Income, and Financial Statement Analysis.',
    },
    {
      id: 'edu-nit',
      degree: 'BTech — Mechanical Engineering',
      institution: 'National Institute of Technology Rourkela',
      period: '2020 — 2024',
      highlight:
        'Built strong foundations in quantitative reasoning, structured problem solving, statistical analysis, and engineering systems.',
    },
  ],
  experience: [
    {
      id: 'exp-accordion',
      period: '2024 — 2025 · 1 Year',
      role: 'Business Analyst',
      company: 'Accordion',
      location: 'Financial Consulting & Analytics',
      summary:
        'Partnered with finance leaders and private-equity-backed businesses on analytical problem solving, financial performance visibility, KPI frameworks, and decision-ready executive reporting.',
      highlights: [
        'Structured operating and financial datasets into clear board- and management-ready diagnostic analyses.',
        'Evaluated margin drivers, revenue cohorts, and working-capital dynamics to surface actionable strategic insights.',
        'Collaborated cross-functionally to standardize financial modelling workflows and recurring reporting cadences.',
      ],
    },
  ],
  interests: [
    {
      index: '01.',
      title: 'Investment Banking',
      description:
        'Sell-side and buy-side execution, pitchbooks, capital structure advisory, and transaction readiness.',
    },
    {
      index: '02.',
      title: 'Mergers & Acquisitions',
      description:
        'Strategic rationale, synergy sizing, accretion/dilution analysis, and post-merger integration economics.',
    },
    {
      index: '03.',
      title: 'Private Equity',
      description:
        'Investment memoranda, LBO underwriting, value-creation bridges, and operational due diligence.',
    },
    {
      index: '04.',
      title: 'Corporate Finance',
      description:
        'Capital allocation, dividend and buyback policy, WACC optimization, and balance-sheet resilience.',
    },
    {
      index: '05.',
      title: 'Financial Modelling & Valuation',
      description:
        'Integrated 3-statement models, DCF, trading & transaction comps, and scenario/sensitivity analysis.',
    },
    {
      index: '06.',
      title: 'Business Analysis & Strategy',
      description:
        'Unit economics, industry structure, competitive moats, and margin-expansion playbooks.',
    },
  ],
  projects: [
    {
      id: 'ma-specialty-chemicals',
      title: 'Specialty Chemicals Platform Acquisition',
      subtitle:
        'Buy-side M&A deal evaluation, synergy bridge, and EPS accretion / dilution framework',
      category: 'M&A Analysis',
      year: '2026',
      sector: 'Specialty Chemicals',
      methodology: 'Accretion/Dilution · Precedent Comps · Synergy DCF',
      imageUrl: MA_BOARDROOM_IMAGE,
      imageAlt:
        'Modern investment banking boardroom with deep navy leather chairs and brass desk lamps overlooking a city skyline.',
      featured: true,
      sampleLabel: 'Illustrative Case Study',
      summary:
        'A structured buy-side assessment of a mid-market specialty chemicals bolt-on acquisition, examining strategic fit, financing mix, and pro-forma leverage impact over a five-year horizon.',
      thesis:
        'Vertical integration into higher-margin downstream additives reduces raw-material cyclicality and unlocks cross-selling across existing export distributors while maintaining conservative net debt/EBITDA.',
      methodologyDetails:
        'Built an integrated pro-forma merger model testing 100% debt, 50/50 cash-and-equity, and earn-out structures across conservative, base, and upside synergy realization timelines.',
      keyMetrics: [
        { label: 'Illustrative EV / EBITDA', value: '11.4x' },
        { label: 'Run-rate Synergy %', value: '4.2%' },
        { label: 'Year 2 EPS Impact', value: '+3.8%' },
        { label: 'Pro-Forma Net Debt', value: '2.6x' },
      ],
      assumptionsTable: [
        {
          metric: 'Revenue Synergies (Phase-in)',
          base: '35% Y1 · 75% Y2',
          note: 'Cross-sell into key export accounts',
        },
        {
          metric: 'Procurement Savings',
          base: '240 bps',
          note: 'Consolidated solvent and feedstock sourcing',
        },
        {
          metric: 'Cost of Acquisition Debt',
          base: '8.75%',
          note: 'Assumed floating benchmark + credit spread',
        },
        {
          metric: 'Integration One-Time Cost',
          base: '1.2x Run-Rate',
          note: 'Plant harmonization and ERP consolidation',
        },
      ],
      takeaways: [
        'Accretion remains positive above a 65% synergy realization threshold under the 50/50 cash-equity funding case.',
        'Working-capital normalization releases liquidity equivalent to roughly 14% of purchase price within 18 months.',
        'Downside protection hinges on passing specialty feedstock volatility through indexed customer contracts.',
      ],
      documentUrl: '',
      modelUrl: '',
    },
    {
      id: 'pe-memo-industrial',
      title: 'B2B Industrial Services Buyout Memo',
      subtitle:
        'Private equity investment committee memo with LBO returns attribution and sensitivity matrix',
      category: 'PE Memo',
      year: '2026',
      sector: 'Industrial Services',
      methodology: 'LBO Model · Debt Sculpting · IRR Attribution',
      exhibitVariant: 'lbo-matrix',
      sampleLabel: 'Illustrative Case Study',
      summary:
        'An investment committee memorandum underwriting a control buyout of a recurring-revenue maintenance services platform, balancing operational expansion against disciplined entry pricing.',
      thesis:
        'High-retention annual maintenance contracts, fragmented regional competition, and asset-light cash conversion create an attractive foundation for both deleveraging and targeted bolt-on M&A.',
      methodologyDetails:
        'Constructed a 5-year sources-and-uses schedule, cash sweep waterfall, and 2D sensitivity matrix flexing entry and exit EV/EBITDA multiples alongside EBITDA margin expansion.',
      keyMetrics: [
        { label: 'Entry Multiple', value: '9.0x' },
        { label: 'Base Case Exit', value: '9.5x' },
        { label: 'Implied Gross IRR', value: '22.4%' },
        { label: 'Implied MOIC', value: '2.75x' },
      ],
      assumptionsTable: [
        {
          metric: 'Opening Leverage',
          base: '4.5x EBITDA',
          note: 'Senior term loan + revolving credit facility',
        },
        {
          metric: 'Annual Revenue CAGR',
          base: '11.5%',
          note: '8% organic contract wins + 3.5% pricing',
        },
        {
          metric: 'EBITDA Margin Expansion',
          base: '+280 bps',
          note: 'Technician utilization and route density',
        },
        {
          metric: 'Cash Conversion (FCF/EBITDA)',
          base: '74%',
          note: 'Low maintenance capex requirement',
        },
      ],
      takeaways: [
        'Over 58% of modeled equity value creation stems from earnings growth and deleveraging rather than multiple arbitrage.',
        'Holding exit multiple flat at 9.0x still delivers an illustrative ~20.8% gross IRR in the base operating case.',
        'Customer concentration and technician wage inflation represent the primary diligence watchpoints.',
      ],
      documentUrl: '',
      modelUrl: '',
    },
    {
      id: 'dcf-healthcare-valuation',
      title: 'Consumer Healthcare Valuation Study',
      subtitle:
        'Intrinsic DCF, trading multiples, and football-field valuation range synthesis',
      category: 'Valuation',
      year: '2025',
      sector: 'Healthcare & Diagnostics',
      methodology: 'DCF · Trading Comps · Football Field',
      exhibitVariant: 'football-field',
      sampleLabel: 'Illustrative Case Study',
      summary:
        'A triangulation of intrinsic value using a 10-year unlevered discounted cash flow model cross-checked against public peer EV/EBITDA and P/E trading bands and precedent transactions.',
      thesis:
        'Separating mature diagnostic centers from faster-scaling specialty clinics reveals a wide valuation dispersion driven by return on incremental invested capital (ROIC).',
      methodologyDetails:
        'Derived WACC using bottom-up peer betas, adjusted for lease liabilities under Ind AS 116 / IFRS 16, and compared Gordon Growth versus exit-multiple terminal value formulations.',
      keyMetrics: [
        { label: 'Estimated WACC', value: '11.2%' },
        { label: 'Terminal Growth', value: '5.0%' },
        { label: 'DCF Midpoint EV', value: '₹4,820 Cr' },
        { label: 'Peer Median EV/EBITDA', value: '16.5x' },
      ],
      assumptionsTable: [
        {
          metric: 'Explicit Forecast Period',
          base: '10 Years',
          note: 'Captures clinic ramp-up normalization',
        },
        {
          metric: 'Long-Term ROIC',
          base: '18.5%',
          note: 'Converges toward industry steady state',
        },
        {
          metric: 'Capex (% of Revenue)',
          base: '6.0% → 3.5%',
          note: 'Moderates as center network matures',
        },
        {
          metric: 'Exit EV / EBITDA (Terminal)',
          base: '14.0x',
          note: 'Conservative discount to current peer median',
        },
      ],
      takeaways: [
        'Each 50 bps shift in WACC moves implied enterprise value by roughly ±7.8%.',
        'Current trading multiples imply substantial multi-year margin expansion beyond historical averages.',
        'Cross-checking both terminal value methods prevented over-reliance on aggressive perpetuity assumptions.',
      ],
      documentUrl: '',
      modelUrl: '',
    },
    {
      id: 'three-statement-logistics',
      title: 'Integrated 3-Statement Logistics Model',
      subtitle:
        'Dynamic operating model, working capital schedule, and EBITDA margin bridge',
      category: 'Financial Modelling',
      year: '2025',
      sector: 'Logistics & Supply Chain',
      methodology: '3-Statement · Scenario Switch · Bridge',
      exhibitVariant: 'margin-bridge',
      sampleLabel: 'Illustrative Case Study',
      summary:
        'A fully linked, audit-checked 3-statement financial model featuring toggleable macro scenarios, automated debt schedules, and executive margin-bridge variance outputs.',
      thesis:
        'Fleet utilization and fuel pass-through timing drive disproportionate swings in quarterly free cash flow, making working-capital discipline as vital as top-line freight volume.',
      methodologyDetails:
        'Separated historical inputs, driver assumptions, core financial statements, and supporting schedules (PP&E, debt, tax, working capital) with automated balance-sheet integrity checks.',
      keyMetrics: [
        { label: 'Scenario Toggles', value: '3 Cases' },
        { label: 'EBITDA Margin Shift', value: '+230 bps' },
        { label: 'DSO Reduction', value: '-9 Days' },
        { label: 'Balance Check', value: '₹0.00' },
      ],
      assumptionsTable: [
        {
          metric: 'Fleet Load Factor',
          base: '81% → 86%',
          note: 'Route optimization across trunk corridors',
        },
        {
          metric: 'Fuel Cost Pass-Through',
          base: '30-Day Lag',
          note: 'Indexed to contracted enterprise clients',
        },
        {
          metric: 'Receivable Days (DSO)',
          base: '58 → 49 Days',
          note: 'Tightened invoicing and milestone collections',
        },
        {
          metric: 'Depreciation Method',
          base: 'Straight-Line',
          note: 'Linked directly to cohort capex schedule',
        },
      ],
      takeaways: [
        'Clean input-calculation-output separation cuts scenario turnaround time from hours to seconds.',
        'Improving receivable days by 9 days funds a meaningful share of annual fleet maintenance capex.',
        'Variance bridges clarify price vs. volume vs. mix effects for executive review meetings.',
      ],
      documentUrl: '',
      modelUrl: '',
    },
    {
      id: 'capital-goods-strategy',
      title: 'Capital Goods Margin & Working Capital Review',
      subtitle:
        'Business diagnostics across segment profitability, order-book quality, and cash conversion',
      category: 'Business Analysis',
      year: '2025',
      sector: 'Capital Goods',
      methodology: 'DuPont Analysis · Cohort Mix · Strategy',
      imageUrl: STRATEGY_RESEARCH_IMAGE,
      imageAlt:
        'Executive research desk with deep navy cloth-bound annual reports, reading glasses on open ledger paper, and brass desk lamp.',
      sampleLabel: 'Illustrative Case Study',
      summary:
        'A diagnostic assessment decomposing return on equity, project bid margins, and inventory turnover across domestic and export business segments.',
      thesis:
        'Shifting order-book mix toward aftermarket spares and shorter-cycle engineered products elevates both gross margin stability and cash conversion efficiency.',
      methodologyDetails:
        'Applied 5-factor DuPont decomposition, peer working-capital benchmarking, and contribution-margin analysis across product lines using publicly reported disclosures.',
      keyMetrics: [
        { label: 'Aftermarket Share', value: '28%' },
        { label: 'Cash Cycle Target', value: '-18 Days' },
        { label: 'Gross Margin Lift', value: '+310 bps' },
        { label: 'ROCE Potential', value: '21.0%' },
      ],
      assumptionsTable: [
        {
          metric: 'Spares vs. OEM Margin Gap',
          base: '+1,400 bps',
          note: 'Recurring high-switching-cost service base',
        },
        {
          metric: 'Inventory Turnover',
          base: '3.6x → 4.4x',
          note: 'SKU rationalization on slow-moving parts',
        },
        {
          metric: 'Customer Advance Terms',
          base: '15% → 20%',
          note: 'Rebalanced milestone billing on custom builds',
        },
        {
          metric: 'Warranty Reserve Ratio',
          base: '1.8%',
          note: 'Historical 5-year claim normalization',
        },
      ],
      takeaways: [
        'Reported headline growth masks substantial margin divergence between turnkey projects and spares.',
        'Milestone billing redesign lowers peak working-capital intensity without hurting win rates.',
        'Clear segment KPIs help management prioritize capital toward the highest incremental return units.',
      ],
      documentUrl: '',
      modelUrl: '',
    },
  ],
  insights: [
    {
      id: 'reading-working-capital',
      title: 'What Working Capital Tells You Before Margins Do',
      topic: 'Business Analysis',
      date: 'Nov 2026',
      readTime: '5 min read',
      excerpt:
        'Why rising receivable days and creeping inventory balances often reveal competitive pressure quarters before EBITDA declines.',
      body: [
        'Most first-pass financial reviews anchor heavily on top-line growth and EBITDA margins. Yet both figures can remain superficially resilient while underlying cash generation quietly softens.',
        'Tracking the cash conversion cycle—particularly receivable days relative to peer medians and finished-goods inventory relative to backlog—offers an earlier signal of pricing fatigue, channel stuffing, or delayed customer acceptance.',
        'In private equity and corporate finance diligence, reconciling adjusted EBITDA to operating cash flow over a full five-year window consistently surfaces the sharpest questions for management.',
        'Strong operators rarely view working capital as a back-office accounting metric. They treat every day freed from the cash cycle as zero-cost capital ready to fund growth or debt reduction.',
      ],
      substackUrl: 'https://piyushpaikroy.substack.com/',
    },
    {
      id: 'anatomy-of-ma-synergies',
      title: 'Separating Hard Cost Synergies From Optimistic Deal Math',
      topic: 'M&A Breakdowns',
      date: 'Sep 2026',
      readTime: '6 min read',
      excerpt:
        'A practical checklist for scrutinizing synergy bridges, integration costs, and time-to-realization in M&A accretion models.',
      body: [
        'In almost every announced acquisition deck, strategic synergies comfortably bridge the gap between a target’s standalone valuation and the control premium paid. The real analytical work starts with distinguishing bankable savings from aspirational revenue claims.',
        'Procurement consolidation, redundant corporate overhead, and lease rationalization tend to carry clearer execution paths—provided one-time severance and system-migration expenses are modeled honestly.',
        'Revenue synergies deserve deeper skepticism. Cross-selling timelines almost always take longer than slide decks assume, and customer churn during integration frequently offsets early wins.',
        'A disciplined acquirer stress-tests whether the deal clears its hurdle rate on hard, defensible cost synergies alone, treating upside cross-sell as a bonus rather than a prerequisite.',
      ],
      substackUrl: 'https://piyushpaikroy.substack.com/',
    },
    {
      id: 'terminal-value-discipline',
      title: 'Why Terminal Value Deserves Half Your Valuation Effort',
      topic: 'Corporate Finance',
      date: 'Jul 2026',
      readTime: '4 min read',
      excerpt:
        'In a standard 5-to-10-year DCF, 60–75% of enterprise value sits in the terminal period. How to keep perpetuity assumptions grounded.',
      body: [
        'Analysts often spend days refining year-two quarterly SG&A percentages while entering a terminal growth rate and exit multiple in less than thirty seconds.',
        'A useful sanity check is to tie long-run reinvestment directly to growth and expected return on invested capital using the relationship g = Reinvestment Rate × ROIC. A company cannot compound indefinitely without capital supporting that growth.',
        'Running Gordon Growth alongside an exit EV/EBITDA multiple cross-check quickly highlights when implied perpetuity assumptions quietly exceed sustainable long-run GDP or sector returns.',
        'Precision in early forecast years never rescues an unexamined assumption at year ten.',
      ],
      substackUrl: 'https://piyushpaikroy.substack.com/',
    },
    {
      id: 'pe-value-creation-mix',
      title: 'Earnings Growth vs. Multiple Expansion in Modern Buyouts',
      topic: 'Investment Research',
      date: 'May 2026',
      readTime: '5 min read',
      excerpt:
        'With higher base rates limiting cheap leverage and easy re-rating, underwriting increasingly hinges on real operational progress.',
      body: [
        'During an extended era of near-zero rates, leveraged buyouts benefited simultaneously from declining financing costs and steady expansion in exit valuation multiples.',
        'When financing costs normalize, equity returns rely far more heavily on tangible EBITDA growth, disciplined pricing, commercial execution, and sustained free cash flow conversion.',
        'Good investment memoranda decompose projected MOIC explicitly into debt paydown, EBITDA growth, and multiple movement so the committee can debate exactly where conviction must live.',
      ],
      substackUrl: 'https://piyushpaikroy.substack.com/',
    },
  ],
  substack: {
    publicationName: 'Capital & Clarity Notes',
    handle: 'piyushpaikroy.substack.com',
    url: 'https://piyushpaikroy.substack.com/',
    tagline:
      'Periodic notes on M&A deal structures, business fundamentals, valuation frameworks, and corporate finance.',
  },
};
