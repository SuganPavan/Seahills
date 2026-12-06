import type { APIRoute } from 'astro';
import { portBlairRooms } from '../data/portBlairRooms';
import { havelockRooms } from '../data/havelockRooms';
import { RESORT_PACKAGES } from '../data/packagesData';
import { portBlairActivities, portBlairNearbyPlaces, portBlairPackages } from '../data/portBlairExperiences';
import { havelockActivities, havelockNearbyPlaces } from '../data/havelockExperiences';
import { BLOG_POSTS } from '../data/blogsData';

const staticPaths = [
  '/',
  '/sri-vijaya-puram-port-blair',
  '/havelock',
  '/rooms',
  '/port-blair/rooms',
  '/packages',
  '/offers',
  '/book-now',
  '/blogs',
  '/port-blair/packages',
  '/experiences',
  '/port-blair/activities',
  '/port-blair/nearby',
  '/havelock/activities',
  '/havelock/nearby',
  '/havelock/dining',
  '/havelock/meetings-events',
  '/gallery',
  '/about-us',
  '/contact-us',
];

export const GET: APIRoute = ({ site }) => {
  const SITE = (site ? site.toString() : 'https://seahills.vercel.app').replace(/\/+$/, '');
  const urls = new Set<string>([
    ...staticPaths,
    ...portBlairRooms.map((r) => `/port-blair/rooms/${r.slug}`),
    ...havelockRooms.map((r) => `/havelock/rooms/${r.slug}`),
    ...RESORT_PACKAGES.map((p) => `/packages/${p.slug}`),
    ...portBlairPackages.map((p) => `/port-blair/packages/${p.slug}`),
    ...portBlairActivities.map((a) => `/port-blair/activities/${a.slug}`),
    ...portBlairNearbyPlaces.map((n) => `/port-blair/nearby/${n.slug}`),
    ...havelockActivities.map((a) => `/havelock/activities/${a.slug}`),
    ...havelockNearbyPlaces.map((n) => `/havelock/nearby/${n.slug}`),
    ...BLOG_POSTS.map((b) => `/blogs/${b.slug}`),
  ]);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from(urls)
  .map((p) => {
    const loc = p === '/' ? `${SITE}/` : `${SITE}${p}`;
    const priority = p === '/' ? '1.0' : ['/sri-vijaya-puram-port-blair', '/havelock', '/rooms', '/packages', '/offers', '/book-now'].includes(p) ? '0.9' : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
