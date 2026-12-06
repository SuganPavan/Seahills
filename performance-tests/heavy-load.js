import { runVisitorJourney, COMMON_THRESHOLDS, SUMMARY_TREND_STATS } from './journeys.js';

// Profiles 4 & 5: Heavy Load — 50 VUs (5m) or 100 VUs (5m)
// Select via: k6 run -e PROFILE=50vu heavy-load.js  OR  k6 run -e PROFILE=100vu heavy-load.js
const profile = (__ENV.PROFILE || '50vu').toLowerCase();

const stagePresets = {
  '50vu': [
    { duration: '45s', target: 50 },
    { duration: '3m30s', target: 50 },
    { duration: '45s', target: 0 },
  ],
  '100vu': [
    { duration: '45s', target: 50 },
    { duration: '45s', target: 100 },
    { duration: '2m45s', target: 100 },
    { duration: '45s', target: 0 },
  ],
};

export const options = {
  summaryTrendStats: SUMMARY_TREND_STATS,
  stages: stagePresets[profile] || stagePresets['50vu'],
  thresholds: COMMON_THRESHOLDS,
};

export default function () {
  runVisitorJourney();
}
