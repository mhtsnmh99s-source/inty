/* Porównania okresów i miesięcy. Korzysta z danych i funkcji z app.js. */
const UNITS = { year: ["Rok", 12], quarter: ["Kwartał", 3], month: ["Miesiąc", 1] };
const ROMAN = ["I", "II", "III", "IV"], WEEKDAYS = ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"], WEEKS = ["1–7", "8–14", "15–21", "22–28", "29–31"];
const cmp = { mode: "two", unit: "month", a: null, b: null, metric: "sex", filter: "", facet: "pos", same: true, open: false };
const monthNo = d => +d.slice(0, 4) * 12 + +d.slice(5, 7) - 1, monthName = i => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;
const sum = a => a.reduce((x, y) => x + y, 0), uniq = a => new Set(a).size;

/* Co można porównać: nazwa, funkcja licząca z listy wpisów (null = brak danych), sposób zapisu. */
const shortDur = n => { n = Math.round(n); return n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ` ${n % 60} min` : ""}`; };
const plain = n => String(n), sexOnly = l => l.filter(e => !e.solo), durs = l => sexOnly(l).filter(e => e.dur).map(e => e.dur), rates = l => sexOnly(l).filter(e => e.rating).map(e => e.rating);
const streak = l => { const d = [...new Set(sexOnly(l).map(e => dayNo(e.date)))].sort((a, b) => a - b); let best = 0, n = 0; d.forEach((x, i) => { n = i && x - d[i - 1] === 1 ? n + 1 : 1; best = Math.max(best, n); }); return best; };
const METRICS = {
  sex: ["Seks", l => sexOnly(l).length, plain], solo: ["Masturbacja", l => l.length - sexOnly(l).length, plain],
  org: ["Orgazmy", l => l.filter(e => e.solo || e.ejac.some(x => x !== NONE.ejac)).length, plain],
  days: ["Dni z seksem", l => uniq(sexOnly(l).map(e => e.date)), plain], streak: ["Najdłuższa passa (dni)", streak, plain],
  time: ["Łączny czas", l => sum(durs(l)), shortDur], avgt: ["Średni czas", l => avg(durs(l)), shortDur], maxt: ["Najdłuższy seks", l => durs(l).length ? Math.max(...durs(l)) : null, shortDur],
  rate: ["Średnia ocena", l => avg(rates(l)), n => dec(n)], top: ["Oceny 9 i 10", l => rates(l).filter(r => r > 8).length, plain],
  npos: ["Różne pozycje", l => uniq(l.flatMap(e => e.pos)), plain], nplace: ["Różne miejsca", l => uniq(l.flatMap(e => e.place)), plain],
};
const isTime = k => ["time", "avgt", "maxt"].includes(k);
/* Podziały: nazwa, wartości z wpisu, nazwa wartości. Te same służą jako filtr. */
const FACETS = {
  pos: ["Pozycje", e => e.pos, id => posById(id).name], cat: ["Kategorie pozycji", e => [...new Set(e.pos.map(id => posById(id).cat))], c => catName(c)],
  kind: ["Rodzaj stosunku", e => e.kind],
  place: ["Miejsca", e => e.place], fore: ["Gra wstępna", e => e.fore], gear: ["Gadżety", e => e.gear, id => gadgetById(id).name], ejac: ["Miejsce ejakulacji", e => e.ejac],
  init: ["Kto zainicjował", e => [e.init].filter(Boolean)], part: ["Pora dnia", e => [e.part].filter(Boolean)],
  wday: ["Dzień tygodnia", e => [WEEKDAYS[(new Date(e.date + "T12:00").getDay() + 6) % 7]]], rate: ["Ocena", e => e.rating ? [e.rating + "/10"] : []],
};
const facetName = (f, v) => FACETS[f][2]?.(v) || v;
const cmpMetrics = () => Object.entries(METRICS).filter(([k]) => k !== "solo" || !cmp.filter);
const cmpEntries = () => entriesWith(cmp.filter);
function entriesWith(filter) {
  if (!filter) return state.entries;
  const i = filter.indexOf(":"), f = filter.slice(0, i), v = filter.slice(i + 1);
  return state.entries.filter(e => !e.solo && FACETS[f][1](e).includes(v));
}
/* Okres to numer kolejny roku, kwartału albo miesiąca. */
const unitNow = u => Math.floor(monthNo(todayIso()) / UNITS[u][1]);
const firstYear = () => Math.min(new Date().getFullYear() - 1, ...state.entries.map(e => +e.date.slice(0, 4)));
const unitName = (u, i) => u === "year" ? String(i) : u === "quarter" ? `${ROMAN[i % 4]} kw. ${Math.floor(i / 4)}` : monthName(i);
const unitList = u => { const n = 12 / UNITS[u][1], from = firstYear() * n, l = []; for (let i = unitNow(u); i >= from; i--) l.push(i); return l; };
function cmpUnit(u) { cmp.unit = u; cmp.b = unitNow(u); cmp.a = cmp.b - 1; }
// Gdy jeden z okresów jeszcze trwa, oba można uciąć na tym samym dniu.
function cmpSlice(entries, i, cut) {
  const n = UNITS[cmp.unit][1], from = i * n;
  return entries.filter(e => { const k = monthNo(e.date) - from; return k >= 0 && k < n && (!cut || k < cut[0] || k === cut[0] && +e.date.slice(8) <= cut[1]); });
}
function cmpCut() { const n = UNITS[cmp.unit][1], t = todayIso(), now = unitNow(cmp.unit); return cmp.a !== cmp.b && (cmp.a === now || cmp.b === now) ? [monthNo(t) - now * n, +t.slice(8)] : null; }

const pick = (id, value, options, label) => `<div class="pickbox"><select data-cmp="${id}" aria-label="${label}">${options}</select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></div>`;
const opt = (v, n, on) => `<option value="${esc(v)}"${on ? " selected" : ""}>${esc(n)}</option>`;
function filterPick(id, value) {
  const es = sexOnly(state.entries);
  return pick(id, value, opt("", "Wszystkie wpisy", !value) + Object.entries(FACETS).map(([f, [n, get]]) => { const vs = tally(es.flatMap(get)); return vs.length ? `<optgroup label="${n}">${vs.map(([v]) => opt(`${f}:${v}`, facetName(f, v), value === `${f}:${v}`)).join("")}</optgroup>` : ""; }).join(""), "Tylko wpisy, w których jest");
}
const metricPick = () => pick("metric", cmp.metric, cmpMetrics().map(([k, [n]]) => opt(k, n, k === cmp.metric)).join(""), "Co porównać");
const show = (k, n) => n === null ? "–" : METRICS[k][2](n);
function diffText(k, a, b) {
  if (a === null || b === null) return "brak danych do porównania";
  const d = b - a, r = k === "rate" ? Math.round(d * 10) / 10 : Math.round(d); if (!r) return "bez zmian";
  const pct = a > 0 && k !== "rate" ? ` (${d > 0 ? "+" : "−"}${Math.round(Math.abs(d) / a * 100)}%)` : "";
  return `${d > 0 ? "▲" : "▼"} ${METRICS[k][2](Math.abs(r))} ${d > 0 ? "więcej" : "mniej"}${pct}`;
}
// Dwa zestawy słupków obok siebie. Czas w minutach nie mieści się nad słupkiem, więc od 100 min wykres liczy w godzinach.
function pairChart(k, rows, names, flip) {
  const [ca, cb] = flip ? ["", "alone"] : ["alone", ""];
  const all = rows.flatMap(r => [r[1], r[2]]).filter(n => n !== null), max = Math.max(...all, 0); if (!max) return `<p class="mut">Brak danych w tych okresach.</p>`;
  const hours = isTime(k) && max >= 100, text = n => hours ? dec(n / 60) : k === "rate" ? dec(n) : String(Math.round(n));
  return `<div class="card"><div class="cols">${rows.map(([l, a, b, full]) => `<div role="img" aria-label="${full || l}: ${names[0]} ${show(k, a)}, ${names[1]} ${show(k, b)}"><span>${[[a, ca], [b, cb]].map(([n, c]) => `<span>${n ? `<b>${text(n)}</b><u class="${c}" style="height:${n / max * 120}px"></u>` : ""}</span>`).join("")}</span><small>${l}</small></div>`).join("")}</div>
  <p class="mut key legend"><i class="${ca}"></i>${names[0]} <i class="${cb}"></i>${names[1]}</p>${isTime(k) ? `<p class="mut unit">${hours ? "w godzinach" : "w minutach"}</p>` : ""}</div>`;
}
// Paski w dwie strony: lewa strona to pierwszy okres, prawa drugi.
const duel = (rows, text) => `<ul class="duel">${rows.map(([n, a, b, max, k]) => `<li><div><b>${text(a, k)}</b><span>${esc(n)}</span><b>${text(b, k)}</b></div><div aria-hidden="true"><u class="alone" style="width:${max ? (a || 0) / max * 100 : 0}%"></u><u style="width:${max ? (b || 0) / max * 100 : 0}%"></u></div></li>`).join("")}</ul>`;

function twoHtml() {
  const { unit: u, metric: k } = cmp, es = cmpEntries(), cutAt = cmpCut(), cut = cmp.same ? cutAt : null, A = cmpSlice(es, cmp.a, cut), B = cmpSlice(es, cmp.b, cut), f = METRICS[k][1], a = f(A), b = f(B);
  const names = [unitName(u, cmp.a), unitName(u, cmp.b)], n = UNITS[u][1], yearAgo = 12 / n;
  const part = (l, i, t) => u === "month" ? l.filter(e => Math.min(4, Math.floor((+e.date.slice(8) - 1) / 7)) === t) : l.filter(e => monthNo(e.date) - i * n === t);
  const labels = u === "year" ? MONTHS.map((m, i) => [String(i + 1), m]) : u === "quarter" ? [0, 1, 2].map(i => [cmp.a % 4 === cmp.b % 4 ? MONTHS[(cmp.a % 4) * 3 + i] : `${i + 1}. miesiąc`]) : WEEKS.map(w => [w, "dni " + w]);
  const rows = labels.map(([l, full], t) => [l, f(part(A, cmp.a, t)), f(part(B, cmp.b, t)), full]);
  const ta = new Map(tally(sexOnly(A).flatMap(FACETS[cmp.facet][1]))), tb = new Map(tally(sexOnly(B).flatMap(FACETS[cmp.facet][1])));
  const items = [...new Set([...ta.keys(), ...tb.keys()])].map(v => [facetName(cmp.facet, v), ta.get(v) || 0, tb.get(v) || 0]).sort((x, y) => y[1] + y[2] - x[1] - x[2]), top = Math.max(0, ...items.flatMap(x => [x[1], x[2]]));
  const side = (id, v, cls, i) => `<div class="card side ${cls}">${pick(id, i, unitList(u).map(x => opt(x, u === "month" ? `${MONTHS[x % 12].slice(0, 3)} ${Math.floor(x / 12)}` : unitName(u, x), x === i)).join(""), id === "a" ? "Pierwszy okres" : "Drugi okres")}<strong${isTime(k) ? ' class="long"' : ""}>${show(k, v)}</strong></div>`;
  return `<div class="seg">${Object.entries(UNITS).map(([v, [t]]) => `<button data-act="cmpunit" data-v="${v}" aria-pressed="${u === v}">${t}</button>`).join("")}</div>
  <div class="chips quick"><button class="chip" data-act="cmpquick" data-v="1" aria-pressed="${cmp.a === cmp.b - 1}">Z poprzednim</button>${u === "year" ? "" : `<button class="chip" data-act="cmpquick" data-v="${yearAgo}" aria-pressed="${cmp.a === cmp.b - yearAgo}">Z rokiem wcześniej</button>`}</div>
  <div class="sides">${side("a", a, "alone", cmp.a)}${side("b", b, "", cmp.b)}</div><p class="verdict diff" role="status">${diffText(k, a, b)}</p>
  ${cutAt ? `<button class="card check" data-act="cmpsame" role="switch" aria-checked="${cmp.same}"><span><strong>Porównuj ten sam odcinek</strong><span class="mut">${cmp.same ? `${unitName(u, unitNow(u))} jeszcze trwa, więc oba okresy liczę tylko do tego samego dnia.` : `${unitName(u, unitNow(u))} jeszcze trwa, a drugi okres liczę cały.`}</span></span><i></i></button>` : ""}
  <h2>${METRICS[k][0]} ${u === "month" ? "według dni miesiąca" : "miesiąc po miesiącu"}</h2>${pairChart(k, rows, names)}
  <h2>Wszystko obok siebie</h2><div class="card"><p class="mut key legend heads"><span><i class="alone"></i>${names[0]}</span><span>${names[1]}<i></i></span></p>${duel(cmpMetrics().map(([m, [t, g]]) => { const x = g(A), y = g(B); return [t, x, y, Math.max(x || 0, y || 0), m]; }), (v, m) => show(m, v))}</div>
  <h2>Co się zmieniło</h2>${pick("facet", cmp.facet, Object.entries(FACETS).map(([v, [t]]) => opt(v, t, v === cmp.facet)).join(""), "Podział")}
  ${items.length ? `<div class="card gap"><p class="mut key legend heads"><span><i class="alone"></i>${names[0]}</span><span>${names[1]}<i></i></span></p>${duel((cmp.open ? items : items.slice(0, 5)).map(x => [...x, top]), String)}${items.length > 5 ? `<button class="fold morebtn" data-act="cmpmore" aria-expanded="${cmp.open}"><span>${cmp.open ? "Zwiń" : `Pokaż pozostałe (${items.length - 5})`}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>` : ""}</div>` : `<p class="mut">Brak danych w tych okresach.</p>`}`;
}
function monthsHtml() {
  const k = cmp.metric, es = cmpEntries(), [title, f] = METRICS[k], now = monthNo(todayIso()), y1 = Math.floor(now / 12), y0 = Math.max(firstYear(), y1 - 4), by = new Map();
  es.forEach(e => { const m = monthNo(e.date); by.has(m) ? by.get(m).push(e) : by.set(m, [e]); });
  const val = m => f(by.get(m) || []), years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i), max = Math.max(0, ...years.flatMap(y => MONTHS.map((_, i) => val(y * 12 + i) || 0)));
  const text = n => isTime(k) && years.length > 3 ? (n >= 100 ? dec(n / 60) + " h" : Math.round(n) + " m") : show(k, n);
  const cell = m => { if (m > now) return `<td></td>`; const v = val(m), l = v ? Math.ceil(v / max * 5) : 0; return `<td><button class="heat h${l}" data-act="cmpcell" data-v="${m}" aria-label="${monthName(m)}: ${show(k, v)}">${v ? text(v) : "–"}</button></td>`; };
  const ranked = g => [...by.keys()].map(m => [m, g(by.get(m))]).filter(x => x[1]).sort((a, b) => b[1] - a[1] || b[0] - a[0]), best = ranked(f).slice(0, 3);
  const total = y => f(es.filter(e => +e.date.slice(0, 4) === y));
  return `<h2>${title}: podium miesięcy</h2>${best.length ? `<div class="card podium">${best.map(([m, v], i) => `<div class="row"><span class="ico" aria-hidden="true">${["🥇", "🥈", "🥉"][i]}</span><div><div class="row"><strong>${monthName(m)}</strong><b>${show(k, v)}</b></div><u style="width:${v / best[0][1] * 100}%"></u></div></div>`).join("")}</div>` : `<p class="mut">Brak danych.</p>`}
  <h2>Miesiące i lata</h2><p class="mut">Im mocniejszy kolor, tym więcej. Dotknij miesiąca, aby porównać go z tym samym rok wcześniej.</p><div class="card heatbox"><table><thead><tr><td></td>${years.map(y => `<th scope="col">${y}</th>`).join("")}</tr></thead><tbody>${MONTHS.map((n, i) => `<tr><th scope="row">${n}</th>${years.map(y => cell(y * 12 + i)).join("")}</tr>`).join("")}</tbody><tfoot><tr><th scope="row">cały rok</th>${years.map(y => `<td>${text(total(y))}</td>`).join("")}</tr></tfoot></table></div>
  <h2>Rekordowe miesiące</h2><div class="card best">${cmpMetrics().map(([m, [t, g]]) => { const r = ranked(g)[0]; return `<div class="row"><span>${t}</span><span>${r ? `<b>${show(m, r[1])}</b><span class="mut">${monthName(r[0])}</span>` : `<span class="mut">–</span>`}</span></div>`; }).join("")}</div>`;
}
const cmpHtml = () => `${head("Porównaj", "", "Zamknij")}<div>${state.entries.length ? `<div class="seg">${[["two", "Dwa okresy"], ["months", "Wszystkie miesiące"]].map(([v, n]) => `<button data-act="cmpmode" data-v="${v}" aria-pressed="${cmp.mode === v}">${n}</button>`).join("")}</div>
  <div class="picks"><label><span class="mut">Co porównać</span>${metricPick()}</label><label><span class="mut">Tylko wpisy, w których jest</span>${filterPick("filter", cmp.filter)}</label></div>${cmp.mode === "two" ? twoHtml() : monthsHtml()}` : `<p class="mut">Porównania pojawią się po dodaniu pierwszego wpisu.</p>`}</div>`;
const cmpActs = {
  compare: () => { if (cmp.b === null) cmpUnit(cmp.unit); if (cmp.filter && !cmpEntries().length) cmp.filter = ""; openSheet({ html: cmpHtml }); },
  cmpmode: v => { cmp.mode = v; draw(); }, cmpunit: v => { cmpUnit(v); draw(); }, cmpsame: () => { cmp.same = !cmp.same; draw(); }, cmpmore: () => { cmp.open = !cmp.open; draw(); },
  cmpquick: v => { const min = unitList(cmp.unit).at(-1); cmp.a = cmp.b - v; if (cmp.a < min) { cmp.b = unitNow(cmp.unit); cmp.a = cmp.b - v; } draw(); },
  cmpcell: v => { cmp.mode = "two"; cmp.unit = "month"; cmp.b = +v; cmp.a = v - 12; draw(); sheets.at(-1).el.scrollTop = 0; },
};
function cmpChange(id, v) {
  if (id === "r-year") { recapYear = +v; return draw(); }
  if (id === "s-filter" || id === "s-sort") { find[id.slice(2)] = v; return drawFound(); }
  cmp[id] = id === "a" || id === "b" ? +v : v; if (id === "facet") cmp.open = false;
  if (cmp.filter && cmp.metric === "solo") cmp.metric = "sex"; draw();
}
