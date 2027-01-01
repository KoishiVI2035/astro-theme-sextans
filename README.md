# astro-theme-sextans

**English** | [简体中文](./README.zh-CN.md) · **[Live Demo ↗](https://koishivi2035.github.io/astro-theme-sextans/)**

An engraved midnight-sky & interactive astrolabe personal blog theme for **Astro 7** — zero frontend framework runtime, single-file TypeScript configuration, DIY constellations, live 3-orbit project orrery, and built-in EN/ZH localization.

![Sextans Homepage — Interactive Astrolabe](./docs/preview-home.png)

![Sextans Forge — Live 3-Orbit Procedural Orrery](./docs/preview-orrery.png)

## Highlights

- **Interactive Astrolabe Homepage**: Two sculpted SVG constellations (*Notes* & *Forge*) driven automatically by your Markdown/MDX posts and projects, with hollow dormant star sockets and hover-to-link highlighting.
- **Live 3-Orbit Procedural Orrery (`/projects/`)**: Zero manual project logos — planets distribute automatically across up to 3 concentric rings (capped at 9 on-orbit bodies, older items archived cleanly in the expandable directory) with differential revolution, hover braking, keyboard `← / →` stepping, and auto-shown category filtering (`> 4` items).
- **Presets & DIY Constellations**: Pick from 6 built-in classical constellations (`cassiopeia`, `dipper`, `lyra`, `cygnus`, `delphinus`, `sextans`) or plot your own custom `stars` & `edges` on a simple `0..100` grid.
- **Responsive Mobile Telescope**: Clean vertical single-constellation viewport below `900px` with tap-to-focus stars (auto-projected from desktop coordinates).
- **Zero Frontend Framework Runtime**: Pure Astro + semantic CSS + SVG, paired with Astro 7 `ClientRouter`, zero-idle-CPU star-streak `<canvas>`, GSAP `DrawSVG` choreography, and locale-aware font loading (`Newsreader` for `en`, `Noto Serif SC` for `zh`).
- **Single-File Configuration (`sextans.config.ts`)**: Strongly typed with `defineSextansConfig()` — `site.url` feeds directly into `astro.config.ts` for canonical links, sitemap, RSS, and Open Graph / Twitter Cards (`public/og-default.png` + optional per-post `ogImage`).
- **Editorial Reading Experience**: Calm single-column serif typography, margin sidenotes, auto-threshold TOC (`>= 3` headings), one-click code block copy, MDX `<Callout />` blocks, instant archive search, and optional Waline v3 comments styled in midnight gold.

## Quickstart

Requires **Node.js >= 20** and **pnpm** (or npm).

```bash
pnpm create astro -- --template KoishiVI2035/astro-theme-sextans
cd <your-project>
pnpm install
pnpm dev
```

## Configuration (`sextans.config.ts`)

All user-facing settings live in `sextans.config.ts` at the repository root:

```ts
export default defineSextansConfig({
  site: {
    title: 'Sextans',
    tagline: 'Celestial Notes & Forge',
    description: '...',
    url: 'https://example.com',
    lang: 'en', // 'en' | 'zh' — switches all built-in UI labels
  },
  constellations: {
    // Pick a built-in preset ('cassiopeia' | 'dipper' | 'lyra' | 'cygnus' | 'delphinus' | 'sextans')
    // or pass custom `stars` (0..100 grid) and `edges` to DIY any constellation shape:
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
  // profile, projects, about, features, comments...
});
```

### DIY Constellation Coordinates

Override `preset` with `stars` (`[x, y]` in `0..100`) and `edges` (0-based index pairs). Both desktop wings and the mobile telescope view project automatically:

```ts
notes: {
  short: 'Notes',
  label: 'Notes · Essays & Logs',
  latin: 'CUSTOM SKY',
  color: '#8cc4f0',
  stars: [[10, 45], [34, 22], [58, 52], [86, 28]],
  edges: [[0, 1], [1, 2], [2, 3]],
}
```

### Writing Posts

Add `.md` or `.mdx` files to `src/content/blog/`:

```yaml
---
title: Your Post Title
description: Short summary shown in archive & meta tags.
pubDate: '2026-12-20'
tags: ['Astro', 'Notes']
minutes: 4
affinity: notes   # 'notes' (left constellation) or 'forge' (right constellation)
featured: true    # pin near the head of the constellation
sidenote: 'Optional margin note shown beside desktop articles.'
ogImage: '/og-default.png' # optional custom social card image
draft: false
---
```

### Optional Comments (Waline)

Copy `.env.example` to `.env` and set `PUBLIC_WALINE_URL` (or configure `comments.walineUrl` in `sextans.config.ts`). When left empty, the comment section is omitted cleanly.

## Commands

| Command | Action |
| --- | --- |
| `pnpm dev` | Start local dev server at `http://localhost:4321` |
| `pnpm check` | Run Astro & TypeScript diagnostics |
| `pnpm build` | Build static site to `dist/` |
| `pnpm preview` | Preview production build locally |

## Deployment

Includes `netlify.toml` for zero-config Netlify deployment, and works equally well on Cloudflare Pages, Vercel, or GitHub Pages. `astro.config.ts` automatically reads `site.url` from `sextans.config.ts` (overridable via `SITE_URL`), and supports subpath hosting (such as `https://<user>.github.io/<repo>/`) via `SITE_BASE=/<repo>`.

## License

MIT
