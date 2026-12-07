# patricknasralla.com

Personal website, built with [Astro](https://astro.build/). Deployed to Netlify on merge to `master`.

## Setup

Requires Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the built site
npm run check     # type-check .astro/.ts files
```

## Structure

```
src/
  content/articles/   Markdown articles (one file per article)
  content.config.ts   Article frontmatter schema
  pages/              Routes. Articles render at /pages/<slug>/ (kept from the old Gatsby URLs)
  components/         Astro components; icons/ holds inline SVGs
  layouts/            Base page layout (head/meta, nav, footer)
  styles/             Global styles, theme variables, Prism theme
  assets/img/         Images processed by astro:assets
  site.ts             Site metadata and social links
public/               Copied as-is (favicon, manifest, icons)
```

## Writing an article

Add `src/content/articles/<slug>.md`:

```md
---
title: My article
date: 2026-12-07
type: essay # essay | tutorial | project | other (sets the accent colour)
titleImage: ../../assets/img/my-image.jpg
excerpt: Short summary shown in article lists and meta description.
tags: []
---
```
