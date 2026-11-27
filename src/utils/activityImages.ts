import { cld, cldList } from '../data/cloudinary';

const ACTIVITY_KEYWORDS: Record<string, string[]> = {
  'scuba-diving': ['scuba'],
  snorkelling: ['snorkel'],
  'sea-walking': ['seawalk'],
  'glass-bottom-boat-ride': ['glassbottom', 'glass'],
  'semi-submarine-ride': ['semisubmarine', 'submarine', 'semi'],
  'jet-skiing': ['jetski', 'jet'],
  parasailing: ['parasail'],
  'seakart-ride': ['seakart'],
  kayaking: ['kayak'],
  'dinner-cruise': ['dinnercruise', 'dinner', 'cruise'],
  'game-fishing': ['gamefishing', 'fishing', 'game'],
};

function getActivityEntries() {
  const all = cldList('/images/Activity', /\.(webp|avif|png|jpe?g)$/i);
  const webp = all.filter((e) => /\.webp$/i.test(e.name));
  return webp.length > 0 ? webp : all;
}

export function resolveActivityImage(slug: string, fallback: string): string {
  const entries = getActivityEntries();
  if (!entries.length) return cld(fallback);

  const normalizedSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
  const keywords = ACTIVITY_KEYWORDS[slug] ?? [normalizedSlug];

  for (const entry of entries) {
    const base = entry.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (base === normalizedSlug) {
      return entry.url;
    }
  }

  for (const kw of keywords) {
    const match = entries.find((entry) =>
      entry.name.toLowerCase().replace(/[^a-z0-9]/g, '').includes(kw)
    );
    if (match) {
      return match.url;
    }
  }

  return cld(fallback);
}
