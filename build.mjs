// Turns content/ and src/ into plain HTML in dist/. No packages to install: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { site, nav, facts, layers, services, principles, experience, education, stack, engagements } from './content/site.mjs';
import { projects } from './content/projects.mjs';

const root = new URL('.', import.meta.url);
const at = (p) => new URL(p, root);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const each = (list, fn) => list.map(fn).join('\n');
const out = (href, label, cls = '') => `<a${cls && ` class="${cls}"`} href="${href}" target="_blank" rel="noopener">${label}</a>`;
const bySlug = (slug) => projects.find((p) => p.slug === slug) ?? (() => { throw new Error(`No project "${slug}"`); })();
const img = (up, [name, alt, w, h], eager) => {
  if (!existsSync(at(`assets/img/${name}.webp`))) throw new Error(`Missing image ${name}.webp`);
  return `<img src="${up}img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
};

function page({ up, path, title, description, body, home }) {
  const abs = (p) => `${site.url.replace(/\/$/, '')}/${p}`;
  const social = site.url ? `
<link rel="canonical" href="${abs(path)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${abs('img/social.png')}">
<meta name="twitter:card" content="summary_large_image">` : '';
  const person = home ? `
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: site.role, ...(site.url && { url: site.url }), sameAs: [site.links.linkedin, site.links.github, site.links.upwork] })}</script>` : '';
  const base = home ? '' : `${up}index.html`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#ffd84a">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">${social}
<link rel="icon" href="${up}img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap">
<link rel="stylesheet" href="${up}styles.css">${person}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap bar">
  <a class="brand" href="${home ? '#main' : base}">${site.name}</a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">
    ${each(nav, ([label, href]) => `<a href="${base}${href}">${label}</a>`)}
    ${out(site.links.upwork, 'Hire me', 'btn small')}
  </nav>
</div></header>
<main id="main">
${body}
</main>
<section class="closing"><div class="wrap">
  <h2>Building something with React, Python or PostgreSQL?</h2>
  <p>Tell me what you are building, your deadline and budget, and what it has to connect to. I’ll tell you honestly whether I’m the right fit and roughly how I would approach it.</p>
  <p class="actions">${out(site.links.upwork, 'Hire me on Upwork', 'btn')}<a class="btn line" href="${site.links.email}">Send an email</a></p>
</div></section>
<footer><div class="wrap foot">
  <p><strong>${site.name}</strong><br>${site.role}. ${site.location}.</p>
  <p class="links">${out(site.links.upwork, 'Upwork')}${out(site.links.linkedin, 'LinkedIn')}${out(site.links.github, 'GitHub')}<a href="${site.links.email}">Email</a></p>
</div></footer>
<script src="${up}app.js" defer></script>
</body>
</html>
`;
}

const mocks = {
  board: `<table class="week"><tr><td></td><td>Mon</td><td>Tue</td></tr><tr><td>Ana</td><td><i>Boiler</i></td><td></td></tr><tr><td>Ben</td><td></td><td><i class="hit">Leak</i></td></tr></table>`,
  api: `<p class="reply">POST /webhooks <b>200</b></p><p class="reply">Same event again <b>duplicate</b></p><p class="reply">Bad signature <b class="hit">401</b></p>`,
  cite: `<p class="ask">When does the term expire?</p><p class="reply">31 January 2025 <b>page 4</b></p><p class="ask">Who was the last tenant?</p><p class="reply">Not answerable</p>`,
  tenant: `<p class="reply">Northline’s job <b>200 OK</b></p><p class="reply">Same job, as Buckeye <b class="hit">404</b></p>`,
};

const chips = (list) => `<ul class="chips" aria-label="Built with">${each(list, (c) => `<li>${c}</li>`)}</ul>`;
const code = (l) => { if (!l.code.includes(l.key)) throw new Error(`No line with "${l.key}" in ${l.tab}`); return l.code.split('\n').map((t) => t.includes(l.key) ? t.replace(/\S.*/, (x) => `<mark>${esc(x)}</mark>`) : esc(t)).join('\n'); };

const card = (p) => `<article class="project">
  <a class="shot" href="projects/${p.slug}.html" tabindex="-1" aria-hidden="true">${img('', p.cover)}</a>
  <div class="about">
    <p class="area">${p.area}</p>
    <h3><a href="projects/${p.slug}.html">${p.name}</a></h3>
    <p class="lead">${p.line}</p>
    <p>${p.build}</p>
    ${chips(p.tech)}
    <ul class="proof">${each(p.chips, (c) => `<li>${c}</li>`)}</ul>
    <p class="actions"><a class="btn small" href="projects/${p.slug}.html">Read the case study</a>${out(p.demo, 'Open the demo')}${out(p.code, 'Source code')}</p>
  </div>
</article>`;

const home = `
<section class="hero"><div class="wrap split">
  <div>
    <p class="who">${img('', ['tanmay-jain', `Portrait of ${site.name}`, 372, 372], true)}<span><strong>${site.name}</strong><br>${site.available}</span></p>
    <h1>${site.headline.replace(/\S+-\S+/g, (w) => `<span class="keep">${w}</span>`)}</h1>
    <p class="intro">${site.intro}</p>
    <p class="actions"><a class="btn" href="#projects">See the projects</a><a class="btn line" href="#together">How we would work together</a></p>
  </div>
  <div class="sheet">
    <h2>One stack, every layer</h2>
    <div class="tabs" role="tablist" aria-label="Layers of the stack">${each(layers, (l, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="layer-${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${l.tab}</button>`)}</div>
    <div class="layers">${each(layers, (l, i) => `<div role="tabpanel" id="layer-${i}" aria-labelledby="tab-${i}"${i ? '' : ' class="on"'}>
      <p class="tools">${l.tools}</p>
      <pre tabindex="0" aria-label="${l.tab} code"><code>${code(l)}</code></pre>
      <p class="why">${l.why}</p>
      <p class="src">${out(l.link[1], `See the file in ${l.link[0]}`)}</p>
    </div>`)}</div>
  </div>
</div></section>

<section class="facts"><dl class="wrap">${each(facts, ([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`)}</dl></section>

<section id="stack"><div class="wrap">
  <h2>What I build, and what with</h2>
  <p class="sub">I work across the whole application, from the screen to the server it runs on. These are the four parts clients can hire me for.</p>
  <div class="services">${each(services, (s) => `<article><div class="mock" aria-hidden="true">${mocks[s.mock]}</div><h3>${s.title}</h3><p>${s.text}</p></article>`)}</div>
  <h3 class="mid">The full toolkit</h3>
  <dl class="stack">${each(stack, ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
</div></section>

<section id="how" class="ink"><div class="wrap">
  <h2>How I work</h2>
  <p class="sub">Eight engineering habits you can check in the code. Each one links to a project that uses it.</p>
  <ul class="rules">${each(principles, ([t, d, slug]) => `<li><h3>${t}</h3><p>${d}</p><a href="projects/${slug}.html">See it in ${bySlug(slug).name}</a></li>`)}</ul>
</div></section>

<section id="projects"><div class="wrap">
  <h2>Projects</h2>
  <p class="sub">These are my own projects, not client work. I built each one alone against a written brief, and each runs on made-up demo data with the full source on GitHub.</p>
  ${each(projects, card)}
</div></section>

<section id="try" class="tint"><div class="wrap">
  <h2>Try to break them</h2>
  <p class="sub">Every demo has a public login. The password is <code>demo-password</code> for all of them. They sleep when idle, so the first sign-in can take up to a minute.</p>
  <ul class="tries">${each(projects, (p) => `<li><h3>${p.name}</h3><p><code>${p.login}</code></p><p>${p.tryit}</p>${out(p.demo, `Open ${p.name}`)}</li>`)}</ul>
</div></section>

<section id="experience"><div class="wrap">
  <h2>Experience</h2>
  <ol class="jobs">${each(experience, (j) => `<li><p class="when">${j.when}</p><div><h3>${j.role}</h3><p class="where">${j.where}</p><ul>${each(j.points, (x) => `<li>${x}</li>`)}</ul></div></li>`)}</ol>
  <p class="edu">${education}</p>
</div></section>

<section id="together" class="tint"><div class="wrap">
  <h2>Working together</h2>
  <p class="sub">You talk to me directly. I reply within a few hours on business days in India, and my hours overlap with both US and EU calls.</p>
  <div class="offers">${each(engagements, (e) => `<article><h3>${e.title}</h3><p>${e.text}</p><ul>${each(e.points, (x) => `<li>${x}</li>`)}</ul><p class="start"><strong>To start:</strong> ${e.start}.</p></article>`)}</div>
</div></section>`;

const study = (p, i) => {
  const next = projects[(i + 1) % projects.length];
  const max = p.bars && Math.max(...p.bars.map((b) => b[1]));
  return `
<section class="case-top"><div class="wrap">
  <p><a href="../index.html#projects">All projects</a></p>
  <p class="area">${p.area}</p>
  <h1>${p.name}</h1>
  <p class="intro">${p.line}</p>
  ${chips(p.tech)}
  <p class="actions">${out(p.demo, 'Open the demo', 'btn')}${out(p.code, 'Source code', 'btn line')}</p>
</div></section>
<div class="wrap case">
  <figure class="big"><div class="pan" tabindex="0" role="group" aria-label="Screenshot">${img('../', p.cover, true)}</div><figcaption>${p.cover[1]}.</figcaption></figure>
  <p class="note">A personal project built against a written brief. The client in the brief is fictional, and the demo runs on generated data.</p>

  <section><h2>The problem</h2><div>${each([p.story, ...p.problem], (t) => `<p>${t}</p>`)}</div></section>

  <section class="result"><h2>The result</h2><div>
    <p class="figure"><strong>${p.figure[0]}</strong> <span>${p.figure[1]}</span></p>
    ${p.bars ? `<ul class="bars">${each(p.bars, ([t, n]) => `<li><span>${t}</span><b>$${n.toLocaleString('en-US')}</b><i style="width:${(n / max * 100).toFixed(1)}%"></i></li>`)}</ul>` : ''}
    <dl class="stats">${each(p.stats, ([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`)}</dl>
  </div></section>

  <section><h2>How it works</h2><div><p class="lead">${p.build}</p><ol class="steps">${each(p.steps, ([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`)}</ol></div></section>
  ${p.shots.length ? `<div class="shots">${each(p.shots, (s) => `<figure><div class="pan" tabindex="0" role="group" aria-label="Screenshot">${img('../', s)}</div><figcaption>${s[1]}</figcaption></figure>`)}</div>` : ''}
  <section class="wide"><h2>Decisions that shaped it</h2><div class="choices">${each(p.decisions, ([t, a, b, c]) => `<article><h3>${t}</h3><dl><dt>Problem</dt><dd>${a}</dd><dt>What I built</dt><dd>${b}</dd><dt>What you gain</dt><dd>${c}</dd></dl></article>`)}</div></section>

  <section><h2>Try it yourself</h2><div><p>${p.tryit}</p><p>Sign in with <code>${p.login}</code> and the password <code>demo-password</code>. The demo sleeps when idle, so the first sign-in can take up to a minute.</p></div></section>
  <section><h2>Where it stops</h2><div><p>${p.limits}</p></div></section>
  <section><h2>Built with</h2><div><p>${p.stack}.</p></div></section>
  <p class="next"><a href="${next.slug}.html">Next project: ${next.name}</a></p>
</div>`;
};

rmSync(at('dist/'), { recursive: true, force: true });
mkdirSync(at('dist/projects/'), { recursive: true });
cpSync(at('assets/img/'), at('dist/img/'), { recursive: true });
for (const f of ['styles.css', 'app.js']) cpSync(at(`src/${f}`), at(`dist/${f}`));
writeFileSync(at('dist/index.html'), page({ up: '', path: '', home: true, title: site.title, description: site.description, body: home }));
projects.forEach((p, i) => writeFileSync(at(`dist/projects/${p.slug}.html`), page({ up: '../', path: `projects/${p.slug}.html`, title: `${p.name}: a case study by ${site.name}`, description: p.line, body: study(p, i) })));
// Root-relative on purpose: a 404 can be served from any depth.
writeFileSync(at('dist/404.html'), page({ up: '/', path: '404.html', title: `Page not found, ${site.name}`, description: 'Page not found', body: '<section class="case-top"><div class="wrap"><h1>That page isn’t here</h1><p class="intro">The link may be old. The projects are all on the home page.</p><p class="actions"><a class="btn" href="/index.html">Go to the home page</a></p></div></section>' }));
writeFileSync(at('dist/.nojekyll'), '');
if (site.url) {
  const u = site.url.replace(/\/$/, '');
  writeFileSync(at('dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...projects.map((p) => `projects/${p.slug}.html`)].map((p) => `<url><loc>${u}/${p}</loc></url>`).join('')}</urlset>`);
  writeFileSync(at('dist/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${u}/sitemap.xml\n`);
}
console.log(`Built ${projects.length + 2} pages into dist/${site.url ? '' : ' (site.url is empty, so no sitemap or social images yet)'}`);
