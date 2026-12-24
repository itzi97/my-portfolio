# Work queue, 23–25 Dec 2026

This file exists only on the branch `week/2026-12-23`. It is the hand-off between work sessions: each session reads it,
does the next unfinished job, ticks what it finished and adds a line to the log. It is removed before anything is merged.

Keep entries short and factual: what was done, in which commit, what is left. No personal details.

## Jobs, in order

### A. Points raised by outside reviews (one commit each, so any can be dropped)
- [x] A1. Predicted probabilities: the headline figure compares the final model with the "same for everyone" baseline. Show
      the comparison with the simple model as well (both numbers are already on the page), on the project page, the work
      index, the Other work block and its link preview image text if it repeats the figure. Do not change any score.
- [x] A2. Predicted probabilities: say in one place how "nine of the 23 scores" relates to "20 comparisons".
- [x] A3. Home page: an alternative without the contact-form block (it stays on /your-data). Put this on its own commit and
      name the commit in the log, so it is easy to keep or drop.
- [x] A4. First screen: add a recognisable role next to the specialisation line as a draft, in a way that still fits the
      first screen at all three sizes. Own commit, named in the log.
- [x] A5. /work: the rail link "Older write-ups" sits under "Projects" and reads like a label for them. Make it clear it
      leads to the notes.

### B. A case page for the internship work (kept unpublished)
- [x] B1. `src/pages/work/_workflow-migration.astro` (the underscore keeps it out of the build), in the same five-stop form
      as the other project pages, built only from what `src/data/cv.ts` already says about that role and the thesis line.
- [x] B2. A matching entry in `src/data/work.ts` marked `pending`, and a thumbnail, so publishing later is one rename.
- [x] B3. A list, in the page's own TODO comments, of exactly what is missing for it to be convincing (before and after
      numbers, a schema diagram, whether it went live).

### C. Spanish version
- [x] C1. Routing and structure: `/es/` pages beside the English ones, a language switch in the header, `lang` and
      `hreflang` set correctly, the sitemap and RSS left sane. No new dependency unless unavoidable.
- [x] C2. Shared text moved to one place per language so a sentence is never duplicated in markup.
- [x] C3. Spanish drafts for: home, /cv, /about, /work and the three project pages. Every Spanish sentence is a draft.
- [x] C4. Spanish drafts for: /how-i-work, /your-data, /ai-use, /colophon, 404.
- [x] C5. The Spanish CV PDF linked first on Spanish pages; link previews and descriptions in Spanish.

### D. Quality
- [x] D1. Accessibility audit on every page, both themes, both languages; fix what it finds.
- [x] D2. Speed: bytes, requests and largest paint of the home page, before and after.
- [x] D3. Print view of /cv and one project page, both languages.
- [ ] D4. Chromium, Firefox and WebKit at three sizes: fix differences.
- [x] D5. Alignment and spacing pass on every page at three sizes, light and dark.

### E. Added 24 Dec, once A to D were done (same rules; take these in order)
- [x] E1. A second reader for the Spanish: read every sentence in `src/i18n/es.ts` beside its English one, on the rendered
      pages, and fix anything that reads translated, stiff or longer than its slot. European Spanish, informal, plain.
- [x] E2. Link preview pictures for the Spanish pages (new files `public/og-es*.png`, drawn the same way as the English
      ones; the English pictures themselves stay untouched), and wire them to the `/es/` pages.
- [x] E3. One command that checks the site's promises, `npm run check`: builds, then on every page in both languages
      verifies no sideways overflow from 320 to 1500 wide, no console errors under the policy in `public/_headers`, no
      outside request before a click, no cookies, nothing stored but `theme`, nothing moving on hover, the first-screen
      measurements, and that no sentence lacks Spanish. Plain script, documented in the README, no workflow file.
- [x] E4. The home page's HTML is mostly its three charts. Make it lighter without changing how it looks or what it
      shows; give bytes before and after.
- [x] E5. Printing /cv: it should come out as a clean, compact CV on A4 in both languages (sensible page breaks, no
      header or footer chrome, links readable on paper). Compare with the PDF CV's length and say how they differ.
- [x] E6. Read each page once more as a recruiter with 30 seconds and as a senior engineer with 5 minutes. Fix what
      is confusing within the rules (drafts only); list what only the owner can fix.

### F. Added 24 Dec in the evening, once E was done (same rules; in order)
- [ ] F1. The three project pages are the least changed pages on the site and still read as text beside a figure. Go
      through each stop on each page, in both languages: can the reader get the point from a picture, a figure or a
      diagram before reading a sentence? Build that where the answer is yes, reusing the site's existing idioms, using
      only facts the page already states. Count visible words per page before and after.
- [ ] F2. README: bring it in line with the branch (the home page without the contact-form block, the role line, the
      Spanish pages, the check command, the parked case page), so someone new could maintain the site from it.
- [ ] F3. Run `npm run check`, then look once more at every page in both languages at 1280, 720 and 390, light and dark,
      for anything F1 disturbed.

## Log

(newest last: date and time UTC, session kind, what was done, commits, what is next)
- 2026-12-23 22:10 UTC: access check, a scheduled session can clone and push.
- 2026-12-24 01:11 UTC: work session. A1 `c449d65` (0.192 simple-rule baseline beside the headline figure on the project page, work data and Other work; the preview image still shows 0.250 → 0.119 and was not redrawn), A2 `2797d95`, A5 `121110b`. Next: A3, A4, then B.
- 2026-12-24 01:13 UTC: work session. A3 `ad2a65c` (home without the contact-form block; revert this one commit to bring it back), A4 `023470e` (role line “Data engineering” as a draft; first screen measured 799/800, 719/720, 792/800), A1 wording follow-up `6bf7036`. Next: B.
- 2026-12-24 01:16 UTC: work session. B1–B3 `4ffab8b`: parked case page, `pending` entry (last in the list), thumbnail kind `sheets`, nine TODO points at the top of the page. Looked at rendered under a temporary name, then parked again; the build still has 19 pages. Next: C1.
- 2026-12-24 01:27 UTC: work session. C1, C2 `03ad176`: a page is Spanish when a wrapper exists under `src/pages/es/`; Spanish text is in `src/i18n/es.ts` keyed by the English sentence (README has the how-to). Home page done in Spanish; first screen holds in both languages. No new dependency. Next: C3 page by page (add the wrapper only when a page's sentences are all in es.ts; the build log lists any that are missing).
- 2026-12-24 01:45 UTC: work session. C3 `9da77aa` `70dd68d`, C4 and C5 `cee1306`. Eleven pages and the not-found page exist under /es/; the build log shows no sentence without Spanish; every English page is byte-for-byte as before apart from the language link, the hreflang tags and the CV's PDF buttons. Left for C5: the link preview pictures are still the English ones (new `og` pictures were not drawn). Write-ups, /uses and /tinyski stay English only. Next: D1.
- 2026-12-24 01:54 UTC: work session. D1 `7dcf142`: axe-core (WCAG 2.0–2.2 A and AA plus best practice) on 28 pages x light and dark x 1280 and 390 wide, both languages: 0 violations after the change (not measured before it); one fix by hand, the language link's name now contains its visible text. No screen reader was used. D2, home page, start of session against now: 10 requests both times; 300,237 to 298,513 bytes raw; 105,053 to 104,694 bytes with Brotli; on a slowed connection (1.6 Mbit/s, 150 ms, CPU x4, median of 5) largest paint 1,060 ms before and 1,076 ms after, layout shift 0.011 and 0.012: no real change. Preloading the text font was tried and dropped (paint went from 1,076 to 1,316 ms). The Spanish home page measures the same as the English one. Three quarters of the page's HTML is the three charts. D3: /cv and the model page printed to A4 in both languages (4 and 3 pages each); nothing needed changing. D4 NOT done: this machine has Chromium only (no Firefox or WebKit). Next: D5, then D4 on a machine with the other two browsers.
- 2026-12-24 02:01 UTC: work session, closing. D5 part done, not ticked: every Spanish page and the English home, work, project, CV, notes, a write-up, /uses and /tinyski were looked at rendered at 1280, 720 and 390 (themes alternated, not every page in both themes at every size); the only spacing faults found were in Spanish labels that were too long for their slot, fixed by shortening the drafts, plus the header between 641 and 760 wide, which now tightens its gaps so the language link fits. Scripted check on 27 pages, both languages: no sideways overflow from 320 to 1500, no console errors under the site's policy, no outside requests, no cookies, nothing stored but `theme`, nothing moves on hover, first screen 799/800, 719/720, 792/800 in English and Spanish. Next session: (1) D4 if Firefox and WebKit are available; (2) finish D5 in the combinations above; (3) a second reader for `src/i18n/es.ts`; (4) Spanish link preview pictures were not drawn.
- 2026-12-24 07:03 UTC: work session. D5 `00243fa` (layout), `58644ec` (Spanish labels shortened where they wrapped or crowded), `a74b98d` (CV strip): all 31 built pages looked at rendered at 1280, 720 and 390 in light and dark, then fixed: the chart's 50% label no longer sits on the bars (it is a key above the plot); CV and home figure strips keep clear of their dividers, CV strip 2x2 below 900 and education figures 2x2 below 1100; CV dates on one line; phone footer and credits labels; link icon no longer wraps alone; GitHub grid readable in dark; row and step titles wrap evenly; fork diagram fits at 320. Scripted check before and after, 31 pages: sideways overflow 320 to 1500: 0 and 0; elements sticking out of their box: 2 (Spanish flight-data fork at 320 and 330) and 0; console errors under the site's policy 0, outside requests 0, cookies 0, storage other than `theme` 0, hover movement 0; light and dark layouts identical on every page at the three sizes; first screen 799/800, 719/720, 792/800 in both languages, unchanged. Left as found: the empty third column of Other work at 1280 (two projects in a three-column row while the client page is parked), Spanish 'Plataformas de datos' and 'Datos abiertos' wrapping to two lines, write-up images that stay light in the dark theme. D4 still NOT done: this machine has Chromium only. Next: D4 on a machine with Firefox and WebKit; a second reader for `src/i18n/es.ts`.
- 2026-12-24 09:55 UTC: queue extended with section E (six items) after A to D were finished; D4 stays blocked without Firefox and WebKit.
- 2026-12-24 11:48 UTC: review of everything on the branch against main (no earlier review). Verdict: safe with the fixes below; nothing private, no protected text changed, promises hold (42 built files: no inline script, no outside request, no cookie, only `theme` stored, no sideways overflow 320 to 1500, first screen 799/800, 719/720, 792/800 in both languages). Fixes, all Spanish pages only except the second: `eab19ee` and `392f813` footer source link (was 'Fuente', now 'Código'; 'Código fuente' wrapped the footer at 1280); `275790c` hreflang addresses end in a slash like the canonical ones; `719bd37` figures written the Spanish way as in the Spanish CV (0,119; 8693; 8,62), through `num()` in `src/i18n/index.ts` and in `es.ts`; `6e9ca4a` 'Build tools'; `e7c6bb8` short months with their full stop; `8dc1767` 'En marcha cada día'; `99ce504` two lines on the parked case page reworded to the CV's own words; `de31d10` README. Not checked: Firefox and WebKit (not on this machine, D4 still open), print, a screen reader. Next session first: (1) a new figure on a page must go through `num('…')` or the Spanish page shows it the English way; (2) E1 still to do, and in it: 'Mi sistema de datos' drops 'I built', 'evaluado en cinco particiones' picks one reading of 'scored five ways' (owner to confirm), percent sign spacing differs between the CV lines ('5 %') and the drafts ('5%'); (3) `main` has moved on since this branch was cut (`ab9d419` publishes the client page there): this branch still parks it and will conflict in `src/data/work.ts`, `src/data/cv.ts`, the About and home pages. Do not resolve that here; it is the owner's call. (4) README still describes the home page with the contact-form block, which A3 `ad2a65c` removed: update it only once A3 is kept.
- 2026-12-24 16:44 UTC: work session. E1 `74e41d8`: every entry of `src/i18n/es.ts` read beside its English on the rendered pages; 27 drafts reworded (translated-sounding lines made plain; 'ranking' for leaderboard, which had read as 'classification' on a classification project; 'después de ejecutar' for tests that run, since two only warn; 'Objetivo: WCAG 2.2 AA' and the range button '1 año' for their slots). 'Un sistema que hice yo' keeps 'I built' and fits one line; the longer 'Un sistema de datos que hice yo' wrapped and pushed the first screen to 728/720. Left for the owner: 'evaluado en cinco particiones' (kept, it matches 'mean of 5 folds' on the page), and '5 %' in the CV lines against '5%' everywhere else. E3 `8001865`: `npm run check` (`scripts/check.mjs`, README section 'Checking the promises'); it passes on 31 pages with 304 hovered elements, and was seen to fail on a page broken on purpose for each check. Playwright is looked for outside the project, so no dependency was added. D4 still blocked (Chromium only here). Next: E2, E4, E5, E6.
- 2026-12-24 16:48 UTC: work session. E2 `b6c84b2`: four new pictures `public/og-es*.png` from `scripts/draw-og-es.mjs`; the layout was matched to the English pictures by drawing the English wording with it first (text boxes land on the same pixels); the home one copies its chart strip from `og.png`; the English pictures are untouched. `SiteLayout.astro` uses the Spanish picture on a Spanish page when the file exists. The three caption lines in the pictures are new Spanish drafts (listed in the script). Like the English one, the model picture shows 0,250 → 0,119 without the 0,192 baseline. Next: E4, E5, E6.
- 2026-12-24 16:58 UTC: work session. E4 `07ad624`: each day of the three charts is now three short elements (a clear column to hover, the bar, the read-out) written as a string, with no wrapper, classes or repeated attributes; `site.css` finds them by element and order. Home page HTML 162,903 to 115,250 bytes (Spanish 164,063 to 116,410; electricity page 149,363 to 101,710); elements 2,545 to 2,060; all nodes 5,340 to 2,915. What travels did NOT get lighter: with Brotli 15,683 and 15,721 bytes, with gzip 23,786 and 23,148; the repetition was already compressing away, so the gain is in parsing and the size of the page tree only. Looks the same: 612 screenshots of the panel before and after (three pages, 1280, 720, 390, light and dark, each range, ten hover points per range) are identical byte for byte. `npm run check` passes. Not tried: one chart shared by the three ranges, which would cut the days from 485 to 365 but cannot keep the bar widths without a script. Next: E5, E6.
- 2026-12-24 17:04 UTC: work session. E5 `96b5517`: print rules for the CV page only (it is recognised by its `.glance` strip; other pages print as before, checked on a project page and About: 3 sheets each, unchanged). /cv on A4: 4 sheets before and 2 now in English, 5 and 2 in Spanish. No header, footer, buttons or arrows; under the name a contact line (email, site, GitHub, LinkedIn addresses) and under each project its address, both shown on paper only (`.only-print` in `cv.astro`); type in points; a paragraph, a row, a figure strip or the course rows are never split, a heading stays with its text. On screen nothing changed (`npm run check` passes). Against the PDF CV: the PDF is 1 sheet (613 words English, 717 Spanish), the printed page is 2 (about 600 and 690 words) because it keeps the at-a-glance strip, the tool chips, the course chips and the language bars; it lists this site's three projects where the PDF lists four others (the existing TODO), and it does not name the client, which the PDFs do. Printed from Chromium only. Next: E6.
- 2026-12-24 17:08 UTC: work session, closing. E6 `d7f0260`: every page read as a recruiter and as an engineer; one draft changed, on How I work: the row with '5 safeguards per message' now starts 'On a contact form I’m building.' (it spoke of 'the website' with nothing to say which). For the owner only, nothing changed: the card line 'Ties are called ties' is hard to follow before the project page is read; the CV entry says the platform 'is currently being deployed' on a role that has ended; in Spanish 'Notas' is both the grades label on the CV and the footer link to the write-ups; the model's preview picture shows 0.250 → 0.119 without 0.192; README still describes the home page with the contact-form block. `npm run check` passes on the last commit. Open: D4 (needs Firefox and WebKit, this machine has Chromium only). Sections A, B, C and E are done. Next session: D4 if the browsers are there; otherwise nothing is queued, and `main` has moved on (see the 11:48 entry), which is the owner's call.
- 2026-12-24 20:50 UTC: queue extended with section F (three items) after E was finished. D4 will be done outside these sessions.
