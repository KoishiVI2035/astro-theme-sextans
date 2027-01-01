import type { APIRoute } from 'astro';
import config from '../../sextans.config';
import { withBase } from '../utils/url';

/**
 * Generate RFC-compliant robots.txt with an absolute Sitemap URL derived from Astro.site + base.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(config.site.url || 'https://example.com');
  const sitemapUrl = new URL(withBase('/sitemap-index.xml'), origin).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
