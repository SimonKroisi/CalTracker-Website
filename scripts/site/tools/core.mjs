// Bausteine für die Rechner: Formularfelder (Build) und Hilfsfunktionen (Browser).
export const TX = {
  en: { sex: 'Sex', male: 'Male', female: 'Female', age: 'Age', units: 'Units', metric: 'Metric', imperial: 'Imperial', height: 'Height', weight: 'Weight', goalWeight: 'Goal weight', activity: 'Activity level',
    act: ['Sedentary — desk job, little or no exercise', 'Lightly active — exercise 1–3 days/week', 'Moderately active — exercise 3–5 days/week', 'Very active — exercise 6–7 days/week', 'Extremely active — physical job + hard training'], eg: 'e.g.' },
  de: { sex: 'Geschlecht', male: 'Mann', female: 'Frau', age: 'Alter', units: '', metric: '', imperial: '', height: 'Größe', weight: 'Gewicht', goalWeight: 'Zielgewicht', activity: 'Aktivität',
    act: ['Kaum aktiv: Bürojob, wenig oder kein Sport', 'Leicht aktiv: 1 bis 3 Mal Sport pro Woche', 'Mäßig aktiv: 3 bis 5 Mal Sport pro Woche', 'Sehr aktiv: 6 bis 7 Mal Sport pro Woche', 'Extrem aktiv: körperlicher Job und hartes Training'], eg: 'z. B.' },
};
const field = (inner, cls = '', id = '') => `        <div class="field${cls ? ' ' + cls : ''}"${id ? ` id="${id}"` : ''}>${inner}</div>`;
export const f = {
  seg: (id, label, opts, active = 0, cls = '') => field(`<label>${label}</label><div class="seg" id="${id}">${opts.map(([v, l], i) => `<button type="button" data-v="${v}"${i === active ? ' class="active" aria-pressed="true"' : ' aria-pressed="false"'}>${l}</button>`).join('')}</div>`, cls),
  num: (id, label, ph, { step = 1, hint = '', cls = '', wrap = '', value = '' } = {}) => field(`<label for="${id}">${label}</label><input type="number" id="${id}" min="0" step="${step}" placeholder="${ph}" value="${value}" inputmode="${step < 1 ? 'decimal' : 'numeric'}">${hint ? `<p class="hint">${hint}</p>` : ''}`, cls, wrap),
  sel: (id, label, opts, active = 0, cls = '', wrap = '', hint = '') => field(`<label for="${id}">${label}</label><select id="${id}">${opts.map(([v, l], i) => `<option value="${v}"${i === active ? ' selected' : ''}>${l}</option>`).join('')}</select>${hint ? `<p class="hint">${hint}</p>` : ''}`, cls, wrap),
  time: (id, label, value, hint = '', wrap = '') => field(`<label for="${id}">${label}</label><input type="time" id="${id}" value="${value}">${hint ? `<p class="hint">${hint}</p>` : ''}`, '', wrap),
  grid: (...x) => `      <div class="calc-grid">\n${x.flat().filter(Boolean).join('\n')}\n      </div>`,
  units: (l) => (l === 'en' ? f.seg('units', TX.en.units, [['metric', TX.en.metric], ['imperial', TX.en.imperial]]) : ''),
  weight: (l, id = 'weight', label = TX[l].weight, ph = '78') => f.num(id, `${label} <span data-wu>(kg)</span>`, `${TX[l].eg} ${ph}`, { step: 0.1 }),
  height: (l) => [f.num('height', `${TX[l].height} (cm)`, `${TX[l].eg} 175`, { wrap: 'h-metric' }),
    l === 'en' ? field('<label>Height (ft / in)</label><div class="dual"><div class="sub"><input type="number" id="h-ft" min="3" max="8" placeholder="5" inputmode="numeric" aria-label="Feet"><span>feet</span></div><div class="sub"><input type="number" id="h-in" min="0" max="11" placeholder="9" inputmode="numeric" aria-label="Inches"><span>inches</span></div></div>', 'hidden', 'h-imperial') : ''],
  sex: (l) => f.seg('sex', TX[l].sex, [['m', TX[l].male], ['f', TX[l].female]]),
  age: (l) => f.num('age', TX[l].age, `${TX[l].eg} 28`),
  activity: (l) => f.sel('activity', TX[l].activity, [1.2, 1.375, 1.55, 1.725, 1.9].map((v, i) => [v, TX[l].act[i]]), 1, 'full'),
  body: (l) => [f.sex(l), f.age(l), f.units(l), ...f.height(l), f.weight(l), f.activity(l)],
};

/** Läuft im Browser. */
export function core(LANG, TOOL) {
  const $ = (id) => document.getElementById(id);
  const h = { $, state: { units: 'metric' }, LB: 0.45359237 };
  let run = () => {};
  h.num = (id) => { const el = $(id); if (!el) return null; const v = parseFloat(el.value); return isFinite(v) ? v : null; };
  h.fmt = (n, d) => n.toLocaleString(LANG === 'de' ? 'de-DE' : 'en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  h.pc = (v) => h.fmt(v) + (LANG === 'de' ? ' %' : '%');
  h.imp = () => h.state.units === 'imperial';
  h.kg = (id) => { const v = h.num(id || 'weight'); return v === null ? null : h.imp() ? v * h.LB : v; };
  h.cm = () => { if (!h.imp()) return h.num('height'); const ft = h.num('h-ft'); return ft === null ? null : (ft * 12 + (h.num('h-in') || 0)) * 2.54; };
  h.w = (kg, d) => h.imp() ? h.fmt(kg / h.LB, d === undefined ? 1 : d) + ' lb' : h.fmt(kg, d === undefined ? 1 : d) + ' kg';
  h.bmr = (kg, cm, age, sex) => 10 * kg + 6.25 * cm - 5 * age + (sex === 'm' ? 5 : -161);
  h.person = () => {
    const kg = h.kg(), cm = h.cm(), age = h.num('age');
    if (kg === null || cm === null || age === null || kg < 30 || kg > 300 || cm < 120 || cm > 230 || age < 15 || age > 100) return null;
    const act = parseFloat($('activity').value), sex = h.state.sex;
    return { kg, cm, age, sex, act, bmr: h.bmr(kg, cm, age, sex), tdee: h.bmr(kg, cm, age, sex) * act, floor: sex === 'm' ? 1500 : 1200 };
  };
  h.mins = (v) => { const p = v.split(':'); return p[0] * 60 + +p[1]; };
  const ampm = LANG === 'en' && /^en-(US|CA|AU|PH|IN)/i.test(navigator.language || '');
  h.clock = (m) => {
    m = ((Math.round(m) % 1440) + 1440) % 1440; const H = Math.floor(m / 60), M = String(m % 60).padStart(2, '0');
    return ampm ? (H % 12 || 12) + ':' + M + (H < 12 ? ' AM' : ' PM') : String(H).padStart(2, '0') + ':' + M;
  };
  h.cards = (items) => '<div class="res-grid">' + items.map((i) => '<div class="res-card' + (i[2] ? ' hero' : '') + '"><div class="num">' + i[0] + '</div><div class="lbl">' + i[1] + '</div></div>').join('') + '</div>';
  h.table = (head, rows, on) => '<div class="table-wrap"><table><tr>' + head.map((x) => '<th>' + x + '</th>').join('') + '</tr>' + rows.map((r, i) => '<tr' + (i === on ? ' class="on"' : '') + '>' + r.map((x) => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</table></div>';
  h.note = (t, warn) => '<p class="res-note">' + (warn ? '<span class="warn">' + t + '</span>' : t) + '</p>';
  h.show = (html) => {
    const r = $('results'); r.innerHTML = html || ''; r.classList.toggle('show', !!html);
    if (html && !window.__toolUsed && typeof gtag === 'function') { window.__toolUsed = true; gtag('event', 'tool_used', { tool_name: TOOL, tool_language: LANG }); }
  };
  h.curve = (pts, o) => { // pts: [x, y]; o: {x0,x1,y1,line,mark,labels:[[x,text]],fy}
    const W = window.innerWidth < 600 ? 340 : 640, H = 210, // schmal: Schrift bleibt lesbar
       L = 46, B = 28, T = 12, R = 10;
    const X = (x) => L + (x - o.x0) / (o.x1 - o.x0) * (W - L - R), Y = (y) => T + (1 - (y - (o.y0 || 0)) / (o.y1 - (o.y0 || 0))) * (H - T - B);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || '') + '" font-family="Inter, system-ui, sans-serif" font-size="12">';
    for (let i = 0; i <= 3; i++) { const v = (o.y0 || 0) + (o.y1 - (o.y0 || 0)) * i / 3; s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--border)"/><text x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" fill="var(--text-secondary)">' + o.fy(v) + '</text>'; }
    if (o.line !== undefined) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(o.line) + '" y2="' + Y(o.line) + '" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="5 5"/>';
    if (o.mark !== undefined) s += '<line x1="' + X(o.mark) + '" x2="' + X(o.mark) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--text-secondary)" stroke-dasharray="3 4"/>';
    if (o.ghost) s += '<polyline fill="none" stroke="var(--text-muted)" stroke-width="1.8" stroke-dasharray="4 5" points="' + o.ghost.map((p) => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ') + '"/>';
    s += '<polyline fill="none" stroke="var(--text)" stroke-width="2.6" stroke-linejoin="round" points="' + pts.map((p) => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ') + '"/>';
    o.labels.forEach((l, i) => { s += '<text x="' + X(l[0]) + '" y="' + (H - 8) + '" text-anchor="' + (i === 0 ? 'start' : i === o.labels.length - 1 ? 'end' : 'middle') + '" fill="var(--text-secondary)">' + l[1] + '</text>'; });
    return s + '</svg>';
  };
  h.start = (fn, after) => {
    run = fn;
    document.querySelectorAll('#calc .seg').forEach((seg) => {
      const on = seg.querySelector('.active'); if (on) h.state[seg.id] = on.dataset.v;
      seg.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || b.dataset.v === h.state[seg.id]) return;
        seg.querySelectorAll('button').forEach((x) => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
        h.state[seg.id] = b.dataset.v;
        if (seg.id === 'units') h.applyUnits(true);
        if (after) after(seg.id);
        run();
      });
    });
    $('calc').addEventListener('input', () => run());
    $('calc').addEventListener('change', () => run());
    // US-Besucher starten mit Pfund und Fuß.
    if ($('units') && /^en-US/i.test(navigator.language || '')) $('units').querySelector('[data-v="imperial"]').click();
    if (after) after();
    run();
  };
  h.applyUnits = (convert) => {
    const imp = h.imp();
    document.querySelectorAll('#calc [data-wu]').forEach((s) => {
      s.textContent = imp ? '(lb)' : '(kg)';
      const input = s.closest('.field').querySelector('input');
      if (!input.dataset.ph) input.dataset.ph = input.placeholder.match(/[\d.]+$/)[0];
      const ph = parseFloat(input.dataset.ph); input.placeholder = 'e.g. ' + (imp ? Math.round(ph / h.LB) : ph);
      const v = parseFloat(input.value);
      if (convert && isFinite(v)) input.value = Math.round((imp ? v / h.LB : v * h.LB) * 10) / 10;
    });
    if ($('h-metric')) {
      if (convert) {
        const cm = h.num('height'), ft = h.num('h-ft');
        if (imp && cm !== null) { const t = Math.round(cm / 2.54); $('h-ft').value = Math.floor(t / 12); $('h-in').value = t % 12; }
        if (!imp && ft !== null) $('height').value = Math.round((ft * 12 + (h.num('h-in') || 0)) * 2.54);
      }
      $('h-metric').classList.toggle('hidden', imp);
      if ($('h-imperial')) $('h-imperial').classList.toggle('hidden', !imp);
    }
  };
  return h;
}
