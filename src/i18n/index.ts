// Two languages from one set of page files.
// English is written where it is used, in the pages and components. Spanish lives in ./es.ts, keyed by the English
// sentence it stands for, so no sentence is written twice in the markup. A page exists in Spanish when it has a small
// file under src/pages/es/ that renders the English page: the language is read from the address (/es/…), never stored.
// A sentence with no Spanish entry is shown in English and named in the build log.
import { ES } from './es';

export type Lang = 'en' | 'es';

// Pages that have a Spanish version: every file under src/pages/es/ (not its 404). Links on Spanish pages stay in Spanish
// only when their target is in this list, and only these pages are paired with a Spanish address for search engines.
export const ES_PAGES = new Set<string>(
	Object.keys(import.meta.glob('../pages/es/**/*.astro'))
		.map((f) => f.replace('../pages/es', '').replace(/\.astro$/, '').replace(/\/index$/, '') || '/')
		.filter((p) => p !== '/404'),
);

const norm = (s: string) => s.replace(/&#39;|&#x27;|&apos;/g, '\'').replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const TABLE = new Map(Object.entries(ES).map(([k, v]) => [norm(k), v]));
const missing = new Set<string>();

export function langOf(url: URL): Lang { return /^\/es(\/|$)/.test(url.pathname) ? 'es' : 'en'; }

/** The same page in the other language, or that language's home page when there is none. */
export function counterpart(url: URL): { href: string; exact: boolean } {
	const path = url.pathname.replace(/\/+$/, '') || '/';
	if (langOf(url) === 'es') { const en = path.replace(/^\/es/, '') || '/'; return ES_PAGES.has(en) ? { href: en, exact: true } : { href: '/', exact: false }; }
	return ES_PAGES.has(path) ? { href: path === '/' ? '/es/' : `/es${path}`, exact: true } : { href: '/es/', exact: false };
}

export function useT(astro: { url: URL }) {
	const lang = langOf(astro.url);
	/** Spanish for an English sentence (text or HTML). Unknown sentences come back unchanged. */
	const look = (s: string): string => {
		if (lang === 'en' || !s) return s;
		const hit = TABLE.get(norm(s));
		if (hit !== undefined) return hit;
		if (!/[A-Za-z]/.test(s)) return s; // a bare figure reads the same in both languages
		// The same sentence with other numbers in it: es.ts writes each number as #, and the page's own numbers are put back in order.
		const nums = s.match(/\d+/g);
		const pattern = nums && TABLE.get(norm(s).replace(/\d+/g, '#'));
		if (nums && pattern !== undefined && pattern !== null) { let i = 0; return pattern.replace(/#/g, () => nums[i++] ?? '#'); }
		if (!missing.has(s)) { missing.add(s); console.warn(`[i18n] no Spanish for: ${norm(s)}`); }
		return s;
	};
	// A sentence may hold values in braces: t('{a} of {b} data tests passed', { a: 27, b: 27 }).
	// A third argument names the place, for the rare sentence that needs other words there: es.ts keys it as 'Sentence [place]'.
	const t = (s: string, vars?: Record<string, string | number>, place?: string): string => {
		const out = place && lang === 'es' && TABLE.has(norm(`${s} [${place}]`)) ? TABLE.get(norm(`${s} [${place}]`))! : look(s);
		return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : out;
	};
	/** For names that are usually the same in both languages (tools, courses): Spanish when es.ts has it, the name otherwise, with no note in the log. */
	const name = (s: string): string => (lang === 'es' ? TABLE.get(norm(s)) ?? s : s);
	/** A link inside the site: the Spanish page when there is one, the English page otherwise. */
	const L = (href: string): string => {
		if (lang === 'en' || !href.startsWith('/')) return href;
		const [path, hash = ''] = href.split('#');
		const base = path.replace(/\/+$/, '') || '/';
		if (!ES_PAGES.has(base)) return href;
		return (base === '/' ? '/es/' : `/es${base}`) + (hash ? `#${hash}` : '');
	};
	/** A date as the language writes it: 24 Dec 2026, 24 dic 2026. */
	const date = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) => d.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', opts);
	return { lang, t, name, L, date };
}
