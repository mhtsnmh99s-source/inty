/* „Kto wytrzyma”: stoper i losowane zadania: 2 łatwe, 3 średnie, potem trudne aż do końca. Zadania można zmienić w zakładce Dane. */
const HOLD_LV = [["L", "Łatwe", 2], ["S", "Średnie", 3], ["T", "Trudne", Infinity]];
const HOLD_BASE = [["L", "Przytulanie, bardzo blisko|Czułe słówka szeptem do ucha|Pocałunki, powoli i bez pośpiechu|Pocałunki w szyję i kark|Masaż pleców i ramion"], ["S", "Masaż ud|Pieszczoty przez ubranie|Ubranie znika, rzecz po rzeczy|Pieszczoty całego ciała|Pieszczoty dłonią, bardzo wolno|Dotyk i krótkie przerwy na zmianę"], ["T", "Pieszczoty dłonią, szybciej|Pieszczoty dłonią i pocałunki naraz|Zabawa gadżetem|Zabawa gadżetem, zmieniając tempo|Seks oralny, powoli|Seks oralny bez przerw"]].flatMap(([l, x]) => x.split("|").map(t => ({ t, l })));
const HOLD_WHO = [["ona", "Dla niej"], ["on", "Dla niego"]], HOLD_EVERY = [["30", "30 s"], ["60", "1 min"], ["120", "2 min"], ["300", "5 min"], ["own", "Własny"]], HOLD_SEC = [5, 3600];
// Starsza wersja miała listę samych tekstów. Własne zadanie dostaje poziom zadania, po którym stało, więc dopisane na końcu są trudne.
const fixHold = list => { let last = "L"; return (Array.isArray(list) ? list : []).map(x => { const t = typeof x === "string" ? x : x?.t; if (typeof t !== "string" || !t.trim()) return null; const l = typeof x === "string" ? HOLD_BASE.find(b => b.t === t)?.l || last : HOLD_LV.some(([k]) => k === x.l) ? x.l : "L"; last = l; return { t: t.trim().slice(0, 160), l }; }).filter(Boolean); };
const holdList = w => { const l = fixHold(state.hold?.[w]); return l.length ? l : HOLD_BASE; }, holdBest = w => state.hold?.best?.[w] || 0;
const holdSecs = v => Number.isFinite(+v) && +v >= HOLD_SEC[0] && +v <= HOLD_SEC[1] ? Math.round(+v) : 0;
const cleanHold = h => { const o = {}, best = {}; for (const [w] of HOLD_WHO) { const l = fixHold(h?.[w]); if (l.length) o[w] = l; if (h?.best?.[w] > 0) best[w] = Math.round(+h.best[w]); } if (Object.keys(best).length) o.best = best; if (holdSecs(h?.sec)) o.sec = holdSecs(h.sec); return o; };
const hold = { who: "ona", every: 60, own: false, on: false, at: 0, stepAt: 0, n: 0, now: null, plan: [], deck: [], tail: [], tick: null, last: 0, record: false, screen: null, edit: "ona", item: null, lvl: "L" };
const lvName = l => HOLD_LV.find(([k]) => k === l)[1].toLowerCase();
// Po łatwych i średnich zadania losują się już tylko z trudnych, w kółko, ale nigdy dwa razy to samo pod rząd.
function holdDeal() {
  const by = k => holdList(hold.who).filter(x => x.l === k), full = HOLD_LV.map(([k]) => by(k)).filter(l => l.length);
  hold.tail = full.at(-1); hold.plan = HOLD_LV.slice(0, 2).flatMap(([k, , n]) => k === hold.tail[0].l ? [] : mix(by(k)).slice(0, n)); hold.deck = []; hold.n = 0; hold.now = null; holdPull();
}
function holdPull() {
  let x = hold.plan.shift();
  if (!x) { if (!hold.deck.length) { hold.deck = mix(hold.tail); if (hold.deck.length > 1 && hold.deck.at(-1) === hold.now) hold.deck.reverse(); } x = hold.deck.pop(); }
  hold.now = x; hold.n++;
}
const holdFinal = () => !hold.plan.length && hold.tail.length === 1 && hold.now === hold.tail[0];
// Bez tego iPhone wygasza ekran w trakcie gry. Starsze systemy tego nie mają, ale czas i tak liczy się dalej.
const keepAwake = async () => { try { const s = await navigator.wakeLock?.request("screen"); if (hold.on) hold.screen = s; else s?.release(); } catch { /* ekran może zgasnąć */ } };
const holdStop = () => { clearInterval(hold.tick); hold.tick = null; hold.on = false; hold.screen?.release?.().catch?.(() => {}); hold.screen = null; };
document.addEventListener("visibilitychange", () => { if (hold.on && !document.hidden) { keepAwake(); holdShow(); } });
function holdHtml() {
  const l = holdList(hold.who), she = hold.who === "ona", m = Math.floor(hold.every / 60);
  if (hold.on) return `${head("Kto wytrzyma", `<span class="mut">${hold.n} · ${lvName(hold.now.l)}</span>`, "Przerwij")}<div><div class="holdclock" id="hold-clock" role="timer">${mmss(Math.floor((Date.now() - hold.at) / 1000))}</div><div class="recap dare" aria-live="polite"><span>${she ? "On robi to dla niej" : "Ona robi to dla niego"}</span><p>${esc(hold.now.t)}</p><div class="bar"><i id="hold-bar"></i></div></div><p class="mut" id="hold-next" style="text-align:center"></p>
  <div class="stack"><button class="btn" data-act="holdend">${she ? "Nie wytrzymała" : "Nie wytrzymał"}!</button>${!holdFinal() ? `<button class="btn sec" data-act="holdnext">Następne zadanie ›</button>` : ""}</div></div>`;
  return `${head("Kto wytrzyma", "", "Zamknij")}<div>${scenSeg("holdwho", hold.who, HOLD_WHO)}
  <div class="recap dare">${hold.last ? `<span>${hold.record ? "🏆 Nowy rekord" : "Wynik"}</span><p class="bigtime">${mmss(hold.last)}</p><span>Zadanie ${hold.n}, poziom: ${lvName(hold.now.l)}</span>` : `<b>⏱️</b><p>${she ? "Jak długo ona wytrzyma?" : "Jak długo on wytrzyma?"}</p><span>${she ? "On robi to, co pokazuje ekran" : "Ona robi to, co pokazuje ekran"}</span>`}</div>
  ${HOLD_WHO.some(([w]) => holdBest(w)) ? `<div class="kpi">${HOLD_WHO.map(([w]) => `<div class="card"><strong>${holdBest(w) ? mmss(holdBest(w)) : "–"}</strong><span class="mut">rekord ${w === "ona" ? "jej" : "jego"}</span></div>`).join("")}</div>` : ""}
  <h2>Nowe zadanie co</h2>${scenSeg("holdevery", hold.own ? "own" : String(hold.every), HOLD_EVERY)}
  ${hold.own ? `<div class="card owntime"><label><input id="hold-min" type="number" inputmode="numeric" min="0" max="60" value="${m}"> min</label><label><input id="hold-sec" type="number" inputmode="numeric" min="0" max="59" value="${hold.every % 60}"> s</label></div>` : ""}
  <div class="stack"><button class="btn" data-act="holdstart">${hold.last ? "Jeszcze raz" : "Start"}</button></div><p class="mut">Losują się 2 łatwe, 3 średnie, a potem trudne aż do końca. Każde można pominąć. Własne dodasz w zakładce Dane.</p></div>`;
}
function holdShow() {
  const now = Date.now(), ms = hold.every * 1000; let moved = false;
  while (!holdFinal() && now - hold.stepAt >= ms) { holdPull(); hold.stepAt += ms; moved = true; }
  if (moved && sheets.at(-1)?.hold) draw();
  const c = $("#hold-clock"); if (!c) return; c.textContent = mmss(Math.floor((now - hold.at) / 1000));
  const end = holdFinal();
  $("#hold-bar").style.width = end ? "100%" : `${Math.min(100, (now - hold.stepAt) / ms * 100)}%`; $("#hold-next").textContent = end ? "Ostatnie zadanie: tak już do końca" : `Następne za ${Math.ceil((ms - (now - hold.stepAt)) / 1000)} s`;
}
const HOLD_BIN = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5"/></svg>`;
const holdEditHtml = () => { const w = hold.edit, l = holdList(w); return `${head("Kto wytrzyma", "", "Gotowe")}<div>${scenSeg("holdlist", w, HOLD_WHO)}<p class="mut">${w === "ona" ? "To on robi dla niej." : "To ona robi dla niego."} Dotknij zadania, aby je zmienić albo przenieść na inny poziom. Kosz usuwa.</p>
  ${HOLD_LV.map(([k, name, n]) => { const rows = l.map((x, i) => [x, i]).filter(([x]) => x.l === k); return `<h2>${name} (${rows.length})</h2><p class="mut">${n === Infinity ? "Losują się aż do końca gry." : `W grze losują się ${n}.`}</p><div class="opts holds">${rows.map(([x, i]) => `<div class="optrow"><button data-act="holditem" data-v="${i}">${esc(x.t)}</button><button class="bin" data-act="holddel" data-v="${i}" aria-label="Usuń: ${esc(x.t)}" ${l.length > 1 ? "" : "disabled"}>${HOLD_BIN}</button></div>`).join("")}<button class="add" data-act="holditem" data-v="${k}">+ Dodaj ${name.toLowerCase()}</button></div>`; }).join("")}
  ${state.hold?.[w] ? `<div class="stack"><button class="btn txt" data-act="holdreset">Przywróć listę początkową</button></div>` : ""}</div>`; };
const holdItemHtml = () => { const i = hold.item; return `${head(i === null ? "Nowe zadanie" : "Zadanie")}<div><h2>Poziom</h2>${scenSeg("holdlevel", hold.lvl, HOLD_LV)}<h2>${hold.edit === "ona" ? "Co on robi dla niej" : "Co ona robi dla niego"}</h2><textarea id="hold-text" maxlength="160" aria-label="Treść zadania">${i === null ? "" : esc(holdList(hold.edit)[i].t)}</textarea><div class="stack"><button class="btn" data-act="holdsave">Zapisz</button></div></div>`; };
const saveHold = f => commit(s => { const l = [...holdList(hold.edit)]; f(l); s.hold = { ...s.hold, [hold.edit]: l }; });
// Wpisywany czas zapamiętuje się od razu, więc cofnięcie okna nie pyta o niezapisane zmiany.
document.addEventListener("input", e => { if (!e.target.matches?.("#hold-min,#hold-sec")) return; e.target.defaultValue = e.target.value; hold.every = (Math.floor(+$("#hold-min").value) || 0) * 60 + (Math.floor(+$("#hold-sec").value) || 0); });
const holdActs = {
  hold: () => { hold.last = 0; hold.every = holdSecs(state.hold?.sec) || 60; hold.own = !HOLD_EVERY.some(([v]) => v === String(hold.every)); openSheet({ hold: true, html: holdHtml, guard: () => hold.on && "Przerwać grę bez zapisywania wyniku?", onclose: holdStop }); },
  holdwho: v => { hold.who = v; hold.last = 0; draw(); }, holdevery: v => { hold.own = v === "own"; if (!hold.own) hold.every = +v; draw(); },
  holdstart: async () => {
    if (!holdSecs(hold.every)) return toast("Wpisz czas od 5 sekund do 60 minut.");
    if (state.hold?.sec !== hold.every && !await commit(s => { s.hold = { ...s.hold, sec: hold.every }; })) return;
    if (hold.on || !sheets.at(-1)?.hold) return; holdDeal(); hold.on = true; hold.at = hold.stepAt = Date.now(); hold.last = 0; keepAwake(); draw(); sheets.at(-1).el.scrollTop = 0; clearInterval(hold.tick); hold.tick = setInterval(holdShow, 250); holdShow(); },
  holdnext: () => { holdPull(); hold.stepAt = Date.now(); draw(); holdShow(); },
  holdend: async () => { const t = Math.max(1, Math.floor((Date.now() - hold.at) / 1000)), w = hold.who; holdStop(); hold.last = t; hold.record = t > holdBest(w); if (hold.record) await commit(s => { s.hold = { ...s.hold, best: { ...s.hold?.best, [w]: t } }; }); draw(); },
  holdedit: () => openSheet({ html: holdEditHtml }), holdlist: v => { hold.edit = v; draw(); },
  holditem: v => { const add = HOLD_LV.some(([k]) => k === v); hold.item = add ? null : +v; hold.lvl = add ? v : holdList(hold.edit)[+v].l; openSheet({ html: holdItemHtml }); },
  holdlevel: v => { hold.lvl = v; sheets.at(-1).el.querySelectorAll("[data-act=holdlevel]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); },
  holdsave: async () => { const t = $("#hold-text").value.replace(/\s+/g, " ").trim(), i = hold.item; if (!t) return toast("Wpisz treść zadania."); if (await saveHold(l => { const x = { t, l: hold.lvl }; if (i === null) l.push(x); else l[i] = x; })) { closeSheet(); toast("Zapisano"); } },
  holddel: async v => { if (await ask(`Usunąć „${holdList(hold.edit)[+v].t}”?`, "Usuń") && await saveHold(l => { l.splice(+v, 1); })) draw(); },
  holdreset: async () => { if (await ask("Przywrócić listę początkową? Własne zadania z tej listy znikną.", "Przywróć") && await commit(s => { s.hold = { ...s.hold }; delete s.hold[hold.edit]; })) draw(); },
};
