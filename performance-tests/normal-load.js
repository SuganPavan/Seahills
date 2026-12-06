import { runVisitorJourney, COMMON_THRESHOLDS, SUMMARY_TREND_STATS } from './journeys.js';

// Profiles 2 & 3: Normal Load — 10 VUs (2m) or 25 VUs (3m)
// Select via: k6 run -e PROFILE=10vu normal-load.js  OR  k6 run -e PROFILE=25vu normal-load.js
const profile = (__ENV.PROFILE || '10vu').toLowerCase();

const stagePresets = {
  '10vu': [
    { duration: '20s', target: 10 },
    { duration: '1m20s', target: 10 },
    { duration: '20s', target: 0 },
  ],
  '25vu': [
    { duration: '30s', target: 25 },
    { duration: '2m', target: 25 },
    { duration: '30s', target: 0 },
  ],
};

export const options = {
  summaryTrendStats: SUMMARY_TREND_STATS,
  stages: stagePresets[profile] || stagePresets['10vu'],
  thresholds: COMMON_THRESHOLDS,
};

export default function () {
  runVisitorJourney();
}
