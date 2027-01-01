// Baut Rechner, Artikel, deutsche Seiten, Karten auf den Übersichten und die Sitemap.
// Aufruf: node scripts/site/build.mjs   (danach: node scripts/site/check.mjs)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { ORIGIN, UI, toolPage, postPage, hubPage, fmtDate } from './layout.mjs';
import { core } from './tools/core.mjs';
import * as energy from './tools/energy.mjs';
import * as other from './tools/other.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, '..', '..');
const TODAY = '2027-01-01'; // Stand der Inhalte; bei Textänderungen an einer Seite dort `updated` setzen.
const read = (f) => readFileSync(join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => { const p = join(ROOT, f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s.replace(/[ \t]+\n/g, '\n')); };
const fileOf = (path) => (path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1));
const IMPL = { ...energy, ...other };

// --- Seiten einsammeln ---
const mods = {};
for (const f of readdirSync(join(here, 'pages')).filter((x) => x.endsWith('.mjs')).sort()) Object.assign(mods, { [f]: await import(pathToFileURL(join(here, 'pages', f))) });
const toolDefs = Object.fromEntries(Object.entries(mods).filter(([f]) => f.startsWith('tools-')).flatMap(([, m]) => Object.entries(m)));
const TOOL_ORDER = ['tdee', 'deficit', 'goaldate', 'macros', 'protein', 'steps', 'caffeine', 'fasting', 'rawcooked'];
const slugOf = (p) => p.split('/').filter(Boolean).pop();
// Vorhandene Handseite, gehört zum deutschen Kalorienrechner.
const CALC_EN = { lang: 'en', path: '/tools/calorie-calculator/', short: 'Calorie & TDEE Calculator', emoji: '🔥', external: true, card: 'Your maintenance calories, a safe deficit or surplus target, and a suggested macro split, in metric or imperial.' };
const tools = { en: [], de: [] };
for (const key of TOOL_ORDER) for (const l of ['en', 'de']) {
  const d = toolDefs[key]; if (!d) continue;
  if (!d[l]) { if (key === 'tdee') tools.en.push(CALC_EN); continue; }
  const o = l === 'en' ? 'de' : 'en', altPath = d[o]?.path || d.altPath;
  tools[l].push({ ...d[l], key, lang: l, kind: 'tool', slug: slugOf(d[l].path), alt: altPath && { lang: o, path: altPath } });
}
const posts = { en: [], de: [] };
for (const [f, m] of Object.entries(mods)) if (f.startsWith('posts-')) for (const p of Object.values(m).filter((x) => x.path)) posts[p.lang].push({ kind: 'post', date: TODAY, slug: slugOf(p.path), ...p });
// Ältere Handartikel, damit neue Seiten auf sie verweisen können.
const OLD = [['how-accurate-are-ai-calorie-counters', 'How accurate are AI calorie counters, really?'], ['how-to-track-calories-eating-out', 'How to track calories when eating out'], ['mifflin-st-jeor-equation-explained', 'The Mifflin-St Jeor equation, explained'], ['best-ai-calorie-counter-apps', 'The best AI calorie counter apps, compared'], ['cal-ai-vs-myfitnesspal', 'Cal AI vs MyFitnessPal'], ['myfitnesspal-vs-yazio', 'MyFitnessPal vs YAZIO']]
  .map(([s, short]) => ({ path: `/blog/${s}/`, short, external: true }));
const allPosts = { en: [...posts.en, ...OLD], de: posts.de };
const pick = (list, self, n, prefer = []) => [...prefer.map((s) => list.find((x) => x.path.includes(s))).filter(Boolean), ...list].filter((x, i, a) => x.path !== self && a.indexOf(x) === i).slice(0, n);
const popular = { en: tools.en.slice(0, 5), de: tools.de.slice(0, 5) };

// --- Rechner ---
const script = (p) => {
  const impl = IMPL[p.key];
  const deps = (impl.deps || []).map((d) => `  var ${d.name} = ${d};\n`).join('');
  const data = Object.entries(impl.data || {}).map(([k, v]) => `  var ${k} = ${JSON.stringify(v)};\n`).join('');
  const { names, ...T } = p.T;
  return `
  (function () {
${data}${deps}  var h = (${core})('${p.lang}', '${p.key}');
  ({ ${impl.client} }).client(h, ${JSON.stringify(names ? { names, ...T } : T).replace(/</g, '\\u003c')});
  })();
`;
};
for (const l of ['en', 'de']) for (const p of tools[l].filter((x) => !x.external)) {
  write(fileOf(p.path), toolPage(p, { form: IMPL[p.key].form(l, p.t), js: script(p), related: pick(tools[l], p.path, 8), reads: pick(allPosts[l], p.path, 4, p.reads), popular: popular[l] }));
}

// --- Artikel ---
const words = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
for (const l of ['en', 'de']) for (const p of posts[l]) {
  p.minutes = Math.max(3, Math.round(words(p.body + p.faq.flat().join(' ')) / 220));
  write(fileOf(p.path), postPage(p, { related: pick(tools[l], '', 4, p.tools), reads: pick(allPosts[l], p.path, 4, p.reads), popular: popular[l] }));
}

// --- Karten ---
const toolCard = (t) => `    <a class="tool-card" href="${t.path}">
      <span class="emoji">${t.emoji}</span>
      <h2>${t.short.replace(/&(?!\w+;)/g, '&amp;')}</h2>
      <p>${t.card}</p>
    </a>`;
const postCard = (p) => `      <a class="post-card" href="${p.path}">
        <div class="post-cover cover-${p.cover[0]}"><svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.cover[1]}</svg></div>
        <div class="post-card-body">
          <span class="post-tag tag-${p.cover[0]}">${p.tag}</span>
          <h2>${p.h1}</h2>
          <p>${p.card}</p>
          <span class="meta">${fmtDate(p.date, p.lang)} · ${p.minutes} ${UI[p.lang].read}</span>
        </div>
      </a>`;
const between = (src, name, html) => {
  const re = new RegExp(`([ \\t]*<!-- site:${name} -->\\n)[\\s\\S]*?([ \\t]*<!-- /site:${name} -->)`);
  if (!re.test(src)) throw new Error(`Marker site:${name} fehlt`);
  return src.replace(re, (_, a, b) => `${a}${html}\n${b}`);
};
const links = (list, pad) => list.map((x) => `${pad}<a href="${x.path}">${x.short.replace(/&(?!\w+;)/g, '&amp;')}</a>`).join('\n');
const styleOf = (f) => read(f).match(/<style>([\s\S]*?)<\/style>/)[1];
write('tools/index.html', between(read('tools/index.html'), 'tools', tools.en.map(toolCard).join('\n')));
write('blog/index.html', between(read('blog/index.html'), 'posts', posts.en.map(postCard).join('\n')));
for (const f of ['tools/calorie-calculator/index.html', 'blog/how-accurate-are-ai-calorie-counters/index.html', 'blog/how-to-track-calories-eating-out/index.html', 'blog/mifflin-st-jeor-equation-explained/index.html', 'blog/best-ai-calorie-counter-apps/index.html', 'blog/cal-ai-vs-myfitnesspal/index.html', 'blog/myfitnesspal-vs-yazio/index.html']) {
  const self = `/${f.replace('index.html', '')}`, isTool = f.startsWith('tools');
  const T = pick(tools.en, self, isTool ? 8 : 4), R = pick(allPosts.en, self, 4, isTool ? ['mifflin'] : []);
  write(f, between(read(f), 'more', `    <div class="more">\n      <h2>${UI.en.moreTools}</h2>\n      <div class="more-grid">\n${links(T, '        ')}\n      </div>\n    </div>\n    <div class="more">\n      <h2>${UI.en.moreReads}</h2>\n      <div class="more-grid">\n${links(R, '        ')}\n      </div>\n    </div>`));
}

// --- Deutsche Übersichten ---
const hubs = [
  { lang: 'de', kind: 'hub', path: '/de/tools/', alt: { lang: 'en', path: '/tools/' }, active: 'tools', short: 'Gratis-Rechner', slug: 'de-tools',
    title: 'Kostenlose Rechner für Kalorien, Makros und mehr', desc: 'Neun kostenlose Rechner: Kalorienbedarf, Kaloriendefizit, Zieldatum, Makros, Eiweiß, Schritte, Koffein, Intervallfasten und roh zu gekocht. Ohne Anmeldung.',
    h1: 'Gratis-Rechner', lede: 'Dieselben Formeln, mit denen auch die CalTracker-App rechnet. Ohne Anmeldung, ohne Bezahlschranke, mit sofortigem Ergebnis.' },
  { lang: 'de', kind: 'hub', path: '/de/blog/', alt: { lang: 'en', path: '/blog/' }, active: 'blog', short: 'Blog', slug: 'de-blog',
    title: 'CalTracker Blog: Kalorien zählen ohne Stress', desc: 'Ehrliche Ratgeber und App-Vergleiche rund ums Kalorienzählen: gratis Apps, Fotoerkennung, österreichisches Essen und Alternativen zu YAZIO.',
    h1: 'Der CalTracker Blog', lede: 'Ehrliche Ratgeber und Vergleiche rund ums Kalorienzählen, geschrieben von den Leuten, die CalTracker bauen.' },
];
write('de/tools/index.html', hubPage(hubs[0], styleOf('tools/index.html'), `  <main class="wrap">
    <div class="page-head">
      <h1>${hubs[0].h1}</h1>
      <p>${hubs[0].lede}</p>
    </div>
${tools.de.map(toolCard).join('\n')}
  </main>`, popular.de));
write('de/blog/index.html', hubPage(hubs[1], styleOf('blog/index.html'), `  <main class="wrap">
    <div class="page-head">
      <h1>${hubs[1].h1}</h1>
      <p>${hubs[1].lede}</p>
    </div>
    <div class="posts-grid">
${posts.de.map(postCard).join('\n')}
    </div>
    <div class="tools-teaser">
      <h2>Gratis-Rechner</h2>
      <p>Ohne Anmeldung: <a href="/de/tools/kalorienrechner/">Kalorienbedarf berechnen</a>, <a href="/de/tools/kaloriendefizit-rechner/">Kaloriendefizit vergleichen</a> oder alle Rechner auf der <a href="/de/tools/">Übersicht</a>.</p>
    </div>
  </main>`, popular.de));

// --- Startseiten ---
write('index.html', between(between(read('index.html'), 'footer-tools', links(tools.en, '        ')), 'footer-posts', links(allPosts.en, '        ')));
if (existsSync(join(here, 'home-de.mjs'))) {
  const { homeDe } = await import('./home-de.mjs');
  write('de/index.html', homeDe(read('index.html'), { tools: links(tools.de, '        '), posts: links(posts.de, '        ') }));
}

// --- Sitemap ---
const OLDDATES = { '/blog/best-ai-calorie-counter-apps/': TODAY, '/blog/how-accurate-are-ai-calorie-counters/': TODAY, '/blog/how-to-track-calories-eating-out/': TODAY, '/blog/mifflin-st-jeor-equation-explained/': TODAY, '/blog/cal-ai-vs-myfitnesspal/': TODAY, '/blog/myfitnesspal-vs-yazio/': TODAY };
const pair = (en, de) => [{ path: en, alt: de, lang: 'en' }, { path: de, alt: en, lang: 'de' }];
const urls = [
  ...pair('/', '/de/'), ...pair('/tools/', '/de/tools/'), ...pair('/blog/', '/de/blog/'),
  ...tools.de.flatMap((t) => pair(t.alt.path, t.path)),
  ...posts.en.concat(posts.de).map((p) => ({ path: p.path, date: p.updated || p.date })),
  ...Object.entries(OLDDATES).map(([path, date]) => ({ path, date })),
  { path: '/privacy-policy.html', date: '2026-12-23' }, { path: '/terms-of-service.html', date: '2026-05-27' }, { path: '/impressum.html', date: '2026-09-18' }, { path: '/data-deletion.html', date: '2026-05-27' }, { path: '/delete-account.html', date: '2026-12-22' },
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => {
  const en = u.lang === 'en' ? u.path : u.alt, de = u.lang === 'en' ? u.alt : u.path;
  const alt = u.alt ? [['en', en], ['de', de], ['x-default', en]].map(([l, h]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${h}"/>`).join('') : '';
  return `  <url>\n    <loc>${ORIGIN}${u.path}</loc>\n    <lastmod>${u.date || TODAY}</lastmod>${alt}\n  </url>`;
}).join('\n')}
</urlset>
`);
console.log(`Rechner ${tools.en.length} EN / ${tools.de.length} DE, neue Artikel ${posts.en.length} EN / ${posts.de.length} DE, ${urls.length} URLs in der Sitemap`);
