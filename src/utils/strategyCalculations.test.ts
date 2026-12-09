import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPETITOR_COMPARISON,
  KEYWORD_UNIVERSE,
  OFF_PAGE_CHANNELS,
  RETAILER_LISTINGS,
  SPREADSHEET_54_TASKS,
} from '../data/proposalData';
import {
  calculateEstimatedCount,
  calculateReviewAdvantageMultiplier,
  calculateVisibilityRate,
  filterKeywords,
  filterOffPageChannels,
  filterRetailerListings,
  filterSpreadsheetTasks,
  getProjectionSeries,
} from './strategyCalculations';

test('getProjectionSeries anchors accurately to Now, Month 3, and Month 6 report targets', () => {
  const seoBase = getProjectionSeries('seo', 'base');
  assert.equal(seoBase.length, 7);
  assert.equal(seoBase[0].value, 0);
  assert.equal(seoBase[3].value, 16);
  assert.equal(seoBase[6].value, 35);

  const seoConservative = getProjectionSeries('seo', 'conservative');
  assert.equal(seoConservative[1].value, 0, 'Conservative noindex fix slips to Month 2');
  assert.equal(seoConservative[3].value, 8);
  assert.equal(seoConservative[6].value, 20);

  const geoOptimistic = getProjectionSeries('geo', 'optimistic');
  assert.equal(geoOptimistic[0].value, 5);
  assert.equal(geoOptimistic[3].value, 20);
  assert.equal(geoOptimistic[6].value, 42);
});

test('calculateEstimatedCount maps percentages to tracked keyword/question/prompt counts', () => {
  assert.equal(calculateEstimatedCount(35, 60), 21);
  assert.equal(calculateEstimatedCount(33, 30), 10);
  assert.equal(calculateEstimatedCount(28, 40), 11);
});

test('calculateReviewAdvantageMultiplier reflects Limcee 75x rating lead over Celin', () => {
  const multiplier = calculateReviewAdvantageMultiplier(
    COMPETITOR_COMPARISON.limcee.ratings1mg,
    COMPETITOR_COMPARISON.celin.ratings1mg
  );
  assert.equal(multiplier, 76); // 18803 / 248 = 75.81 -> ~75-76x
  assert.equal(calculateReviewAdvantageMultiplier(100, 0), 0);
});

test('calculateVisibilityRate computes mention and citation percentages safely', () => {
  assert.equal(calculateVisibilityRate(30, 120), 25);
  assert.equal(calculateVisibilityRate(18, 120), 15);
  assert.equal(calculateVisibilityRate(110, 120), 91.7);
  assert.equal(calculateVisibilityRate(10, 0), 0);
});

test('filterRetailerListings filters by status and search text', () => {
  const critical = filterRetailerListings(RETAILER_LISTINGS, 'CRITICAL', '');
  assert.equal(critical.length, 2);
  assert.ok(critical.some((r) => r.platform === 'Truemeds'));
  assert.ok(critical.some((r) => r.platform === 'Apollo Pharmacy'));

  const apolloSearch = filterRetailerListings(RETAILER_LISTINGS, 'ALL', 'liquid');
  assert.equal(apolloSearch.length, 1);
  assert.equal(apolloSearch[0].platform, 'Apollo Pharmacy');
});

test('filterKeywords and filterOffPageChannels filter accurately', () => {
  const mw = filterKeywords(KEYWORD_UNIVERSE, 'MerchantWords', '');
  assert.equal(mw.length, 4);

  const hindi = filterKeywords(KEYWORD_UNIVERSE, 'ALL', 'hindi');
  assert.equal(hindi.length, 1);
  assert.equal(hindi[0].volume, '33.1K');

  const socialChannels = filterOffPageChannels(OFF_PAGE_CHANNELS, 'Social', '');
  assert.equal(socialChannels.length, 3);

  const reddit = filterOffPageChannels(OFF_PAGE_CHANNELS, 'ALL', 'astroturfing');
  assert.equal(reddit.length, 1);
  assert.equal(reddit[0].platform, 'Reddit');
});

test('filterSpreadsheetTasks covers all 54 tasks and filters by phase and text', () => {
  assert.equal(SPREADSHEET_54_TASKS.length, 54);
  const kpiPhase = filterSpreadsheetTasks(SPREADSHEET_54_TASKS, 'AI Prompt & KPI Benchmarks (47–54)', '');
  assert.equal(kpiPhase.length, 8);
  const geoMatch = filterSpreadsheetTasks(SPREADSHEET_54_TASKS, 'ALL', 'Gummies');
  assert.ok(geoMatch.length >= 2);
  const sno32 = filterSpreadsheetTasks(SPREADSHEET_54_TASKS, 'ALL', 'Retailer listing optimisation');
  assert.equal(sno32[0].sno, 32);
});
