export type Locale = 'en' | 'zh';
export type DomainKey = 'notes' | 'forge';

export type ConstellationPreset =
  | 'cassiopeia'
  | 'dipper'
  | 'lyra'
  | 'cygnus'
  | 'delphinus'
  | 'sextans';

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ConstellationDomainConfig {
  short: string;
  label: string;
  latin: string;
  color: string;
  /** Built-in classical constellation shape. Ignored if custom `stars` is provided. */
  preset?: ConstellationPreset;
  /**
   * DIY star coordinates on a normalized 0..100 local grid (x: left->right, y: top->bottom).
   * Automatically projected to both desktop wings and the mobile telescope viewport.
   */
  stars?: [number, number][];
  /** Pairs of 0-based star indices connected by constellation lines. */
  edges?: [number, number][];
}

export interface ProjectItem {
  id: string;
  name: string;
  summary: string;
  why: string;
  category: string;
  categoryLabel: string;
  affinities: DomainKey[];
  specs: { label: string; value: string }[];
  command?: string;
  repoUrl: string;
  repoLabel: string;
  articleSlug?: string;
  year: string;
}

export interface StackEntry {
  item: string;
  solution: string;
  href?: string;
}

export interface ChangelogEntry {
  date: string;
  note: string;
}

export interface SextansConfig {
  site: {
    title: string;
    /** Optional short badge rendered beside the title (leave empty for a pure title). */
    subtitle?: string;
    tagline: string;
    description: string;
    url: string;
    lang: Locale;
  };
  profile: {
    name: string;
    role: string;
    bio: string;
    drawerMeta: { k: string; v: string }[];
    links: SocialLink[];
  };
  constellations: Record<DomainKey, ConstellationDomainConfig>;
  projects: ProjectItem[];
  about: {
    stack: StackEntry[];
    changelog: ChangelogEntry[];
  };
  features: {
    /** Show the brief first-visit astrolabe awakening intro (once per browser session). */
    intro: boolean;
    /** Enable radial star-streak canvas & expanding astrolabe ring on page transitions. */
    starWarp: boolean;
  };
  comments: {
    /** Optional Waline server URL (can also be provided via PUBLIC_WALINE_URL env var). */
    walineUrl?: string;
    /** Optional Cloudflare Turnstile sitekey (or PUBLIC_TURNSTILE_SITEKEY env var). */
    turnstileKey?: string;
  };
}

/**
 * Identity helper providing full TypeScript IntelliSense in sextans.config.ts.
 */
export function defineSextansConfig(config: SextansConfig): SextansConfig {
  return config;
}
