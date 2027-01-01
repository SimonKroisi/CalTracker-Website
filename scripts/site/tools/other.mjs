// Koffein, Intervallfasten, roh/gekocht.
import { f, TX } from './core.mjs';

// mg je Portion laut EFSA (2015), Getränke gerundet.
export const caffeine = {
  form: (l, t) => `      <div class="field" style="margin-bottom:18px"><label>${t.drinks}</label><div class="drinks" id="drinks"></div><button type="button" class="add-btn" id="add">${t.add}</button></div>\n` +
    f.grid(f.time('bed', t.bed, '23:00'), f.sel('half', t.half, t.halves, 1, '', '', t.halfHint)),
  client(h, T) {
    const box = h.$('drinks');
    const add = (i, time) => {
      const d = document.createElement('div'); d.className = 'drink';
      d.innerHTML = '<select aria-label="' + T.drink + '">' + T.list.map((x, j) => '<option value="' + x[1] + '"' + (j === i ? ' selected' : '') + '>' + x[0] + ' · ' + x[1] + ' mg</option>').join('') + '</select><input type="time" aria-label="' + T.time + '" value="' + time + '"><button type="button" aria-label="' + T.remove + '">×</button>';
      d.querySelector('button').addEventListener('click', () => { d.remove(); calc(); }); box.appendChild(d);
    };
    const calc = () => {
      if (!h.$('bed').value) return h.show('');
      let bed = h.mins(h.$('bed').value); if (bed < 720) bed += 1440; // nach Mitternacht
      const hl = parseFloat(h.$('half').value) * 60;
      const ds = [...box.children].map((d) => ({ mg: +d.querySelector('select').value, t: d.querySelector('input').value })).filter((d) => d.t).map((d) => ({ mg: d.mg, t: h.mins(d.t) + (h.mins(d.t) < 240 ? 1440 : 0) }));
      if (!ds.length) return h.show('');
      const at = (t) => ds.reduce((s, d) => s + (d.t <= t ? d.mg * Math.pow(.5, (t - d.t) / hl) : 0), 0);
      const left = at(bed), total = ds.reduce((s, d) => s + d.mg, 0), LIM = 40, room = LIM - left;
      // Spätester weiterer Filterkaffee (90 mg), ohne dass zur Schlafenszeit mehr als 40 mg übrig sind.
      const lt = room > 0 ? bed - hl * Math.log2(Math.max(1, 90 / room)) : -1;
      const late = lt >= Math.max(...ds.map((d) => d.t)) ? h.clock(Math.floor(lt / 5) * 5) : T.none;
      const a = Math.min(...ds.map((d) => d.t)), pts = []; for (let t = a; t <= bed + 60; t += 10) { ds.forEach((d) => { if (d.t > t - 10 && d.t <= t) pts.push([d.t - .01, at(d.t - .01)], [d.t, at(d.t)]); }); pts.push([t, at(t)]); }
      pts.sort((x, y) => x[0] - y[0]);
      let s = h.cards([[h.fmt(left) + ' mg', T.left.replace('{t}', h.clock(bed)), 1], [h.fmt(total) + ' mg', T.total], [late, T.late]]);
      s += '<div class="panel"><h3>' + T.curve + '</h3>' + h.curve(pts, { x0: a, x1: bed + 60, y1: Math.ceil(Math.max(60, ...pts.map((p) => p[1])) / 30) * 30, line: LIM, mark: bed, fy: (v) => h.fmt(v), label: T.curve, labels: [[a, h.clock(a)], [(a + bed) / 2, h.clock((a + bed) / 2)], [bed + 60, h.clock(bed + 60)]] }) + '<p class="hint">' + T.legend + '</p></div>';
      s += total > 400 ? h.note(T.much, 1) : ''; s += h.note(left > LIM ? T.high : T.ok);
      h.show(s);
    };
    add(0, '08:00'); add(0, '14:30');
    h.$('add').addEventListener('click', () => { add(1, '16:00'); calc(); });
    h.start(calc);
  },
};

export const fasting = {
  form: (l, t) => f.grid(f.sel('plan', t.plan, t.plans, 2), f.seg('mode', t.mode, t.modes, 0), f.time('first', t.first, '12:00', '', 'first-wrap'), f.time('last', t.last, '20:00', '', 'last-wrap')),
  client(h, T) {
    const calc = () => {
      const fast = parseInt(h.$('plan').value, 10) * 60, eat = 1440 - fast, v = h.$(h.state.mode).value; if (!v) return h.show('');
      const open = h.state.mode === 'first' ? h.mins(v) : h.mins(v) - eat, close = open + eat, o = ((open % 1440) + 1440) % 1440;
      const now = new Date(), m = now.getHours() * 60 + now.getMinutes(), since = ((m - o) % 1440 + 1440) % 1440, eating = since < eat;
      const hm = (x) => Math.floor(x / 60) + ' h ' + (x % 60) + ' min';
      let s = h.cards([[h.clock(open), T.open], [h.clock(close), T.close], [fast / 60 + ' h', T.fast, 1]]);
      const seg = (a, b) => '<rect x="' + a / 1440 * 640 + '" y="0" width="' + (b - a) / 1440 * 640 + '" height="34" fill="var(--green)"/>';
      let bar = '<svg viewBox="0 0 640 58" role="img" aria-label="' + T.bar + '" font-family="Inter, system-ui, sans-serif" font-size="12"><rect width="640" height="34" rx="8" fill="var(--bg-muted)"/>' + (o + eat <= 1440 ? seg(o, o + eat) : seg(o, 1440) + seg(0, o + eat - 1440));
      bar += '<line x1="' + m / 1440 * 640 + '" x2="' + m / 1440 * 640 + '" y1="0" y2="34" stroke="var(--text)" stroke-width="2.5"/>';
      [0, 6, 12, 18, 24].forEach((x) => { bar += '<text x="' + x / 24 * 640 + '" y="52" fill="var(--text-secondary)" text-anchor="' + (x === 0 ? 'start' : x === 24 ? 'end' : 'middle') + '">' + h.clock(x * 60) + '</text>'; });
      s += '<div class="panel"><h3>' + T.bar + '</h3>' + bar + '</svg><p class="hint">' + T.legend + '</p></div>';
      s += h.note(eating ? T.nowEat.replace('{x}', hm(eat - since)) : T.nowFast.replace('{x}', hm(since - eat)).replace('{y}', hm(1440 - since)));
      if (fast >= 1200) s += h.note(T.hard, 1);
      h.show(s);
    };
    h.start(calc, () => { const a = h.state.mode === 'first'; h.$('first-wrap').classList.toggle('hidden', !a); h.$('last-wrap').classList.toggle('hidden', a); });
  },
};

// [id, kcal roh, E, KH, F, kcal gekocht, E, KH, F, Art]; Werte: BLS 4.0 bzw. USDA (Putenhack).
// Getreide/Hülsenfrüchte: Kalorien bleiben beim Kochen gleich, Faktor = kcal roh / kcal gekocht.
// Fleisch/Fisch: Eiweiß bleibt, Faktor = Eiweiß roh / Eiweiß gegart.
export const FOODS = [
  ['rice', 351, 7.9, 77.1, 0.6, 117, 3.3, 24.8, 0.4, 'g'], ['brownrice', 360, 8.4, 73.4, 2.7, 128, 3, 26.3, 0.9, 'g'],
  ['pasta', 346, 12.4, 68.8, 1.6, 146, 5.4, 28.7, 0.7, 'g'], ['wwpasta', 356, 14.3, 62.9, 2.9, 130, 5.4, 22.6, 1.1, 'g'],
  ['couscous', 350, 11.7, 68.9, 1.7, 156, 4.9, 31.1, 0.7, 'g'], ['bulgur', 353, 12.4, 68, 2, 152, 5.5, 29.1, 0.9, 'g'], ['quinoa', 361, 12.6, 59.7, 6.3, 104, 3.5, 16.9, 1.8, 'g'],
  ['lentils', 323, 23.4, 44.8, 1.7, 119, 9.1, 15.5, 0.7, 'g'], ['redlentils', 334, 25.6, 48.8, 2.2, 113, 8.8, 16.3, 0.8, 'g'], ['chickpeas', 317, 18.6, 39.6, 5.9, 151, 8.4, 17.4, 3, 'g'], ['kidney', 316, 22.8, 40.3, 0.8, 129, 8.6, 15.2, 1, 'g'],
  ['chicken', 109, 21.8, 0, 2.4, 145, 30.7, 0, 2.4, 'm'], ['thigh', 212, 17.2, 0, 16, 256, 24.9, 0, 17.4, 'm'], ['turkey', 105, 24.1, 0, 1, 148, 33.7, 0, 1.4, 'm'],
  ['beefmince', 224, 19.1, 0, 16.4, 303, 26.6, 0, 21.9, 'm'], ['turkeymince', 150, 18.7, 0, 8.3, 213, 27.1, 0, 11.6, 'm'], ['steak', 130, 22.5, 0, 4.5, 183, 29.1, 0, 7.4, 'm'], ['pork', 106, 22.2, 0, 1.9, 156, 32.4, 0, 2.9, 'm'], ['salmon', 180, 19.9, 0, 11.2, 208, 23.6, 0, 12.6, 'm'],
];
export const factor = (x) => (x[9] === 'g' ? x[1] / x[5] : x[2] / x[6]);
export const rawcooked = {
  deps: [factor], data: { FOODS },
  form: (l, t) => f.grid(f.sel('food', t.food, FOODS.map((x) => [x[0], t.names[x[0]]]), 0), f.seg('dir', t.dir, t.dirs, 0), f.num('amount', t.amount, TX[l].eg + ' 100', { value: 100, cls: 'full' })),
  client(h, T) {
    h.start(() => {
      const a = h.num('amount'), x = FOODS.find((y) => y[0] === h.$('food').value); if (!a || a > 10000) return h.show('');
      const k = factor(x), raw = h.state.dir === 'raw', out = raw ? a * k : a / k, o = raw ? 1 : 5, v = (i) => x[o + i] * a / 100;
      let s = h.cards([[h.fmt(out) + ' g', raw ? T.cooked : T.rawL, 1], [h.fmt(v(0)) + ' kcal', T.kcal], ['× ' + h.fmt(k, 2), T.factor]]);
      s += h.table(['', T.p, T.c, T.f], [[(raw ? T.a : T.b).replace('{x}', h.fmt(a)), h.fmt(v(1), 1) + ' g', h.fmt(v(2), 1) + ' g', h.fmt(v(3), 1) + ' g']]);
      const wrong = a * x[raw ? 5 : 1] / 100;
      s += h.note((raw ? T.errRaw : T.errCooked).replace('{x}', h.fmt(wrong)).replace('{y}', h.fmt(v(0))));
      h.show(s);
    });
  },
};
