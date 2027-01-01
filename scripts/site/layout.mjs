// Gemeinsamer Rahmen für alle Seiten aus scripts/site (Kopf, Navigation, Fuß, Einwilligung).
// Aussehen = bestehende Seiten; CSS und Tracking liegen unverändert in partials/.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const part = (n) => readFileSync(join(here, 'partials', n), 'utf8').replace(/\r\n/g, '\n');
export const ORIGIN = 'https://caltracker.eu';
export const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');

export const UI = {
  en: {
    home: '/', blog: '/blog/', tools: '/tools/', locale: 'en_US',
    features: 'Features', blogL: 'Blog', toolsL: 'Free Tools', cta: 'Get the App', theme: 'Toggle theme',
    faq: 'FAQ', sources: 'Sources', moreTools: 'More free calculators', moreReads: 'Keep reading', by: 'By the CalTracker team', updated: 'Updated', read: 'min read',
    product: 'Product', legal: 'Legal', popular: 'Popular tools',
    claim: 'AI-powered calorie &amp; nutrition tracking. Build healthier habits that actually stick.',
    legalLinks: ['Privacy Policy', 'Terms of Service', 'Delete Account', 'Data Deletion', 'Impressum'], rights: 'All rights reserved.',
    play: 'Get it on', apple: 'Download on', icon: 'CalTracker app icon',
    ogAlt: 'CalTracker – Snap a photo. Get calories. AI calorie counter and macro tracker.',
    toolDisclaimer: 'This calculator gives general estimates for healthy adults and is not medical advice. Talk to a doctor or registered dietitian before changing your diet if you are pregnant or breastfeeding, under 18, have a medical condition, or have a history of disordered eating.',
    postDisclaimer: 'This article is general information, not medical or nutrition advice. Talk to a doctor or registered dietitian before starting a diet, especially with a medical condition or a history of disordered eating.',
    other: 'DE', otherTitle: 'Deutsche Version', otherHome: '/de/',
  },
  de: {
    home: '/de/', blog: '/de/blog/', tools: '/de/tools/', locale: 'de_DE',
    features: 'Funktionen', blogL: 'Blog', toolsL: 'Gratis-Rechner', cta: 'App holen', theme: 'Hell oder dunkel',
    faq: 'Häufige Fragen', sources: 'Quellen', moreTools: 'Weitere Gratis-Rechner', moreReads: 'Weiterlesen', by: 'Vom CalTracker-Team', updated: 'Aktualisiert am', read: 'Min. Lesezeit',
    product: 'Produkt', legal: 'Rechtliches', popular: 'Beliebte Rechner',
    claim: 'Kalorien und Nährwerte mit KI tracken. Für Gewohnheiten, die bleiben.',
    legalLinks: ['Datenschutz (Englisch)', 'Nutzungsbedingungen (Englisch)', 'Konto löschen', 'Datenlöschung', 'Impressum'], rights: 'Alle Rechte vorbehalten.',
    play: 'Jetzt bei', apple: 'Laden im', icon: 'App-Icon von CalTracker',
    ogAlt: 'CalTracker – Foto machen, Kalorien kennen. KI-Kalorienzähler und Makro-Tracker.',
    toolDisclaimer: 'Dieser Rechner liefert allgemeine Schätzwerte für gesunde Erwachsene und ersetzt keine medizinische Beratung. Sprich vor einer Ernährungsumstellung mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft, wenn du schwanger bist oder stillst, unter 18 bist, eine Erkrankung hast oder eine Essstörung hattest.',
    postDisclaimer: 'Dieser Artikel ist allgemeine Information und keine medizinische Beratung oder Ernährungsberatung. Sprich vor einer Diät mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft, vor allem bei Erkrankungen oder wenn du eine Essstörung hattest.',
    other: 'EN', otherTitle: 'English version', otherHome: '/',
  },
};
const LEGAL = ['/privacy-policy.html', '/terms-of-service.html', '/delete-account.html', '/data-deletion.html', '/impressum.html'];

export const consent = (lang) => {
  let h = part('consent.html');
  if (lang === 'en') {
    h = h.replace('aria-label="Cookie-Zustimmung"', 'aria-label="Cookie consent"')
      .replace(/Wir nutzen Cookies[\s\S]*?<\/a>\./, 'We use cookies for statistics (Google Analytics) and marketing (TikTok, Google Ads) to improve our advertising. Details in the <a href="/privacy-policy.html">privacy policy</a>.')
      .replace('>Ablehnen<', '>Decline<').replace('>Akzeptieren<', '>Accept<');
  }
  return h;
};

// Play: Install-Referrer, erscheint im Dashboard unter „Neue Nutzer nach Quelle“.
export const playUrl = (campaign, medium) => `https://play.google.com/store/apps/details?id=com.trackerapp.caltracker&amp;referrer=${encodeURIComponent(`utm_source=website&utm_medium=${medium}&utm_campaign=${campaign}`)}`;
// Ohne Länderkürzel: Apple leitet in den Store des eigenen Landes statt in den US-Store.
export const appleUrl = 'https://apps.apple.com/app/caltracker-ai-calorie-counter/id6760666203';

export const nav = (lang, active, altUrl) => {
  const u = UI[lang];
  const cur = (k) => (k === active ? ' aria-current="page"' : '');
  return `
  <nav class="navbar">
    <a href="${u.home}" class="nav-logo"><img src="/img/icon-96.webp" alt="CalTracker" width="36" height="36"><span>CalTracker</span></a>
    <div class="nav-links">
      <a href="${u.home}#features">${u.features}</a>
      <a href="${u.blog}"${cur('blog')}>${u.blogL}</a>
      <a href="${u.tools}"${cur('tools')}>${u.toolsL}</a>
    </div>
    <div class="nav-right">
      <a class="lang-link" href="${altUrl || u.otherHome}" hreflang="${u.other.toLowerCase()}" title="${u.otherTitle}">${u.other}</a>
      <div class="theme-toggle" onclick="toggleTheme()" role="button" aria-label="${u.theme}">
        <svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="2"/></svg>
        <svg class="moon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" stroke-width="2"/></svg>
      </div>
      <a href="${u.home}#download" class="nav-cta">${u.cta}</a>
    </div>
  </nav>
`;
};

export const footer = (lang, popular) => {
  const u = UI[lang];
  return `
  <footer>
    <div class="footer-content">
      <div class="footer-brand">
        <div class="footer-logo"><img src="/img/icon-96.webp" alt="CalTracker" width="32" height="32"><span>CalTracker</span></div>
        <p>${u.claim}</p>
      </div>
      <div class="footer-links">
        <h4>${u.product}</h4>
        <a href="${u.home}#features">${u.features}</a>
        <a href="${u.blog}">${u.blogL}</a>
        <a href="${u.tools}">${u.toolsL}</a>
      </div>
      <div class="footer-links">
        <h4>${u.popular}</h4>
${popular.map((p) => `        <a href="${p.path}">${p.short}</a>`).join('\n')}
      </div>
      <div class="footer-links">
        <h4>${u.legal}</h4>
${LEGAL.map((h, i) => `        <a href="${h}">${u.legalLinks[i]}</a>`).join('\n')}
      </div>
    </div>
    <div class="footer-bottom"><p>&copy; ${new Date().getFullYear()} CalTracker. ${u.rights}</p></div>
  </footer>
`;
};

const ctaBox = (lang, cta, slug, medium) => {
  const u = UI[lang];
  return `
    <div class="cta-box">
      <img src="/img/icon-192.png" alt="${u.icon}" width="60" height="60" loading="lazy">
      <h2>${cta[0]}</h2>
      <p>${cta[1]}</p>
      <div class="cta-actions">
        <a href="${playUrl(slug, medium)}" target="_blank" rel="noopener noreferrer" class="store-btn">
          <svg viewBox="0 0 24 24"><path d="M4 3.5c0-.83.94-1.31 1.6-.82l13 9.5c.53.39.53 1.17 0 1.56l-13 9.5c-.66.49-1.6.01-1.6-.82V3.5z"/></svg>
          <span><small>${u.play}</small><strong>Google Play</strong></span>
        </a>
        <a href="${appleUrl}" target="_blank" rel="noopener noreferrer" class="store-btn">
          <svg viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
          <span><small>${u.apple}</small><strong>App Store</strong></span>
        </a>
      </div>
    </div>`;
};

const ld = (o) => `  <script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', ...o }, null, 2).replace(/</g, '\\u003c')}\n  </script>\n`;
const ORG = { '@type': 'Organization', name: 'CalTracker', url: `${ORIGIN}/`, logo: { '@type': 'ImageObject', url: `${ORIGIN}/caltracker_icon.png` } };

/** hreflang-Paar; x-default = Englisch. */
export const alternates = (p) => (p.alt ? [[p.lang, p.path], [p.alt.lang, p.alt.path], ['x-default', p.lang === 'en' ? p.path : p.alt.path]]
  .map(([l, h]) => `  <link rel="alternate" hreflang="${l}" href="${ORIGIN}${h}">\n`).join('') : '');

export const fmtDate = (d, lang) => new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function head(p, css) {
  const u = UI[p.lang];
  const url = ORIGIN + p.path;
  let s = '';
  if (p.kind === 'tool') s += ld({ '@type': 'WebApplication', name: plain(p.h1), url, inLanguage: p.lang, applicationCategory: 'HealthApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, description: p.desc, publisher: ORG });
  if (p.kind === 'post') s += ld({ '@type': 'Article', headline: plain(p.h1), description: p.desc, inLanguage: p.lang, datePublished: p.date, dateModified: p.updated || p.date, author: ORG, publisher: ORG, mainEntityOfPage: url, image: `${ORIGIN}/img/og-card.png` });
  if (p.kind === 'hub') s += ld({ '@type': 'CollectionPage', name: plain(p.h1), url, inLanguage: p.lang, description: p.desc, publisher: ORG });
  if (p.kind !== 'hub') {
    const hub = p.kind === 'tool' ? [u.toolsL, u.tools] : [u.blogL, u.blog];
    s += ld({ '@type': 'BreadcrumbList', itemListElement: [['CalTracker', u.home], hub, [p.short, p.path]].map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + h })) });
  }
  if (p.faq?.length) s += ld({ '@type': 'FAQPage', inLanguage: p.lang, mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  return `<!DOCTYPE html>
<!-- Erzeugt von scripts/site/build.mjs. Nicht hier bearbeiten, sondern in scripts/site/, dann neu bauen. -->
<html lang="${p.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>

${part('tracking.html')}  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}">
  <meta name="author" content="CalTracker">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="apple-itunes-app" content="app-id=6760666203">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">

  <link rel="canonical" href="${url}">
${alternates(p)}
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.desc)}">
  <meta property="og:type" content="${p.kind === 'post' ? 'article' : 'website'}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="CalTracker">
  <meta property="og:locale" content="${u.locale}">
  <meta property="og:image" content="${ORIGIN}/img/og-card.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${u.ogAlt}">
${p.kind === 'post' ? `  <meta property="article:published_time" content="${p.date}">\n  <meta property="article:modified_time" content="${p.updated || p.date}">\n` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)}">
  <meta name="twitter:description" content="${esc(p.desc)}">
  <meta name="twitter:image" content="${ORIGIN}/img/og-card.png">

  <link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png">
  <link rel="apple-touch-icon" href="/img/icon-180.png">
  <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>

${s}
  <style>${css}</style>
</head>
<body>
`;
}

const list = (title, items) => (items.length ? `
    <div class="more">
      <h2>${title}</h2>
      <div class="more-grid">
${items.map((i) => `        <a href="${i.path}">${i.short}</a>`).join('\n')}
      </div>
    </div>` : '');

const faqHtml = (p) => (p.faq?.length ? `
      <h2 id="faq">${UI[p.lang].faq}</h2>
${p.faq.map(([q, a]) => `      <h3>${q}</h3>\n      <p>${a}</p>`).join('\n')}` : '');

const sourcesHtml = (p) => (p.sources?.length ? `
      <h2>${UI[p.lang].sources}</h2>
      <ul class="sources">
${p.sources.map(([t, h]) => `        <li><a href="${h}" target="_blank" rel="noopener">${t}</a></li>`).join('\n')}
      </ul>` : '');

const tail = (p, popular, js = '') => `${footer(p.lang, popular)}
  <script>
${part('theme.js')}${js}
${part('download-tracking.js')}  </script>

${consent(p.lang)}</body>
</html>
`;

export function toolPage(p, { form, js, related, reads, popular }) {
  const u = UI[p.lang];
  return `${head(p, part('tool.css') + part('extra.css'))}${nav(p.lang, 'tools', p.alt?.path)}
  <main class="wrap">
    <p class="crumbs"><a href="${u.tools}">${u.toolsL}</a> / ${p.short}</p>
    <h1>${p.h1}</h1>
    <p class="lede">${p.lede}</p>

    <div class="calc" id="calc">
${form}
      <div class="results" id="results" aria-live="polite"></div>
    </div>

    <section class="content">
${p.body}
${faqHtml(p)}
${sourcesHtml(p)}
      <p class="disclaimer">${u.toolDisclaimer}</p>
    </section>
${ctaBox(p.lang, p.cta, p.slug, 'tool')}
${list(u.moreTools, related)}${list(u.moreReads, reads)}
  </main>
${tail(p, popular, js)}`;
}

export function postPage(p, { related, reads, popular }) {
  const u = UI[p.lang];
  return `${head(p, part('post.css') + part('extra.css'))}${nav(p.lang, 'blog', p.alt?.path)}
  <main class="post">
    <span class="post-tag">${p.tag}</span>
    <h1>${p.h1}</h1>
    <p class="post-meta">${u.by} · ${u.updated} <time datetime="${p.updated || p.date}">${fmtDate(p.updated || p.date, p.lang)}</time> · ${p.minutes} ${u.read}</p>

    <div class="tldr">
      <p>${p.tldr}</p>
    </div>

${p.body}
    <section class="faq">${faqHtml(p)}
    </section>
${sourcesHtml(p)}
    <p class="disclaimer">${u.postDisclaimer}</p>
${ctaBox(p.lang, p.cta, p.slug, 'blog')}
${list(u.moreReads, reads)}${list(u.moreTools, related)}
  </main>
${tail(p, popular)}`;
}

export function hubPage(p, css, main, popular) {
  return `${head(p, css + part('extra.css'))}${nav(p.lang, p.active, p.alt?.path)}
${main}
${tail(p, popular)}`;
}
