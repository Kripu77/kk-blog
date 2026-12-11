# kk-blog

Kripu Khadka's blog about LLMs, tensors and AI engineering. Built with [Astro](https://astro.build), written in Markdown or MDX, and deployed on [Vercel](https://vercel.com).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:4321. You need Node 22.23 or newer (see `.nvmrc`).

| Command               | What it does                                       |
| --------------------- | -------------------------------------------------- |
| `npm run dev`         | Starts the local site. Drafts are visible here.    |
| `npm run new "Title"` | Creates a new draft post folder.                   |
| `npm run build`       | Type checks, then builds the static site to `dist` |
| `npm run preview`     | Serves the built site locally.                     |
| `npm run format`      | Formats everything with Prettier.                  |

## Writing a post

1. Run `npm run new "What attention actually computes"`. This creates `src/content/posts/what-attention-actually-computes/index.mdx` with `draft: true`.
2. Fill in the `summary` and write the post. The folder name becomes the URL: `/posts/what-attention-actually-computes`.
3. Put images for the post, such as graphs and diagrams, in the same folder.
4. When it is ready, set `draft: false`, commit and push to `main`. Vercel builds and publishes it in about a minute.

Drafts show up in `npm run dev` and are left out of the production build, the RSS feed and the sitemap.

### Frontmatter

```yaml
---
title: What attention actually computes
summary: One sentence shown on the home page, in search results and in link previews.
publishedAt: 2026-12-20
updatedAt: 2027-01-05
draft: false
tags: [attention, transformers]
takeaways:
  - Shown at the end of the post in the "What clicked" box.
  - Keep each one to a single line.
cover: ./cover.png
coverAlt: Describes the cover image for screen readers and link previews.
---
```

Only `title`, `summary` and `publishedAt` are required. Set `updatedAt` when you revise a post: it shows on the post, and the home page marks the post as updated for 30 days after that date. `cover` is used as the social preview image.

### Images and graphs

Plain Markdown images work and are optimised at build time:

```md
![Loss curve flattening after 2,000 steps](./loss-curve.png)
```

For a caption, use the `Figure` component, which every post can use without importing it:

```mdx
import lossCurve from "./loss-curve.png";

<Figure
  src={lossCurve}
  alt="Loss curve flattening after 2,000 steps"
  caption="Training loss, 3 runs averaged."
/>
```

PNG, JPEG, WebP and SVG all work. Export graphs at about 1600px wide so they stay sharp on high density screens.

### Code blocks

Fenced code blocks are highlighted at build time with Shiki, with separate light and dark themes. Add the language after the opening fence, for example ` ```python ` or ` ```ts `.

## Project structure

```text
src/
  site.config.ts      Site name, URL, links and settings
  content.config.ts   Post schema
  content/posts/      One folder per post: index.mdx plus its images
  components/         Header, footer, post list, SEO and post-end components
  layouts/            The base page layout
  lib/                Post queries, dates, theme and URL helpers
  pages/              Routes: home, about, posts, RSS, robots.txt, 404
  styles/             Design tokens, global styles, motion and post typography
scripts/new-post.ts   The npm run new script
```

All design values, such as colours, type scale, spacing, radii and motion timings, are CSS custom properties in `src/styles/tokens.css`.

## Deploying

1. In Vercel, import this repository. The Astro preset is detected automatically, and `vercel.json` turns on clean URLs.
2. Add your domain under Project, Settings, Domains, and follow the DNS steps Vercel shows.
3. Set `url` in `src/site.config.ts` to the same domain. Canonical links, the sitemap, RSS and robots.txt all use it.

Vercel Web Analytics and Speed Insights are already included. Turn them on in the Vercel project's Analytics and Speed Insights tabs.

## Email subscriptions

The end of each post links to the RSS feed. To offer email instead, sign up with a newsletter service that accepts a plain HTML form post (Buttondown, for example) and put its form URL in `newsletter.formAction` in `src/site.config.ts`. The subscribe form then appears at the end of each post.
