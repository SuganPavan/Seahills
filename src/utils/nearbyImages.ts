import { cld, cldList } from '../data/cloudinary';

const NEARBY_KEYWORDS: { matchTitle: string; keywords: string[] }[] = [
  { matchTitle: 'ross & smith', keywords: ['rosssmith', 'smith'] },
  { matchTitle: 'corbyn', keywords: ['corbyn'] },
  { matchTitle: 'cellular jail', keywords: ['cellular', 'kalapani', 'jail'] },
  { matchTitle: 'rajiv gandhi', keywords: ['rajivgandhi', 'watersports', 'marina'] },
  { matchTitle: 'north bay', keywords: ['northbay'] },
  { matchTitle: 'ross', keywords: ['rossisland', 'netaji', 'ross'] },
  { matchTitle: 'samudrika', keywords: ['samudrika'] },
  { matchTitle: 'anthropological', keywords: ['anthropological', 'zonal'] },
  { matchTitle: 'fisheries', keywords: ['fisheries'] },
  { matchTitle: 'chatham', keywords: ['chatham', 'sawmill'] },
  { matchTitle: 'chidiya tapu', keywords: ['chidiyatapu', 'chidiya', 'mundapahar'] },
  { matchTitle: 'mount harriet', keywords: ['harriet', 'manipur'] },
  { matchTitle: 'wandoor', keywords: ['wandoor'] },
  { matchTitle: 'jolly buoy', keywords: ['jollybuoy', 'jolly'] },
  { matchTitle: 'red skin', keywords: ['redskin'] },
  { matchTitle: 'cinque', keywords: ['cinque'] },
  { matchTitle: 'baratang', keywords: ['baratang', 'limestone'] },
  { matchTitle: 'diglipur', keywords: ['diglipur', 'saddle'] },
];

function getNearbyEntries() {
  const all = cldList('/images/NearBy_Location', /\.(webp|avif|png|jpe?g)$/i);
  const webp = all.filter((e) => /\.webp$/i.test(e.name));
  return webp.length > 0 ? webp : all;
}

export function resolveNearbyImage(
  title: string,
  fallback = 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp'
): string {
  const entries = getNearbyEntries();
  if (!entries.length) return cld(fallback);

  const lowerTitle = title.toLowerCase();
  const normalizedTitle = lowerTitle.replace(/[^a-z0-9]/g, '');

  for (const entry of entries) {
    const base = entry.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (base === normalizedTitle) {
      return entry.url;
    }
  }

  const rule = NEARBY_KEYWORDS.find((r) => lowerTitle.includes(r.matchTitle));
  if (rule) {
    for (const kw of rule.keywords) {
      const match = entries.find((entry) =>
        entry.name.toLowerCase().replace(/[^a-z0-9]/g, '').includes(kw)
      );
      if (match) {
        return match.url;
      }
    }
  }

  return cld(fallback);
}
