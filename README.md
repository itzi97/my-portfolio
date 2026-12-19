# itziar.dev

Personal portfolio and blog of Itziar Morales Rodríguez — Software Engineering student at U-tad (Madrid), minor in Data Science & AI.

Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## Redesign in progress (branch `redesign`)

The site is being rebuilt on a new design. On this branch:

- `/`, `/work`, the four project pages under `/work/`, `/how-i-work` and `/your-data` use the new layout (`src/layouts/SiteLayout.astro`, `src/styles/site.css`, `src/components/site/`).
- Every other page still uses the old layout and styles until it is rebuilt.
- The copy is placeholder text. `<Ph>` marks a sentence that still has to be rewritten (dotted underline), `<Todo>` marks a slot only Itziar can fill (shown in brackets). Do not merge to `main` while any are left: search for `<Ph>` and `<Todo>`.
- The new layout sends `noindex` and shows a draft ribbon. Both come out when the copy is final.
- The live panel reads `daily.json` and `meta.json` from the electricity pipeline at build time; if they can't be reached it falls back to `src/data/electricity-snapshot.json`.

The previous design is kept on the branch `archive/terminal-design-2026-12`.

## Pages

- `/` — Home with featured projects
- `/about` — Background, stack overview, and contact
- `/projects` — Full project grid
- `/stack` — Self-rated skills by category

## Tech

- **Framework:** Astro 6
- **Styling:** Plain CSS with CSS variables (no Tailwind in use)
- **Icons:** astro-icon + Simple Icons + Lucide
- **Fonts:** JetBrains Mono
- **Deployment:** Cloudflare Pages
- **CV PDFs:** `public/itziar-morales-cv*.pdf` are built and pushed by the `cv` repo's CI. Those sync commits must not contain `[skip ci]`, or Cloudflare Pages skips the deploy and the site keeps the old PDF.

## Local dev

```bash
npm install
npm run dev
```

## Licence

Code is MIT. Content (writing, CV) is all rights reserved.
