// The projects of the site. Titles and lines were drafted for Itziar and are waiting for her own words.
// A project marked `pending` is waiting for someone else's OK (the client's): it stays here, but it is not shown
// anywhere and its page file is parked as src/pages/work/_client-website.astro (the underscore keeps it unbuilt).
// The internship case page is parked the same way (src/pages/work/_workflow-migration.astro) until its facts are complete.
// The electricity project's test counts come from the pipeline's latest run, the same source the Spain page uses,
// so every page that shows them agrees.
import { loadElectricity } from '../lib/electricity';
const { tests } = await loadElectricity();
export interface Work {
	slug: string; thumb: 'checks' | 'error' | 'services' | 'stores' | 'sheets';
	name: string; title: string; fact: string; kind: string;
	value: string; source: string | null; check: string; limit: string | null;
	pending?: boolean;
}
const ALL: Work[] = [
	{ slug: 'spain-electricity', thumb: 'checks', name: 'Spain’s electricity', title: 'How much of Spain’s electricity is renewable each day?', fact: `Published only after ${tests.total} data tests have run.`, kind: 'Data pipeline · personal', value: `${tests.passed} of ${tests.total}`, source: 'Red Eléctrica open data', check: `${tests.total} data tests, every morning`, limit: 'the latest days are provisional' },
	{ slug: 'client-website', thumb: 'services', name: 'Client website', title: 'A small practice’s website, rebuilt to load less and ask for less', fact: 'The home page called 12 outside servers. Now it calls none. Still a mock-up.', kind: 'Modernisation · client', value: '12 → 0', source: null, check: 'measured with Lighthouse, 29 Oct 2026', limit: 'still a mock-up', pending: true },
	{ slug: 'predicted-probabilities', thumb: 'error', name: 'Predicted probabilities', title: 'Can I trust the probability my model gives?', fact: 'Error 0.119, against baselines at 0.250 and 0.192. Ties are called ties.', kind: 'Machine learning · coursework', value: '0.250 → 0.119', source: 'a course competition on Kaggle', check: 'scored five ways, against two baselines: 0.250 and 0.192', limit: 'no leaderboard score, only my own splits' },
	{ slug: 'flight-data', thumb: 'stores', name: 'Flight data', title: 'Three kinds of storage, one place to ask', fact: 'Six questions, each answered two ways.', kind: 'Data engineering · coursework', value: '1,304 = 1,304', source: 'OpenFlights files', check: 'each question answered two ways', limit: 'a teaching setup, not a production one' },
	{ slug: 'workflow-migration', thumb: 'sheets', name: 'Workflow migration', title: 'More than 20 spreadsheets, moved into one database', fact: 'More than 20 spreadsheets and one external database, replaced by a single schema.', kind: 'Modernisation · internship', value: '20+ → 1', source: 'an internship at MGA Games, Jul–Dec 2026', check: 'rules enforced in the database, a go/no-go session with the team', limit: 'no before-and-after measurements yet', pending: true },
];
export const WORK: Work[] = ALL.filter((w) => !w.pending);
