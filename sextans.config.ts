import { defineSextansConfig } from './src/types/config';

/**
 * Single configuration entry for your Sextans site.
 * Edit this file to customize branding, language ('en' | 'zh'), constellations, projects, and /about/.
 */
export default defineSextansConfig({
  site: {
    title: 'Sextans',
    // Optional short badge beside the title (e.g. 'VOL.1'); leave empty for a pure site title
    subtitle: '',
    tagline: 'Celestial Notes & Forge',
    description:
      'An engraved midnight-sky personal blog and project astrolabe built with Astro 7.',
    url: 'https://example.com',
    // Switch between 'en' and 'zh' to flip all built-in UI labels instantly
    lang: 'en',
  },

  profile: {
    name: 'Observer',
    role: 'Developer · Builder',
    bio: 'A quiet corner for notes, small tools, and experiments charted across two constellations.',
    drawerMeta: [
      { k: 'Engine', v: 'Astro 7 · MDX · Pure SVG' },
      { k: 'Theme', v: 'Sextans' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/KoishiVI2035/astro-theme-sextans', external: true },
      { label: 'RSS', href: '/rss.xml', external: false },
    ],
  },

  constellations: {
    // Pick a built-in preset ('cassiopeia' | 'dipper' | 'lyra' | 'cygnus' | 'delphinus' | 'sextans')
    // or pass your own DIY `stars` (0..100 grid) and `edges` arrays:
    //   stars: [[10, 40], [35, 70], [65, 30], [90, 60]],
    //   edges: [[0, 1], [1, 2], [2, 3]],
    notes: {
      short: 'Notes',
      label: 'Notes · Essays & Logs',
      latin: 'CASSIOPEIA',
      color: '#8cc4f0',
      preset: 'cassiopeia',
    },
    forge: {
      short: 'Forge',
      label: 'Forge · Tools & Builds',
      latin: 'URSA MAJOR',
      color: '#e5c47c',
      preset: 'dipper',
    },
  },

  projects: [
    {
      id: 'sextans-theme',
      name: 'astro-theme-sextans',
      summary: 'Engraved midnight-sky & interactive astrolabe theme for Astro 7.',
      why: 'Built as a zero-framework-runtime alternative to generic card-grid blog templates, mapping Markdown posts and projects directly onto live SVG constellations.',
      category: 'theme',
      categoryLabel: 'Theme',
      affinities: ['forge'],
      specs: [
        { label: 'Stack', value: 'Astro 7 · Pure SVG · GSAP' },
        { label: 'License', value: 'MIT · EN / ZH' },
      ],
      command: 'pnpm create astro -- --template KoishiVI2035/astro-theme-sextans',
      repoUrl: 'https://github.com/KoishiVI2035/astro-theme-sextans',
      repoLabel: 'KoishiVI2035/astro-theme-sextans',
      articleSlug: '01-getting-started-with-sextans',
      year: '2026',
    },
    {
      id: 'star-ephemeris',
      name: 'ephemeris-cli',
      summary: 'Tiny zero-dependency terminal ephemeris for checking local twilight & moon phase.',
      why: 'Wanted a quick offline command for checking astronomical dusk without opening a browser or installing heavy astronomy bindings.',
      category: 'tool',
      categoryLabel: 'CLI Tool',
      affinities: ['forge'],
      specs: [
        { label: 'Runtime', value: 'Node 20+ ESM · 0 deps' },
        { label: 'Output', value: 'ANSI table & --json' },
      ],
      repoUrl: 'https://github.com/KoishiVI2035/astro-theme-sextans',
      repoLabel: 'KoishiVI2035/astro-theme-sextans',
      year: '2026',
    },
  ],

  about: {
    stack: [
      { item: 'Framework', solution: 'Astro 7 & MDX', href: 'https://astro.build' },
      { item: 'Theme', solution: 'Sextans', href: 'https://github.com/KoishiVI2035/astro-theme-sextans' },
      { item: 'Motion', solution: 'GSAP (DrawSVG) & ClientRouter', href: 'https://gsap.com' },
      { item: 'Comments', solution: 'Waline (optional)', href: 'https://waline.js.org' },
      { item: 'Hosting', solution: 'Netlify / Cloudflare Pages' },
    ],
    changelog: [
      {
        date: '2026-12',
        note: 'Initial public release of the Sextans Astro 7 template with unified configuration, DIY constellations, and EN/ZH localization.',
      },
    ],
  },

  features: {
    intro: true,
    starWarp: true,
  },

  comments: {
    walineUrl: '',
    turnstileKey: '',
  },
});
