# itziar.dev

Personal portfolio and blog of Itziar Morales Rodríguez — Software Engineering student at U-tad (Madrid), minor in Data Science & AI.

Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## The current design (live since 20 Dec 2026)

Every page uses one layout (`src/layouts/SiteLayout.astro`, `src/styles/site.css`, `src/components/site/`).

- **Most of the text is a draft.** A sentence wrapped in `<Ph>` was drafted for Itziar and is waiting for her own words; it renders as normal text. Slots with nothing to say yet are code comments: search `src/` for `TODO(Itziar)`. `/ai-use` says the same thing to readers.
- Text that was already Itziar's is not marked: the write-ups under `/notes`, the `/uses` and `/tinyski` pages, and the experience, education and skills on `/cv` (copied from the PDF CV into `src/data/cv.ts`).
- The client project (psicotel.com) is published: the client agreed to be named. Its page is `src/pages/work/client-website.astro`. It has no Spanish yet.
- A case page for the internship work is parked the same way: `src/pages/work/_workflow-migration.astro`, with a `pending` entry in `src/data/work.ts`. The comment at the top of the page lists what it still needs before it can be published.
- The live panel reads `daily.json` and `meta.json` from the electricity pipeline at build time; if they can't be reached it falls back to `src/data/electricity-snapshot.json`. The GitHub cell on the home page does the same with `src/data/github-snapshot.json`.
- `public/_headers` sends a Content-Security-Policy that allows scripts, styles, fonts and images from this site only (plus the game frame on `/tinyski`). Scripts are built as files, never inline, so the policy needs no exceptions. If you ever add something from another host, it will be blocked until the policy names it. `public/_redirects` holds the old-page redirects for Cloudflare Pages.
- The live panel shows the data as of the last build. `.github/workflows/refresh-chart.yml` keeps that under a day: every four hours it looks for a new run of the pipeline and, when there is one, copies the pipeline's latest figures into the snapshot file and commits it, and the commit makes the host rebuild the site. It uses no secrets. To stop it, disable the workflow under Actions.
- Nothing moves on hover or when it scrolls into view: hovers change a colour or an underline, entrances fade, bars appear at full length. There is one loop, the safeguards pass on `/your-data`; it runs only while on screen and not with reduced motion.
- The chart panel shows a status dot worked out in the reader's browser from the last run's time: green when that run is under 36 hours old and every test passed, amber otherwise. Without JavaScript it is hidden. Green and amber (`--ok`, `--warn`) are used nowhere else.
- `public/og.png` (the link preview picture) shows the name, the role line, the place and the last 90 days of the electricity chart as of 19 Dec 2026. The three project pages have their own (`public/og-*.png`). They are still images, not rebuilt with the site: if the role line or a project's figure changes, redraw them. The Spanish pages have their own four (`public/og-es*.png`), drawn by `node scripts/draw-og-es.mjs` to the same layout; the Spanish wording is in that script, and the home one copies its chart strip from `og.png`.
- The icon is four bars on the accent colour, the last one lit: the chart from the home page with its latest day picked out (`public/favicon*`, `apple-touch-icon.png`, `android-chrome-*`). When it changes, raise the `?v=` number on the icon links in `SiteLayout.astro` so browsers drop the old one.

- **Spanish is held back for now.** The Spanish pages are parked as `src/pages/_es/` (the underscore keeps them unbuilt) until Itziar has read them, and the language switch is hidden while they are. To publish them: `git mv src/pages/_es src/pages/es`. The client project page has no Spanish yet. What follows describes how it works once they are back.
- **Spanish.** A page is in Spanish when its address starts with `/es/`. Each Spanish page is a three-line file under `src/pages/es/` that renders the English page file, so there is one page file for both languages. English is written in the pages as before; the Spanish for each sentence is in `src/i18n/es.ts`, keyed by the English sentence, and every entry there is a draft (the lines copied from the Spanish PDF CV are marked). `<Ph>` looks its sentence up by itself; other text goes through `t('…')`, and links inside the site through `L('/…')`, both from `src/i18n/index.ts`. If an English sentence changes, its Spanish key must change with it: until then the Spanish page shows the English and the build log says `[i18n] no Spanish for: …`. Figures are written the Spanish way on Spanish pages (0,119; 8693; 22 dic. 2026), as the Spanish PDF CV does: a figure a page prints itself goes through `num('…')`, and a figure inside a sentence is written that way in `es.ts`. The header's language switch is a plain link; nothing is stored. Write-ups, `/uses` and `/tinyski` are in English only.

Decisions recorded on 20 Dec 2026:

- The MGA internship ended on 23 Dec 2026, so it is a past role on every page.
- The freelance client is not named anywhere on the site. The two CV PDFs still name it: that line lives in the `cv` repo.
- A write-up with `draft: true` in its front matter is kept in the repo but not built. Two are held back that way until they are corrected: `firearm-homicides.md` and `first-game-engine.md` (it describes Lua scripting, observers and a scene manager that the linked `engine2d-old` repository does not contain). To publish one again, remove its `draft: true` line and its redirect in `astro.config.mjs` and `public/_redirects`.
- The site's specialisation is workflow and data modernisation: moving a business from spreadsheets and manual steps to data systems it can trust. The client project is second on the Work list and the business rules come first on How I work.
- The role line and the pronunciation hint on the home page are suggestions, marked as placeholders like any other sentence. The role is the “Data engineering” item in the `.facts` row under the name (`src/pages/index.astro`). The link preview pictures carry their own wording and are not rebuilt with the site: check them if it changes.
- The home page has no contact-form block: the five safeguards are shown on `/your-data` only. The home page's first screen (name, role, the live panel and the four-cell strip, `.cells`) has to stay complete at 1280x800, 1280x720 and 720x800; `npm run check` measures it, and a longer role line or lead is what usually breaks it.

The previous design is kept on the branch `archive/terminal-design-2026-12`, including the pages this branch retires: `/now`, `/projects`, `/stack` and `/log` now redirect (see `astro.config.mjs`).

## Pages

- `/` — home: who and the role line, the live panel, the four-cell strip, then three numbered sections: work, how I work, about
- `/work` and `/work/*` — four projects (one more, the internship case page, is parked; see above), each told as the same five stops: the number, where it comes from, what checks it, what it can’t tell you, who decided. Each stop leads with a figure or a diagram; the sentences come after
- `/how-i-work` — six rules, each with the place it was applied
- `/your-data` — what this site collects, the five safeguards of the contact form, and how data that belongs to someone else is handled
- `/about` — short history, now, languages, outside work, contact
- `/cv` — web CV, with the two PDFs. Printed, it comes out as a compact two-sheet CV on A4 (the print rules at the end of `site.css` apply to this page only)
- `/es/…` — the same pages in Spanish (not the write-ups, `/uses` or `/tinyski`); see “Spanish” above
- `/ai-use` — what AI did on this site and what Itziar did
- `/colophon` — how the site is built, its colours, and credits
- `/notes` and `/notes/*` — write-ups (Markdown in `src/content/blog`)
- `/uses`, `/tinyski` — setup, and the browser game

## Tech

- **Framework:** Astro 6, static output
- **Styling:** one plain CSS file with CSS variables; light and dark from the same tokens
- **Icons:** astro-icon + Lucide; tool symbols from Simple Icons
- **Fonts:** Inter and IBM Plex Mono, self-hosted through Fontsource
- **Deployment:** Cloudflare Pages
- **CV PDFs:** `public/itziar-morales-cv*.pdf` are built and pushed by the `cv` repo's CI. Those sync commits must not contain `[skip ci]`, or Cloudflare Pages skips the deploy and the site keeps the old PDF.

## Local dev

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes dist/; the log names any sentence that has no Spanish
npm run preview  # serves dist/
```

Node 22.12 or newer. Cloudflare Pages builds and publishes `main` on every push, so work on a branch and look at the built pages (and run the check below) before merging.

## Changing things

- **A sentence:** edit it where it is (a page, a component, or `src/data/work.ts` for the project lines), then change its key in `src/i18n/es.ts` to match, or the Spanish page falls back to English and the build log says so. Keep `<Ph>` around it until the wording is Itziar's own.
- **A figure:** project figures are written in the page that shows them and repeated in `src/data/work.ts`, `src/components/site/Thumb.astro` and the link preview pictures; search for the number before changing it. Print it through `num('…')` so the Spanish page writes it the Spanish way.
- **A new project page:** copy an existing file in `src/pages/work/`, add its entry to `src/data/work.ts` (with a `thumb` kind drawn in `Thumb.astro`), add a three-line wrapper under `src/pages/es/work/` and the Spanish sentences. A page whose file name starts with `_`, with `pending` on its entry, is not built or listed.
- **A tool's symbol:** only from Simple Icons, through `src/data/logos.ts`. A row shows symbols only when every tool in it has one.
- **A style:** `src/styles/site.css` is the only stylesheet, with the colours and fonts as variables at the top. Search it before adding a class name: short generic names have collided before.
- **A write-up:** Markdown in `src/content/blog/`; `draft: true` keeps it unbuilt.

## Checking the promises

```bash
npm run check
```

Builds the site, serves `dist/` with the headers from `public/_headers`, opens every built page (both languages) in Chromium and fails if any of these is not true:

- the build log names no sentence without Spanish;
- no sideways overflow at any width from 320 to 1500 (every 20 px; `--step=10` for finer);
- no console error with the Content-Security-Policy applied (an inline script or an outside file would be one);
- no request to another host before a click;
- no cookies;
- nothing stored in the browser but `theme`, before and after the theme button is pressed;
- nothing changes size or position when an element with a hover style is hovered;
- on the home page, the `.cells` row ends inside 1280x800, 1280x720 and 720x800.

It takes about a minute. `--no-build` checks the `dist/` already there (and skips the Spanish check, which reads the build log); `--only=/cv/,/es/cv/` checks some pages. It needs Playwright with Chromium, which is deliberately not a dependency of the site: `npm i -g playwright && npx playwright install chromium` once. It is a plain script (`scripts/check.mjs`) and is not run by any workflow.

## Licence

Code is MIT. Content (writing, CV) is all rights reserved.
