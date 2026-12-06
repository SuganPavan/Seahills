import { runVisitorJourney, COMMON_THRESHOLDS, SUMMARY_TREND_STATS } from './journeys.js';

// Profile 1: Smoke Test — 5 VUs for 1 minute total (10s ramp-up, 40s hold, 10s ramp-down)
export const options = {
  summaryTrendStats: SUMMARY_TREND_STATS,
  stages: [
    { duration: '10s', target: 5 },
    { duration: '40s', target: 5 },
    { duration: '10s', target: 0 },
  ],
  thresholds: COMMON_THRESHOLDS,
};

export default function () {
  runVisitorJourney();
}
