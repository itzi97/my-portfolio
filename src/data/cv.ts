// Facts for the About and CV pages. Source for every line: public/itziar-morales-cv.pdf (her own CV),
// except where a comment names another file. Text copied from the CV is hers; nothing here is invented.

export const LANGS = [
	{ name: 'Español', en: 'Spanish', level: 'Native', steps: 6, proof: [] as string[] },
	{ name: 'English', en: 'English', level: 'C2', steps: 6, proof: ['IELTS Academic 8.5 (2026)', 'CEFR C2, Escuela Oficial de Idiomas (2024)', 'Cambridge CPE (2014)'] },
	{ name: 'Français', en: 'French', level: 'B1', steps: 3, proof: ['Cambridge IGCSE (2013)', 'taking the DELF B1 in 2027'] },
];
export const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const HISTORY = [
	{ icon: 'lucide:gamepad-2', when: '2015–2017', what: 'DigiPen Institute of Technology', line: 'B.S. Computer Science, Real‑Time Interactive Simulation. Taught in English.' },
	{ icon: 'lucide:sigma', when: '2019–2022', what: 'U‑tad, Madrid', line: 'Dual degree in Mathematics and Software Engineering. Not completed; transferred.' },
	{ icon: 'lucide:briefcase', when: 'Jul–Dec 2026', what: 'MGA Games', line: 'Software Engineering Intern. Remote.' },
	{ icon: 'lucide:graduation-cap', when: 'to June 2027', what: 'U‑tad, Madrid', line: 'B.S. Software Engineering, minor in Data Science and AI. Final year.' },
];

// Text is copied from the CV word for word. Two differences: the client is left unnamed here, and the CV's opening summary is not shown.
// `icon` and `pointIcons` only choose a picture for an entry or a bullet; they add no claim.
export const EXPERIENCE = [
	{
		icon: 'lucide:briefcase', role: 'Software Engineering Intern', org: 'MGA Games', when: 'Jul–Dec 2026', where: 'Remote',
		pointIcons: ['lucide:database', 'lucide:shield-check', 'lucide:trending-up', 'lucide:users'],
		intro: 'Data engineering and analytics in the commercial team, as part of a company-wide digital transformation. Full-time over the summer, part-time alongside my final year.',
		points: [
			'Designed a normalised PostgreSQL schema over ten iterations that replaced more than 20 legacy spreadsheets and one external database with a single source of truth for accounts, agreements and campaigns.',
			'Put the business rules in the database (constraints, triggers and a double-entry balance ledger) so the data stays consistent, and wrote a safe procedure for loading historical data.',
			'The cleaned data feeds a client-facing forecast with a predicted trend line; the platform is currently being deployed.',
			'Led a go/no-go validation session with the account-management team and wrote diagram-based workflow documentation for non-technical users.',
		],
		stack: 'Java 21/Spring Boot, Python, PostgreSQL, Power BI, Docker, Testcontainers, GitLab',
	},
	{
		icon: 'lucide:globe', role: 'Freelance Web Developer', org: 'a psychology practice', when: 'Nov 2026–present', where: 'Remote', client: true,
		intro: 'In progress: redesigning the practice’s website and migrating it from WordPress to a static site hosted on Cloudflare, including its existing content and a rebuilt, secure contact form.',
		points: [], stack: '', // TODO(Itziar): href: '/work/client-website' once the client agrees

	},
	{
		icon: 'lucide:presentation', role: 'Calculus Catch-up Instructor', org: 'U‑tad, Excellence Programme', when: 'Oct 2026–present', where: 'Madrid',
		intro: 'Teach a weekly class for university students who are falling behind in calculus (limits, derivatives, L’Hôpital’s rule, maxima and minima), working from sessions organised by the course lecturer.',
		points: [], stack: '',
	},
	{
		icon: 'lucide:book-open', role: 'Private Tutor, Mathematics & Programming', org: 'Self-employed', when: '2020–2021', where: '',
		intro: 'One-to-one tutoring in calculus, algebra and programming fundamentals for secondary and university students.',
		points: [], stack: '',
	},
];

// The first entry's figures, thesis and course lists are the CV's own sentence and bullets, split into parts so the page can
// show them as figures and chips instead of a paragraph. Nothing is added: 189 of 240 ECTS is the CV's own count.
export const EDUCATION = [
	{
		icon: 'lucide:graduation-cap', role: 'B.S. Software Engineering, minor in Data Science & AI', org: 'U‑tad, Madrid', when: 'expected June 2027',
		intro: '',
		stats: [
			{ v: '8.62', u: '/10', l: 'GPA across the 42 ECTS completed of the final two years' },
			{ v: '8.07', u: '/10', l: 'cumulative, over 189 of 240 ECTS', done: 189, of: 240 },
			{ v: '4', u: '', l: 'Matrículas de Honor (awarded to at most 5% of a class)' },
			{ v: '2026–27', u: '', l: 'selected for U‑tad’s Excellence Programme' },
		],
		thesis: 'Thesis: Design Science Research study of migrating spreadsheet workflows to a database, using MGA as the case; evaluated on time per process, data-quality issues found, manual steps removed and department feedback.',
		done: ['Advanced Databases', 'Distributed Systems', 'Data Processing', 'Information Retrieval & Analysis', 'Data Visualisation', 'AI'],
		doing: ['Machine Learning I & II', 'Computer Vision', 'Data Engineering Projects'],
		points: [],
	},
	{ icon: 'lucide:sigma', role: 'Dual Degree in Mathematics & Software Engineering', org: 'U‑tad', when: '2019–2022', intro: 'Not completed; transferred to the degree above.', points: [] },
	{ icon: 'lucide:gamepad-2', role: 'B.S. Computer Science, Real‑Time Interactive Simulation', org: 'DigiPen Institute of Technology', when: '2015–2017', intro: 'Taught in English. Some courses were recognised towards my U‑tad degree.', points: [] },
];

// A list of what she has used, grouped as on the CV. No ratings.
// From the PDF CV, plus what Itziar added on 21 Dec 2026: Java without a version (she has used several), C#, HTML/CSS, R,
// Visual Basic, Julia, Lua and Neo4j. The PDF does not list those yet.
export const SKILLS = [
	{ icon: 'lucide:code', group: 'Languages', items: ['Python', 'SQL', 'Java', 'Scala', 'C#', 'JavaScript/Node.js', 'HTML/CSS', 'R', 'Go', 'Rust', 'C/C++', 'Visual Basic', 'Julia', 'Lua', 'Bash'] },
	{ icon: 'lucide:chart-column', group: 'Data & ML', items: ['pandas', 'NumPy', 'scikit-learn', 'TensorFlow/Keras', 'NLP', 'TF-IDF', 'CNNs', 'transfer learning', 'feature engineering'] },
	{ icon: 'lucide:database', group: 'Data platforms', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Cassandra', 'ChromaDB', 'Neo4j', 'Hadoop', 'Spark (Scala)', 'schema design'] },
	{ icon: 'lucide:chart-pie', group: 'Visualisation', items: ['Power BI', 'Tableau', 'matplotlib', 'seaborn', 'Plotly'] },
	{ icon: 'lucide:server', group: 'Infra & tools', items: ['Docker', 'Kubernetes', 'Testcontainers', 'Linux', 'Git/GitLab', 'REST APIs', 'Jest', 'LaTeX'] },
];
