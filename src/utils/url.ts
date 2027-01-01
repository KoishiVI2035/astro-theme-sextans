/**
 * Prefix an internal path with Astro's configured `base`, enabling seamless deployment
 * at both root domains (`/`) and subpath hosts such as GitHub Pages (`/repo-name/`).
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
