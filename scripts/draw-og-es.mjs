// Draws the link preview pictures for the Spanish pages: public/og-es.png and public/og-es-<project>.png.
// They are laid out like the English ones (public/og*.png), which this script only reads: the home picture takes its
// chart strip from public/og.png, so both show the same days. Run it again if a title or a figure changes:
//   node scripts/draw-og-es.mjs
// The Spanish lines below are drafts, like every sentence in src/i18n/es.ts; titles and figures are the ones used there.
// It needs Playwright with Chromium, found the same way as in scripts/check.mjs.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
function loadPlaywright() {
	const roots = [join(ROOT, 'package.json')];
	const g = spawnSync('npm', ['root', '-g'], { encoding: 'utf8' }).stdout?.trim();
	if (g) roots.push(join(g, 'x'));
	for (const r of roots) { try { return createRequire(r)('playwright'); } catch { /* try the next place */ } }
	console.error('Playwright was not found: npm i -g playwright && npx playwright install chromium');
	process.exit(1);
}
const b64 = (p) => readFileSync(join(ROOT, p)).toString('base64');
const font = (p) => `url(data:font/woff2;base64,${b64(p)}) format('woff2')`;

const HOME = { file: 'og-es.png', role: 'Modernización de flujos de trabajo y datos', place: 'Madrid, España' };
const PROJECTS = [
	{ file: 'og-es-spain-electricity.png', title: ['¿Qué parte de la electricidad', 'de España es renovable cada día?'], figure: '27 de 27', note: 'pruebas de datos se ejecutan antes de publicar nada' },
	{ file: 'og-es-predicted-probabilities.png', title: ['¿Puedo fiarme de la probabilidad', 'que da mi modelo?'], figure: '0,250 → 0,119', note: 'error, evaluado en cinco particiones frente a dos referencias' },
	{ file: 'og-es-flight-data.png', title: ['Tres tipos de almacenamiento,', 'un solo sitio donde preguntar'], figure: '1304 = 1304', note: 'una respuesta, contada con código y con SQL' },
];
const LABEL = 'itziar.dev / trabajo', FOOT = 'Itziar Morales · Madrid, España';

const css = `
@font-face { font-family: Inter; font-weight: 100 900; src: ${font('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')}; }
@font-face { font-family: Plex; font-weight: 400; src: ${font('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #faf9f7; color: #1b1718; font-family: Inter; -webkit-font-smoothing: antialiased; position: relative; overflow: hidden; }
body > * { position: absolute; left: 80px; white-space: nowrap; }
.bar { left: 0; top: 0; width: 1200px; background: #7a1f2b; }
.mono { font: 400 24px/1 Plex; letter-spacing: 3px; text-transform: uppercase; color: #5f585a; }
.rule { width: 1040px; height: 2px; background: #e3dedb; }
h1 { font-weight: 600; font-size: 60px; line-height: 66px; letter-spacing: -0.027em; }
.figure { font: 400 91px/1 Plex; letter-spacing: -1.3px; color: #7a1f2b; }
.note { font-size: 28px; line-height: 1; color: #5f585a; left: 84px; }
.name { font-weight: 600; font-size: 96px; line-height: 1; letter-spacing: -0.0356em; }
.role { font-weight: 500; font-size: 38px; line-height: 1; letter-spacing: -0.01em; }
.chart { left: 640px; top: 400px; width: 490px; height: 158px; background: url(data:image/png;base64,${b64('public/og.png')}) -640px -400px; }
`;
const page = (body) => `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${body}`;
const home = (d) => page(`<div class="bar" style="height:10px"></div><div class="mono" style="top:90px;letter-spacing:2.2px">itziar.dev</div><div class="name" style="top:140px">Itziar Morales</div><div class="role" style="top:266px">${d.role}</div><div class="chart"></div><div class="mono" style="top:508px;letter-spacing:2.2px">${d.place}</div><div class="rule" style="top:558px"></div>`);
const project = (d, label = LABEL, foot = FOOT) => page(`<div class="bar" style="height:12px"></div><div class="mono" style="top:100px">${label}</div><h1 style="top:150px">${d.title.join('<br>')}</h1><div class="figure" style="top:345px">${d.figure}</div><div class="note" style="top:455px">${d.note}</div><div class="mono" style="top:520px">${foot}</div><div class="rule" style="top:566px"></div>`);

// --english draws the English wording to a folder of your choice, to compare this layout with the existing pictures.
const trial = process.argv.indexOf('--english');
const jobs = trial > 0
	? [['og.png', home({ role: 'Workflow and data modernisation', place: 'Madrid, Spain' })], ['og-spain-electricity.png', project({ title: ['How much of Spain’s electricity', 'is renewable each day?'], figure: '27 of 27', note: 'data tests run before anything is published' }, 'itziar.dev / work', 'Itziar Morales · Madrid, Spain')]].map(([f, h]) => [join(process.argv[trial + 1], f), h])
	: [[HOME.file, home(HOME)], ...PROJECTS.map((p) => [p.file, project(p)])].map(([f, h]) => [join(ROOT, 'public', f), h]);

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [file, html] of jobs) {
	await tab.setContent(html);
	await tab.evaluate(() => document.fonts.ready);
	await tab.screenshot({ path: file });
	console.log(file);
}
await browser.close();
