# itziar.dev

Personal portfolio and blog of Itziar Morales Rodríguez — Software Engineering student at U-tad (Madrid), minor in Data Science & AI.

Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## Redesign in progress (branch `redesign`)

The site is being rebuilt on a new design. On this branch every page uses the new layout (`src/layouts/SiteLayout.astro`, `src/styles/site.css`, `src/components/site/`).

- **The copy is placeholder text.** `<Ph>` marks a sentence that still has to be rewritten (dotted underline), `<Todo>` marks a slot only Itziar can fill (shown in brackets). Do not merge to `main` while any are left: search `src/` for `<Ph>` and `<Todo>`.
- Text that was already Itziar's is not marked: the write-ups under `/notes`, the `/uses` and `/tinyski` pages (carried over from the old site), and the experience, education and skills on `/cv` (copied from the PDF CV into `src/data/cv.ts`).
- The layout sends `noindex` and shows a draft ribbon. Both come out when the copy is final.
- The live panel reads `daily.json` and `meta.json` from the electricity pipeline at build time; if they can't be reached it falls back to `src/data/electricity-snapshot.json`. The GitHub cell on the home page does the same with `src/data/github-snapshot.json`.
- `public/_headers` sends a Content-Security-Policy that allows scripts, styles, fonts and images from this site only (plus the game frame on `/tinyski`). Scripts are built as files, never inline, so the policy needs no exceptions. If you ever add something from another host, it will be blocked until the policy names it. `public/_redirects` holds the old-page redirects for Cloudflare Pages.
- The live panel shows the data as of the last build. To keep it a day fresh, have the pipeline's daily workflow call a Cloudflare Pages deploy hook when it finishes.
- Nothing moves on hover or when it scrolls into view: hovers change a colour or an underline, entrances fade.
- `public/og.png` (the link preview picture) shows the name, the place and the last 90 days of the electricity chart as of 19 Dec 2026. It is a still image, not rebuilt with the site.

Decisions recorded on 20 Dec 2026:

- The MGA internship ended on 23 Dec 2026, so it is a past role on every page.
- The freelance client is not named anywhere on the site. The two CV PDFs still name it: that line lives in the `cv` repo.
- A write-up with `draft: true` in its front matter is kept in the repo but not built. One is held back that way until it is corrected.
- The site's specialisation is workflow and data modernisation: moving a business from spreadsheets and manual steps to data systems it can trust. The client project is second on the Work list and the business rules come first on How I work.
- The role line and the pronunciation hint on the home page are suggestions, marked as placeholders like any other sentence.

The previous design is kept on the branch `archive/terminal-design-2026-12`, including the pages this branch retires: `/now`, `/projects`, `/stack` and `/log` now redirect (see `astro.config.mjs`).

## Pages

- `/` — home: who, the live panel, experience strip, work, how I work, your data, about
- `/work` and `/work/*` — four projects, each told as the same five stops
- `/how-i-work` — six rules, each with the place it was applied
- `/your-data` — what this site collects, and how data that belongs to someone else is handled
- `/about` — short history, now, languages, outside work, contact
- `/cv` — web CV, with the two PDFs
- `/ai-use` — what AI did on this site and what Itziar did
- `/colophon` — how the site is built, its colours, and credits
- `/notes` and `/notes/*` — write-ups (Markdown in `src/content/blog`)
- `/uses`, `/tinyski` — setup, and the browser game

## Tech

- **Framework:** Astro 6, static output
- **Styling:** one plain CSS file with CSS variables; light and dark from the same tokens
- **Icons:** astro-icon + Lucide
- **Fonts:** Inter and IBM Plex Mono, self-hosted through Fontsource
- **Deployment:** Cloudflare Pages
- **CV PDFs:** `public/itziar-morales-cv*.pdf` are built and pushed by the `cv` repo's CI. Those sync commits must not contain `[skip ci]`, or Cloudflare Pages skips the deploy and the site keeps the old PDF.

## Local dev

```bash
npm install
npm run dev
```

## Licence

Code is MIT. Content (writing, CV) is all rights reserved.
