// Everything on the home page that is not a project. Edit text here, then run: node build.mjs
export const site = {
  // The public address of the site. Change it if the site moves to its own domain.
  // It is used for canonical links, the sitemap and social preview images.
  url: 'https://tanmayjain70.github.io',
  name: 'Tanmay Jain',
  role: 'Full-stack developer',
  title: 'Tanmay Jain, full-stack developer: React, Python/FastAPI, PostgreSQL',
  description: 'I build web applications end to end with React, TypeScript, Python, FastAPI and PostgreSQL, including AI search with pgvector. Four live demos with full source code.',
  headline: 'I build web apps end to end with React, FastAPI and PostgreSQL.',
  intro: 'TypeScript screens, typed Python APIs and a database that enforces its own rules, plus AI search that cites its sources. Twelve years in production software, eleven of them on platforms for large telecom carriers.',
  available: 'Available for contract work',
  location: 'Indore, India (UTC+5:30), working remotely',
  links: {
    upwork: 'https://www.upwork.com/freelancers/~018c10d8c6cf74a230',
    linkedin: 'https://www.linkedin.com/in/tanmayjain70/',
    github: 'https://github.com/tanmayjain70',
    email: 'mailto:tanmayjain70@gmail.com',
  },
};

export const nav = [
  ['Stack', '#stack'],
  ['How I work', '#how'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Working together', '#together'],
];

export const facts = [
  ['12 years', 'building and running production software'],
  ['One stack', 'React, FastAPI and PostgreSQL, in every project below'],
  ['4 live demos', 'each with a published login and full source'],
  ['535 tests', 'run against a real PostgreSQL on every push'],
];

// The hero panel: one tab per layer. `code` is a short excerpt from the file at `link`; the line holding `key` is highlighted.
export const layers = [
  {
    tab: 'Front end', tools: 'React 19, TypeScript, Vite, TanStack Query, Tailwind CSS',
    code: `const { data: jobs, isPending } = useQuery({
  queryKey: ['board', weekOf],
  queryFn: () =>
    api.get<JobSummary[]>(
      \`/jobs/board?week_of=\${weekOf}&days=\${DAYS}\`),
})`,
    key: 'queryKey',
    why: 'Server data is typed and cached by week, so moving around the dispatch board stays quick.',
    link: ['ServiceLine', 'https://github.com/tanmayjain70/serviceline/blob/main/web/src/pages/DispatchBoard.tsx'],
  },
  {
    tab: 'API', tools: 'Python, FastAPI, Pydantic, SQLAlchemy 2, httpx',
    code: `body = await request.body()
try:
    verify.verify_shopify(body, hmac_header)
except verify.SignatureError as exc:
    response.status_code = 401
    return {"error": str(exc)}`,
    key: 'verify.verify_shopify',
    why: 'A webhook proves who sent it before anything reads the contents.',
    link: ['Driftwatch', 'https://github.com/tanmayjain70/driftwatch/blob/main/api/app/routers/webhooks.py'],
  },
  {
    tab: 'Database', tools: 'PostgreSQL 17, row-level security, Alembic, SQL',
    code: `CREATE POLICY tenants_update ON tenants
  FOR UPDATE
  USING (id = app_current_tenant())
  WITH CHECK (id = app_current_tenant());`,
    key: 'USING (id',
    why: 'PostgreSQL itself keeps each company’s rows apart, so a forgotten filter can’t leak them.',
    link: ['ServiceLine', 'https://github.com/tanmayjain70/serviceline/blob/main/api/alembic/versions/0001_initial_tenancy.py'],
  },
  {
    tab: 'AI search', tools: 'pgvector, full-text search, embeddings, retrieval tests',
    code: `for chunk_id, rank in vector_rank.items():
    scores[chunk_id] += 1.0 / (rrf_k + rank)
for chunk_id, rank in lexical_rank.items():
    scores[chunk_id] += 1.0 / (rrf_k + rank)`,
    key: 'lexical_rank.items',
    why: 'Search by meaning and search by exact words each rank the passages, then the two rankings are merged.',
    link: ['Footnote', 'https://github.com/tanmayjain70/footnote/blob/main/api/app/services/retrieval.py'],
  },
  {
    tab: 'Delivery', tools: 'Docker, GitHub Actions, pytest, Render, Neon',
    code: `- name: Migrations are reversible
  run: |
    alembic downgrade base
    alembic upgrade head`,
    key: 'downgrade base',
    why: 'Every push undoes all the migrations and applies them again, so rolling back is already tested.',
    link: ['Footnote', 'https://github.com/tanmayjain70/footnote/blob/main/.github/workflows/ci.yml'],
  },
];

export const services = [
  { mock: 'board', title: 'React and TypeScript front ends', text: 'Dashboards, admin panels and scheduling screens in strict TypeScript. TanStack Query looks after server data and Tailwind the styling.' },
  { mock: 'api', title: 'Python APIs and integrations', text: 'FastAPI services with validated input and role-based access. Webhooks are signed and safe to receive twice, and retries respect rate limits.' },
  { mock: 'tenant', title: 'PostgreSQL data models', text: 'Schema design, tuned queries and row-level security for multi-tenant products. Migrations and bulk imports can be rolled back.' },
  { mock: 'cite', title: 'AI search and document Q&A', text: 'Retrieval-augmented generation on pgvector, with answers that cite their page. A set of test questions shows whether each change helped.' },
];

export const principles = [
  ['Test on the real database', 'The test suites run on PostgreSQL in CI. A lighter stand-in would skip the security rules that matter.', 'serviceline'],
  ['Let the database say no', 'Permissions live in the layer that can’t be bypassed, so a hidden button is never the only guard.', 'serviceline'],
  ['Migrations go both ways', 'CI rolls every migration back and forward, and fails if the models and the schema have drifted apart.', 'footnote'],
  ['Expect the network to fail', 'Calls to other services back off, obey the rate limit they are given and pick up where they stopped.', 'driftwatch'],
  ['Handle events once', 'Webhooks arrive twice in real life. Each one is recognised by its ID, and a repeat changes nothing.', 'driftwatch'],
  ['Make imports reversible', 'You see what would change before anything is saved, and one click undoes it after.', 'returndesk'],
  ['Measure retrieval', 'A question set with known answers turns every change to AI search into a number you can compare.', 'footnote'],
  ['Cap AI spend up front', 'The daily budget is checked before a model call is made, so going over gets a refusal and no bill.', 'footnote'],
];

export const experience = [
  { when: 'Oct 2025 to now', role: 'Independent full-stack developer', where: 'Remote, Indore', points: [
    'Web applications built end to end in React, FastAPI and PostgreSQL, from data model to deployment and handover.',
    'Designed and released the four projects on this page.',
  ] },
  { when: 'Dec 2021 to Oct 2025', role: 'Software Development Specialist', where: 'Amdocs, Pune. Clients: Three Ireland, then T-Mobile US', points: [
    'Owned change requests from the client’s requirement sessions through design, development and testing to production.',
    'Ran customer migrations and bulk corrections across three connected production systems on live subscriber data.',
    'Delivered number portability and multi-line releases for Three Ireland.',
    'Supported billing runs, rejects and outages across US and EU hours.',
  ] },
  { when: 'Jun 2014 to Nov 2021', role: 'Software Developer', where: 'Amdocs, Pune. Clients: Bell Canada, Rogers, O2 / Three Ireland', points: [
    'Built activation, billing and real-time charging features on platforms serving millions of subscribers.',
    'Ran releases: impact assessment, database clean-up scripts, defect resolution and disaster-recovery planning.',
    'Diagnosed high-priority defects in unfamiliar legacy code alongside the client’s engineers.',
  ] },
];
export const education = 'B.E. in Computer Science, Medi-Caps Institute of Technology & Management (RGPV), 2010 to 2014';

export const stack = [
  ['Front end', 'React 19, TypeScript, JavaScript, Vite, TanStack Query, React Router, Tailwind CSS'],
  ['Back end', 'Python, FastAPI, Pydantic, SQLAlchemy 2, Alembic, REST API design, JWT sign-in, Django'],
  ['Data', 'PostgreSQL, row-level security, query tuning, MySQL, Oracle / PL-SQL, bulk migration'],
  ['AI and search', 'Retrieval-augmented generation, pgvector, full-text search, embeddings, evaluation sets'],
  ['Delivery', 'Docker, GitHub Actions, pytest, Render, Neon, UNIX shell, production support'],
];

export const engagements = [
  { title: 'Build something new', text: 'A product, an internal tool or an integration, taken from data model to deployment.', points: ['Scope agreed in writing before I start', 'Working software early, then in steps', 'Tests, documentation and a clean repo at handover'], start: 'a short description of the problem and your deadline' },
  { title: 'Take over an existing codebase', text: 'Something another developer wrote that now has to be safe to change.', points: ['Find where it is fragile and say so plainly', 'Put tests around the parts that matter', 'Upgrade and migrate data in steps you can undo'], start: 'read access to the repo and the bug that worries you most' },
  { title: 'Add AI or an integration', text: 'Search over your documents, a payment provider, or another system yours has to talk to.', points: ['Retries, rate limits and repeats handled', 'AI answers that cite sources, with a spending cap', 'Tests that show it working before launch'], start: 'a few sample documents, or a sandbox account for the other system' },
];
