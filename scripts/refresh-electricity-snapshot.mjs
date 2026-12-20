// Copies the latest published figures of the electricity pipeline into the snapshot the site falls back on.
// Run by .github/workflows/refresh-chart.yml once a day; the commit it makes is what triggers a new build of the site.
import { readFile, writeFile } from 'node:fs/promises';

const BASE = 'https://itzi97.github.io/spain-electricity-pipeline/data/';
const FILE = new URL('../src/data/electricity-snapshot.json', import.meta.url);

const get = async (name) => {
	const res = await fetch(BASE + name, { signal: AbortSignal.timeout(20000) });
	if (!res.ok) throw new Error(`${name}: ${res.status}`);
	return res.json();
};

const [daily, meta] = await Promise.all([get('daily.json'), get('meta.json')]);
const all = Array.isArray(daily) ? daily : daily.series;
if (!Array.isArray(all) || all.length < 365) throw new Error('unexpected shape: snapshot left as it was');

const old = JSON.parse(await readFile(FILE, 'utf8'));
if (old.meta?.generated_at === meta.generated_at) {
	console.log('No new run of the pipeline: nothing to do.');
} else {
	const series = all.slice(-400).map(({ day, share, share_7d }) => ({ day, share, share_7d }));
	const next = { source: BASE + 'daily.json', fetched: new Date().toISOString().slice(0, 10), meta, series };
	await writeFile(FILE, JSON.stringify(next) + '\n');
	console.log(`Snapshot now ends on ${series.at(-1).day}.`);
}
