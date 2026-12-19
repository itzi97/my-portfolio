// The public contribution calendar for the real-name GitHub account, as anyone sees it on the profile page.
// Read at build time without signing in; if GitHub can't be reached, the last snapshot committed here is used.
import snapshot from '../data/github-snapshot.json';

export const GITHUB_USER = 'itzi97';
const URL = `https://github.com/users/${GITHUB_USER}/contributions`;

export interface Calendar { levels: number[]; first: string; last: string; total: string; live: boolean }
let cached: Calendar | undefined;

export async function loadCalendar(): Promise<Calendar> {
	if (cached) return cached;
	try {
		const res = await fetch(URL, { signal: AbortSignal.timeout(8000), headers: { 'X-Requested-With': 'XMLHttpRequest' } });
		if (!res.ok) throw new Error(String(res.status));
		const html = await res.text();
		const days: [string, number][] = [];
		for (const cell of html.match(/<td[^>]*data-date="[^"]+"[^>]*>/g) ?? []) {
			const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
			const level = cell.match(/data-level="(\d)"/)?.[1];
			if (date && level) days.push([date, Number(level)]);
		}
		days.sort((a, b) => a[0].localeCompare(b[0]));
		const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
		if (days.length < 300 || !total) throw new Error('unexpected page');
		cached = { levels: days.map((d) => d[1]), first: days[0][0], last: days[days.length - 1][0], total, live: true };
	} catch {
		cached = { levels: [...snapshot.levels].map(Number), first: snapshot.first, last: snapshot.last, total: snapshot.total, live: false };
	}
	return cached;
}
