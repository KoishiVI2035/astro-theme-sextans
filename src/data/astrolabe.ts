import type { CollectionEntry } from 'astro:content';
import config from '../../sextans.config';
import { getUI } from '../i18n';
import { withBase } from '../utils/url';
import type { ConstellationDomainConfig, ConstellationPreset, DomainKey } from '../types/config';

export interface AffinityMeta extends ConstellationDomainConfig {
  key: DomainKey;
}

export const AFFINITIES: Record<DomainKey, AffinityMeta> = {
  notes: { key: 'notes', ...config.constellations.notes },
  forge: { key: 'forge', ...config.constellations.forge },
};

export const AFFINITY_LIST: AffinityMeta[] = [AFFINITIES.notes, AFFINITIES.forge];

/**
 * Built-in classical astronomical constellations on a normalized 0..100 local grid.
 * Simple, understated shapes that project cleanly into both desktop wings and mobile viewports.
 */
export const CONSTELLATION_PRESETS: Record<
  ConstellationPreset,
  { stars: [number, number][]; edges: [number, number][] }
> = {
  // Classic 5-star W silhouette
  cassiopeia: {
    stars: [
      [8, 34],
      [30, 68],
      [52, 40],
      [74, 72],
      [94, 24],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  // Classic 7-star Big Dipper ladle
  dipper: {
    stars: [
      [6, 36],
      [24, 24],
      [42, 36],
      [58, 48],
      [62, 82],
      [88, 78],
      [94, 42],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  // Quiet 5-star Lyra diamond with alpha star Vega
  lyra: {
    stars: [
      [18, 22],
      [42, 34],
      [66, 20],
      [82, 66],
      [56, 82],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
    ],
  },
  // Northern Cross (Cygnus)
  cygnus: {
    stars: [
      [50, 10],
      [50, 44],
      [50, 88],
      [14, 40],
      [86, 48],
      [32, 64],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 1],
      [1, 4],
      [1, 5],
    ],
  },
  // Compact 5-star Delphinus kite
  delphinus: {
    stars: [
      [20, 76],
      [46, 52],
      [62, 22],
      [86, 32],
      [70, 62],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
    ],
  },
  // Shallow 5-star Sextans astronomical arc
  sextans: {
    stars: [
      [12, 68],
      [34, 46],
      [56, 32],
      [78, 38],
      [92, 58],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
};

const BOUNDS = {
  notesDesktop: { xMin: 248, xMax: 526, yMin: 256, yMax: 416 },
  forgeDesktop: { xMin: 912, xMax: 1202, yMin: 232, yMax: 416 },
  mobile: { xMin: 64, xMax: 326, yMin: 60, yMax: 182 },
} as const;

function projectPoint(
  [nx, ny]: [number, number],
  box: { xMin: number; xMax: number; yMin: number; yMax: number },
): [number, number] {
  const cx = Math.max(0, Math.min(100, nx)) / 100;
  const cy = Math.max(0, Math.min(100, ny)) / 100;
  return [
    Math.round(box.xMin + cx * (box.xMax - box.xMin)),
    Math.round(box.yMin + cy * (box.yMax - box.yMin)),
  ];
}

function resolveShape(domain: DomainKey, cfg: ConstellationDomainConfig) {
  if (Array.isArray(cfg.stars) && cfg.stars.length > 0) {
    const validEdges = (cfg.edges || []).filter(
      ([a, b]) =>
        Number.isInteger(a) &&
        Number.isInteger(b) &&
        a >= 0 &&
        b >= 0 &&
        a < cfg.stars!.length &&
        b < cfg.stars!.length,
    );
    return { stars: cfg.stars, edges: validEdges };
  }
  const fallback: ConstellationPreset = domain === 'notes' ? 'cassiopeia' : 'dipper';
  return CONSTELLATION_PRESETS[cfg.preset ?? fallback] ?? CONSTELLATION_PRESETS[fallback];
}

/**
 * Infer whether a post belongs to 'forge' (projects/builds) or 'notes' (essays/logs).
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
  /** Anchor star closest to the center Polaris pole for the subtle bridge line. */
  bridgeTarget: [number, number];
}

/**
 * Build both constellations from published posts, projects, and preset/DIY star shapes.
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
        href: withBase(`/blog/${linkedPost.id}/`),
        kindLabel: ui.home.kindProject(proj.categoryLabel),
      });
    } else {
      forgeItems.push({
        id: `forge-${proj.id}`,
        title: proj.name,
        date: proj.year,
        href: withBase(`/projects/#${proj.id}`),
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
        href: withBase(`/blog/${post.id}/`),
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
      href: withBase(`/blog/${post.id}/`),
      kindLabel: ui.home.kindNotePost,
    }));

  const buildGraph = (
    domain: DomainKey,
    items: NonNullable<ConstellationSlot['item']>[],
    desktopBox: { xMin: number; xMax: number; yMin: number; yMax: number },
    labelX: number,
    labelY: number,
  ): ConstellationGraph => {
    const meta = AFFINITIES[domain];
    const shape = resolveShape(domain, meta);
    const slots: ConstellationSlot[] = shape.stars.map((pt, idx) => {
      const [dx, dy] = projectPoint(pt, desktopBox);
      const [mx, my] = projectPoint(pt, BOUNDS.mobile);
      return { slotIndex: idx, domain, dx, dy, mx, my, item: items[idx] ?? null };
    });

    // Pick the star closest to Polaris (720, 242) for the dashed celestial bridge
    const nearest = slots.reduce(
      (best, cur) => {
        const dCur = Math.hypot(cur.dx - 720, cur.dy - 242);
        const dBest = Math.hypot(best.dx - 720, best.dy - 242);
        return dCur < dBest ? cur : best;
      },
      slots[0],
    );

    return {
      domain,
      meta,
      slots,
      edges: shape.edges,
      litCount: Math.min(items.length, slots.length),
      labelX,
      labelY,
      bridgeTarget: nearest ? [nearest.dx, nearest.dy] : [labelX, labelY + 120],
    };
  };

  return {
    notes: buildGraph('notes', notesItems, BOUNDS.notesDesktop, 386, 190),
    forge: buildGraph('forge', forgeItems, BOUNDS.forgeDesktop, 1056, 166),
  };
}
