/* Przypomnienie o kopii, wpisy do uzupełnienia, wyszukiwanie i podsumowanie roku. Korzysta z danych i funkcji z app.js i compare.js. */
const plural = (n, one, few, many) => n === 1 ? one : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? few : many;
const entriesTxt = n => `${n} ${plural(n, "wpis", "wpisy", "wpisów")}`;
const REQUIRED = [["dur", "czas trwania", e => e.dur], ["place", "miejsce", e => e.place.length], ["pos", "pozycję", e => e.pos.length], ["kind", "rodzaj stosunku", e => e.kind.length], ["rating", "ocenę", e => e.rating]];
const missing = e => e.solo ? [] : REQUIRED.filter(r => !r[2](e));

/* ---------- kopia ---------- */
const BACKUP_EVERY = 30, SNOOZE = 7, daysAgo = d => dayNo(todayIso()) - dayNo(d);
const agoTxt = n => n <= 0 ? "dzisiaj" : n === 1 ? "wczoraj" : `${n} dni temu`;
const backupLine = () => state.backupAt ? `Ostatnia kopia: ${agoTxt(daysAgo(state.backupAt))}` : "Nie ma jeszcze zapisanej kopii";
function reminders() {
  const n = state.entries.filter(e => missing(e).length).length, late = state.entries.length && (!state.backupAt || daysAgo(state.backupAt) >= BACKUP_EVERY) && !(state.backupLater && daysAgo(state.backupLater) < SNOOZE);
  return `${late ? `<div class="card remind"><div class="row"><span class="ico" aria-hidden="true">💾</span><div><strong>${backupLine()}</strong><p class="mut">Wpisy są tylko w tym telefonie. Kopia uchroni je, gdy go zgubisz lub zmienisz.</p></div></div><div class="two"><button class="btn sec" data-act="backuplater">Później</button><button class="btn" data-act="export">Zapisz kopię</button></div></div>` : ""}
  ${n ? `<button class="card cmpbtn" data-act="search" data-v="todo"><span class="ico" aria-hidden="true">✏️</span><span><strong>Do uzupełnienia: ${entriesTxt(n)}</strong><span class="mut">Dotknij, aby zobaczyć</span></span><i aria-hidden="true">›</i></button>` : ""}`;
}

/* ---------- wyszukiwanie ---------- */
const find = { q: "", filter: "", sort: "new", kind: "", max: 30 };
const SORTS = { new: ["Od najnowszych", (a, b) => b.date.localeCompare(a.date)], old: ["Od najstarszych", (a, b) => a.date.localeCompare(b.date)], best: ["Od najlepiej ocenianych", (a, b) => b.rating - a.rating || b.date.localeCompare(a.date)], long: ["Od najdłuższych", (a, b) => (b.dur || 0) - (a.dur || 0) || b.date.localeCompare(a.date)] };
const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
const entryText = e => fold([niceDate(e.date), monthName(monthNo(e.date)), e.solo ? "masturbacja" : "seks", e.part, e.init, e.note, ...e.place, ...e.fore, ...e.ejac, ...e.kind, ...e.pos.map(id => posById(id).name), ...e.gear.map(id => gadgetById(id).name)].join(" · "));
function foundHtml() {
  const words = fold(find.q).split(/\s+/).filter(Boolean);
  const l = entriesWith(find.filter).filter(e => (!find.kind || (find.kind === "todo" ? missing(e).length : find.kind === "solo" ? e.solo : !e.solo)) && (!words.length || (t => words.every(w => t.includes(w)))(entryText(e)))).sort(SORTS[find.sort][1]);
  return `<p class="mut" role="status">${l.length ? `Znaleziono: ${entriesTxt(l.length)}` : "Nic nie znaleziono. Zmień słowa albo filtr."}</p>${l.slice(0, find.max).map(e => `<p class="mut fdate">${niceDate(e.date)}</p>${entryCard(e)}`).join("")}${l.length > find.max ? `<button class="btn sec" data-act="findmore">Pokaż więcej</button>` : ""}`;
}
const findHtml = () => `${head("Szukaj wpisów", "", "Zamknij")}<div><input id="s-q" type="search" placeholder="Np. lotos, hotel, grudzień 2026" aria-label="Szukaj wpisów" value="${esc(find.q)}">
  <div class="chips quick" style="margin-top:12px">${[["", "Wszystko"], ["sex", "Seks"], ["solo", "Masturbacja"], ["todo", "Do uzupełnienia"]].map(([v, n]) => `<button class="chip" data-act="findkind" data-v="${v}" aria-pressed="${find.kind === v}">${n}</button>`).join("")}</div>
  <div class="picks"><label><span class="mut">Tylko wpisy, w których jest</span>${filterPick("s-filter", find.filter)}</label><label><span class="mut">Kolejność</span>${pick("s-sort", find.sort, Object.entries(SORTS).map(([k, [n]]) => opt(k, n, k === find.sort)).join(""), "Kolejność")}</label></div><div id="found">${foundHtml()}</div></div>`;
const drawFound = () => { find.max = 30; $("#found").innerHTML = foundHtml(); };

/* ---------- podsumowanie roku ---------- */
let recapYear = null;
function yearGap(l) { const d = [...new Set(sexOnly(l).map(e => e.date))].sort(); let best = null; d.forEach((x, i) => { const n = i ? dayNo(x) - dayNo(d[i - 1]) : 0; if (n > 1 && n >= (best?.[0] || 0)) best = [n, d[i - 1], x]; }); return best; }
function recapHtml() {
  const y = recapYear, of = n => state.entries.filter(e => +e.date.slice(0, 4) === n), l = of(y), es = sexOnly(l), prev = sexOnly(of(y - 1)), years = [...new Set([...state.entries.map(e => +e.date.slice(0, 4)), y])].sort((a, b) => b - a), current = y === +todayIso().slice(0, 4);
  const v = k => METRICS[k][1](l), s = k => show(k, v(k)), first = f => { const t = tally(es.flatMap(FACETS[f][1]))[0]; return t && [facetName(f, t[0]), t[1], t[0]]; };
  const before = new Set(state.entries.filter(e => +e.date.slice(0, 4) < y).flatMap(e => e.pos)), fresh = [...new Set(es.flatMap(e => e.pos))].filter(id => !before.has(id)).length;
  const months = MONTHS.map((n, i) => { const m = l.filter(e => +e.date.slice(5, 7) === i + 1), x = sexOnly(m).length; return [String(i + 1), x, m.length - x, n]; }), hot = [...months].sort((a, b) => b[1] - a[1])[0], pos = first("pos"), gap = yearGap(l), run = v("streak");
  const tops = [["place", "📍", "Ulubione miejsce"], ["part", "🌙", "Najczęstsza pora"], ["wday", "📅", "Najczęstszy dzień"], ["kind", "❤️", "Najczęstszy rodzaj"], ["fore", "💋", "Gra wstępna"], ["init", "✨", "Najczęściej inicjuje"], ["gear", "🎁", "Ulubiony gadżet"]].map(([f, i, t]) => [i, t, first(f)]).filter(x => x[2] && !Object.values(NONE).includes(x[2][0]));
  return `${head("Podsumowanie roku", "", "Zamknij")}<div>${pick("r-year", y, years.map(x => opt(x, x, x === y)).join(""), "Rok")}
  ${l.length ? `<div class="recap"><span>${current ? "Dotychczas w tym roku" : "Twój rok"}</span><b>${y}</b><strong>${es.length}</strong><span>${plural(es.length, "zbliżenie", "zbliżenia", "zbliżeń")}${v("solo") ? ` · masturbacja: ${v("solo")}` : ""}</span>${prev.length && !current ? `<em>${diffText("sex", prev.length, es.length)} w porównaniu z ${y - 1}</em>` : ""}</div>
  <div class="kpi">${[["days", "dni z seksem"], ["time", "łączny czas"], ["avgt", "średni czas"], ["maxt", "najdłużej"], ["rate", "średnia ocena na 10"], ["org", "orgazmy"]].map(([k, t]) => `<div class="card"><strong>${s(k)}</strong><span class="mut">${t}</span></div>`).join("")}</div>
  <h2>Miesiąc po miesiącu</h2>${pairChart("sex", months.map(([a, x, o, n]) => [a, x, o, n]), ["Seks", "Masturbacja"], true)}${hot[1] ? `<p class="recapline">Najgorętszy miesiąc: <b>${hot[3]}</b> (${times(hot[1])})</p>` : ""}
  ${pos ? `<h2>Pozycja roku</h2><div class="card star"><div class="big">${picture(posById(pos[2]))}</div><strong>${esc(pos[0])}</strong><span class="mut">${times(pos[1])}</span></div><div class="kpi"><div class="card"><strong>${v("npos")}</strong><span class="mut">${plural(v("npos"), "różna pozycja", "różne pozycje", "różnych pozycji")}</span></div><div class="card"><strong>${fresh}</strong><span class="mut">po raz pierwszy</span></div></div>` : ""}
  ${tops.length ? `<h2>Najczęściej</h2><div class="card best">${tops.map(([i, t, r]) => `<div class="row"><span><i class="emo" aria-hidden="true">${i}</i>${t}</span><span><b>${esc(r[0])}</b><span class="mut">${times(r[1])}</span></span></div>`).join("")}</div>` : ""}
  ${run ? `<h2>Rekordy roku</h2><div class="kpi"><div class="card"><strong>🔥 ${run}</strong><span class="mut">${run === 1 ? "dzień najdłuższej passy" : "dni z rzędu"}</span></div><div class="card"><strong>⏳ ${gap ? gap[0] : "–"}</strong><span class="mut">${gap ? `dni przerwy, ${range(gap[1], gap[2])}` : "bez dłuższej przerwy"}</span></div></div>` : ""}
  ${es.some(e => e.rating) ? `<h2>Ranking roku</h2>${ranking(es)}` : ""}` : `<p class="mut">W tym roku nie ma jeszcze wpisów.</p>`}</div>`;
}

const extraActs = {
  backuplater: async () => { if (await commit(s => { s.backupLater = todayIso(); })) { render(); toast(`Przypomnę za ${SNOOZE} dni`); } },
  search: v => { Object.assign(find, { q: "", filter: "", sort: "new", kind: v || "", max: 30 }); openSheet({ html: findHtml }); },
  findkind: v => { find.kind = v; find.max = 30; draw(); }, findmore: () => { find.max += 30; $("#found").innerHTML = foundHtml(); },
  recap: () => { recapYear = Math.max(...state.entries.map(e => +e.date.slice(0, 4)), 0) || +todayIso().slice(0, 4); openSheet({ html: recapHtml }); },
};
