import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Counter } from 'k6/metrics';

export const BASE_URL = (__ENV.BASE_URL || 'http://127.0.0.1:4321').replace(/\/+$/, '');

// Strict local-only safety guard — never allow traffic to production, staging, or external domains.
if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(BASE_URL)) {
  throw new Error(
    `SAFETY ABORT: BASE_URL "${BASE_URL}" is not localhost or 127.0.0.1. External/production testing is prohibited.`
  );
}

export const http4xx = new Counter('http_4xx_responses');
export const http5xx = new Counter('http_5xx_responses');

export const ROOM_DETAIL_ROUTES = [
  '/havelock/rooms/bamboo-saa-rooms',
  '/havelock/rooms/la-bougainvillea-bathtub',
  '/port-blair/rooms/standard-rooms',
  '/port-blair/rooms/premium-deluxe-rooms',
  '/port-blair/rooms/premium-pool-view-suites',
  '/port-blair/rooms/premium-sea-view-suites',
  '/port-blair/rooms/vip-lounge-room',
];

export const BLOG_DETAIL_ROUTES = [
  '/blogs/andaman-nicobar-beach',
  '/blogs/havelock-island-guide-2025---best-beaches-ferry-activities',
  '/blogs/how-to-go-to-andaman-nicobar-islands',
  '/blogs/how-to-reach-radhanagar-beach-from-havelock',
  '/blogs/what-is-the-show-in-cellular-jail-port-blair',
];

export const COMMON_THRESHOLDS = {
  http_req_failed: ['rate<0.01'],
  http_req_duration: ['p(95)<2500'],
  http_5xx_responses: ['count==0'],
};

export const SUMMARY_TREND_STATS = ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'p(99)'];

function visitPage(route, label) {
  const url = `${BASE_URL}${route}`;
  const res = http.get(url, {
    tags: { route, page: label },
    headers: {
      Accept: 'text/html,application/xhtml+xml',
      'User-Agent': 'SeaHills-Local-k6-LoadTest/1.0',
    },
    timeout: '15s',
  });

  if (res.status >= 400 && res.status < 500) {
    http4xx.add(1, { route });
  } else if (res.status >= 500) {
    http5xx.add(1, { route });
  }

  check(res, {
    [`${label}: status is 200`]: (r) => r.status === 200,
    [`${label}: non-empty HTML`]: (r) =>
      typeof r.body === 'string' && r.body.length > 1000 && r.body.includes('<!DOCTYPE html'),
  });

  return res;
}

function think(minSec = 0.4, maxSec = 1.1) {
  sleep(minSec + Math.random() * (maxSec - minSec));
}

/**
 * Executes one realistic, read-only visitor journey across actual Sea Hills routes.
 * No forms, emails, payments, or external APIs are ever touched.
 */
export function runVisitorJourney() {
  const journeyIdx = (__VU + __ITER) % 3;

  if (journeyIdx === 0) {
    group('Journey A: Homepage -> Havelock -> Room Detail -> Offers', () => {
      visitPage('/', 'Homepage');
      think();
      visitPage('/havelock', 'Havelock');
      think();
      const hlRoom = ROOM_DETAIL_ROUTES[(__VU + __ITER) % 2];
      visitPage(hlRoom, 'Havelock Room Detail');
      think();
      visitPage('/offers', 'Offers');
      think();
    });
  } else if (journeyIdx === 1) {
    group('Journey B: Homepage -> Port Blair -> Rooms -> Room Detail', () => {
      visitPage('/', 'Homepage');
      think();
      visitPage('/sri-vijaya-puram-port-blair', 'Port Blair');
      think();
      visitPage('/rooms', 'Rooms');
      think();
      const pbRoom = ROOM_DETAIL_ROUTES[2 + ((__VU + __ITER) % 5)];
      visitPage(pbRoom, 'Port Blair Room Detail');
      think();
    });
  } else {
    group('Journey C: Homepage -> Blogs -> Blog Detail -> Gallery', () => {
      visitPage('/', 'Homepage');
      think();
      visitPage('/blogs', 'Blogs');
      think();
      const blogRoute = BLOG_DETAIL_ROUTES[(__VU + __ITER) % BLOG_DETAIL_ROUTES.length];
      visitPage(blogRoute, 'Blog Detail');
      think();
      visitPage('/gallery', 'Gallery');
      think();
    });
  }
}
