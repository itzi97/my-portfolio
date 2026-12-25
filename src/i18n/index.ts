// Two languages from one set of page files.
// English is written where it is used, in the pages and components. Spanish lives in ./es.ts, keyed by the English
// sentence it stands for, so no sentence is written twice in the markup. A page exists in Spanish when it has a small
// file under src/pages/es/ that renders the English page: the language is read from the address (/es/…), never stored.
// A sentence with no Spanish entry is shown in English and named in the build log.
import { ES } from './es';

export type Lang = 'en' | 'es';

// HELD: the Spanish pages are parked as src/pages/_es (the underscore keeps them unbuilt) until Itziar has read them.
// To publish them: git mv src/pages/_es src/pages/es. Nothing else needs to change; the language switch appears by itself.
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

/** 1,304 → 1304, 10,000 → 10 000 (a no-break space), 0.119 → 0,119. The value is never changed, only how it is written. */
export function esFigure(s: string): string {
	return s.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g, (m) => {
		const [whole, dec] = m.split('.');
		let i = whole.replace(/,/g, '');
		if (i.length > 4) i = i.replace(/\B(?=(\d{3})+$)/g, '\u00a0');
		return dec ? `${i},${dec}` : i;
	});
}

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
	/** A figure as the language writes it. Spanish takes a decimal comma and no comma between thousands (0,119; 8693; 10 000),
	 *  as Itziar's own Spanish CV does. Only for text that is a figure: version numbers and times are left alone. */
	const num = (s: string | number): string => (lang === 'en' ? String(s) : esFigure(String(s)));
	/** A date as the language writes it: 24 Dec 2026, 24 dic. 2026 (the short Spanish month takes its full stop, as everywhere else on the Spanish pages). */
	const date = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) => (lang === 'es'
		? d.toLocaleDateString('es-ES', opts).replace(/ (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic) /, ' $1. ')
		: d.toLocaleDateString('en-GB', opts));
	return { lang, t, name, L, date, num };
}
