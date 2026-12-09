export type AuditStatus = 'CRITICAL' | 'GAP' | 'STRENGTH' | 'STALE';
export type ScenarioKey = 'conservative' | 'base' | 'optimistic';

export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  sectionGroup: 'Proposal' | 'Research';
  badge?: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'overview', number: '00', title: 'Overview', shortTitle: 'Overview', sectionGroup: 'Proposal' },
  { id: 'status', number: '01', title: 'Current status & audit', shortTitle: 'Current status', sectionGroup: 'Proposal' },
  { id: 'competition', number: '02', title: 'Limcee vs Celin & conflicts', shortTitle: 'Competition', sectionGroup: 'Proposal' },
  { id: 'proof', number: '03', title: 'Search shift & proof', shortTitle: 'Proof & shift', sectionGroup: 'Proposal' },
  { id: 'marketplaces', number: '04', title: 'Variants & 16+ marketplaces', shortTitle: 'Marketplaces', sectionGroup: 'Proposal' },
  { id: 'aeo', number: '05', title: 'AEO playbook & PAA', shortTitle: 'AEO playbook', sectionGroup: 'Proposal' },
  { id: 'geo', number: '06', title: 'GEO playbook & AI engines', shortTitle: 'GEO playbook', sectionGroup: 'Proposal' },
  { id: 'content', number: '07', title: 'Keywords, intents & blogs', shortTitle: 'Content & keywords', sectionGroup: 'Proposal' },
  { id: 'spreadsheet', number: '08', title: 'Off-page & 54-task sheet', shortTitle: '54-task ledger', sectionGroup: 'Proposal', badge: '54' },
  { id: 'month1', number: '09', title: 'Month 1 execution plan', shortTitle: 'Month 1 plan', sectionGroup: 'Proposal' },
  { id: 'roadmap', number: '10', title: '6-month projections & plan', shortTitle: 'Projections', sectionGroup: 'Proposal' },
  { id: 'governance', number: '11', title: 'KPIs, compliance & scope', shortTitle: 'KPIs & scope', sectionGroup: 'Proposal' },
  { id: 'evidence', number: 'R1', title: 'Evidence & URL ledger', shortTitle: 'Evidence ledger', sectionGroup: 'Research', badge: '20' },
];

export interface MarketShiftStat {
  id: string;
  metric: string;
  label: string;
  context: string;
  source: string;
}

export interface CaseStudyBrand {
  id: 'electra' | 'fruition' | 'portfolio';
  brandName: string;
  category: string;
  locationOrDomain: string;
  headlineStat: string;
  headlineSummary: string;
  kpis: { value: string; label: string; detail: string }[];
  chartTitle: string;
  chartUnit: string;
  bars: { label: string; sublabel: string; value: number; highlight?: boolean }[];
  tableRows: { metric: string; baseline: string; mid: string; latest: string }[];
  footnote: string;
}

export interface LimceeVariant {
  id: string;
  name: string;
  strength: string;
  format: string;
  packSize: string;
  mrp: string;
  claims: string;
  abbottOwnedStatus: string;
  retailerCoverage: string;
  priorityAction: string;
}

export interface KeywordRow {
  keyword: string;
  volume: string;
  volumeNumeric: number;
  kd: number | string;
  source: 'Semrush' | 'MerchantWords' | 'Month 1 Focus';
  intent: string;
  recommendedRole: string;
  targetPage: string;
}

export interface RetailerListing {
  position?: number;
  platform: string;
  pageType: string;
  price: string;
  rating: string;
  status: AuditStatus;
  findings: string;
  discrepancyOrGap: string;
  plannedAction: string;
  url?: string;
}

export interface AeoQuestionRow {
  question: string;
  volume: string;
  kd?: string;
  abbott: boolean;
  tata1mg: boolean;
  apollo: boolean;
  pharmeasy: boolean;
  netmeds: boolean;
  practo: boolean;
  metropolis: boolean;
  executionNote: string;
  importantControl: string;
}

export interface FactConflict {
  id: string;
  area: string;
  platformsInvolved: string;
  conflictingDetails: string;
  approvedTruth: string;
  geoRisk: string;
}

export interface IntentGroup {
  group: string;
  exampleQueries: string[];
  complianceGuardrail: string;
}

export interface TargetBlogTopic {
  title: string;
  primaryKeywords: string;
  executionNotes: string;
  targetMonth: string;
}

export interface OffPageChannel {
  sno: number;
  activityType: string;
  platform: string;
  category: 'Bookmarking' | 'Publishing' | 'Outreach' | 'Directory' | 'Community' | 'Social';
  targetUrls: string;
  keywords: string;
  monthlyCadence: string;
  governanceNote: string;
}

export interface SpreadsheetTaskRow {
  sno: number;
  activityAsset: string;
  targetUrlPlatform: string;
  keywordCluster: string;
  executionDeliverable: string;
  kpiMeasurement: string;
  sourceNotes: string;
  phaseGroup: 'URL Inventory (1–16)' | 'Keyword & Variant Clusters (17–31)' | 'Off-Page Workstreams (32–46)' | 'AI Prompt & KPI Benchmarks (47–54)';
}

export interface MonthlyDeliverableVolume {
  workstream: string;
  monthlyQuantity: string;
  deliverable: string;
}

export interface ProjectionMetricData {
  key: 'seo' | 'aeo' | 'geo';
  title: string;
  subtitle: string;
  denominatorLabel: string;
  totalTracked: number;
  now: number;
  month3: Record<ScenarioKey, number>;
  month6: Record<ScenarioKey, number>;
}

export const ZAPACK_ASSETS = {
  logoPath: '/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png',
  agencyName: 'Zapack',
  preparedFor: 'Limcee Brand Team · Abbott India',
  dateLabel: 'Nov – Dec 2026',
};

export const EXECUTIVE_STRIP_METRICS = [
  {
    value: '905',
    label: 'Keyword Ideas',
    sublabel: '578.6K combined Semrush search volume',
    tone: 'neutral' as const,
  },
  {
    value: '102',
    label: 'Question Keywords',
    sublabel: '7.2K monthly query demand for AEO',
    tone: 'neutral' as const,
  },
  {
    value: 'noindex',
    label: 'Critical Brand Blocker',
    sublabel: 'Robots tag blocking Abbott Limcee page',
    tone: 'critical' as const,
  },
  {
    value: '75x',
    label: 'Rating Lead vs Celin',
    sublabel: '18,803 ratings (4.5★) vs 248 (4.4★)',
    tone: 'positive' as const,
  },
];

export const SEMRUSH_SNAPSHOT_METRICS = [
  { metric: 'Primary Search Volume', value: '40.5K (49.5K global)', reading: 'Different location panels use different scopes' },
  { metric: 'Combined Keyword Universe', value: '905 ideas · 578.6K', reading: 'Tool-estimated aggregate; not guaranteed traffic' },
  { metric: 'Question Keyword Cluster', value: '102 ideas · 7.2K', reading: 'Direct AEO / People Also Ask & FAQ opportunity' },
  { metric: 'SEO Difficulty', value: '53 / Medium (20–30 examples)', reading: 'Competitive head terms; attainable question terms' },
  { metric: 'CPC & SERP Features', value: '₹27.95 / High · 9 features', reading: 'Strong commercial intent & rich result presence' },
  { metric: 'Top Result Benchmark', value: '1mg · 12.8K est. visits', reading: '4 backlinks · Authority Score 52 (avg top-10: 4 links, AS 52)' },
];

export const MARKET_SHIFT_STATS: MarketShiftStat[] = [
  {
    id: 'zero-click',
    metric: '68%',
    label: 'Zero-click Google searches',
    context: 'Jan–Apr 2026 US searches ending without a click, up from 60% in 2024.',
    source: 'SparkToro / Similarweb via Search Engine Land',
  },
  {
    id: 'health-aio',
    metric: '60.7%',
    label: 'Health queries trigger AI Overview',
    context: 'Highest share of any category across 8M queries in 38 countries (Home & Garden next at 50.4%).',
    source: 'NP Digital via SEOProfy',
  },
  {
    id: 'ctr-drop',
    metric: '~60%',
    label: 'CTR drop with AI Overview',
    context: 'Click share drops from 15% without an AI summary to 8% when an AI summary appears (Pew, 2025).',
    source: 'Pew Research Center / NP Digital',
  },
  {
    id: 'conductor-pharma',
    metric: '48.7%',
    label: 'Page-1 health AI Overviews',
    context: 'Conductor Apr 2026 benchmark; AI referrals are 0.64% of traffic—payoff is answer accuracy & share of voice.',
    source: 'Conductor Healthcare AEO/GEO Benchmarks',
  },
];

export const OTTERLY_EMARKETER_RESEARCH = [
  {
    source: 'komm.passion via OtterlyAI',
    finding: 'Across top 50 AI-cited pharma sources: commercial & pharmacy 31%, patient portals 27%, regulators & associations 22%. Plain-language, FAQ-structured, frequently updated HTML pages were cited far more than paywalled, PDF-heavy or JS-only pages.',
    caveat: 'German-speaking markets; correlational benchmark.',
  },
  {
    source: 'EMARKETER / 5W Analysis (Jun 2026)',
    finding: 'Brand prominence, advertising exposure, and consumer adoption drive which pharma brands AI models cite. A Jan 2026 survey found 4 in 10 consumers use AI tools to research prescription and OTC drugs.',
    caveat: 'Prescription-brand focus; applied to OTC Limcee by analogy.',
  },
];

export const ANSWER_ENGINE_FRAMEWORK = [
  {
    step: '01',
    discipline: 'SEO',
    title: 'Foundation',
    description: 'Remove noindex blockers, submit XML sitemap, deploy Product & FAQ schema, and verify bot crawl rules.',
  },
  {
    step: '02',
    discipline: 'SEO + E-E-A-T',
    title: 'Authority',
    description: 'Medically reviewed, claims-locked content with named reviewers, review dates, and Abbott PI citations.',
  },
  {
    step: '03',
    discipline: 'AEO',
    title: 'Answers',
    description: 'Question-led H2s and answer-first opening blocks engineered for Featured Snippets, PAA, and AI Overviews.',
  },
  {
    step: '04',
    discipline: 'GEO',
    title: 'Presence',
    description: 'Synchronize composition, storage & manufacturer facts across pharmacies and track 40 prompts across 4 AI engines.',
  },
];

export const CASE_STUDY_BRANDS: CaseStudyBrand[] = [
  {
    id: 'electra',
    brandName: 'Electra Koko Tawa',
    category: 'Industrial Welding B2B',
    locationOrDomain: 'electrawelding.com · Google Search Console & GA4',
    headlineStat: '+102% Organic Clicks',
    headlineSummary:
      'Consistent technical hygiene, query alignment, and comparison-first reporting doubled organic clicks in 90 days while holding average rank at 5.1–5.3.',
    kpis: [
      { value: '+102%', label: 'Organic Clicks', detail: '308 baseline to 621 in Apr–May' },
      { value: '+80%', label: 'Search Impressions', detail: '5.17K baseline to 9.28K' },
      { value: '+200%', label: 'Brand-Query Clicks', detail: '27 to 81 clicks per month' },
      { value: '84%', label: 'Organic Lead Share', detail: '31 of 37 form submissions (5–20 Mar)' },
    ],
    chartTitle: 'Monthly Organic Clicks Progression',
    chartUnit: 'clicks',
    bars: [
      { label: 'Baseline', sublabel: '30 days pre-Mar', value: 308 },
      { label: 'Mar–Apr', sublabel: '5 Mar–5 Apr', value: 583 },
      { label: 'Apr–May', sublabel: '5 Apr–5 May', value: 621, highlight: true },
    ],
    tableRows: [
      { metric: 'Impressions', baseline: '5.17K', mid: '8.91K', latest: '9.28K' },
      { metric: 'Click-Through Rate', baseline: '6.0%', mid: '6.5%', latest: '6.7%' },
      { metric: 'Average Position', baseline: '5.3', mid: '5.1', latest: '5.3' },
      { metric: 'Homepage Clicks', baseline: '258', mid: '—', latest: '481 (+86%)' },
      { metric: 'GA4 Users', baseline: '294', mid: '741 peak', latest: '482 (+64%)' },
      { metric: 'Form Submissions', baseline: '18', mid: '58 peak', latest: '27 (+50%)' },
    ],
    footnote: 'Source: Google Search Console & GA4, electrawelding.com (2026). Windows are 30-day comparisons.',
  },
  {
    id: 'fruition',
    brandName: 'Fruition',
    category: 'Local Retail · Furniture Store',
    locationOrDomain: 'Jhansi, UP · Google Business Profile & Local Ranks',
    headlineStat: '+160.8% Profile Views',
    headlineSummary:
      'Local entity hygiene and category optimization lifted Business Profile discovery by 160.8% YoY and moved core commercial keywords onto Google Page 1.',
    kpis: [
      { value: '253', label: 'Profile Views (May)', detail: '+160.8% vs May 2025' },
      { value: '+3.7', label: 'Avg Rank Gain', detail: 'Across three core local terms' },
      { value: '54', label: 'Profile Interactions', detail: '+22.7% period-over-period' },
      { value: '71%', label: 'Mobile Discovery', detail: '43% Mobile Search · 28% Maps' },
    ],
    chartTitle: 'Local Ranking Improvement (Lower Position = Better)',
    chartUnit: 'rank gain',
    bars: [
      { label: 'Shop in Jhansi UP', sublabel: '12th → 7th', value: 5, highlight: true },
      { label: 'Dealers in Jhansi', sublabel: '13th → 10th', value: 3 },
      { label: 'Buy Furniture Jhansi', sublabel: '14th → 11th', value: 3 },
    ],
    tableRows: [
      { metric: 'furniture shop in Jhansi UP', baseline: '12th', mid: 'In Progress', latest: '7th (+5)' },
      { metric: 'furniture dealers in Jhansi', baseline: '13th', mid: 'In Progress', latest: '10th (+3)' },
      { metric: 'buy furniture in Jhansi', baseline: '14th', mid: 'In Progress', latest: '11th (+3)' },
      { metric: 'Direction Requests', baseline: '42', mid: '—', latest: '51 (+21.4%)' },
    ],
    footnote: 'Source: Google Business Profile reports, 1–15 May (before) vs 1–31 May 2026 (after).',
  },
  {
    id: 'portfolio',
    brandName: 'Marmm & Wider Portfolio',
    category: 'Cosmetics E-Commerce & Multi-Account Benchmarks',
    locationOrDomain: 'Anonymised Portfolio · Search Console, GBP & Merchant Center',
    headlineStat: '251.86K Feed Impressions',
    headlineSummary:
      'Standardized weekly indexing requests (Marmm), robots.txt recrawl control, and Merchant Center feed optimization across e-commerce and B2C accounts.',
    kpis: [
      { value: '24.27K', label: 'Account A Clicks (12m)', detail: '963K organic impressions' },
      { value: '10.6K', label: 'Account C Clicks (3m)', detail: '5.9% CTR · avg position 6.6' },
      { value: '31,669', label: 'Single GBP Views', detail: 'Another account grew +83.1% YoY' },
      { value: '251.86K', label: 'Merchant Center Impr.', detail: '+10.9% monthly impression lift' },
    ],
    chartTitle: 'Anonymised Portfolio Organic Clicks',
    chartUnit: 'clicks',
    bars: [
      { label: 'Account A (12m)', sublabel: '963K impr.', value: 24270, highlight: true },
      { label: 'Account C (3m)', sublabel: '5.9% CTR', value: 10600 },
      { label: 'Account B (6m)', sublabel: '399K impr.', value: 4680 },
      { label: 'Account D (3m)', sublabel: '161K impr.', value: 3900 },
    ],
    tableRows: [
      { metric: 'Marmm (Cosmetics E-comm)', baseline: 'Weekly Indexing', mid: 'Robots Recrawl', latest: 'Faster Crawl Cadence' },
      { metric: 'Account A (12 Months)', baseline: '963K Impr.', mid: '—', latest: '24.27K Clicks' },
      { metric: 'Account B (6 Months)', baseline: '399K Impr.', mid: '—', latest: '4.68K Clicks' },
      { metric: 'Account C (3 Months)', baseline: 'Pos 6.6 Avg', mid: '5.9% CTR', latest: '10.6K Clicks' },
      { metric: 'Mobile GBP Share (4 accounts)', baseline: '—', mid: '—', latest: '69–82% Mobile Search' },
    ],
    footnote: 'Source: Client Search Console, Business Profile & Merchant Center reports (Dec 2025 – May 2026).',
  },
];

export const LIMCEE_VARIANTS: LimceeVariant[] = [
  {
    id: 'limcee-500',
    name: 'Limcee 500 mg',
    strength: '100 mg Ascorbic Acid + 400 mg Sodium Ascorbate',
    format: 'Tangy Orange Chewable Tablet',
    packSize: 'Strip of 15 tablets',
    mrp: '₹24.84 (retail ₹20.37–₹24.86)',
    claims: 'Antioxidant protection, immunity support, collagen formation (adults & children >12; 1 tab/day or physician directed)',
    abbottOwnedStatus: 'Only variant shown on Abbott page, but blocked by noindex tag and missing strength/pack copy.',
    retailerCoverage: '1mg (18,803 ratings), PharmEasy, Apollo, Netmeds, Truemeds, BigBasket, Flipkart, Amazon',
    priorityAction: 'Publish MLR-approved Master Fact Sheet (700–900 words) and correct conflicting sodium ascorbate/storage facts.',
  },
  {
    id: 'limcee-zinc',
    name: 'Limcee Zinc',
    strength: 'Vitamin C 500 mg + Zinc 5 mg',
    format: 'Orange Chewable Tablet',
    packSize: '10s / 15s strips across pharmacies',
    mrp: 'Varies by retailer strip',
    claims: 'Vitamin C + Zinc supplementation (must remain strictly distinct from standard Limcee 500 mg)',
    abbottOwnedStatus: 'Missing from Abbott Limcee brand page.',
    retailerCoverage: 'Tata 1mg, Apollo Pharmacy, Medkart, RetailerShakti, Chemist180, Pharmalist',
    priorityAction: 'Create dedicated variant section/URL and separate entity cluster so AI engines do not conflate with plain Limcee 500.',
  },
  {
    id: 'limcee-active',
    name: 'Limcee Active',
    strength: 'Multivitamin formulation',
    format: 'Tablet (strip of 15)',
    packSize: '15 tablets',
    mrp: 'Varies by platform',
    claims: 'Multivitamin supplementation — avoid mixing Active claims with standard Vitamin C tablets',
    abbottOwnedStatus: 'Missing from Abbott Limcee brand page.',
    retailerCoverage: 'Tata 1mg brand hub, PharmEasy (lists Abbott Healthcare Pvt Ltd), Chemist180, Pharmalist',
    priorityAction: 'Verify exact label composition and maintain separate variant-specific citations.',
  },
  {
    id: 'limcee-gummies',
    name: 'Limcee Gummies',
    strength: 'Verified against active SKU status',
    format: 'Gluten-free Orange Gummies',
    packSize: 'Retail jar/pack',
    mrp: 'Retailer dependent',
    claims: 'Only promote active, stock-confirmed SKUs after checking current approved Abbott label',
    abbottOwnedStatus: 'Missing from Abbott Limcee brand page.',
    retailerCoverage: 'Listed on Tata 1mg brand page & Pharmalist directory',
    priorityAction: 'Confirm active SKU status first; add dedicated hub section only if confirmed active.',
  },
  {
    id: 'limcee-plus',
    name: 'Limcee Plus & Combos',
    strength: 'Variant & combo packs (Becosules Z / Supradyn)',
    format: 'Chewable / Combo SKUs',
    packSize: 'Retailer bundles',
    mrp: 'Retailer dependent',
    claims: 'Verified composition comparison; Netmeds currently compares Limcee against Celin & Limcee Plus',
    abbottOwnedStatus: 'Shown on Abbott products index (abbott.in/products/l.html) alongside Chewable Tablets.',
    retailerCoverage: 'Netmeds comparison references, Tata 1mg combo listings',
    priorityAction: 'Standardize official Abbott entity & variant nomenclature across pharmacy feeds.',
  },
];

export const ABBOTT_DIAGNOSTIC_AREAS: {
  area: string;
  finding: string;
  status: AuditStatus;
  impact: string;
}[] = [
  {
    area: 'Indexability',
    finding: 'Abbott page (in.medicines.abbott/?p=161365) carries meta robots "noindex, follow" while robots.txt and sitemap are open.',
    status: 'CRITICAL',
    impact: 'Prevents Google indexing and causes AI engines that rely on search indexes to ignore Abbott’s official page.',
  },
  {
    area: 'Content Depth',
    finding: 'Abbott page is ~500–600 words with 5 FAQs vs Tata 1mg’s 16 structured sections and Metropolis’s 1,700-word article.',
    status: 'GAP',
    impact: 'Insufficient topical depth to compete for informational queries ("Limcee uses", "side effects").',
  },
  {
    area: 'Page Structure & Schema',
    finding: 'Brand-led heading ("CEE THE DIFFERENCE") instead of query-led H2s; FAQs are bold text with no Product or FAQ schema.',
    status: 'GAP',
    impact: 'Search engines and LLMs cannot cleanly extract direct question-and-answer pairs.',
  },
  {
    area: 'Product Variant Coverage',
    finding: 'Only Tangy Orange chewable shown; strength, pack size, Zinc, Active, Gummies, and Plus are omitted.',
    status: 'GAP',
    impact: 'Loses variant discovery searches and forces users to third-party directories.',
  },
  {
    area: 'Conversion Path',
    finding: 'Two Buy Now buttons route solely to Amazon India; "available at pharmacies near you" has no link.',
    status: 'GAP',
    impact: 'Misses high-intent buyers preferring 1mg, PharmEasy, Apollo, Blinkit, or Zepto.',
  },
  {
    area: 'Data Consistency (GEO)',
    finding: 'Retailers conflict on liquid vs chewable wording, 25°C vs 30°C storage, 400mg vs 450mg sodium ascorbate, and legal entity name.',
    status: 'GAP',
    impact: 'AI assistants synthesize conflicting facts into inaccurate answers.',
  },
  {
    area: 'Third-Party Reach',
    finding: '10+ major pharmacy and health domains rank Page 1 on "Uses, Side Effects, Price" templates.',
    status: 'STRENGTH',
    impact: 'Strong distribution foundation once corrected via a single Master Fact Sheet.',
  },
  {
    area: 'Social Proof',
    finding: '18,803 ratings at 4.5★ on Tata 1mg (3,614 reviews) vs Celin’s 248 ratings at 4.4★.',
    status: 'STRENGTH',
    impact: '75x review dominance reinforces consumer and LLM brand prominence.',
  },
];

export const COMPETITOR_COMPARISON = {
  limcee: {
    brand: 'Limcee (Abbott India)',
    ratings1mg: 18803,
    stars1mg: 4.5,
    reviews1mg: 3614,
    priceRange: '₹20.37 – ₹24.86 (MRP ₹24.84 / 15 tabs)',
    variantsCount: '5 Variants (500mg, Zinc, Active, Gummies, Plus)',
    ownedSiteBlocker: 'noindex, follow on Abbott brand page (fixable in Month 1)',
    searchDemand: '135K "limcee tablet" · 578.6K across 905 keywords',
  },
  celin: {
    brand: 'Celin 500 (Benchmark Competitor)',
    ratings1mg: 248,
    stars1mg: 4.4,
    reviews1mg: 0,
    priceRange: 'Comparable OTC Vitamin C 500 mg segment',
    variantsCount: 'Standard Chewable 500 mg focus',
    ownedSiteBlocker: 'Referenced in Netmeds comparison & PAA queries',
    searchDemand: 'High-intent comparison cluster: "Limcee vs Celin 500"',
  },
};

export const RETAILER_LISTINGS: RetailerListing[] = [
  {
    position: 1,
    platform: 'Tata 1mg',
    pageType: 'Retailer / Product',
    price: '₹24.30 (MRP ₹24.84)',
    rating: '4.5★ · 18,803 ratings',
    status: 'STRENGTH',
    findings: 'Deepest listing (16 sections: uses, dosage, FAQs, side effects, references, named reviewer); 12.8K est. visits, Authority 52.',
    discrepancyOrGap: 'Confirm Zinc/Gummies/Active variant composition alignment with latest PI.',
    plannedAction: 'Audit brand hub & Zinc SKU; verify schema, images & internal links.',
    url: 'https://www.1mg.com/otc/limcee-tablet-otc173959',
  },
  {
    position: 2,
    platform: 'PharmEasy',
    pageType: 'Retailer / Product',
    price: '₹20.37 (18% off)',
    rating: '4.5★ · 405 ratings',
    status: 'GAP',
    findings: 'Long FAQ set (skin, pregnancy, diabetics, children) with named medical writer & reviewer.',
    discrepancyOrGap: 'Lists manufacturer as "Abbott Healthcare Pvt Ltd" vs "Abbott India Ltd" on other pages.',
    plannedAction: 'Submit evidence-backed manufacturer entity correction & audit Active SKU page.',
    url: 'https://pharmeasy.in/health-care/products/limcee-500mg-orange-flavour-chewable-tablets-15-s-176340',
  },
  {
    position: 3,
    platform: 'Niva Bupa',
    pageType: 'Healthcare Article',
    price: 'Editorial',
    rating: '—',
    status: 'STRENGTH',
    findings: 'Ranks #3 organically for Limcee uses & benefits, proving health editorial pages rank well.',
    discrepancyOrGap: 'Third-party controlled editorial copy.',
    plannedAction: 'Ensure cited product facts mirror approved Abbott PI.',
    url: 'https://www.nivabupa.com/health-wellness-articles/limcee-tablet-uses-benefits.html',
  },
  {
    position: 4,
    platform: 'NAFDAC Greenbook',
    pageType: 'Regulatory SmPC PDF',
    price: 'Regulatory',
    rating: '—',
    status: 'STRENGTH',
    findings: 'Official SmPC PDF document ranking #4 in SERP snapshot.',
    discrepancyOrGap: 'PDF format less optimal for AI extraction than structured HTML FAQs.',
    plannedAction: 'Use as regulatory benchmark reference alongside Abbott India PI PDF.',
  },
  {
    position: 5,
    platform: 'Truemeds',
    pageType: 'Retailer / Product',
    price: '₹21.11 (15% off)',
    rating: '—',
    status: 'CRITICAL',
    findings: 'Five FAQs and review credits; ranks #5 for Limcee orange chewable.',
    discrepancyOrGap: 'Storage conflict (below 30°C vs below 25°C) AND lists 100 mg ascorbic acid + 450 mg sodium ascorbate.',
    plannedAction: 'Send Master Fact Sheet correction request for exact storage & 400 mg sodium ascorbate.',
    url: 'https://www.truemeds.in/otc/limcee-chew-orange-500-mg-tablet-15-tm-tacr1-021892',
  },
  {
    position: 6,
    platform: 'BigBasket',
    pageType: 'Retail / Brand Listing',
    price: '₹24.86',
    rating: '—',
    status: 'GAP',
    findings: 'Ranks #6 on quick-commerce / grocery intent.',
    discrepancyOrGap: 'Title and price only — completely missing description, ingredients, and usage text.',
    plannedAction: 'Provide enriched approved description, attributes & pack imagery.',
    url: 'https://www.bigbasket.com/pb/limcee/',
  },
  {
    position: 7,
    platform: 'Clinikally',
    pageType: 'Retailer / Product',
    price: 'Retail',
    rating: '—',
    status: 'GAP',
    findings: 'Ranks #7 in organic SERP snapshot for Limcee 500mg orange.',
    discrepancyOrGap: 'Requires verification of live pack facts & stock.',
    plannedAction: 'Include in Month 1 URL verification & enrichment queue.',
  },
  {
    position: 8,
    platform: 'myUpchar',
    pageType: 'Healthcare Information',
    price: 'Editorial',
    rating: '—',
    status: 'STRENGTH',
    findings: 'Ranks #8 for regional/Marathi/Hindi healthcare queries.',
    discrepancyOrGap: 'Regional language alignment needed against Hindi/English label.',
    plannedAction: 'Benchmark for Month 6 regional language expansion.',
  },
  {
    position: 9,
    platform: 'Apollo Pharmacy',
    pageType: 'Retailer / Variant',
    price: '₹24.50 (₹17 w/ offers)',
    rating: '—',
    status: 'CRITICAL',
    findings: 'Full uses, interactions, overdose, diet advice + FAQs.',
    discrepancyOrGap: 'FAQ contains wording about a "liquid form" on a chewable tablet listing; search URL vs SKU URL ambiguity.',
    plannedAction: 'Flag liquid-form error immediately; confirm dedicated SKU URLs.',
    url: 'https://www.apollopharmacy.in/otc/limcee-zinc-chewable-tablet-15-s',
  },
  {
    position: 10,
    platform: 'Amazon India',
    pageType: 'Marketplace',
    price: 'Marketplace',
    rating: 'Unassessed (blocked read)',
    status: 'GAP',
    findings: 'Destination of Abbott’s two Buy Now buttons; MerchantWords shows 12.9K/mo for "limcee vitamin c tablet".',
    discrepancyOrGap: 'A+ content, title & bullets not aligned to Master Fact Sheet.',
    plannedAction: 'Align titles, bullets, attributes & A+ content once seller/brand access is provided.',
  },
  {
    platform: 'Netmeds',
    pageType: 'Pharmacy Listing',
    price: 'MRP ₹22.01',
    rating: '—',
    status: 'STRENGTH',
    findings: '19 FAQs, named author & reviewer, updated 23 Sep 2025, lists 100 mg + 400 mg, compares with Celin & Limcee Plus.',
    discrepancyOrGap: 'Minor pack MRP variance vs ₹24.84.',
    plannedAction: 'Maintain as compliant FAQ benchmark; verify latest pack details.',
  },
  {
    platform: 'Flipkart',
    pageType: 'Marketplace',
    price: 'Not captured',
    rating: '4.3★ · 140 ratings',
    status: 'GAP',
    findings: 'Two separate Limcee 500 mg listings appear in search results.',
    discrepancyOrGap: 'Seller field blank on read listing; duplicate SKU cannibalization.',
    plannedAction: 'Consolidate/align titles, seller details & bullets with Master Fact Sheet.',
  },
  {
    platform: 'Practo',
    pageType: 'Medicine Info Page',
    price: 'Editorial',
    rating: 'None',
    status: 'STALE',
    findings: 'Medicine information page trusted by search engines and AI models.',
    discrepancyOrGap: 'Content last updated 30 Dec 2021 (nearly 5 years stale).',
    plannedAction: 'Request editorial review/refresh with updated approved PI.',
  },
  {
    platform: 'Metropolis Healthcare',
    pageType: 'Diagnostic Lab Blog',
    price: 'Editorial',
    rating: '—',
    status: 'GAP',
    findings: '~1,700-word article updated 30 Apr 2026 covering uses and FAQs.',
    discrepancyOrGap: 'No named medical author or reviewer; ends by promoting lab tests.',
    plannedAction: 'Outperform with medically reviewed, named-author Abbott Hub content.',
  },
  {
    platform: 'Blinkit & Zepto',
    pageType: 'Quick-Commerce',
    price: '10-min delivery',
    rating: '—',
    status: 'GAP',
    findings: 'High-intent immediate purchase discovery channels.',
    discrepancyOrGap: 'Inconsistent naming, missing pack attributes & unverified product imagery.',
    plannedAction: 'Marketplace SEO: standardize title, pack size, images & search terms.',
  },
  {
    platform: 'Pharmalist / Medkart / Chemist180 / RetailerShakti / SwiftPharma / Medcare',
    pageType: 'Pharmacy & Wholesale Directories',
    price: 'B2B / Retail',
    rating: '—',
    status: 'GAP',
    findings: 'Indexed across Limcee Zinc, Active & 500mg queries.',
    discrepancyOrGap: 'Mixed SKU naming and unverified wholesale descriptions.',
    plannedAction: 'Audit per URL Verification Standard; submit corrections only where authorized.',
  },
];

export const AEO_QUESTION_MATRIX: AeoQuestionRow[] = [
  {
    question: 'What is it used for?',
    volume: '33.1K ("limcee tablet uses")',
    kd: 'KD 30',
    abbott: true,
    tata1mg: true,
    apollo: true,
    pharmeasy: true,
    netmeds: true,
    practo: true,
    metropolis: true,
    executionNote: 'Explain approved antioxidant, immunity & collagen support without disease-cure claims.',
    importantControl: 'Avoid unsupported immunity, disease-prevention or treatment claims.',
  },
  {
    question: 'How to take it / eat / missed dose',
    volume: '880 + 590 + 390',
    kd: 'KD 20–27',
    abbott: true,
    tata1mg: true,
    apollo: true,
    pharmeasy: true,
    netmeds: true,
    practo: true,
    metropolis: true,
    executionNote: 'Detail chewable administration completely before swallowing; include related PAA questions.',
    importantControl: 'Only state administration instructions verified against the current pack.',
  },
  {
    question: 'Daily dose / how many per day',
    volume: '3.6K ("how many per day")',
    kd: 'KD 20',
    abbott: true,
    tata1mg: true,
    apollo: true,
    pharmeasy: true,
    netmeds: true,
    practo: false,
    metropolis: true,
    executionNote: 'Highest-volume question cluster. Quote label (1 tablet/day >12 yrs or physician directed).',
    importantControl: 'Never invent a universal dosage; use approved pack/label & medical review.',
  },
  {
    question: 'Empty stomach?',
    volume: 'High-intent PAA',
    kd: '—',
    abbott: false,
    tata1mg: true,
    apollo: true,
    pharmeasy: true,
    netmeds: false,
    practo: false,
    metropolis: false,
    executionNote: 'Major Abbott gap — answered only by 1mg, Apollo & PharmEasy.',
    importantControl: 'Require MLR sign-off and aligned administration guidance.',
  },
  {
    question: 'Side effects & safety',
    volume: '390 ("is limcee safe")',
    kd: 'KD 20',
    abbott: false,
    tata1mg: true,
    apollo: true,
    pharmeasy: true,
    netmeds: true,
    practo: true,
    metropolis: true,
    executionNote: 'Every major portal answers this except Abbott. Balanced precautions FAQ.',
    importantControl: 'Medical/legal/regulatory review required; avoid individual diagnosis.',
  },
  {
    question: 'Kidney stones precaution',
    volume: 'High-intent safety PAA',
    kd: '—',
    abbott: false,
    tata1mg: false,
    apollo: true,
    pharmeasy: true,
    netmeds: false,
    practo: false,
    metropolis: false,
    executionNote: 'Address physician consultation guidance clearly in Month 3 Dosage & Safety guide.',
    importantControl: 'Escalate individual medical questions to qualified clinician.',
  },
  {
    question: 'Pregnancy / breastfeeding',
    volume: 'Special population PAA',
    kd: '—',
    abbott: true,
    tata1mg: false,
    apollo: true,
    pharmeasy: true,
    netmeds: true,
    practo: true,
    metropolis: true,
    executionNote: 'Maintain consistent physician-consultation guidance across hub & retailers.',
    importantControl: 'Mirror label precautions verbatim.',
  },
  {
    question: 'Children age guidance',
    volume: 'Special population PAA',
    kd: '—',
    abbott: true,
    tata1mg: false,
    apollo: true,
    pharmeasy: true,
    netmeds: true,
    practo: false,
    metropolis: false,
    executionNote: 'Mirror label age restriction (adults and children over 12).',
    importantControl: 'Never recommend unapproved pediatric dosing.',
  },
  {
    question: 'Skin / hair benefits',
    volume: 'Category wellness PAA',
    kd: '—',
    abbott: false,
    tata1mg: true,
    apollo: false,
    pharmeasy: true,
    netmeds: true,
    practo: false,
    metropolis: true,
    executionNote: 'Explain collagen formation neutrally; separate Vitamin C science from product claims.',
    importantControl: 'Do not state or imply Limcee treats acne, hair fall, or grey hair.',
  },
  {
    question: 'Diabetics suitability',
    volume: 'Special population PAA',
    kd: '—',
    abbott: false,
    tata1mg: false,
    apollo: false,
    pharmeasy: true,
    netmeds: true,
    practo: false,
    metropolis: false,
    executionNote: 'Add MLR-reviewed excipient/physician consultation clarity in Month 4.',
    importantControl: 'Refer to current approved PI and doctor guidance.',
  },
];

export const AEO_LEVERS = [
  { lever: 'Remove noindex + publish canonical Master Fact Sheet + Product/FAQ schema', impact: 'High', speed: 'Fast', mlrLoad: 'Medium', phase: 'Month 1' },
  { lever: 'Fix retailer facts across 1mg, PharmEasy, Apollo, Truemeds & BigBasket', impact: 'High', speed: 'Fast', mlrLoad: 'Low', phase: 'Month 1–2' },
  { lever: 'Answer-first H2s & 5 core FAQs on priority hub sections', impact: 'High', speed: 'Medium', mlrLoad: 'Medium', phase: 'Month 1–2' },
  { lever: 'Verify AI crawler access (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)', impact: 'Medium', speed: 'Fast', mlrLoad: 'None', phase: 'Month 1' },
  { lever: 'Publish 30 priority PAA answers (dosage, safety, empty stomach, kidney stones)', impact: 'High', speed: 'Medium', mlrLoad: 'High', phase: 'Month 3–4' },
  { lever: 'Disclosed Quora & Reddit compliant educational answers', impact: 'High', speed: 'Slow', mlrLoad: 'High', phase: 'Month 3–5' },
  { lever: 'Medically reviewed healthcare publisher outreach & YouTube explainers', impact: 'Medium', speed: 'Slow', mlrLoad: 'Medium', phase: 'Month 5' },
];

export const GEO_ENGINES_TRACKED = [
  { engine: 'ChatGPT', scope: '40 fixed prompts / mo', focus: 'Brand mention, variant distinction, dosage accuracy & cited domains' },
  { engine: 'Google Gemini', scope: '40 fixed prompts / mo', focus: 'Product entity recognition & Abbott India attribution' },
  { engine: 'Perplexity', scope: '40 fixed prompts / mo', focus: 'Live web source citations (1mg vs Abbott vs PharmEasy)' },
  { engine: 'Google AI Mode / Overviews', scope: '40 fixed prompts / mo', focus: 'AI Overview synthesis & citation link presence' },
];

export const GEO_PROMPT_CLUSTERS = [
  {
    cluster: 'Brand Discovery Prompts (3 × 4 = 12 obs)',
    prompts: ['What is Limcee tablet?', 'Who makes Limcee?', 'Is Limcee a Vitamin C chewable tablet?'],
    whatWeRecord: 'Whether answer mentions Limcee, Abbott India, correct variant, and cites an approved URL.',
  },
  {
    cluster: 'Variant Discovery Prompts (3 × 4 = 12 obs)',
    prompts: ['What is Limcee Zinc?', 'What is Limcee Active?', 'Does Limcee have gummies?'],
    whatWeRecord: 'Accurate product existence, no conflation with plain 500mg, and verified SKU link.',
  },
  {
    cluster: 'Category & Question Prompts (3 × 4 = 12 obs)',
    prompts: ['What are chewable Vitamin C tablets?', 'What should I check before choosing a Vitamin C supplement?', 'What is Limcee 500mg?'],
    whatWeRecord: 'Appropriate non-forced mention in neutral health answers and reliable source citation.',
  },
  {
    cluster: 'Extended Panel (30–40 Total Fixed Prompts)',
    prompts: ['How many Limcee tablets per day?', 'Can Limcee be taken on an empty stomach?', 'Limcee vs Celin 500'],
    whatWeRecord: 'Mention rate %, Citation rate %, Factual accuracy % (composition + storage), and Competitor presence.',
  },
];

export const FACT_CONFLICTS: FactConflict[] = [
  {
    id: 'liquid-form',
    area: 'Dosage Form Error',
    platformsInvolved: 'Apollo Pharmacy',
    conflictingDetails: 'FAQ contains wording describing a liquid form on a chewable tablet page.',
    approvedTruth: 'Tangy orange-flavoured chewable tablet (chewed completely before swallowing).',
    geoRisk: 'AI models may misstate Limcee administration instructions.',
  },
  {
    id: 'storage-temp',
    area: 'Storage Temperature Conflict',
    platformsInvolved: 'Truemeds',
    conflictingDetails: 'Lists "below 30°C" in one section and "below 25°C" in another section of the same page.',
    approvedTruth: 'Align strictly with current Abbott-approved pack & PI storage statement.',
    geoRisk: 'Reduces factual accuracy score across ChatGPT, Gemini & Perplexity prompts.',
  },
  {
    id: 'composition-mg',
    area: 'Sodium Ascorbate Strength',
    platformsInvolved: 'Netmeds vs Truemeds',
    conflictingDetails: 'Netmeds states 100 mg ascorbic acid + 400 mg sodium ascorbate; Truemeds states 100 mg + 450 mg.',
    approvedTruth: '100 mg ascorbic acid + 400 mg sodium ascorbate (verify against latest PI PDF).',
    geoRisk: 'Causes LLM hallucination on active ingredient composition.',
  },
  {
    id: 'manufacturer-entity',
    area: 'Manufacturer Entity Name',
    platformsInvolved: 'PharmEasy vs Other Retailers',
    conflictingDetails: 'Alternates between "Abbott Healthcare Pvt Ltd" and "Abbott India Ltd".',
    approvedTruth: 'Standardize official Abbott entity & marketer naming per approved PI.',
    geoRisk: 'Fragments Knowledge Graph and entity citation authority.',
  },
  {
    id: 'stale-content',
    area: 'Outdated Clinical Reference',
    platformsInvolved: 'Practo (2021) & Metropolis (Unreviewed)',
    conflictingDetails: 'Practo page last updated 30 Dec 2021; Metropolis blog lacks named medical author/reviewer.',
    approvedTruth: 'Freshly dated, named-reviewer E-E-A-T content aligned with 2025/2026 PI.',
    geoRisk: 'Outdated or unreviewed pages trigger YMYL trust penalties.',
  },
];

export const KEYWORD_UNIVERSE: KeywordRow[] = [
  { keyword: 'limcee tablet', volume: '135.0K', volumeNumeric: 135000, kd: 28, source: 'Semrush', intent: 'Brand', recommendedRole: 'Primary branded / product', targetPage: 'Limcee Hub (main page)' },
  { keyword: 'limcee vitamin c', volume: '60.5K', volumeNumeric: 60500, kd: 27, source: 'Semrush', intent: 'Brand + Ingredient', recommendedRole: 'Brand + ingredient anchor', targetPage: 'Limcee Hub + 1mg Brand Page' },
  { keyword: 'limcee vitamin c tablets', volume: '49.5K', volumeNumeric: 49500, kd: 26, source: 'Semrush', intent: 'Brand + Category', recommendedRole: 'Product category discovery', targetPage: 'Limcee Hub + Retailer Listings' },
  { keyword: 'limcee tablet uses', volume: '33.1K', volumeNumeric: 33100, kd: 30, source: 'Semrush', intent: 'Informational', recommendedRole: 'Pillar informational / blog', targetPage: 'Hub FAQ Block + Uses Guide' },
  { keyword: 'limcee tablet uses in hindi', volume: '33.1K', volumeNumeric: 33100, kd: 28, source: 'Semrush', intent: 'Regional / Hindi', recommendedRole: 'Hindi medically reviewed guide', targetPage: 'Hindi Product Info Guide' },
  { keyword: 'how many limcee tablet per day', volume: '3.6K', volumeNumeric: 3600, kd: 20, source: 'Semrush', intent: 'Question / Dosage', recommendedRole: 'Priority PAA & AI explainer', targetPage: 'Dosage & Safety Guide (M1/M3)' },
  { keyword: 'how to take limcee tablet', volume: '880', volumeNumeric: 880, kd: 27, source: 'Semrush', intent: 'Question / Usage', recommendedRole: 'Label-led usage FAQ', targetPage: 'Hub Core FAQ Block' },
  { keyword: 'how to use limcee tablet', volume: '590', volumeNumeric: 590, kd: 25, source: 'Semrush', intent: 'Question / Usage', recommendedRole: 'Product usage explainer', targetPage: 'Hub Core FAQ Block' },
  { keyword: 'how to eat limcee tablet', volume: '390', volumeNumeric: 390, kd: 20, source: 'Semrush', intent: 'Question / Usage', recommendedRole: 'Chewable format clarity', targetPage: 'Hub Core FAQ Block' },
  { keyword: 'is limcee tablet safe', volume: '390', volumeNumeric: 390, kd: 20, source: 'Semrush', intent: 'Question / Safety', recommendedRole: 'MLR-reviewed safety FAQ', targetPage: 'Precautions & Safety Guide' },
  { keyword: 'vitamin C tablet (Amazon India)', volume: '14.2K', volumeNumeric: 14200, kd: '—', source: 'MerchantWords', intent: 'Non-Branded Category', recommendedRole: 'Educational & category discovery', targetPage: 'Category Explainers + Retail' },
  { keyword: 'limcee vitamin c tablet (Amazon India)', volume: '12.9K', volumeNumeric: 12900, kd: '—', source: 'MerchantWords', intent: 'Marketplace Brand', recommendedRole: 'Amazon/Flipkart title & A+ copy', targetPage: 'Marketplace Listings' },
  { keyword: 'vitamin C tablets (Amazon India)', volume: '11.3K', volumeNumeric: 11300, kd: '—', source: 'MerchantWords', intent: 'Non-Branded Category', recommendedRole: 'Neutral educational placements', targetPage: 'Editorial Outreach + Category' },
  { keyword: 'limcee vitamin c tablets 500mg (Amazon)', volume: '4.1K', volumeNumeric: 4100, kd: '—', source: 'MerchantWords', intent: 'Exact Variant', recommendedRole: 'Strength-specific listing alignment', targetPage: 'Limcee 500mg Variant Page' },
  { keyword: 'Limcee vs Celin', volume: 'Baseline Wk 1', volumeNumeric: 500, kd: '—', source: 'Month 1 Focus', intent: 'Comparison', recommendedRole: 'Factual non-disparaging comparison', targetPage: 'Comparison Guide (Month 4)' },
];

export const SEARCH_INTENT_GROUPS: IntentGroup[] = [
  {
    group: 'Vitamin C Fundamentals',
    exampleQueries: ['What is Vitamin C?', 'Why does the body need Vitamin C?', 'Daily Vitamin C requirement', 'Foods rich in Vitamin C'],
    complianceGuardrail: 'Keep general Vitamin C education clearly distinct from Limcee-specific product claims.',
  },
  {
    group: 'Deficiency & Nutrition',
    exampleQueries: ['Vitamin C deficiency symptoms', 'Signs of low Vitamin C', 'How to include Vitamin C in diet'],
    complianceGuardrail: 'Cite credible clinical/nutrition authorities; avoid self-diagnosis language.',
  },
  {
    group: 'Skin, Hair & Collagen',
    exampleQueries: ['Vitamin C and collagen', 'Vitamin C for skin health', 'Vitamin C and acne / hair fall / grey hair'],
    complianceGuardrail: 'Strictly prohibit stating or implying Limcee cures or treats acne, hair fall, or grey hair.',
  },
  {
    group: 'Immunity & Wellness',
    exampleQueries: ['Vitamin C and immune function', 'Food sources vs supplements', 'When a supplement may be considered'],
    complianceGuardrail: 'Stay within approved label claim: antioxidant protection, immunity support, collagen formation.',
  },
  {
    group: 'Supplement Selection',
    exampleQueries: ['Chewable Vitamin C tablets', 'Vitamin C 500 mg tablet', 'Orange-flavoured Vitamin C tablet', 'Ascorbic acid tablet'],
    complianceGuardrail: 'Avoid unsupported "best" or superiority claims.',
  },
  {
    group: 'Limcee Product Discovery',
    exampleQueries: ['What is Limcee used for?', 'Limcee Vitamin C 500 mg', 'Limcee tablet price', 'Limcee availability'],
    complianceGuardrail: 'Verify MRP, pack size (15s), and strength against current approved PI.',
  },
  {
    group: 'Usage & Safety',
    exampleQueries: ['Can Vitamin C be taken daily?', 'Is Limcee safe?', 'Limcee side effects', 'Empty stomach?'],
    complianceGuardrail: 'Never invent a universal dose; direct users to label and physician/pharmacist.',
  },
  {
    group: 'Comparison & Purchase',
    exampleQueries: ['Limcee vs Celin 500', 'Limcee vs other Vitamin C tablets', 'Where to buy Limcee online / near me'],
    complianceGuardrail: 'Use factual, substantiated composition comparisons without competitor disparagement.',
  },
];

export const TARGET_BLOG_TOPICS: TargetBlogTopic[] = [
  {
    title: 'Limcee Tablet: What It Is and What the Product Label Says',
    primaryKeywords: 'Limcee tablet · Limcee vitamin C',
    executionNotes: 'Pillar article; cite Abbott-approved product information and verified retailer pages.',
    targetMonth: 'Month 1–2',
  },
  {
    title: 'Limcee 500 mg: Product Information, Composition and Pack Details',
    primaryKeywords: 'Limcee 500mg · Limcee composition',
    executionNotes: 'Master Fact Sheet (700–900 words): 100 mg ascorbic acid + 400 mg sodium ascorbate, storage & age guidance.',
    targetMonth: 'Month 1',
  },
  {
    title: 'How to Take a Chewable Vitamin C Tablet: Label-Led Guidance',
    primaryKeywords: 'How to take Limcee tablet · How to use Limcee tablet',
    executionNotes: 'Explain chewable administration in plain language; refer to pack and healthcare professional.',
    targetMonth: 'Month 2–3',
  },
  {
    title: 'Limcee Tablet Uses: Understanding Vitamin C and the Product Label',
    primaryKeywords: 'Limcee tablet uses · Limcee tablet benefits',
    executionNotes: 'Claims-locked to antioxidant protection, immunity support, collagen formation.',
    targetMonth: 'Month 2',
  },
  {
    title: 'Is Limcee Tablet Safe? Precautions and Questions to Ask a Pharmacist',
    primaryKeywords: 'Is Limcee tablet safe · Limcee side effects',
    executionNotes: 'MLR review mandatory; balanced precautions covering kidney stones, pregnancy, children & diabetics.',
    targetMonth: 'Month 3–4',
  },
  {
    title: 'Limcee Tablet Uses in Hindi: Product Information and Common Questions',
    primaryKeywords: 'Limcee tablet uses in Hindi (33.1K volume)',
    executionNotes: 'Hindi-language version; medically reviewed and aligned with approved English label.',
    targetMonth: 'Month 3 / 6',
  },
  {
    title: 'Limcee 500 mg vs Limcee Zinc / Active / Celin: Understanding Variants',
    primaryKeywords: 'Limcee Zinc · Limcee Active · Limcee vs Celin',
    executionNotes: 'Compare verified compositions separately; never merge variants or imply equivalence.',
    targetMonth: 'Month 4',
  },
  {
    title: 'Vitamin C Chewable Tablets: What to Check on the Product Label',
    primaryKeywords: 'Vitamin C tablet · Chewable Vitamin C',
    executionNotes: 'Category-level education citing credible sources; clear boundary from product-specific claims.',
    targetMonth: 'Month 5',
  },
];

export const ANSWER_FIRST_TEMPLATE = [
  { element: '1. Query Title', detail: 'Use exact user question or natural variation (e.g., "How to Take Limcee Tablet?").' },
  { element: '2. Short Answer', detail: 'Concise, direct label-led answer in the opening 2–3 sentences — never buried under marketing.' },
  { element: '3. Detailed Explanation', detail: 'Plain-language Vitamin C education cleanly separated from Limcee-specific label facts.' },
  { element: '4. Evidence & References', detail: 'Cite current Abbott PI, named medical reviewer, review date, and verified URLs.' },
  { element: '5. People Also Ask Block', detail: 'Answer closely related follow-up questions independently with Question-led H2/H3s + FAQ schema.' },
  { element: '6. Compliant Next Step', detail: 'Guide readers to check the pack label, consult a doctor/pharmacist, or view verified pharmacy listings.' },
];

export const OFF_PAGE_CHANNELS: OffPageChannel[] = [
  { sno: 1, activityType: 'Social Bookmarking', platform: 'Pinterest', category: 'Bookmarking', targetUrls: 'Abbott product ref · Tata 1mg · PharmEasy', keywords: 'Limcee · Limcee 500mg · Vitamin C chewable', monthlyCadence: '2–4 approved product-info pins/mo', governanceNote: 'No repetitive or automated submissions.' },
  { sno: 2, activityType: 'Social Bookmarking', platform: 'Flipboard', category: 'Bookmarking', targetUrls: 'Abbott product ref · Tata 1mg · PharmEasy', keywords: 'Limcee vitamin C tablet · Chewable Vitamin C', monthlyCadence: '1–2 curated magazine shares/mo', governanceNote: 'Avoid thin duplicate content.' },
  { sno: 3, activityType: 'Content Discovery', platform: 'Scoop.it', category: 'Bookmarking', targetUrls: 'Abbott PI PDF · Tata 1mg brand page', keywords: 'Vitamin C tablet · Limcee composition', monthlyCadence: '1–2 sourced shares/mo', governanceNote: 'Review referral quality monthly.' },
  { sno: 4, activityType: 'Blog Publishing', platform: 'Medium', category: 'Publishing', targetUrls: 'Abbott ref · PI PDF · 1mg · PharmEasy', keywords: 'Vitamin C tablet · Limcee tablet uses', monthlyCadence: '1–2 original educational blogs/mo', governanceNote: 'Disclose brand affiliation; cite reliable sources.' },
  { sno: 5, activityType: 'Blog Publishing', platform: 'WordPress.com', category: 'Publishing', targetUrls: 'Abbott ref · PI PDF · Tata 1mg', keywords: 'Vitamin C tablets · Limcee 500mg', monthlyCadence: '1 medically reviewed article/mo', governanceNote: 'Authorized publication only; do not pose as official site.' },
  { sno: 6, activityType: 'Blog Publishing', platform: 'Blogger', category: 'Publishing', targetUrls: 'Abbott ref · PI PDF · PharmEasy', keywords: 'Vitamin C chewable · Limcee uses', monthlyCadence: 'Max 1 original article/mo', governanceNote: 'Authorized publisher only; zero spun posts.' },
  { sno: 7, activityType: 'Editorial Outreach', platform: 'Healthcare Publishers & Pharmacy Blogs', category: 'Outreach', targetUrls: 'Abbott ref · PI PDF · 1mg · Netmeds', keywords: 'Vitamin C tablet · Limcee tablet uses', monthlyCadence: '2–4 evidence-led pitches/mo', governanceNote: 'MLR mandatory; placements & links are publisher-controlled.' },
  { sno: 8, activityType: 'Business Directory (Conditional)', platform: 'Justdial', category: 'Directory', targetUrls: 'Abbott official product & pharma catalogue', keywords: 'Abbott Limcee · Abbott Vitamin C', monthlyCadence: 'Verify eligible Abbott entity only', governanceNote: 'Never create a fake local business listing for a tablet.' },
  { sno: 9, activityType: 'Business Directory (Conditional)', platform: 'Sulekha', category: 'Directory', targetUrls: 'Abbott official product & pharma catalogue', keywords: 'Abbott Limcee · Abbott Healthcare', monthlyCadence: 'Eligible corporate entity check', governanceNote: 'No fictitious local addresses or product-only profiles.' },
  { sno: 10, activityType: 'B2B Directory (Conditional)', platform: 'IndiaMART', category: 'Directory', targetUrls: 'Abbott official product & pharma catalogue', keywords: 'Abbott Limcee · Vitamin C chewable', monthlyCadence: 'Authorised seller/manufacturer audit', governanceNote: 'Written Abbott authorisation required before listing.' },
  { sno: 11, activityType: 'B2B Directory (Conditional)', platform: 'TradeIndia', category: 'Directory', targetUrls: 'Abbott official product & pharma catalogue', keywords: 'Abbott Limcee · Vitamin C tablet', monthlyCadence: 'Verify authorised manufacturer details', governanceNote: 'No unauthorised reseller or supplier listings.' },
  { sno: 12, activityType: 'Q&A Answering', platform: 'Quora', category: 'Community', targetUrls: 'Abbott PI PDF · 1mg · PharmEasy', keywords: 'Limcee uses · How to take · Side effects', monthlyCadence: '2–4 transparent, sourced answers/mo', governanceNote: 'Disclose affiliation; no fake identities.' },
  { sno: 13, activityType: 'Community Listening', platform: 'Reddit', category: 'Community', targetUrls: 'Abbott PI PDF · 1mg · Netmeds', keywords: 'Limcee tablet uses · Limcee 500mg', monthlyCadence: 'Monitor 10 queries; 2–4 compliant replies', governanceNote: 'Respect subreddit rules; strictly zero astroturfing.' },
  { sno: 14, activityType: 'Video Distribution', platform: 'YouTube', category: 'Social', targetUrls: 'Abbott product & pharma catalogue · Retailers', keywords: 'Limcee · 500mg · Zinc · Active', monthlyCadence: '2–4 short explainers w/ transcripts/mo', governanceNote: 'Authorised Abbott accounts + transcripts for AI indexing.' },
  { sno: 15, activityType: 'Social Distribution', platform: 'Instagram', category: 'Social', targetUrls: 'Abbott product ref · Retailer URLs', keywords: 'Limcee · 500mg · Zinc · Active · Gummies', monthlyCadence: '4–6 approved posts/reels/mo', governanceNote: 'Keep variants distinct; MLR sign-off pre-publish.' },
  { sno: 16, activityType: 'Company Profile', platform: 'LinkedIn', category: 'Social', targetUrls: 'Abbott pharma catalogue · Product ref', keywords: 'Abbott Limcee · Abbott Vitamin C', monthlyCadence: 'Existing Abbott page corporate updates', governanceNote: 'Do not create duplicate company pages.' },
  { sno: 17, activityType: 'Entity Profile (Conditional)', platform: 'Crunchbase', category: 'Directory', targetUrls: 'Abbott pharma catalogue · Product ref', keywords: 'Abbott · Abbott Healthcare · Limcee', monthlyCadence: 'Entity corroboration check only', governanceNote: 'Not a product listing or guaranteed backlink source.' },
  { sno: 18, activityType: 'Newsletter / Repurposing', platform: 'Substack', category: 'Publishing', targetUrls: 'Abbott product ref · PI PDF · Retailers', keywords: 'Vitamin C tablet · Chewable · Limcee uses', monthlyCadence: '1 medically reviewed newsletter/mo', governanceNote: 'Authorised publication only; cite supplied URLs.' },
];

export const SPREADSHEET_54_TASKS: SpreadsheetTaskRow[] = [
  { sno: 1, activityAsset: 'Official Abbott product reference', targetUrlPlatform: 'https://www.abbott.in/products/l.html', keywordCluster: 'Limcee; Limcee chewable tablets; Vitamin C tablet', executionDeliverable: 'Use as primary factual reference; confirm product name, marketer, dosage form and listed composition against current Abbott-approved pack/PI. Request direct product detail page if possible.', kpiMeasurement: 'Official source linked/cited by third-party pages; factual consistency', sourceNotes: 'Abbott listing currently shows Limcee Chewable Tablets and Limcee Plus. Verify live URL before outreach.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 2, activityAsset: 'Official Abbott pharmaceuticals catalogue', targetUrlPlatform: 'https://www.abbott.in/products/business-areas/pharmaceuticals.html', keywordCluster: 'Abbott Limcee; Abbott Vitamin C', executionDeliverable: 'Use for manufacturer/entity corroboration and consistent brand + parent-company references.', kpiMeasurement: 'Consistent entity association', sourceNotes: 'Official Abbott catalogue.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 3, activityAsset: 'Abbott Limcee product information PDF', targetUrlPlatform: 'https://www.abbottsmartpack.in/wp-content/uploads/2025/02/Limcee_PI.pdf', keywordCluster: 'Limcee 500 mg; Limcee composition; Limcee dosage', executionDeliverable: 'Use as approved medical/product fact reference only; do not rewrite dosage, safety or claims without MLR approval.', kpiMeasurement: 'No conflicting composition or dosage statements', sourceNotes: 'PI version dated 05-Feb-2025 in indexed result; verify current approved version.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 4, activityAsset: 'Tata 1mg Limcee brand page', targetUrlPlatform: 'https://www.1mg.com/brands/limcee-bGltY2Vl', keywordCluster: 'Limcee tablet; Limcee gummies; Limcee Active; Limcee Zinc', executionDeliverable: 'Audit product variants, title, images, pack size, manufacturer, description, FAQs and internal links. Request corrections where inaccurate.', kpiMeasurement: 'Brand page completeness; variant coverage; factual consistency', sourceNotes: 'Indexed listing includes chewable tablet, gummies, Active and Zinc.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 5, activityAsset: 'Tata 1mg Limcee Zinc page', targetUrlPlatform: 'https://www.1mg.com/drugs/limcee-zinc-chewable-tablet-orange-661412', keywordCluster: 'Limcee Zinc; Limcee Zinc chewable tablet; Vitamin C with zinc', executionDeliverable: 'Check exact strength/composition and product details against Abbott-approved information; request listing enrichment if permitted.', kpiMeasurement: 'Accurate product detail; indexed URL', sourceNotes: 'Current indexed page names Vitamin C + Zinc; validate pack/label.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 6, activityAsset: 'PharmEasy Limcee 500mg page', targetUrlPlatform: 'https://pharmeasy.in/health-care/products/limcee-500mg-orange-flavour-chewable-tablets-15-s-176340', keywordCluster: 'Limcee 500mg; Limcee chewable tablet; orange flavour', executionDeliverable: 'Audit title, product description, manufacturer, pack, image, ratings, FAQs and canonical/indexation. Submit correction requests only with evidence.', kpiMeasurement: 'Listing accuracy; branded keyword visibility', sourceNotes: 'Indexed result displays 500mg orange flavour chewable tablets.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 7, activityAsset: 'PharmEasy Limcee Active page', targetUrlPlatform: 'https://pharmeasy.in/online-medicine-order/limcee-active-strip-of-15-tablets-3624229', keywordCluster: 'Limcee Active; Limcee multivitamin tablet', executionDeliverable: 'Audit variant description and composition; avoid mixing Active claims with standard Limcee Vitamin C tablet.', kpiMeasurement: 'Variant-specific accuracy and visibility', sourceNotes: 'Indexed page identifies Abbott Healthcare Pvt Ltd.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 8, activityAsset: 'Netmeds Limcee 500mg page', targetUrlPlatform: 'https://www.netmeds.com/product/limcee-orange-flavour-500mg-chewable-tablet-15s-lufugl-7515349', keywordCluster: 'Limcee 500mg; Limcee orange flavour; Vitamin C chewable tablet', executionDeliverable: 'Audit title, description, pack size, brand/manufacturer, availability and structured product data; request factual corrections.', kpiMeasurement: 'Listing accuracy; indexation; branded visibility', sourceNotes: 'Indexed page for Limcee Orange Flavour 500mg chewable tablet.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 9, activityAsset: 'Pharmalist Limcee brand profile', targetUrlPlatform: 'https://pharmalist.in/brand/limcee', keywordCluster: 'Limcee products; Limcee composition; Limcee manufacturer', executionDeliverable: 'Check all SKUs and compositions; request source-backed corrections and link to official Abbott product information.', kpiMeasurement: 'Accurate SKU coverage; referral/link availability', sourceNotes: 'Lists four products: tablet, gummies, Active and Zinc. Verify directory authority.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 10, activityAsset: 'Medkart Limcee Zinc listing', targetUrlPlatform: 'https://www.medkart.in/order-medicine/limcee-zinc-tablet-10s', keywordCluster: 'Limcee Zinc tablet; Vitamin C zinc tablet', executionDeliverable: 'Audit composition, manufacturer and availability; request correction if inconsistent with approved pack.', kpiMeasurement: 'Consistency across retailers', sourceNotes: 'Third-party pharmacy listing.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 11, activityAsset: 'RetailerShakti Limcee Zinc listing', targetUrlPlatform: 'https://www.retailershakti.com/medicine/limcee-zinc-orange-flav-chewable-tablet-15-tab-wholesale-115058', keywordCluster: 'Limcee Zinc 15 tablets; Limcee Zinc composition', executionDeliverable: 'Audit manufacturer, pack size and salt composition; update only from Abbott-approved source.', kpiMeasurement: 'Accurate variant facts', sourceNotes: 'Third-party wholesale listing.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 12, activityAsset: 'Chemist180 Limcee Zinc listing', targetUrlPlatform: 'https://chemist180.com/products/productdetails/limcee-zinc-tablet', keywordCluster: 'Limcee Zinc; Vitamin C 500mg + Zinc 5mg', executionDeliverable: 'Check product facts, title, pack size and manufacturer; request listing enhancement if platform allows.', kpiMeasurement: 'Accurate product details', sourceNotes: 'Third-party pharmacy listing.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 13, activityAsset: 'Chemist180 Limcee Active listing', targetUrlPlatform: 'https://chemist180.com/products/productdetails/limcee-active-tab-237', keywordCluster: 'Limcee Active tablet; Limcee Active composition', executionDeliverable: 'Check variant-specific details against approved label; correct unsupported benefit statements.', kpiMeasurement: 'Variant accuracy', sourceNotes: 'Third-party pharmacy listing.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 14, activityAsset: 'SwiftPharma Limcee listing', targetUrlPlatform: 'https://www.swiftpharma.in/medical-supplies/catalogue/limcee', keywordCluster: 'Limcee tablet; Vitamin C 500mg chewable', executionDeliverable: 'Audit composition, manufacturer, pack size, stock status and medical claims; request correction if needed.', kpiMeasurement: 'Listing consistency', sourceNotes: 'Third-party supplier listing; availability may change.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 15, activityAsset: 'Medcare Pharmacy Limcee listing', targetUrlPlatform: 'https://www.medcarepharmacy.in/product/limcee-tablet', keywordCluster: 'Limcee tablet; Vitamin C 500mg', executionDeliverable: 'Audit manufacturer, composition, warnings, storage and product content; request accurate update.', kpiMeasurement: 'Listing accuracy', sourceNotes: 'Third-party pharmacy listing.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 16, activityAsset: 'Apollo Pharmacy discovery URL', targetUrlPlatform: 'https://www.apollopharmacy.in/search-medicines/limcee', keywordCluster: 'Limcee tablet; Limcee 500mg', executionDeliverable: 'Verify whether a current dedicated product URL exists; do not report search page as a confirmed SKU URL until checked.', kpiMeasurement: 'Verified dedicated URL captured', sourceNotes: 'URL is a search/discovery route, not a confirmed product detail page.', phaseGroup: 'URL Inventory (1–16)' },
  { sno: 17, activityAsset: 'Google search discovery: Limcee + vitamin C', targetUrlPlatform: 'https://www.google.com/search?q=Limcee+vitamin+C+tablet', keywordCluster: 'Limcee; Limcee vitamin C tablet; Limcee 500mg', executionDeliverable: 'Monthly SERP capture: record ranking domains, snippets, PAA, AI Overview and URL changes.', kpiMeasurement: 'Top 20 organic URLs; SERP feature ownership', sourceNotes: 'Search URL for repeatable manual checks.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 18, activityAsset: 'Limcee vitamin C tablet', targetUrlPlatform: 'Google search / marketplace listings', keywordCluster: 'Limcee vitamin C tablet', executionDeliverable: 'Primary branded keyword. Build citations and strengthen existing pharmacy product pages.', kpiMeasurement: 'MerchantWords Amazon India estimate: 12,900/mo', sourceNotes: 'Source: MerchantWords keyword data; Google volume requires validation.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 19, activityAsset: 'Limcee 500mg tablet', targetUrlPlatform: 'Google search / marketplace listings', keywordCluster: 'Limcee 500mg tablet; Limcee 500 mg chewable tablet', executionDeliverable: 'Use exact variant naming consistently on 1mg, PharmEasy, Netmeds and retailer profiles.', kpiMeasurement: 'Long-tail demand; validate Google volume', sourceNotes: 'Keyword cluster inferred from product naming.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 20, activityAsset: 'Limcee vitamin C tablets 500mg', targetUrlPlatform: 'Google search / marketplace listings', keywordCluster: 'Limcee vitamin C tablets 500mg; Limcee 500mg chewable', executionDeliverable: 'Target product listings and branded citations; avoid duplicate or inconsistent product names.', kpiMeasurement: 'MerchantWords estimate: 4,100/month', sourceNotes: 'Source: MerchantWords Amazon India estimate.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 21, activityAsset: 'Limcee tablet uses', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'What is Limcee tablet used for?; Limcee tablet benefits', executionDeliverable: 'Build compliant Q&A answers sourced from approved product information; seek placement on pharmacy FAQs.', kpiMeasurement: 'Track 5–10 prompt variants', sourceNotes: 'No medical benefit claim without MLR approval.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 22, activityAsset: 'Limcee composition', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'Limcee tablet composition; Limcee ingredients; Limcee 500 composition', executionDeliverable: 'Ensure third-party pages agree with current approved PI/label; use exact composition wording.', kpiMeasurement: 'Track citation accuracy across 10 URLs', sourceNotes: 'Composition must be checked against latest approved pack/PI.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 23, activityAsset: 'Limcee Zinc tablet', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'Limcee Zinc; Limcee Zinc tablet uses; Limcee Zinc composition', executionDeliverable: 'Create a separate entity/keyword cluster for Zinc; do not conflate with standard Limcee 500mg.', kpiMeasurement: 'Track dedicated variant URL and AI answers', sourceNotes: 'Variant confirmed in 1mg and other listings.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 24, activityAsset: 'Limcee Active tablet', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'Limcee Active; Limcee Active tablet composition', executionDeliverable: 'Separate variant-specific citations and facts; prioritize PharmEasy/Chemist180/1mg brand page.', kpiMeasurement: 'Track dedicated variant URL and AI answers', sourceNotes: 'Variant confirmed in PharmEasy and Chemist180.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 25, activityAsset: 'Limcee Gummies', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'Limcee gummies; Limcee orange gummies', executionDeliverable: 'Verify current availability and approved label; add to brand page only if active and confirmed.', kpiMeasurement: 'Track variant presence and URL indexation', sourceNotes: '1mg brand page currently lists gummies; verify stock/current SKU.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 26, activityAsset: 'Vitamin C tablet', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'vitamin C tablet; vitamin C tablets', executionDeliverable: 'Use selectively on category pages and educational editorial content; point branded links naturally.', kpiMeasurement: 'MerchantWords estimate: 14,200/month', sourceNotes: 'Source: MerchantWords Amazon India estimate.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 27, activityAsset: 'Vitamin C tablets', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'best vitamin C tablets; chewable vitamin C tablets', executionDeliverable: 'Use neutral, medically reviewed educational placements; no unsupported "best" or superiority claims.', kpiMeasurement: 'MerchantWords estimate: 11,300/month', sourceNotes: 'Source: MerchantWords Amazon India estimate.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 28, activityAsset: 'Vitamin C chewable tablet', targetUrlPlatform: 'Google / AI answer engines', keywordCluster: 'vitamin C chewable tablet; chewable vitamin C', executionDeliverable: 'Map to standard Limcee chewable listing and relevant pharmacy category pages.', kpiMeasurement: 'Validate Google volume and SERP intent', sourceNotes: 'Keyword cluster; volume not verified.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 29, activityAsset: 'How to take Limcee 500', targetUrlPlatform: 'Google PAA / AI prompts', keywordCluster: 'How should Limcee 500 be taken?; Can Limcee be chewed?', executionDeliverable: 'Use only approved PI directions and MLR-approved answer copy; secure pharmacy FAQ placement.', kpiMeasurement: '10 question prompts; answer accuracy 100%', sourceNotes: 'Medical content requires MLR approval.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 30, activityAsset: 'Limcee side effects and precautions', targetUrlPlatform: 'Google PAA / AI prompts', keywordCluster: 'Limcee side effects; Limcee precautions; who should consult a doctor?', executionDeliverable: 'Create balanced, label-based answers; never promise safety or give individualized medical advice.', kpiMeasurement: '10 question prompts; approved-source citation rate', sourceNotes: 'Medical content requires MLR approval.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 31, activityAsset: 'Limcee vs other Vitamin C brands', targetUrlPlatform: 'Google / AI prompts', keywordCluster: 'Limcee vs Celin; Limcee vs vitamin C tablets', executionDeliverable: 'Monitor comparison queries; avoid unsupported superiority claims or competitor disparagement.', kpiMeasurement: 'Track 5 comparison prompts', sourceNotes: 'Use factual, substantiated comparisons only.', phaseGroup: 'Keyword & Variant Clusters (17–31)' },
  { sno: 32, activityAsset: 'Retailer listing optimisation', targetUrlPlatform: '1mg, PharmEasy, Netmeds, Medkart, Chemist180, others', keywordCluster: 'Branded + variant keywords', executionDeliverable: 'Audit 5–8 live URLs; log title, description, brand, manufacturer, composition, pack, images, FAQs, stock & indexation.', kpiMeasurement: '5–8 URLs audited; 3–5 requests; 100% fact consistency target', sourceNotes: 'Do not imply control over retailer pages; changes depend on platform approval.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 33, activityAsset: 'Business / pharmacy directory citations', targetUrlPlatform: 'Relevant pharmacy directories and verified business profiles', keywordCluster: 'Limcee; Abbott Healthcare; Vitamin C chewable tablet', executionDeliverable: 'Only create/update listings where brand representation is permitted; keep NAP/entity details accurate.', kpiMeasurement: '2–4 quality citations; no duplicate/spam listings', sourceNotes: 'Brand is a product, not a local business; do not create fake Google Business Profiles.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 34, activityAsset: 'Editorial outreach / healthcare publishers', targetUrlPlatform: 'Health publications, pharmacy blogs, wellness portals', keywordCluster: 'Vitamin C tablet; Limcee tablet uses; chewable Vitamin C', executionDeliverable: 'Pitch 2–4 evidence-led topics for editorial review; disclose brand relationship; link to verified source.', kpiMeasurement: '2–4 pitches; 1–2 accepted placements target', sourceNotes: 'Editorial acceptance is not guaranteed; MLR review mandatory.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 35, activityAsset: 'Q&A / community listening', targetUrlPlatform: 'Quora, Reddit and relevant public Q&A communities', keywordCluster: 'Limcee tablet uses; Limcee 500mg; Vitamin C tablet questions', executionDeliverable: 'Monitor real questions; provide transparent, non-promotional, sourced answers only where allowed.', kpiMeasurement: '10 questions monitored; 2–4 compliant responses', sourceNotes: 'Follow platform rules; no astroturfing or fabricated testimonials.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 36, activityAsset: 'Social profile and content distribution', targetUrlPlatform: 'YouTube, Instagram, Facebook, LinkedIn (Abbott-authorised)', keywordCluster: 'Limcee; Limcee 500mg; Limcee Zinc; Limcee Active', executionDeliverable: 'Publish 4–6 approved short educational assets or explainers; consistent naming, variant & source link.', kpiMeasurement: '4–6 approved assets; branded mentions; referral traffic', sourceNotes: 'Only on authorized brand/Abbott accounts; MLR approval before publishing.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 37, activityAsset: 'Social bookmarking / content discovery', targetUrlPlatform: 'Reputable moderated platforms permitting branded shares', keywordCluster: 'Limcee + topic-specific long-tail terms', executionDeliverable: 'Distribute approved editorial content selectively; avoid mass bookmarking or link farms.', kpiMeasurement: '0–2 relevant submissions; indexation/referral quality', sourceNotes: 'Low priority; do not chase backlink quantity.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 38, activityAsset: 'AI visibility monitoring (GEO)', targetUrlPlatform: 'ChatGPT, Gemini, Perplexity, Google AI Mode / AI Overviews', keywordCluster: 'Brand + variant + category + question prompts', executionDeliverable: 'Run fixed prompt set; record brand mention, variant, manufacturer, factual accuracy & cited URL.', kpiMeasurement: '30 prompts/month; citation share & accuracy tracked', sourceNotes: 'AI outputs vary by user, region and time; treat as directional.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 39, activityAsset: 'Google SERP / keyword tracking', targetUrlPlatform: 'Rank tracker + manual SERP (GSC if client grants access)', keywordCluster: '20–30 branded/category keywords', executionDeliverable: 'Track ranking URL, position, snippet, PAA, AI Overview, competitor domains and indexation.', kpiMeasurement: '20–30 keywords tracked; baseline + monthly delta', sourceNotes: 'Track third-party URLs if no owned site GSC access exists.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 40, activityAsset: 'Backlink and citation quality audit', targetUrlPlatform: 'Ahrefs / Semrush / manual review', keywordCluster: 'Brand mentions + relevant anchor themes', executionDeliverable: 'Review referring domains, topical relevance, indexability, anchor text and referral traffic.', kpiMeasurement: 'New relevant referring domains; lost links; toxic-link review', sourceNotes: 'Do not buy bulk links or use exact-match anchor spam.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 41, activityAsset: 'Discovery + baseline + URL validation (M1)', targetUrlPlatform: 'All URLs in URL Inventory', keywordCluster: '20–30 keyword set; 30 AI prompts', executionDeliverable: 'Verify 10–15 URLs and active variants; capture SERP/AI baseline; draft approved fact sheet.', kpiMeasurement: '10–15 URLs validated; 20–30 keywords; 30 prompts', sourceNotes: 'Month 1 is baseline and clean-up; no ranking guarantee.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 42, activityAsset: 'Core listing and entity consistency (M2)', targetUrlPlatform: 'Abbott + 1mg + PharmEasy + Netmeds + Pharmalist', keywordCluster: 'Limcee; Limcee 500mg; Limcee tablet; composition', executionDeliverable: 'Submit listing correction requests; align brand/manufacturer/variant names; pitch 2–4 editorial spots.', kpiMeasurement: '5–8 listing audits; 3–5 requests; 1–2 placements target', sourceNotes: 'Platform/editorial approvals determine publication.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 43, activityAsset: 'Category keyword expansion (M3)', targetUrlPlatform: 'Retailer pages + credible healthcare publishers', keywordCluster: 'Vitamin C tablet; Vitamin C chewable; Limcee uses', executionDeliverable: 'Expand into category and question-led terms; secure editorial citations; improve pharmacy FAQs.', kpiMeasurement: '20–30 keywords tracked; 30 prompts retested; 1–2 placements', sourceNotes: 'Use Keyword Planner to confirm Google demand.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 44, activityAsset: 'Variant authority build (M4)', targetUrlPlatform: '1mg brand page + Zinc + Active + Gummies URLs', keywordCluster: 'Limcee Zinc; Limcee Active; Limcee Gummies', executionDeliverable: 'Build separate variant citation clusters; validate composition/pack; resolve cross-listing mismatches.', kpiMeasurement: 'All verified active variants mapped; 5–8 URLs re-audited', sourceNotes: 'Do not promote discontinued/unavailable variants as active.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 45, activityAsset: 'Question coverage + publisher authority (M5)', targetUrlPlatform: 'Pharmacy FAQs + health publishers + Q&A', keywordCluster: 'Dosage questions; side effects; precautions', executionDeliverable: 'Pitch medically reviewed explainers; expand compliant Q coverage; update weak/incorrect listings.', kpiMeasurement: '30 prompts; 10 question themes; 1–2 editorial placements', sourceNotes: 'All health content subject to MLR and legal review.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 46, activityAsset: 'Consolidation + performance review (M6)', targetUrlPlatform: 'All validated third-party URLs', keywordCluster: 'Top 20–30 keywords + 30 AI prompts', executionDeliverable: 'Compare baseline vs current; refresh weak listings; prioritize next six months by rank, citations & accuracy.', kpiMeasurement: 'Month 6 visibility report; top 10 URL opportunities', sourceNotes: 'Report measured outcomes, not estimated traffic.', phaseGroup: 'Off-Page Workstreams (32–46)' },
  { sno: 47, activityAsset: 'Brand discovery prompts', targetUrlPlatform: 'ChatGPT / Gemini / Perplexity / Google AI Mode', keywordCluster: 'What is Limcee tablet? | Who makes Limcee? | Is Limcee a Vitamin C chewable tablet?', executionDeliverable: 'Record whether answer mentions Limcee, Abbott, correct variant and source URL.', kpiMeasurement: '3 prompts × 4 engines = 12 observations', sourceNotes: 'Use consistent country/language/context.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 48, activityAsset: 'Variant discovery prompts', targetUrlPlatform: 'ChatGPT / Gemini / Perplexity / Google AI Mode', keywordCluster: 'What is Limcee Zinc? | What is Limcee Active? | Does Limcee have gummies?', executionDeliverable: 'Record correct product existence, variant distinction and cited retailer/official source.', kpiMeasurement: '3 prompts × 4 engines = 12 observations', sourceNotes: 'Validate each SKU against current Abbott/retailer data.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 49, activityAsset: 'Category and question prompts', targetUrlPlatform: 'ChatGPT / Gemini / Perplexity / Google AI Mode', keywordCluster: 'What are chewable Vitamin C tablets? | What should I check before choosing a Vitamin C supplement? | What is Limcee 500mg?', executionDeliverable: 'Record whether Limcee is mentioned appropriately and whether answer cites a reliable source.', kpiMeasurement: '3 prompts × 4 engines = 12 observations', sourceNotes: 'Do not force brand recommendation in neutral health answers.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 50, activityAsset: 'SEO visibility KPI', targetUrlPlatform: 'Google SERP + rank tracker', keywordCluster: '20–30 keywords', executionDeliverable: 'Record current ranking URL, position, SERP features, domain and date for each keyword.', kpiMeasurement: 'Baseline rank; top 3 / top 10 keyword counts', sourceNotes: 'Google Keyword Planner / Semrush / Ahrefs required for volume.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 51, activityAsset: 'AEO visibility KPI', targetUrlPlatform: 'Google PAA / Featured Snippets / AI Overviews', keywordCluster: '10–15 question queries', executionDeliverable: 'Record answer owner, snippet presence, Limcee mention and source URL.', kpiMeasurement: 'Question coverage; snippet / AI Overview presence', sourceNotes: 'No owned site means third-party answer URLs are tracked assets.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 52, activityAsset: 'GEO visibility KPI', targetUrlPlatform: '4 AI engines × 30 prompts', keywordCluster: 'Brand, variant, product facts, citations', executionDeliverable: 'Record mention rate, correct fact rate, citation rate, cited domains and URLs.', kpiMeasurement: 'Mention rate = mentions/tested; citation rate = cited/tested', sourceNotes: 'AI outputs are variable; repeat monthly with same prompt set.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 53, activityAsset: 'Off-page quality KPI', targetUrlPlatform: 'Published citations and referring domains', keywordCluster: 'Branded and topical anchor themes', executionDeliverable: 'Count only live, relevant, indexable placements; classify earned/editorial/profile/community.', kpiMeasurement: 'Target: 2–4 quality placements/mo; 5–8 listing audits/mo', sourceNotes: 'Targets are operational goals, not promised outcomes.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
  { sno: 54, activityAsset: 'Brand fact consistency KPI', targetUrlPlatform: 'All product listings and AI answers', keywordCluster: 'Manufacturer, variant, composition, pack size, dosage/safety facts', executionDeliverable: 'Check against latest approved Abbott PI/label; log errors and correction status.', kpiMeasurement: '100% approved-fact consistency target on audited pages', sourceNotes: 'Medical/regulatory sign-off required.', phaseGroup: 'AI Prompt & KPI Benchmarks (47–54)' },
];

export const MONTHLY_DELIVERABLE_VOLUMES: MonthlyDeliverableVolume[] = [
  { workstream: 'External Listing Audit', monthlyQuantity: '8–12 URLs / mo', deliverable: 'URL-wise audit of title, strength, pack, composition, image, stock & checkout path.' },
  { workstream: 'Listing Update Requests', monthlyQuantity: '3–5 requests / mo', deliverable: 'Evidence-backed correction tracker sent to pharmacy & marketplace support.' },
  { workstream: 'Community Q&A', monthlyQuantity: '8–12 answers / mo', deliverable: 'Transparent, label-aligned responses on Reddit & Quora mapped to real queries.' },
  { workstream: 'External Publishing', monthlyQuantity: '4–6 assets / mo', deliverable: 'Approved explainers & FAQs on Medium, WordPress, Substack & Tumblr.' },
  { workstream: 'Editorial Outreach', monthlyQuantity: '2–4 pitches / mo', deliverable: 'Evidence-led healthcare & pharmacy publisher pitches (publisher-controlled).' },
  { workstream: 'Video & Social Assets', monthlyQuantity: '4–6 assets / mo', deliverable: 'Short educational explainers with accurate captions, metadata & transcripts.' },
  { workstream: 'Citation Opportunities', monthlyQuantity: '2–4 pursued / mo', deliverable: 'Relevant editorial & directory citations (zero paid link schemes).' },
  { workstream: 'AI Visibility Monitoring', monthlyQuantity: '30 prompts × 4 engines', deliverable: '120 monthly observations across ChatGPT, Gemini, Perplexity & Google AI Mode.' },
];

export const PROJECTION_METRICS: ProjectionMetricData[] = [
  {
    key: 'seo',
    title: 'SEO: Keywords in Google Top 10',
    subtitle: 'Share of 60 tracked Google India keywords (20 branded, 20 informational, 20 commercial)',
    denominatorLabel: '60 tracked keywords',
    totalTracked: 60,
    now: 0,
    month3: { conservative: 8, base: 16, optimistic: 24 },
    month6: { conservative: 20, base: 35, optimistic: 50 },
  },
  {
    key: 'aeo',
    title: 'AEO: Priority Questions Answered',
    subtitle: 'Share of 30 priority questions earning Featured Snippet, PAA slot, or AI Overview citation',
    denominatorLabel: '30 priority questions',
    totalTracked: 30,
    now: 0,
    month3: { conservative: 7, base: 13, optimistic: 20 },
    month6: { conservative: 17, base: 33, optimistic: 47 },
  },
  {
    key: 'geo',
    title: 'GEO: AI Prompts Citing Owned Source',
    subtitle: 'Share of 40 test prompts across ChatGPT, Gemini, Perplexity & Google AI Mode',
    denominatorLabel: '40 AI test prompts',
    totalTracked: 40,
    now: 5,
    month3: { conservative: 8, base: 13, optimistic: 20 },
    month6: { conservative: 14, base: 28, optimistic: 42 },
  },
];

export const SCENARIO_ASSUMPTIONS: Record<
  ScenarioKey,
  { label: string; summary: string; keyDrivers: string[] }
> = {
  conservative: {
    label: 'Conservative',
    summary: 'Noindex removal slips to Month 2; ~10 new pages; minimal retailer coordination or earned PR.',
    keyDrivers: ['Delayed Month 2 technical indexation', '~10 core content assets', 'Limited third-party listing fixes'],
  },
  base: {
    label: 'Base Case',
    summary: 'Noindex removed Month 1; ~25 hub, variant & FAQ pages; schema live; Master Fact Sheet sent to retailers.',
    keyDrivers: ['Month 1 noindex fix + XML sitemap', '~25 pages + Product/FAQ schema', '1 Master Fact Sheet sent to top pharmacies'],
  },
  optimistic: {
    label: 'Optimistic',
    summary: 'Base case plus named doctor-reviewed content, Amazon & Flipkart A+ upgrades, YouTube explainer & earned health PR.',
    keyDrivers: ['Named medical reviewer on every page', 'Amazon & Flipkart listing/A+ upgrades', 'YouTube explainer + earned health mentions'],
  },
};

export const MONTH1_HUB_SECTIONS = [
  { section: 'Hub Landing Page (Existing Limcee Page)', action: 'Rewrite title, meta description, H1–H3; replace brand-led heading ("CEE THE DIFFERENCE") with question-led H2s; expand beyond ~500–600 words; set readable URL.', status: 'Live in Wk 2–4' },
  { section: 'Master Limcee Fact Sheet', action: '700–900 words: verified composition (100 mg ascorbic acid + 400 mg sodium ascorbate), label storage, age guidance. One source of truth for pharmacies & AI engines.', status: 'Draft Wk 2 · Live Wk 4 after MLR' },
  { section: 'FAQ Blocks (2 Priority Sections)', action: '5 core FAQs in question-led format (uses, composition, how to take, storage, who can take it).', status: 'Wk 3 · Live Wk 4' },
  { section: 'Technical Layer', action: 'Confirm and remove "noindex, follow"; submit XML sitemap; verify GPTBot, ClaudeBot, PerplexityBot & Google-Extended allowed in robots.txt.', status: 'Wk 1–2' },
  { section: 'Microsite Consolidation (Months 2–6)', action: 'Month 2 variant sections (500, Zinc, Active, Gummies, Plus) + schema; Months 3–6 safety, comparison, science and seasonal FAQ content instead of ~25 thin URLs.', status: 'Months 2–6' },
];

export const MONTH1_SPRINT_WEEKS = [
  {
    week: 'Week 1',
    focus: 'Access, Baseline & Keyword Mapping',
    actions: 'Set up GSC / GA4; confirm noindex tag & raise removal ticket; map 10–15 priority + 60 tracked keywords; baseline 30 questions & 40 AI prompts; start 5-listing audit.',
    output: 'Baseline Sheet + Keyword-to-URL Map',
  },
  {
    week: 'Week 2',
    focus: 'On-Page Fixes & Master Fact Sheet Draft',
    actions: 'Remove noindex with Abbott dev team; submit XML sitemap; set readable URL; confirm AI bots in robots.txt; rewrite title/meta/H1–H3 on 4–6 pages; draft 700–900w Fact Sheet.',
    output: 'Technical Fixes Live + Fact Sheet Draft for MLR',
  },
  {
    week: 'Week 3',
    focus: 'AEO / GEO Upgrades & Retailer Audit',
    actions: 'Add question-led H2s + 5 core FAQs on 2 priority sections; align Abbott India Ltd entity signals; complete audit of 1mg, Apollo, PharmEasy, Netmeds & Truemeds.',
    output: 'AEO/GEO Changes Ready + Fact-Discrepancy Log',
  },
  {
    week: 'Week 4',
    focus: 'MLR-Approved Publishing & Month 1 Report',
    actions: 'Publish MLR-approved Master Fact Sheet and on-page upgrades; request GSC indexing; deliver Month 1 GSC/GA4 report & Month 2 roadmap.',
    output: 'Month 1 Report + Month 2 Roadmap',
  },
];

export const MONTH1_EFFORT_SPLIT = [
  { discipline: 'On-Page SEO', effort: 40, deliverable: '4–6 priority pages; 10–15 keywords mapped; title/meta/H1–H3; 1 Master Fact Sheet (700–900w)' },
  { discipline: 'Technical SEO', effort: 15, deliverable: 'Remove noindex; XML sitemap; readable URL; verify GPTBot/ClaudeBot/PerplexityBot in robots.txt' },
  { discipline: 'Off-Page SEO', effort: 15, deliverable: 'Audit 5 priority retailer listings to log exact composition, storage & manufacturer conflicts' },
  { discipline: 'AEO', effort: 15, deliverable: '2 priority sections with question-led H2s + 5 core FAQs' },
  { discipline: 'GEO', effort: 15, deliverable: 'Abbott India Ltd entity consistency + 40-prompt baseline across 4 AI engines' },
];

export const NINETY_DAY_PHASES = [
  {
    phase: 'Days 1–30',
    title: 'Audit & Foundation',
    bullets: [
      'Baseline audit for SEO, AEO & GEO across 60 keywords, 30 questions & 40 AI prompts',
      'Search Console, GA4 & retailer click-out event setup',
      'Confirm & remove noindex tag; publish MLR-approved Master Fact Sheet',
      'Audit top 5 pharmacy listings (1mg, PharmEasy, Apollo, Netmeds, Truemeds)',
    ],
  },
  {
    phase: 'Days 31–60',
    title: 'Build & Publish',
    bullets: [
      'Turn brand page into consolidated Limcee Hub with variant sections (500, Zinc, Active, Gummies, Plus)',
      'Deploy Product & FAQ structured data for machine readability',
      'Publish question-led FAQ hub + first priority answer blocks',
      'Submit evidence-backed retailer listing correction requests & expand links beyond Amazon',
    ],
  },
  {
    phase: 'Days 61–90',
    title: 'Scale & Prove',
    bullets: [
      'Publish Dosage, Safety & Side Effects guides with named medical reviewer',
      'Pursue third-party healthcare editorial placements & compliant Q&A',
      'Deliver first full AI-visibility comparison report (mention, citation & accuracy rates)',
      '90-day performance review and Months 4–6 expansion plan',
    ],
  },
];

export const SIX_MONTH_PLAN = [
  {
    month: 'Month 1',
    focus: 'Fix & Baseline',
    contentCategory: 'Product Facts · Master Limcee Fact Sheet (700–900w)',
    actions: 'Confirm & remove noindex; submit sitemap; set readable URL; baseline 60 keywords, 30 questions & 40 AI prompts; write Master Fact Sheet.',
    tracking: 'URL audit · Keyword-to-URL map · 30/40 AI prompt baseline records',
  },
  {
    month: 'Month 2',
    focus: 'Core Brand Structure',
    contentCategory: 'Hub & Variants · Limcee 500, Zinc, Active, Gummies, Plus',
    actions: 'Build consolidated Limcee Hub with separate variant sections; add Product & FAQ schema; send listing correction requests; launch 1–2 reviewed blogs & 2–4 pitches.',
    tracking: 'Listing issue log · 1–2 blogs · 2–4 editorial pitches · SERP/AI re-check',
  },
  {
    month: 'Month 3',
    focus: 'PAA Content Expansion',
    contentCategory: 'Dosage & Safety · Empty stomach, daily use, kidney stones, side effects (first 15 Qs)',
    actions: 'Publish answer-first Dosage & Safety guides; answer 3–5 compliant Quora/Reddit questions; follow up on pharmacy listing corrections.',
    tracking: '2 content assets · 3–5 compliant Q&A posts · Keyword movement report',
  },
  {
    month: 'Month 4',
    focus: 'Variant & Special Groups',
    contentCategory: 'Special Groups & Comparison · Pregnancy, children, diabetics, skin/hair, Limcee vs Celin (next 15 Qs)',
    actions: 'Publish verified variant & comparison guides (never merging compositions); fix Apollo liquid wording, Truemeds storage, BigBasket empty copy, Flipkart blank seller & Practo 2021 content.',
    tracking: 'Variant-to-URL map · Retailer fix confirmations · 1–2 reviewed articles',
  },
  {
    month: 'Month 5',
    focus: 'Authority & AI Citations',
    contentCategory: 'Science & Authority · Immunity, collagen & antioxidant explainer (claims-locked)',
    actions: 'Pitch doctor-reviewed health publishers; publish short YouTube explainer with transcript; re-run fixed AI prompt set & track cited domains.',
    tracking: '2–4 editorial pitches · 4–6 approved social assets · AI citation delta',
  },
  {
    month: 'Month 6',
    focus: 'Review, Regional & Next Cycle',
    contentCategory: 'Seasonal & Long-Tail FAQ · Built from 5 months of GSC demand & Hindi queries',
    actions: 'Compare Month 6 vs Month 1 across rankings, retailer fixes, citations & AI accuracy; prune low-value placements; plan Hindi/regional & Months 7–12 scale.',
    tracking: 'Six-month performance report · Evidence log · Next-quarter plan',
  },
];

export const KPI_DASHBOARD_ROWS = [
  {
    kpi: 'Generic AI Mention Rate',
    measurement: '30 non-branded prompts × 4 engines (120 observations): valid mentions ÷ total valid × 100',
    target: '25% of eligible observations',
  },
  {
    kpi: 'AI Citation Rate',
    measurement: 'Observations citing/linking a relevant approved source ÷ total valid × 100',
    target: '15% (GEO prompt target 14–42%)',
  },
  {
    kpi: 'Branded Answer Accuracy',
    measurement: 'Audit identity, strength (100mg + 400mg), flavour, manufacturer, storage & usage facts',
    target: '90%+ factual accuracy (100% on audited pages)',
  },
  {
    kpi: 'Target Keyword Visibility',
    measurement: 'Track fixed 60 Google India keywords monthly (country/device/date logged)',
    target: '20%–50% in Top 10 (Base: 35% / ~21 of 60)',
  },
  {
    kpi: 'AEO / PAA Coverage',
    measurement: 'Track 30 priority questions for Featured Snippet, PAA & AI Overview presence',
    target: '17%–47% answered (Base: 33% / ~10 of 30)',
  },
  {
    kpi: 'Retailer Listing Coverage',
    measurement: 'Verified live URLs audited vs correction requests submitted & confirmed fixed',
    target: '8–12 URLs audited monthly · 3–5 fixes sent',
  },
  {
    kpi: 'Off-Page Quality Placements',
    measurement: 'Live, indexable editorial/community placements & referral clicks where accessible',
    target: '2–4 quality placements pursued/mo (no link farms)',
  },
  {
    kpi: 'Execution Completion',
    measurement: 'Completed controllable deliverables ÷ planned monthly deliverables',
    target: '90%+ monthly completion',
  },
];

export const COMPLIANCE_PILLARS = [
  {
    title: 'Claims-Locked Copy',
    description: 'Every piece uses strictly approved claims from Abbott’s product label: antioxidant protection, immunity support, and collagen formation. Never claim Limcee cures acne, hair fall, grey hair, or infections.',
  },
  {
    title: 'MLR Review Before Publishing',
    description: 'All dosage, safety, side-effect, and competitor comparison content passes Abbott’s Medical, Legal & Regulatory (MLR) sign-off prior to publication.',
  },
  {
    title: 'Named Reviewer & Citations',
    description: 'Every answer cites Abbott-approved PI and credible clinical references with a named medical reviewer and review date — meeting Google YMYL standards.',
  },
  {
    title: 'Zero Black-Hat Tactics',
    description: 'No fake Google Business Profiles for a tablet, no fake reviews or astroturfing on Reddit/Quora, no bulk link farms, and no guarantees on third-party AI/SERP algorithms.',
  },
];

export const TEAM_TOOLKIT = {
  yearsExperience: '5+ years',
  teamSize: '8 SEO specialists',
  capabilities: [
    'On-page, technical & off-page SEO',
    'AEO, GEO & AI Overview optimisation',
    'Search Console & GA4 lead/event analytics',
    'Merchant Center & marketplace feed optimisation',
    'WordPress, Shopify & PHP architectures',
    'Google & Meta Ads performance integration',
  ],
  tools: ['SEMrush', 'Screaming Frog', 'PageSpeed Insights', 'Google Search Console', 'Google Analytics 4', 'MerchantWords'],
};

export const VERIFIED_SOURCE_LEDGER = [
  { label: 'Abbott India · Limcee Page (noindex)', url: 'https://in.medicines.abbott/?p=161365', category: 'Owned Brand' },
  { label: 'Abbott India · robots.txt', url: 'https://in.medicines.abbott/robots.txt', category: 'Technical' },
  { label: 'Abbott Official Product Reference', url: 'https://www.abbott.in/products/l.html', category: 'Owned Brand' },
  { label: 'Abbott Pharmaceuticals Catalogue', url: 'https://www.abbott.in/products/business-areas/pharmaceuticals.html', category: 'Owned Brand' },
  { label: 'Abbott Limcee PI PDF (05-Feb-2025)', url: 'https://www.abbottsmartpack.in/wp-content/uploads/2025/02/Limcee_PI.pdf', category: 'Regulatory' },
  { label: 'Tata 1mg · Limcee Chewable (18,803 ratings)', url: 'https://www.1mg.com/otc/limcee-tablet-otc173959', category: 'Retailer' },
  { label: 'Tata 1mg · Limcee Brand Hub (4 SKUs)', url: 'https://www.1mg.com/brands/limcee-bGltY2Vl', category: 'Retailer' },
  { label: 'Tata 1mg · Celin 500 Benchmark (248 ratings)', url: 'https://mars.1mg.com/otc/celin-chewable-tablet-otc600959', category: 'Competitor' },
  { label: 'PharmEasy · Limcee 500mg Orange 15s', url: 'https://pharmeasy.in/health-care/products/limcee-500mg-orange-flavour-chewable-tablets-15-s-176340', category: 'Retailer' },
  { label: 'Netmeds · Limcee 500mg (19 FAQs)', url: 'https://www.netmeds.com/prescriptions/limcee-orange-flavour-500mg-chewable-tablet-15s', category: 'Retailer' },
  { label: 'Apollo Pharmacy · Limcee 500mg / Zinc', url: 'https://www.apollopharmacy.in/otc/limcee-500mg-tablet', category: 'Retailer' },
  { label: 'Truemeds · Limcee Orange 500mg', url: 'https://www.truemeds.in/otc/limcee-chew-orange-500-mg-tablet-15-tm-tacr1-021892', category: 'Retailer' },
  { label: 'BigBasket · Limcee 500mg 15 pcs', url: 'https://bigbasket.com/pd/40323622/limcee-vitamin-c-chewable-tablet-500-mg-orange-flavour-15-pcs', category: 'Quick-Commerce' },
  { label: 'Flipkart · Limcee 500mg (4.3★ · 140 ratings)', url: 'https://www.flipkart.com/limcee-vitamin-c-500mg-chewable-tablets/p/itm8a5a2b9940356', category: 'Marketplace' },
  { label: 'Practo · Limcee Info (Last Updated 2021)', url: 'https://www.practo.com/medicine-info/limcee-tablet-47462', category: 'Health Portal' },
  { label: 'Metropolis Healthcare · 1,700w Blog', url: 'https://www.metropolisindia.com/blog/medicine/limcee-tablet-uses-benefits', category: 'Health Portal' },
  { label: 'Niva Bupa · Limcee Uses & Benefits', url: 'https://www.nivabupa.com/health-wellness-articles/limcee-tablet-uses-benefits.html', category: 'Health Portal' },
  { label: 'Conductor · Healthcare AEO/GEO Benchmarks', url: 'https://conductor.com/academy/health-care-aeo-geo-benchmarks', category: 'Research' },
  { label: 'OtterlyAI · Pharma AI Citation Study', url: 'https://otterly.ai/blog/what-pharma-brands-reveal-about-ai-search-insights-from-komm-passion-citation-study/', category: 'Research' },
  { label: 'EMARKETER · AI Citations & Pharma Brands', url: 'https://www.emarketer.com/content/ai-citations-reward-pharma-brands-with-stronger-consumer-visibility--name-recognition', category: 'Research' },
];

export const LIMITATIONS_NOTES = [
  'No Search Console, GA4, or Indian keyword-tool access was available during the Nov 2026 baseline audit; SEMrush figures (Dec 2026) are tool estimates, not guaranteed clicks.',
  'Live AI-engine prompt testing in ChatGPT, Gemini, Perplexity, and Google AI Mode is scheduled in Week 1 to replace the 5% GEO placeholder with measured actuals.',
  'Amazon India blocks automated retrieval, so rating, A+ content, and reviews were not parsed directly (MerchantWords provides Amazon India keyword demand).',
  'Reddit, Quora, and YouTube coverage for OTC Limcee must be filtered manually to exclude unrelated tablet-computer discussions.',
  'Where we lack direct CMS or retailer account access, we submit evidence-backed correction requests and track outreach without guaranteeing third-party acceptance.',
];
