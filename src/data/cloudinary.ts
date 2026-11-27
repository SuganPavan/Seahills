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
