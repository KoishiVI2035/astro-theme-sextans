import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import config from '../../sextans.config';
import { withBase } from '../utils/url';

/**
 * Machine-readable Markdown site index following llmstxt.org conventions.
 */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL(config.site.url || 'https://example.com');
  const abs = (path: string) => new URL(withBase(path), origin).href;

  const posts = (await getCollection('blog'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const lines: string[] = [
    `# ${config.site.title}`,
    '',
    `> ${config.site.description}`,
    '',
    `Author: ${config.profile.name} (${config.profile.role})`,
    `Home: ${abs('/')}`,
    '',
    '## Notes',
    ...posts.map(
      (p) =>
        `- [${p.data.title}](${abs(`/blog/${p.id}/`)}) (${p.data.pubDate.toISOString().slice(0, 10)}): ${p.data.description}`,
    ),
    '',
    '## Projects',
    ...config.projects.map((p) => `- [${p.name}](${p.repoUrl}): ${p.summary}`),
    '',
    '## Feeds & Maps',
    `- [Archive](${abs('/blog/')})`,
    `- [Forge Gallery](${abs('/projects/')})`,
    `- [About](${abs('/about/')})`,
    `- [RSS Feed](${abs('/rss.xml')})`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
