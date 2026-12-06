import { runVisitorJourney, COMMON_THRESHOLDS, SUMMARY_TREND_STATS } from './journeys.js';

// Profile 6: Stress Test — gradual ramp to 250 VUs (run ONLY after 5/10/25/50/100 VU tests pass)
export const options = {
  summaryTrendStats: SUMMARY_TREND_STATS,
  stages: [
    { duration: '45s', target: 50 },
    { duration: '45s', target: 125 },
    { duration: '1m', target: 250 },
    { duration: '2m', target: 250 },
    { duration: '45s', target: 0 },
  ],
  thresholds: COMMON_THRESHOLDS,
};

export default function () {
  runVisitorJourney();
}
