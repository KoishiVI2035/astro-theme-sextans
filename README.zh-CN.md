# astro-theme-sextans

[English](./README.md) | **简体中文** · **[在线 Demo ↗](https://koishivi2035.github.io/astro-theme-sextans/)**

午夜古金铜版画观星台与交互星盘风格的 **Astro 7** 个人博客模板——零前端框架运行时、单文件 TypeScript 配置、支持自定义星座、3 轨程序化公转星历仪，内置中英双语切换。

![Sextans 首页 — 交互式观星台双星座](./docs/preview-home.png)

![Sextans 造物页 — 3 轨程序化公转星历仪](./docs/preview-orrery.png)

## 核心特性

- **交互式双星座首页**：左右两座 SVG 星座由本地 Markdown/MDX 文章与项目自动驱动点亮，未点亮星槽呈现镂空轮廓，支持悬停联动定位。
- **3 轨程序化公转星历仪（`/projects/`）**：无需手绘单个项目 Logo，项目自动分布在最多 3 条同心星轨（封顶 9 颗在轨行星，超出项自动收纳至可展开目录），具备差速公转、悬停阻尼减速、键盘 `← / →` 切星以及超过 4 项时自动浮出的星盘联动分类筛选。
- **内置预设 + 自由 DIY 星座**：自带 6 组经典星座预设（`cassiopeia` 仙后座、`dipper` 北斗七星、`lyra` 天琴座、`cygnus` 天鹅座、`delphinus` 海豚座、`sextans` 六分仪座），也支持用简单的 `0..100` 平面坐标自由绘制任意星座。
- **移动端竖屏望远镜**：900px 以下自动降级为单星座望远镜视口，移动端坐标自动由桌面端换算，无需维护两份坐标。
- **零前端框架运行时**：纯 Astro + 语义化 CSS + SVG，搭配 Astro 7 `ClientRouter`、零待机 CPU 的星轨转场 `<canvas>`、GSAP `DrawSVG` 动效，并按语言分流字体加载（英文站加载轻量 `Newsreader`，中文站加载 `Noto Serif SC`）。
- **真正单文件集中配置（`sextans.config.ts`）**：`astro.config.ts` 直接读取 `sextans.config.ts` 中的 `site.url`，自动贯通规范链接、Sitemap、RSS 与 Open Graph / Twitter Card 社交分享卡片（自带 `public/og-default.png`，支持文章级 `ogImage`）。
- **安静的长文阅读体验**：单栏衬线正文排版、桌面端右侧旁注、长文自动目录（`>= 3` 个标题时自动浮出）、代码块一键复制、MDX `<Callout />` 提示块、即时归档检索与深夜古金覆写的 Waline v3 评论区。

## 快速开始

环境要求：**Node.js >= 20** 与 **pnpm**（或 npm）。

```bash
pnpm create astro -- --template KoishiVI2035/astro-theme-sextans
cd <your-project>
pnpm install
pnpm dev
```

## 单文件配置（`sextans.config.ts`）

打开项目根目录的 `sextans.config.ts`，将 `site.lang` 设为 `'zh'` 即可把全站界面切换为中文：

```ts
export default defineSextansConfig({
  site: {
    title: 'Sextans',
    tagline: '手记与造物星盘',
    description: '...',
    url: 'https://example.com',
    lang: 'zh', // 'en' | 'zh' 一键切换全站内置界面文案
  },
  constellations: {
    notes: {
      short: '手记',
      label: '手记 · 文章与随想',
      latin: 'CASSIOPEIA',
      color: '#8cc4f0',
      preset: 'cassiopeia',
    },
    forge: {
      short: '造物',
      label: '造物 · 工具与项目',
      latin: 'URSA MAJOR',
      color: '#e5c47c',
      preset: 'dipper',
    },
  },
  // profile, projects, about, features, comments...
});
```

### 自定义 DIY 星座坐标

在对应星座配置中传入 `stars`（`0..100` 局部平面坐标，x 从左到右，y 从上到下）和 `edges`（0 起始的连线索引对）即可覆盖预设，桌面端与移动端会自动投影适配：

```ts
notes: {
  short: '手记',
  label: '手记 · 文章与随想',
  latin: 'CUSTOM SKY',
  color: '#8cc4f0',
  stars: [[10, 45], [34, 22], [58, 52], [86, 28]],
  edges: [[0, 1], [1, 2], [2, 3]],
}
```

### 写作与 Frontmatter

在 `src/content/blog/` 中新建 `.md` 或 `.mdx` 文件：

```yaml
---
title: 文章标题
description: 归档列表与 SEO 摘要。
pubDate: '2026-12-20'
tags: ['Astro', '手记']
minutes: 4
affinity: notes   # 'notes'（左星座）或 'forge'（右星座）
featured: true    # 优先置顶在首页主星位置
sidenote: '可选：桌面端显示在右侧的旁注文字。'
ogImage: '/og-default.png' # 可选：文章专属社交分享封面图
draft: false
---
```

### 可选评论（Waline）

复制 `.env.example` 为 `.env` 并配置 `PUBLIC_WALINE_URL`（或在 `sextans.config.ts` 中填写 `comments.walineUrl`）。留空时会自动隐藏整个评论区块。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 本地开发预览（`http://localhost:4321`） |
| `pnpm check` | 运行 Astro 与 TypeScript 类型检查 |
| `pnpm build` | 构建静态产物到 `dist/` |
| `pnpm preview` | 本地预览构建产物 |

## 部署

仓库内置 `netlify.toml`，可直接对接 Netlify、Cloudflare Pages、Vercel 或 GitHub Pages。`astro.config.ts` 会自动读取 `sextans.config.ts` 里的 `site.url`（也可用 `SITE_URL` 环境变量覆盖）；若部署到 GitHub Pages 项目子路径（如 `https://<user>.github.io/<repo>/`），配置环境变量 `SITE_BASE=/<repo>` 即可全站路径自动适配。

## License

MIT
