// Everything on the home page that is not a project. Edit text here, then run: node build.mjs
export const site = {
  // The public address of the site. Change it if the site moves to its own domain.
  // It is used for canonical links, the sitemap and social preview images.
  url: 'https://tanmayjain70.github.io',
  name: 'Tanmay Jain',
  role: 'Full-stack developer',
  title: 'Tanmay Jain, full-stack developer for billing, reconciliation and document AI',
  description: 'I build billing, reconciliation and document-AI systems with React, Python/FastAPI and PostgreSQL. Eleven years on carrier billing platforms, and four live demos you can try to break.',
  headline: 'I build billing, reconciliation and document-AI systems where the numbers have to be right.',
  intro: 'React and TypeScript on the front end, Python, FastAPI and PostgreSQL behind it. Before going independent I spent eleven years on carrier billing platforms.',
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
  ['What I build', '#build'],
  ['How I work', '#how'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Working together', '#together'],
];

export const facts = [
  ['12 years', 'building and running production software'],
  ['Millions', 'of subscribers on the billing platforms I worked on at Amdocs'],
  ['4 live demos', 'each with a published login and full source'],
  ['535 tests', 'across those four projects, run on every push'],
];

// The hero table. Rows are illustrative; `bad` is the index of the cell that gets the highlighter.
export const ledger = {
  head: ['Return', 'Refunds', 'Warehouse', 'Courier'],
  rows: [
    { cells: ['RMA-2041', '$84.00', '12 Mar', '$6.10'], verdict: 'Agrees', why: 'Refunded, scanned and billed once each. Nothing for a person to look at.' },
    { cells: ['RMA-2042', '$230.58', 'no scan', 'none'], bad: 2, verdict: 'Never arrived', why: 'Money went out and no parcel came back. It joins the queue with $230.58 at risk.' },
    { cells: ['RMA-2043', 'none', '14 Mar', '$6.10'], bad: 1, verdict: 'Not refunded', why: 'The parcel is in the warehouse and the customer is still waiting to be paid.' },
    { cells: ['RMA-2044', '$147.40 ×2', '15 Mar', '$6.10'], bad: 1, verdict: 'Paid twice', why: 'Two refunds against one return. Rare, and expensive.' },
    { cells: ['No number', 'none', 'none', '$7.85'], bad: 3, verdict: 'Unused label', why: 'The courier billed for a label that never travelled. Its invoice has no return number, so the match goes through tracking.' },
  ],
  start: 1,
};

export const services = [
  { mock: 'gap', title: 'Billing, payments and reconciliation', text: 'For when two or three systems each claim something different and someone has to decide which is right. Exceptions come ranked by the money at stake.' },
  { mock: 'cite', title: 'Document AI you can audit', text: 'Answers that cite the page they came from, checked against the passage actually retrieved. When nothing verifies, it says so.' },
  { mock: 'tenant', title: 'Multi-tenant SaaS', text: 'Customer data kept apart by PostgreSQL row-level security. A forgotten filter returns nothing instead of another company’s records.' },
  { mock: 'import', title: 'Migrations and internal tools', text: 'Imports that are safe to run twice and can be undone, and admin panels that replace the spreadsheet nobody trusts.' },
];

export const principles = [
  ['Show the source', 'Every answer and every total links back to the rows or the page it came from.', 'footnote'],
  ['Admit what is unknown', 'If a provider can’t be reached, the check reports “unknown”. It never reports “clean”.', 'driftwatch'],
  ['Let the database say no', 'Permissions live in the layer that can’t be bypassed, so a hidden button is never the only guard.', 'serviceline'],
  ['Make imports reversible', 'You see what would change before anything is saved, and one click undoes it after.', 'returndesk'],
  ['Keep history intact', 'Audit logs are append-only by database privilege. The application itself can’t rewrite them.', 'serviceline'],
  ['Cap AI spend up front', 'The daily budget is checked before a model call is made, so going over gets a refusal and no bill.', 'footnote'],
  ['Measure retrieval', 'A question set with known answers turns every change into a number you can compare.', 'footnote'],
  ['Repair only what broke', 'Fetch the records that are missing, by name, and leave the rest alone.', 'driftwatch'],
];

export const experience = [
  { when: 'Oct 2025 to now', role: 'Independent full-stack developer', where: 'Remote, Indore', points: [
    'Web applications built end to end: data model, API, front end, deployment and handover.',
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
  ['Front end', 'React 19, TypeScript, Vite, TanStack Query, Tailwind CSS'],
  ['Back end', 'Python, FastAPI, SQLAlchemy 2, Alembic, Pydantic, pytest'],
  ['Data', 'PostgreSQL, row-level security, MySQL, Oracle / PL-SQL, bulk migration'],
  ['AI and search', 'Retrieval-augmented generation, pgvector, hybrid search, evaluation sets'],
  ['Delivery', 'Docker, GitHub Actions, Render, Neon, production support'],
];

export const engagements = [
  { title: 'Build something new', text: 'A product, an internal tool or an integration, taken from data model to deployment.', points: ['Scope agreed in writing before I start', 'Working software early, then in steps', 'Tests, documentation and a clean repo at handover'], start: 'a short description of the problem and your deadline' },
  { title: 'Take over an existing codebase', text: 'Something another developer wrote that now has to be safe to change.', points: ['Find where it is fragile and say so plainly', 'Put tests around the parts that matter', 'Fix the expensive problems first'], start: 'read access to the repo and the bug that worries you most' },
  { title: 'Move or reconcile data', text: 'Systems that disagree, a migration that can’t go wrong, or a month-end nobody trusts.', points: ['Dry runs that show what would change', 'Imports you can repeat and roll back', 'A ranked list of what doesn’t match'], start: 'one sample export from each system' },
];
