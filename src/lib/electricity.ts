// Daily renewable share of Spain's electricity, published by the spain-electricity-pipeline repo.
// Read at build time; if the file can't be reached, the last snapshot committed here is used instead.
import snapshot from '../data/electricity-snapshot.json';

export const DATA_URL = 'https://itzi97.github.io/spain-electricity-pipeline/data/daily.json';
export const PROJECT_URL = 'https://itzi97.github.io/spain-electricity-pipeline/';
export const REPO_URL = 'https://github.com/itzi97/spain-electricity-pipeline';

export const META_URL = 'https://itzi97.github.io/spain-electricity-pipeline/data/meta.json';

export interface Day { day: string; share: number; share_7d: number }
export interface Electricity {
	series: Day[];
	generatedAt: string;          // when the pipeline last published, from its own meta file
	tests: { passed: number; total: number };
	live: boolean;                // false when the committed snapshot was used
}

let cached: Electricity | undefined;

function shape(daily: any, meta: any, live: boolean): Electricity {
	const all: Day[] = Array.isArray(daily) ? daily : daily.series;
	if (!Array.isArray(all) || all.length < 365) throw new Error('unexpected shape');
	const counts: Record<string, number> = meta?.dbt_tests ?? {};
	const total = Object.values(counts).reduce((a, b) => a + b, 0);
	return {
		series: all.slice(-365).map(({ day, share, share_7d }) => ({ day, share, share_7d })),
		generatedAt: meta.generated_at,
		tests: { passed: counts.pass ?? 0, total },
		live,
	};
}

export async function loadElectricity(): Promise<Electricity> {
	if (cached) return cached;
	try {
		const get = async (url: string) => {
			const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
			if (!res.ok) throw new Error(`${url}: ${res.status}`);
			return res.json();
		};
		const [daily, meta] = await Promise.all([get(DATA_URL), get(META_URL)]);
		cached = shape(daily, meta, true);
		if (!cached.tests.total) throw new Error('no test counts in meta'); // never show 0 of 0: use the snapshot
	} catch {
		cached = shape(snapshot.series, snapshot.meta, false);
	}
	return cached;
}

// Month names for the two languages of the site. `lang` is 'en' unless a Spanish page asks.
const MONTHS: Record<string, string[]> = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	es: ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sep.', 'oct.', 'nov.', 'dic.'], // with the full stop, as her Spanish CV writes them
};
export function dayLong(iso: string, lang = 'en') { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[lang][m - 1]} ${y}`; }
export function dayShort(iso: string, lang = 'en') { const [, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[lang][m - 1]}`; }
export function monthShort(month: number, lang = 'en') { return MONTHS[lang][month]; }
export function pct(v: number, lang = 'en') { const s = (v * 100).toFixed(1); return lang === 'es' ? s.replace('.', ',') : s; }

export const RANGES = [
	{ key: '30', label: '30d', days: 30 },
	{ key: '90', label: '90d', days: 90 },
	{ key: '365', label: '1y', days: 365 },
] as const;

export function rangeStats(series: Day[], days: number) {
	const rows = series.slice(-days);
	const mean = rows.reduce((s, r) => s + r.share, 0) / rows.length;
	return { mean, above: rows.filter((r) => r.share > 0.5).length, n: rows.length };
}

// Geometry for one chart, in a 480 x 168 drawing.
export function chartGeometry(series: Day[], days: number, lang = 'en') {
	const W = 480, TOP = 24, BASE = 148;
	const rows = series.slice(-days);
	const n = rows.length, step = W / n;
	const bw = Math.max(step - (n <= 90 ? 2 : 0.5), 0.8);
	const y = (v: number) => BASE - ((BASE - TOP) * Math.min(v, 0.8)) / 0.8;
	return {
		W, H: 168, TOP, BASE, step, half: y(0.5),
		bars: rows.map((r, i) => ({
			x: i * step, bx: i * step + (step - bw) / 2, bw, y: y(r.share), h: BASE - y(r.share),
			label: `${dayLong(r.day, lang)} · ${pct(r.share, lang)}% ${lang === 'es' ? 'renovable' : 'renewable'}`, last: i === n - 1,
		})),
		line: rows.map((r, i) => `${((i + 0.5) * step).toFixed(1)},${y(r.share_7d).toFixed(1)}`).join(' '),
		first: dayShort(rows[0].day, lang), last: dayShort(rows[n - 1].day, lang),
	};
}
