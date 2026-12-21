import manifest from './cloudinaryManifest.json';

const manifestMap = manifest as Record<string, string>;

/**
 * Resolves a local public path (e.g. "/images/Havelock/hero-aerial.jpg" or URI-encoded)
 * to its optimized Cloudinary CDN URL when present in cloudinaryManifest.json,
 * falling back to the original local path otherwise.
 */
export function cld(localPath: string): string {
  if (!localPath) return localPath;
  let decoded = localPath;
  try {
    decoded = decodeURI(localPath);
  } catch {
    decoded = localPath;
  }
  return manifestMap[decoded] || manifestMap[localPath] || localPath;
}

/**
 * Builds a responsive Cloudinary `srcset` string from an existing `res.cloudinary.com` URL
 * by varying only `w_<width>` (preserving `f_auto`, `q_auto`, `c_limit`, aspect ratio, and public ID).
 */
export function cldSrcSet(url: string, widths: number[] = [480, 800, 1200]): string | undefined {
  if (!url || !url.includes('res.cloudinary.com/') || !url.includes('/image/upload/')) {
    return undefined;
  }
  const match = url.match(/w_(\d+)/);
  const maxW = match ? Number(match[1]) : 1600;
  const usable = widths.filter((w) => w <= maxW);
  if (!usable.includes(maxW) && maxW > 0) usable.push(maxW);
  const unique = Array.from(new Set(usable)).sort((a, b) => a - b);
  if (unique.length < 2) return undefined;

  return unique
    .map((w) => {
      const sized = match
        ? url.replace(/w_\d+/, `w_${w}`)
        : url.replace('/image/upload/', `/image/upload/f_auto,q_auto:good,w_${w},c_limit/`);
      return `${sized} ${w}w`;
    })
    .join(', ');
}

/**
 * Lists all manifest entries whose local key starts with `prefix` (e.g. "/images/Havelock/Bamboo Saa Rooms/"),
 * optionally filtered by filename regex, sorted naturally by filename.
 */
export function cldList(prefix: string, filePattern?: RegExp): Array<{ key: string; name: string; url: string }> {
  const normalized = prefix.endsWith('/') ? prefix : `${prefix}/`;
  return Object.entries(manifestMap)
    .filter(([k]) => {
      if (!k.startsWith(normalized)) return false;
      const rest = k.slice(normalized.length);
      if (rest.includes('/')) return false;
      return filePattern ? filePattern.test(rest) : true;
    })
    .map(([key, url]) => ({
      key,
      name: key.slice(normalized.length),
      url,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}
