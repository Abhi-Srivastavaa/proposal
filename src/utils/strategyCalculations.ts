import {
  KeywordRow,
  OffPageChannel,
  PROJECTION_METRICS,
  RetailerListing,
  ScenarioKey,
  SpreadsheetTaskRow,
} from '../data/proposalData';

export interface ProjectionSeriesPoint {
  label: string;
  monthIndex: number;
  value: number;
}

/**
 * Generates a 7-point trajectory (Now, M1..M6)
 * anchored strictly to the report's Now, Month 3, and Month 6 targets.
 */
export function getProjectionSeries(
  metricKey: 'seo' | 'aeo' | 'geo',
  scenario: ScenarioKey
): ProjectionSeriesPoint[] {
  const metric = PROJECTION_METRICS.find((m) => m.key === metricKey);
  if (!metric) {
    throw new Error(`Unknown metric key: ${metricKey}`);
  }

  const now = metric.now;
  const m3 = metric.month3[scenario];
  const m6 = metric.month6[scenario];

  // For Month 1: Conservative slips noindex fix to M2 so SEO/AEO stay at 0% in M1.
  const m1 =
    metricKey === 'geo'
      ? Math.round(now + (m3 - now) * 0.25)
      : scenario === 'conservative'
        ? 0
        : Math.max(1, Math.round(m3 * 0.25));

  const m2 = Math.round(m1 + (m3 - m1) * 0.55);
  const m4 = Math.round(m3 + (m6 - m3) * 0.34);
  const m5 = Math.round(m3 + (m6 - m3) * 0.68);

  return [
    { label: 'Now', monthIndex: 0, value: now },
    { label: 'M1', monthIndex: 1, value: m1 },
    { label: 'M2', monthIndex: 2, value: m2 },
    { label: 'M3', monthIndex: 3, value: m3 },
    { label: 'M4', monthIndex: 4, value: m4 },
    { label: 'M5', monthIndex: 5, value: m5 },
    { label: 'M6', monthIndex: 6, value: m6 },
  ];
}

export function calculateEstimatedCount(percent: number, totalTracked: number): number {
  return Math.round((percent / 100) * totalTracked);
}

/**
 * Computes social proof multiplier between Limcee and Celin on Tata 1mg.
 */
export function calculateReviewAdvantageMultiplier(
  primaryRatings: number,
  competitorRatings: number
): number {
  if (competitorRatings <= 0) return 0;
  return Math.round(primaryRatings / competitorRatings);
}

/**
 * Calculates AI visibility rates as defined in the Discoverability Report:
 * rate = (matching / totalValid) * 100, rounded to 1 decimal place.
 */
export function calculateVisibilityRate(matchingObservations: number, totalValidObservations: number): number {
  if (totalValidObservations <= 0 || matchingObservations < 0) return 0;
  const clamped = Math.min(matchingObservations, totalValidObservations);
  return Math.round((clamped / totalValidObservations) * 1000) / 10;
}

export function filterRetailerListings(
  listings: RetailerListing[],
  statusFilter: 'ALL' | 'CRITICAL' | 'GAP' | 'STRENGTH' | 'STALE',
  searchTerm: string
): RetailerListing[] {
  const q = searchTerm.trim().toLowerCase();
  return listings.filter((item) => {
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    const matchesSearch =
      !q ||
      item.platform.toLowerCase().includes(q) ||
      item.findings.toLowerCase().includes(q) ||
      item.discrepancyOrGap.toLowerCase().includes(q) ||
      item.pageType.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });
}

export function filterKeywords(
  keywords: KeywordRow[],
  sourceFilter: 'ALL' | 'Semrush' | 'MerchantWords' | 'Month 1 Focus',
  searchTerm: string
): KeywordRow[] {
  const q = searchTerm.trim().toLowerCase();
  return keywords.filter((kw) => {
    const matchesSource = sourceFilter === 'ALL' || kw.source === sourceFilter;
    const matchesQuery =
      !q ||
      kw.keyword.toLowerCase().includes(q) ||
      kw.intent.toLowerCase().includes(q) ||
      kw.recommendedRole.toLowerCase().includes(q);
    return matchesSource && matchesQuery;
  });
}

export function filterOffPageChannels(
  channels: OffPageChannel[],
  categoryFilter: 'ALL' | OffPageChannel['category'],
  searchTerm: string
): OffPageChannel[] {
  const q = searchTerm.trim().toLowerCase();
  return channels.filter((ch) => {
    const matchesCategory = categoryFilter === 'ALL' || ch.category === categoryFilter;
    const matchesQuery =
      !q ||
      ch.platform.toLowerCase().includes(q) ||
      ch.activityType.toLowerCase().includes(q) ||
      ch.keywords.toLowerCase().includes(q) ||
      ch.governanceNote.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function filterSpreadsheetTasks(
  tasks: SpreadsheetTaskRow[],
  phaseFilter: 'ALL' | SpreadsheetTaskRow['phaseGroup'],
  searchTerm: string
): SpreadsheetTaskRow[] {
  const q = searchTerm.trim().toLowerCase();
  return tasks.filter((row) => {
    const matchesPhase = phaseFilter === 'ALL' || row.phaseGroup === phaseFilter;
    const matchesQuery =
      !q ||
      String(row.sno).includes(q) ||
      row.activityAsset.toLowerCase().includes(q) ||
      row.targetUrlPlatform.toLowerCase().includes(q) ||
      row.keywordCluster.toLowerCase().includes(q) ||
      row.executionDeliverable.toLowerCase().includes(q) ||
      row.kpiMeasurement.toLowerCase().includes(q);
    return matchesPhase && matchesQuery;
  });
}
