// Prüft alle Seiten: Titel, Beschreibung, h1, Canonical, hreflang, JSON-LD, interne Links, Sitemap.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), O = 'https://caltracker.eu';
const file = (p) => join(ROOT, p.endsWith('/') ? `${p}index.html` : p);
const pages = [...readFileSync(join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(O, ''));
const err = [], seen = { title: {}, desc: {} }, alts = {}, inlinks = {};
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
for (const p of pages) {
  const E = (m) => err.push(`${p}: ${m}`);
  if (!existsSync(file(p))) { E('Datei fehlt'); continue; }
  const h = readFileSync(file(p), 'utf8'), live = h.replace(/<!--[\s\S]*?-->/g, ''), visible = live.replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
  const title = dec(h.match(/<title>(.*?)<\/title>/)?.[1] || ''), desc = dec(h.match(/<meta name="description" content="(.*?)"/)?.[1] || '');
  if (!p.endsWith('.html')) {
    if (title.length < 25 || title.length > 60) E(`Titel ${title.length} Zeichen`);
    if (desc.length < 110 || desc.length > 165) E(`Beschreibung ${desc.length} Zeichen`);
    for (const [k, v] of [['title', title], ['desc', desc]]) { if (seen[k][v]) E(`${k} doppelt mit ${seen[k][v]}`); seen[k][v] = p; }
    const h1 = (visible.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) E(`${h1} h1`);
    if (!h.includes(`<link rel="canonical" href="${O}${p}">`)) E('Canonical falsch');
    if (!h.includes(`<html lang="${p.startsWith('/de/') ? 'de' : 'en'}">`)) E('lang falsch');
    alts[p] = Object.fromEntries([...h.matchAll(/hreflang="([^"]+)" href="https:\/\/caltracker\.eu([^"]*)"/g)].map((m) => [m[1], m[2]]));
  }
  for (const m of live.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch (e) { E(`JSON-LD: ${e.message}`); } }
  for (const w of ['undefined', 'NaN', '[object']) if (visible.includes(w)) E(`enthält ${w}`);
  for (const m of visible.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = dec(m[1]); if (/^(mailto:|tel:|data:|https?:\/\/(?!caltracker\.eu))/.test(u)) continue;
    const abs = new URL(u.startsWith('#') ? p + u : u, O + p), t = decodeURIComponent(abs.pathname);
    if (!existsSync(file(t))) { E(`toter Link ${u}`); continue; }
    if (t !== p) (inlinks[t] ??= new Set()).add(p);
    if (abs.hash && t.match(/(\/|\.html)$/) && !readFileSync(file(t), 'utf8').replace(/<!--[\s\S]*?-->/g, '').includes(`id="${abs.hash.slice(1)}"`)) E(`Anker fehlt ${u}`);
  }
}
for (const [p, a] of Object.entries(alts)) for (const l of ['en', 'de']) if (a[l] && a[l] !== p && alts[a[l]]?.[p.startsWith('/de/') ? 'de' : 'en'] !== p) err.push(`${p}: hreflang nicht gegenseitig mit ${a[l]}`);
for (const p of pages) if (!p.endsWith('.html') && (inlinks[p]?.size || 0) < 2) err.push(`${p}: nur ${inlinks[p]?.size || 0} interne Links`);
console.log(err.length ? err.join('\n') : 'Alles in Ordnung', `\n${pages.length} Seiten, wenigste interne Links: ${Math.min(...pages.filter((p) => !p.endsWith('.html')).map((p) => inlinks[p]?.size || 0))}`);
process.exit(err.length ? 1 : 0);
