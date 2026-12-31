import type { CollectionEntry } from 'astro:content';
import config from '../../sextans.config';
import { getUI } from '../i18n';
import type { ConstellationDomainConfig, DomainKey } from '../types/config';

export interface AffinityMeta extends ConstellationDomainConfig {
  key: DomainKey;
}

export const AFFINITIES: Record<DomainKey, AffinityMeta> = {
  notes: { key: 'notes', ...config.constellations.notes },
  forge: { key: 'forge', ...config.constellations.forge },
};

export const AFFINITY_LIST: AffinityMeta[] = [AFFINITIES.notes, AFFINITIES.forge];

/**
 * Infer whether a post belongs to 'forge' (projects/builds) or 'notes' (essays/logs).
 * Explicit frontmatter `affinity` always takes precedence.
 */
export function resolvePostAffinities(post: CollectionEntry<'blog'>): DomainKey[] {
  if (post.data.affinity) return [post.data.affinity];

  const text = `${post.data.title} ${post.data.description} ${post.data.tags.join(' ')}`.toLowerCase();
  if (/(deploy|open-source|cli|tool|server|self-hosted|systemd|docker|theme|部署|开源|工具|服务器)/.test(text)) {
    return ['forge'];
  }
  return ['notes'];
}

export function primaryPostAffinity(post: CollectionEntry<'blog'>): DomainKey {
  return resolvePostAffinities(post)[0];
}

export interface ConstellationSlot {
  slotIndex: number;
  domain: DomainKey;
  dx: number;
  dy: number;
  mx: number;
  my: number;
  item: {
    id: string;
    title: string;
    date: string;
    href: string;
    kindLabel: string;
  } | null;
}

export interface ConstellationGraph {
  domain: DomainKey;
  meta: AffinityMeta;
  slots: ConstellationSlot[];
  edges: [number, number][];
  litCount: number;
  labelX: number;
  labelY: number;
}

// Left Sky: Crescent-Quill open arc (7 slots)
const NOTES_DESKTOP_COORDS: [number, number][] = [
  [520, 340],
  [456, 286],
  [378, 258],
  [302, 286],
  [258, 352],
  [322, 410],
  [416, 376],
];

const NOTES_MOBILE_COORDS: [number, number][] = [
  [288, 128],
  [242, 86],
  [182, 66],
  [118, 88],
  [78, 136],
  [134, 174],
  [212, 148],
];

const NOTES_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [1, 6],
];

// Right Sky: Orion-Hourglass silhouette (7 slots)
const FORGE_DESKTOP_COORDS: [number, number][] = [
  [962, 274],
  [1048, 344],
  [1136, 266],
  [1146, 420],
  [954, 422],
  [1050, 224],
  [1214, 336],
];

const FORGE_MOBILE_COORDS: [number, number][] = [
  [118, 92],
  [192, 134],
  [266, 86],
  [272, 174],
  [112, 176],
  [192, 54],
  [326, 128],
];

const FORGE_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 5],
  [5, 2],
  [1, 4],
  [1, 3],
  [4, 3],
  [2, 6],
];

/**
 * Build both sculpted constellations from published posts and configured projects.
 * Projects paired with an article via `articleSlug` merge into a single star to avoid duplicates.
 */
export function buildConstellations(posts: CollectionEntry<'blog'>[]): {
  notes: ConstellationGraph;
  forge: ConstellationGraph;
} {
  const ui = getUI(config.site.lang);
  const published = posts
    .filter((p) => !p.data.draft)
    .sort((a, b) => {
      const af = a.data.featured ? 1 : 0;
      const bf = b.data.featured ? 1 : 0;
      if (af !== bf) return bf - af;
      return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
    });

  const postById = new Map(published.map((p) => [p.id, p]));
  const consumedPostIds = new Set<string>();
  const forgeItems: NonNullable<ConstellationSlot['item']>[] = [];

  for (const proj of config.projects) {
    const linkedPost = proj.articleSlug ? postById.get(proj.articleSlug) : undefined;
    if (linkedPost) {
      consumedPostIds.add(linkedPost.id);
      forgeItems.push({
        id: `forge-${proj.id}`,
        title: `${proj.name} · ${linkedPost.data.title}`,
        date: linkedPost.data.pubDate.toISOString().slice(0, 10),
        href: `/blog/${linkedPost.id}/`,
        kindLabel: ui.home.kindProject(proj.categoryLabel),
      });
    } else {
      forgeItems.push({
        id: `forge-${proj.id}`,
        title: proj.name,
        date: proj.year,
        href: '/projects/',
        kindLabel: ui.home.kindProject(proj.categoryLabel),
      });
    }
  }

  for (const post of published) {
    if (consumedPostIds.has(post.id)) continue;
    if (primaryPostAffinity(post) === 'forge') {
      forgeItems.push({
        id: `post-${post.id}`,
        title: post.data.title,
        date: post.data.pubDate.toISOString().slice(0, 10),
        href: `/blog/${post.id}/`,
        kindLabel: ui.home.kindForgePost,
      });
    }
  }

  const notesItems: NonNullable<ConstellationSlot['item']>[] = published
    .filter((p) => !consumedPostIds.has(p.id) && primaryPostAffinity(p) === 'notes')
    .map((post) => ({
      id: `post-${post.id}`,
      title: post.data.title,
      date: post.data.pubDate.toISOString().slice(0, 10),
      href: `/blog/${post.id}/`,
      kindLabel: ui.home.kindNotePost,
    }));

  const buildSlots = (
    domain: DomainKey,
    desktopCoords: [number, number][],
    mobileCoords: [number, number][],
    items: NonNullable<ConstellationSlot['item']>[],
  ): ConstellationSlot[] =>
    desktopCoords.map(([dx, dy], idx) => ({
      slotIndex: idx,
      domain,
      dx,
      dy,
      mx: mobileCoords[idx][0],
      my: mobileCoords[idx][1],
      item: items[idx] ?? null,
    }));

  return {
    notes: {
      domain: 'notes',
      meta: AFFINITIES.notes,
      slots: buildSlots('notes', NOTES_DESKTOP_COORDS, NOTES_MOBILE_COORDS, notesItems),
      edges: NOTES_EDGES,
      litCount: Math.min(notesItems.length, NOTES_DESKTOP_COORDS.length),
      labelX: 382,
      labelY: 190,
    },
    forge: {
      domain: 'forge',
      meta: AFFINITIES.forge,
      slots: buildSlots('forge', FORGE_DESKTOP_COORDS, FORGE_MOBILE_COORDS, forgeItems),
      edges: FORGE_EDGES,
      litCount: Math.min(forgeItems.length, FORGE_DESKTOP_COORDS.length),
      labelX: 1050,
      labelY: 162,
    },
  };
}
