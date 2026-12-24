// npm run check: builds the site, then opens every built page in a browser and checks what the site promises.
//
//   1. Spanish     the build log names no sentence without Spanish ("[i18n] no Spanish for: …")
//   2. Width       no sideways overflow at any width from 320 to 1500
//   3. Console     no console error, with the policy from public/_headers applied to every response
//   4. Requests    no request to another host before a click
//   5. Cookies     none
//   6. Storage     nothing stored in the browser but `theme`, also after the theme button is pressed
//   7. Hover       nothing changes size or position on hover
//   8. First screen  the home page's .cells row ends inside 1280x800, 1280x720 and 720x800, in both languages
//
// It needs Playwright with Chromium, which is not a dependency of this site: it is looked for in the project and
// then among the global packages (npm i -g playwright && npx playwright install chromium).
// Options: --no-build (check the dist/ that is already there), --only=/cv/,/es/cv/ (some pages), --step=20 (width step).
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const args = process.argv.slice(2);
const opt = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const STEP = Number(opt('step') ?? 20);
const ONLY = opt('only')?.split(',');
const FIRST_SCREEN = [[1280, 800], [1280, 720], [720, 800]];

const failures = [];
const fail = (check, page, detail) => failures.push({ check, page, detail });

// ── 1. build, and read its log ──
if (!args.includes('--no-build')) {
	console.log('Building…');
	const run = spawnSync('npx', ['astro', 'build'], { cwd: ROOT, encoding: 'utf8' });
	const log = `${run.stdout}\n${run.stderr}`;
	if (run.status !== 0) { console.error(log); console.error('The build failed.'); process.exit(1); }
	for (const m of log.matchAll(/\[i18n\] no Spanish for: (.*)/g)) fail('Spanish', '(build)', m[1]);
} else console.log('Using the dist/ that is already built: the Spanish check needs the build log and is skipped.');
if (!existsSync(DIST)) { console.error('There is no dist/ folder: run without --no-build.'); process.exit(1); }

// ── the browser ──
function loadPlaywright() {
	const roots = [join(ROOT, 'package.json')];
	const g = spawnSync('npm', ['root', '-g'], { encoding: 'utf8' }).stdout?.trim();
	if (g) roots.push(join(g, 'x'));
	for (const r of roots) { try { return createRequire(r)('playwright'); } catch { /* try the next place */ } }
	console.error('Playwright was not found. Install it once, outside this project:\n  npm i -g playwright && npx playwright install chromium');
	process.exit(1);
}
const { chromium } = loadPlaywright();

// ── a small server for dist/ that sends the headers Cloudflare Pages will send (public/_headers, the block for /*) ──
const headers = [];
{
	let on = false;
	for (const line of readFileSync(join(ROOT, 'public/_headers'), 'utf8').split('\n')) {
		if (/^\S/.test(line)) on = line.trim() === '/*';
		else if (on && line.includes(':')) headers.push([line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]);
	}
}
if (!headers.some(([k]) => k.toLowerCase() === 'content-security-policy')) { console.error('public/_headers has no Content-Security-Policy for /*.'); process.exit(1); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };
const server = createServer((req, res) => {
	const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
	let file = join(DIST, path);
	if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
	if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
	let status = 200;
	if (!existsSync(file)) { status = 404; file = join(DIST, path.startsWith('/es/') ? 'es/404.html' : '404.html'); }
	res.writeHead(status, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', ...Object.fromEntries(headers) });
	res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

// ── the pages: every built HTML file that is a page (redirect stubs are left out) ──
function walk(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []));
}
let pages = walk(DIST)
	.filter((f) => !/http-equiv="refresh"/i.test(readFileSync(f, 'utf8')))
	.map((f) => f.slice(DIST.length).replace(/\\/g, '/').replace(/index\.html$/, ''))
	.sort();
if (ONLY) pages = pages.filter((p) => ONLY.includes(p));
console.log(`Checking ${pages.length} pages, widths 320 to 1500 in steps of ${STEP}.`);

const browser = await chromium.launch();
let hovered = 0;

// Runs in the page. Marks the elements a :hover rule can touch (at most two of each kind) and returns how many.
function markHoverTargets() {
	const bases = new Set();
	const read = (rules) => {
		for (const r of rules) {
			if (r.cssRules?.length) read(r.cssRules);
			if (!r.selectorText?.includes(':hover')) continue;
			for (const part of r.selectorText.split(',')) {
				const at = part.indexOf(':hover');
				if (at > 0) bases.add(part.slice(0, at).trim());
			}
		}
	};
	for (const sheet of document.styleSheets) { try { read(sheet.cssRules); } catch { /* not readable */ } }
	const seen = new Map();
	let n = 0;
	for (const base of bases) {
		let found = [];
		try { found = document.querySelectorAll(base); } catch { continue; }
		for (const el of found) {
			if (el.dataset?.hoverCheck !== undefined || el.hasAttribute('data-hover-check')) continue;
			const box = el.getBoundingClientRect();
			if (!box.width || !box.height) continue;
			const kind = `${el.tagName}.${el.getAttribute('class') ?? ''}`;
			if ((seen.get(kind) ?? 0) >= 2) continue;
			seen.set(kind, (seen.get(kind) ?? 0) + 1);
			el.setAttribute('data-hover-check', String(n++));
		}
	}
	return n;
}
// Runs in the page. Where every element is on the page, and how large; transitions are taken to their end first.
function boxes() {
	for (const a of document.getAnimations()) { try { a.finish(); } catch { a.pause(); } }
	const out = [];
	for (const el of document.body.querySelectorAll('*')) {
		const b = el.getBoundingClientRect();
		out.push(b.width || b.height ? [Math.round((b.left + scrollX) * 10), Math.round((b.top + scrollY) * 10), Math.round(b.width * 10), Math.round(b.height * 10)] : null);
	}
	return out;
}
function describe(i) {
	const el = document.body.querySelectorAll('*')[i];
	return `<${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? ` class="${el.className}"` : ''}>`;
}

for (const path of pages) {
	const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
	const page = await context.newPage();
	const errors = [], outside = [];
	page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
	page.on('pageerror', (e) => errors.push(String(e)));
	page.on('request', (r) => { const u = r.url(); if (!u.startsWith(ORIGIN) && !u.startsWith('data:') && !u.startsWith('about:')) outside.push(u); });
	await page.goto(ORIGIN + path, { waitUntil: 'networkidle' });

	// 8. first screen (home pages only)
	if (path === '/' || path === '/es/') {
		for (const [w, h] of FIRST_SCREEN) {
			await page.setViewportSize({ width: w, height: h });
			const bottom = await page.evaluate(() => { scrollTo(0, 0); return document.querySelector('.cells')?.getBoundingClientRect().bottom ?? null; });
			if (bottom === null) fail('First screen', path, 'no .cells row on the page');
			else if (bottom > h) fail('First screen', path, `${w}x${h}: the .cells row ends at ${Math.round(bottom)}`);
			else console.log(`  first screen ${path} ${w}x${h}: ${Math.round(bottom)}/${h}`);
		}
	}

	// 2. width
	const wide = [];
	for (let w = 320; w <= 1500; w += STEP) {
		await page.setViewportSize({ width: w, height: 800 });
		const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
		if (over > 0) wide.push(`${w} (+${over})`);
	}
	if (wide.length) fail('Width', path, `sideways overflow at ${wide.join(', ')}`);

	// 7. hover
	await page.setViewportSize({ width: 1280, height: 800 });
	await page.evaluate(() => scrollTo(0, 0));
	const targets = await page.evaluate(markHoverTargets);
	hovered += targets;
	for (let i = 0; i < targets; i++) {
		const el = page.locator(`[data-hover-check="${i}"]`);
		await el.scrollIntoViewIfNeeded().catch(() => {});
		await page.mouse.move(0, 0);
		const before = await page.evaluate(boxes);
		const ok = await el.hover({ timeout: 1500, force: true }).then(() => true, () => false);
		if (!ok) continue;
		const after = await page.evaluate(boxes);
		if (after.length !== before.length) continue; // the page itself changed (a tooltip was added): nothing to compare
		const moved = after.findIndex((b, k) => b && before[k] && b.some((v, j) => Math.abs(v - before[k][j]) > 1));
		if (moved >= 0) fail('Hover', path, `hovering ${await el.evaluate((e) => `<${e.tagName.toLowerCase()} class="${e.getAttribute('class') ?? ''}">`)} moves or resizes ${await page.evaluate(describe, moved)}`);
	}
	await page.mouse.move(0, 0);

	// 3, 4, 5: read before anything is clicked
	for (const e of new Set(errors)) fail('Console', path, e);
	for (const u of new Set(outside)) fail('Requests', path, u);
	const cookies = await context.cookies();
	const docCookie = await page.evaluate(() => document.cookie);
	if (cookies.length || docCookie) fail('Cookies', path, cookies.map((c) => c.name).join(', ') || docCookie);

	// 6. storage, before and after the theme button
	const stored = () => page.evaluate(async () => ({
		local: Object.keys(localStorage), session: Object.keys(sessionStorage),
		idb: indexedDB.databases ? (await indexedDB.databases()).map((d) => d.name) : [],
		caches: 'caches' in self ? await caches.keys().catch(() => []) : [],
	}));
	const report = (s, when) => {
		const extra = [...s.local.filter((k) => k !== 'theme').map((k) => `localStorage.${k}`), ...s.session.map((k) => `sessionStorage.${k}`), ...s.idb.map((k) => `indexedDB ${k}`), ...s.caches.map((k) => `cache ${k}`)];
		if (extra.length) fail('Storage', path, `${when}: ${extra.join(', ')}`);
	};
	const first = await stored();
	report(first, 'on load');
	if (first.local.includes('theme')) fail('Storage', path, '`theme` was saved before anything was clicked');
	const button = page.locator('.theme-btn');
	if (await button.count()) {
		await button.first().click();
		const second = await stored();
		report(second, 'after the theme button');
		if (!second.local.includes('theme')) fail('Storage', path, 'the theme button did not save `theme`');
	}
	await context.close();
}
await browser.close();
server.close();

// ── the result ──
const CHECKS = ['Spanish', 'Width', 'Console', 'Requests', 'Cookies', 'Storage', 'Hover', 'First screen'];
console.log('');
for (const c of CHECKS) {
	const f = failures.filter((x) => x.check === c);
	const skipped = c === 'Spanish' && args.includes('--no-build');
	console.log(`${skipped ? 'skip' : f.length ? 'FAIL' : ' ok '}  ${c}${f.length ? `: ${f.length}` : ''}`);
	for (const x of f) console.log(`        ${x.page}  ${x.detail}`);
}
console.log(`\n${pages.length} pages, ${hovered} elements hovered.`);
console.log(failures.length ? `\n${failures.length} problem(s).` : '\nAll the promises hold.');
process.exit(failures.length ? 1 : 0);
