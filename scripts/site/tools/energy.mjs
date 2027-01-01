// Rechner rund um Kalorien: tdee, deficit, goaldate, macros, protein, steps.
import { f, TX } from './core.mjs';

export const tdee = {
  form: (l, t) => f.grid(...f.body(l), f.seg('goal', t.goal, t.goals, 0), f.sel('rate', t.pace, t.paces, 1, '', 'rate-wrap')),
  client(h, T) {
    h.start(() => {
      const p = h.person(); if (!p) return h.show('');
      const g = h.state.goal, d = g === 'maintain' ? 0 : parseFloat(h.$('rate').value) * (g === 'lose' ? -1 : 1);
      const k = Math.round(p.tdee + d);
      let s = h.cards([[h.fmt(p.bmr), T.bmr], [h.fmt(p.tdee), T.tdee], [h.fmt(k), T.target, 1]]);
      const m = [[T.protein, k * .3 / 4, '#EC407A'], [T.carbs, k * .5 / 4, '#42A5F5'], [T.fat, k * .2 / 9, '#FF9800']];
      s += '<div class="macros"><h3>' + T.macros + '</h3>' + m.map((x) => '<div class="macro-row"><span class="macro-dot" style="background:' + x[2] + '"></span>' + x[0] + '<span class="g">' + h.fmt(x[1]) + ' g</span></div>').join('') + '</div>';
      if (g === 'lose' && k < p.floor) s += h.note(T.low.replace('{x}', h.fmt(p.floor)), 1);
      else s += h.note(T['note_' + g]);
      h.show(s);
    }, () => h.$('rate-wrap').classList.toggle('hidden', h.state.goal === 'maintain'));
  },
};

export const deficit = {
  form: (l, t) => f.grid(...f.body(l)),
  client(h, T) {
    h.start(() => {
      const p = h.person(); if (!p) return h.show('');
      const steps = [250, 500, 750, 1000];
      const rows = steps.map((d) => {
        const k = p.tdee - d, low = k < p.floor;
        return ['−' + h.fmt(d) + ' kcal', low ? '<span class="warn">' + h.fmt(k) + ' ⚠</span>' : h.fmt(k), h.w(d * 7 / 7700, 2), h.pc(d / p.tdee * 100)];
      });
      let best = 500; if (p.tdee - best < p.floor) best = 250;
      const k = p.tdee - best;
      // Unter der Untergrenze keine Empfehlung anzeigen.
      const ok = k >= p.floor;
      let s = h.cards([[h.fmt(p.tdee), T.tdee], [ok ? '−' + h.fmt(best) : '–', T.deficit], [ok ? h.fmt(k) : '–', T.target, 1]]);
      s += h.table([T.h1, T.h2, T.h3, T.h4], rows, ok ? steps.indexOf(best) : -1);
      if (!ok) s += h.note(T.none.replace('{x}', h.fmt(p.floor)), 1);
      else s += h.note(T.note.replace('{x}', h.fmt(p.floor)).replace('{d}', h.fmt(best)).replace('{t}', h.fmt(p.tdee - k)));
      h.show(s);
    });
  },
};

export const goaldate = {
  form: (l, t) => f.grid(...f.body(l), f.weight(l, 'goal', TX[l].goalWeight, '70'), f.seg('mode', t.mode, t.modes, 0),
    f.sel('def', t.def, t.defs, 1, '', 'def-wrap'),
    `        <div class="field hidden" id="date-wrap"><label for="date">${t.date}</label><input type="date" id="date"></div>`),
  client(h, T) {
    // Tag für Tag: Der Verbrauch sinkt mit dem Gewicht, die gegessenen Kalorien bleiben gleich.
    const sim = (p, eat, goal, max) => {
      let w = p.kg; const pts = [[0, w]];
      for (let d = 1; d <= max; d++) {
        w -= (h.bmr(w, p.cm, p.age, p.sex) * p.act - eat) / 7700;
        if (d % 7 === 0) pts.push([d, w]);
        if (w <= goal) { pts.push([d, w]); return { days: d, pts, w }; }
      }
      return { days: null, pts, w };
    };
    const DAY = 864e5;
    h.start(() => {
      const p = h.person(), goal = h.kg('goal'); if (!p || goal === null) return h.show('');
      if (goal >= p.kg) return h.show(h.note(T.up, 1));
      const bmi = goal / Math.pow(p.cm / 100, 2);
      if (bmi < 18.5) return h.show(h.note(T.under, 1));
      const today = new Date(); today.setHours(12, 0, 0, 0);
      let eat, res;
      if (h.state.mode === 'date') {
        const v = h.$('date').value; if (!v) return h.show('');
        const days = Math.round((new Date(v + 'T12:00:00') - today) / DAY);
        if (days < 7) return h.show(h.note(T.soon, 1));
        let lo = 0, hi = p.tdee;
        for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2, r = sim(p, mid, goal, days); if (r.days !== null) lo = mid; else hi = mid; }
        eat = lo; res = sim(p, eat, goal, days + 2);
        if (eat < 1) return h.show(h.note(T.impossible, 1));
      } else { eat = p.tdee - parseFloat(h.$('def').value); res = sim(p, eat, goal, 365 * 5); }
      if (res.days === null) return h.show(h.cards([[h.fmt(eat), T.eat], [h.w(res.w), T.level], ['–', T.when, 1]]) + h.note(T.plateau.replace('{w}', h.w(res.w)), 1));
      const end = new Date(+today + res.days * DAY), weeks = res.days / 7, lin = (p.kg - goal) * 7700 / (p.tdee - eat);
      const df = (d) => d.toLocaleDateString(T.loc, { day: 'numeric', month: 'short', year: 'numeric' });
      let s = h.cards([[h.fmt(eat), T.eat], [h.fmt(weeks, 0), T.weeks], [df(end), T.when, 1]]);
      const mid = new Date(+today + res.days * DAY / 2);
      s += '<div class="panel"><h3>' + T.curve + '</h3>' + h.curve(res.pts.map((x) => [x[0], h.imp() ? x[1] / h.LB : x[1]]), {
        x0: 0, x1: res.days, y0: Math.floor((h.imp() ? goal / h.LB : goal) - 1), y1: Math.ceil((h.imp() ? p.kg / h.LB : p.kg) + 1), line: h.imp() ? goal / h.LB : goal,
        ghost: [[0, h.imp() ? p.kg / h.LB : p.kg], [Math.min(lin, res.days), h.imp() ? goal / h.LB : goal]],
        fy: (v) => h.fmt(v), label: T.curve, labels: [[0, df(today)], [res.days / 2, df(mid)], [res.days, df(end)]] }) + '<p class="hint">' + T.legend + '</p></div>';
      const rate = (p.kg - goal) / weeks;
      s += h.note(T.sum.replace('{r}', h.w(rate, 2)).replace('{l}', h.fmt(Math.max(0, res.days - lin))).replace('{m}', h.fmt(h.bmr(goal, p.cm, p.age, p.sex) * p.act)));
      if (eat < p.floor) s += h.note(T.low.replace('{x}', h.fmt(p.floor)), 1);
      else if (rate > p.kg * 0.01) s += h.note(T.fast, 1);
      h.show(s);
    }, () => { const d = h.state.mode === 'date'; h.$('def-wrap').classList.toggle('hidden', d); h.$('date-wrap').classList.toggle('hidden', !d); });
  },
};

export const macros = {
  form: (l, t) => f.grid(f.num('kcal', t.kcal, TX[l].eg + ' 2000', { hint: t.kcalHint }), f.units(l), f.weight(l), f.sel('style', t.style, t.styles, 0), f.seg('meals', t.meals, [['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']], 1)),
  client(h, T) {
    const S = { balanced: [.3, .5, .2], high: [.35, .4, .25], lowcarb: [.35, .25, .4], keto: [.25, .05, .7] };
    h.start(() => {
      const k = h.num('kcal'), kg = h.kg(); if (k === null || k < 800 || k > 8000) return h.show('');
      const style = h.$('style').value; let g;
      if (style === 'training') {
        if (kg === null || kg < 30) return h.show(h.note(T.needW));
        const p = 1.8 * kg, fat = Math.max(.8 * kg, k * .2 / 9); g = [p, Math.max(0, (k - p * 4 - fat * 9) / 4), fat];
      } else { const s = S[style]; g = [k * s[0] / 4, k * s[1] / 4, k * s[2] / 9]; }
      const e = [g[0] * 4, g[1] * 4, g[2] * 9], sum = e[0] + e[1] + e[2], C = ['#EC407A', '#42A5F5', '#FF9800'], n = parseInt(h.state.meals, 10);
      const pc = e.map((x) => Math.round(x / sum * 100));
      let s = h.cards(T.names.map((x, i) => [h.fmt(g[i]) + ' g', x]));
      s += '<div class="panel"><div class="stack">' + e.map((x, i) => '<span style="background:' + C[i] + ';width:' + x / sum * 100 + '%"></span>').join('') + '</div>' + h.table([T.h0, T.h1, T.h2, T.h3.replace('{n}', n)], T.names.map((x, i) => ['<span class="macro-dot" style="display:inline-block;margin-right:8px;background:' + C[i] + '"></span>' + x, h.pc(pc[i]), h.fmt(e[i]) + ' kcal', h.fmt(g[i] / n) + ' g'])) + '</div>';
      if (kg !== null && kg >= 30) s += h.note(T.perkg.replace('{x}', h.imp() ? h.fmt(g[0] / (kg / h.LB), 2) + ' g/lb' : h.fmt(g[0] / kg, 1) + ' g/kg') + (g[0] / kg < .8 ? ' ' + T.lowP : g[0] / kg > 2.4 ? ' ' + T.highP : ''));
      if (sum > k * 1.02) s += h.note(T.over, 1);
      h.show(s);
    });
  },
};

export const protein = {
  form: (l, t) => f.grid(f.units(l), f.weight(l), f.sel('goal', t.goal, t.goals, 1, 'full'), f.seg('meals', t.meals, [['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']], 1)),
  client(h, T) {
    h.start(() => {
      const kg = h.kg(); if (kg === null || kg < 30 || kg > 300) return h.show('');
      const r = h.$('goal').value.split('-').map(Number), a = r[0] * kg, b = r[1] * kg, n = parseInt(h.state.meals, 10), mid = (a + b) / 2;
      const rng = (x, y, u) => (h.fmt(x) === h.fmt(y) ? h.fmt(x) : h.fmt(x) + '–' + h.fmt(y)) + (u || ' g');
      let s = h.cards([[rng(a, b), T.day, 1], [rng(a / n, b / n), T.meal.replace('{n}', n)], [h.fmt(mid * 4) + ' kcal', T.kcal]]);
      s += h.table([T.food, T.amount.replace('{g}', h.fmt(mid / n))], T.foods.map((x) => [x[0], x[2] ? h.fmt(Math.max(1, mid / n / x[1])) + ' ' + x[2] : h.fmt(Math.round(mid / n / x[1] / 10) * 10) + ' g']));
      s += h.note(T.note);
      if (kg / 1 > 100) s += h.note(T.heavy);
      h.show(s);
    });
  },
};

// ACSM-Gleichung fürs Gehen: VO2 (ml/kg/min) = 3,5 + 0,1 × Tempo (m/min); 1 l O2 ≈ 5 kcal.
export const walk = (steps, kg, cm, sex, kmh) => {
  const km = steps * cm * (sex === 'f' ? 0.413 : 0.415) / 1e5, min = km / kmh * 60;
  const net = 0.1 * (kmh * 1000 / 60) * kg * min / 200, rest = 3.5 * kg * min / 200;
  return { km, min, net, gross: net + rest };
};
export const steps = {
  deps: [walk],
  form: (l, t) => f.grid(f.num('steps', t.steps, TX[l].eg + ' 10000', { value: 10000 }), f.sel('pace', t.pace, t.paces, 1), f.sex(l), f.units(l), ...f.height(l), f.weight(l)),
  client(h, T) {
    h.start(() => {
      const n = h.num('steps'), kg = h.kg(), cm = h.cm(); if (!n || n > 200000 || kg === null || cm === null || kg < 30 || cm < 120 || cm > 230) return h.show('');
      const v = parseFloat(h.$('pace').value), r = walk(n, kg, cm, h.state.sex, v);
      const dist = (km) => h.imp() ? h.fmt(km / 1.609344, 1) + ' mi' : h.fmt(km, 1) + ' km';
      const dur = (m) => (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + Math.round(m % 60) + ' min';
      let s = h.cards([[h.fmt(r.gross) + ' kcal', T.gross, 1], [h.fmt(r.net) + ' kcal', T.net], [dist(r.km), T.dist]]);
      s += h.table([T.h1, T.h2, T.h3, T.h4, T.h5], [5000, 7500, 10000, 15000, 20000].map((x) => { const q = walk(x, kg, cm, h.state.sex, v); return [h.fmt(x), h.fmt(q.gross) + ' kcal', h.fmt(q.net) + ' kcal', dist(q.km), dur(q.min)]; }));
      h.show(s + h.note(T.note.replace('{t}', dur(r.min))));
    });
  },
};
