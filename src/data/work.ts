// The four projects shown on the redesigned site. Titles and lines are placeholder copy until Itziar rewrites them.
export interface Work {
	slug: string; thumb: 'checks' | 'error' | 'services' | 'stores';
	name: string; title: string; fact: string; kind: string;
	value: string; source: string | null; check: string; limit: string | null;
	pending?: boolean;
}
export const WORK: Work[] = [
	{ slug: 'spain-electricity', thumb: 'checks', name: 'Spain’s electricity', title: 'How much of Spain’s electricity is renewable each day?', fact: 'Published only after 27 data tests have run.', kind: 'Data pipeline · personal', value: '27 of 27', source: 'Red Eléctrica open data', check: '27 data tests, every morning', limit: null },
	{ slug: 'predicted-probabilities', thumb: 'error', name: 'Predicted probabilities', title: 'Can I trust the probability my model gives?', fact: 'Error down from 0.250 to 0.119. Ties are called ties.', kind: 'Machine learning · coursework', value: '0.250 → 0.119', source: 'a course competition on Kaggle', check: 'scored five ways, against two baselines', limit: 'no leaderboard score, only my own splits' },
	{ slug: 'client-website', thumb: 'services', name: 'Client website', title: 'A small practice’s website, rebuilt to load less and ask for less', fact: 'The home page called 12 outside servers. Now it calls none. Still a mock-up.', kind: 'Web and privacy · client', value: '12 → 0', source: null, check: 'measured with Lighthouse, 29 Oct 2026', limit: 'still a mock-up', pending: true },
	{ slug: 'flight-data', thumb: 'stores', name: 'Flight data', title: 'Three kinds of storage, one place to ask', fact: 'Six questions, each answered two ways.', kind: 'Data engineering · coursework', value: '1,304 = 1,304', source: 'OpenFlights files', check: 'each question answered two ways', limit: null },
];
