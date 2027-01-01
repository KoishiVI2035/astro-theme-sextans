import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from 'rehype-external-links';
import sextansConfig from './sextans.config';

try {
  process.loadEnvFile?.();
} catch {
  // .env is optional
}

const SITE_URL = process.env.SITE_URL || sextansConfig.site.url || 'https://example.com';
const BASE_PATH = process.env.SITE_BASE || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'material-theme-lighter',
        dark: 'material-theme-palenight',
      },
      wrap: true,
    },
    rehypePlugins: [
      [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
    ],
  },
});
