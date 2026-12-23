// Tools that have a symbol in Simple Icons, by the name shown on the site. LightGBM, CatBoost and TabPFN have none.
export const LOGOS: Record<string, string> = {
	Python: 'python', PostgreSQL: 'postgresql', dbt: 'dbt', 'GitHub Actions': 'githubactions', Spark: 'apachespark', Scala: 'scala',
	MongoDB: 'mongodb', 'scikit-learn': 'scikitlearn', Astro: 'astro', TypeScript: 'typescript', HDFS: 'apachehadoop', Docker: 'docker',
	'Cloudflare Pages': 'cloudflarepages',
	// /uses, Software group
	Neovim: 'neovim', kitty: 'kitty', fish: 'fishshell', 'KDE Plasma': 'kdeplasma', Hyprland: 'hyprland',
};

// Skills on the CV page that have a symbol in Simple Icons, by the name shown there. Where a chip names two things, the first
// one's symbol is used. Techniques (NLP, schema design…) and tools with no symbol in the set (SQL, ChromaDB, matplotlib,
// seaborn, Testcontainers) are shown by name alone.
export const SKILL_LOGOS: Record<string, string> = {
	Python: 'python', Java: 'openjdk', 'Java 21/Spring Boot': 'openjdk', Scala: 'scala', 'C#': 'sharp', 'JavaScript/Node.js': 'javascript', 'HTML/CSS': 'html5',
	R: 'r', Go: 'go', Rust: 'rust', 'C/C++': 'cplusplus', 'Visual Basic': 'visualbasic', Julia: 'julia', Lua: 'lua', Bash: 'gnubash',
	pandas: 'pandas', NumPy: 'numpy', 'scikit-learn': 'scikitlearn', 'TensorFlow/Keras': 'tensorflow',
	PostgreSQL: 'postgresql', MongoDB: 'mongodb', Redis: 'redis', Cassandra: 'apachecassandra', Neo4j: 'neo4j', Hadoop: 'apachehadoop', 'Spark (Scala)': 'apachespark',
	'Power BI': 'powerbi', Tableau: 'tableau', Plotly: 'plotly',
	Docker: 'docker', Kubernetes: 'kubernetes', Linux: 'linux', 'Git/GitLab': 'git', GitLab: 'gitlab', Jest: 'jest', LaTeX: 'latex',
};

// Symbols drawn in thin lines, which read fainter than the solid ones beside them, worst in dark mode. Each gets a hairline
// outline in its own colour (see .sym-thin in site.css), so a row reads as one weight; no symbol is redrawn.
// Picked by measuring every symbol above: mean line thickness well under the rest (a clear gap before the next, Jest).
// Not Hadoop, Cassandra or Tableau: at chip size the outline fills their gaps and changes the mark.
export const THIN_SYMBOLS = new Set(['fishshell', 'postgresql', 'linux', 'githubactions', 'openjdk']);
