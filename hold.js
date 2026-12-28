/* „Kto wytrzyma”: stoper i zadania od łagodnych do odważniejszych. Listę dla niej i dla niego można zmienić w zakładce Dane. */
const HOLD_BASE = ["Przytulanie, bardzo blisko", "Czułe słówka szeptem do ucha", "Pocałunki, powoli i bez pośpiechu", "Pocałunki w szyję i kark", "Masaż pleców i ramion", "Masaż ud", "Pieszczoty przez ubranie", "Ubranie znika, rzecz po rzeczy", "Pieszczoty całego ciała", "Pieszczoty dłonią, bardzo wolno", "Przerwa: dziesięć sekund bez dotyku", "Pieszczoty dłonią, szybciej", "Zabawa gadżetem", "Seks oralny, powoli", "Seks oralny bez przerw"];
const HOLD_WHO = [["ona", "Dla niej"], ["on", "Dla niego"]], HOLD_EVERY = [["30", "30 s"], ["60", "1 min"], ["120", "2 min"]];
const holdList = w => state.hold?.[w]?.length ? state.hold[w] : HOLD_BASE, holdBest = w => state.hold?.best?.[w] || 0;
const cleanHold = h => { const o = {}, best = {}; for (const [w] of HOLD_WHO) { const l = (Array.isArray(h?.[w]) ? h[w] : []).filter(x => typeof x === "string" && x.trim()).map(x => x.trim().slice(0, 160)); if (l.length) o[w] = l; if (h?.best?.[w] > 0) best[w] = Math.round(+h.best[w]); } if (Object.keys(best).length) o.best = best; return o; };
const hold = { who: "ona", every: 60, on: false, at: 0, stepAt: 0, i: 0, tick: null, last: 0, record: false, screen: null, edit: "ona", item: null };
// Bez tego iPhone wygasza ekran w trakcie gry. Starsze systemy tego nie mają, ale czas i tak liczy się dalej.
const keepAwake = async () => { try { const s = await navigator.wakeLock?.request("screen"); if (hold.on) hold.screen = s; else s?.release(); } catch { /* ekran może zgasnąć */ } };
const holdStop = () => { clearInterval(hold.tick); hold.tick = null; hold.on = false; hold.screen?.release?.().catch?.(() => {}); hold.screen = null; };
document.addEventListener("visibilitychange", () => { if (hold.on && !document.hidden) { keepAwake(); holdShow(); } });
function holdHtml() {
  const l = holdList(hold.who), she = hold.who === "ona";
  if (hold.on) return `${head("Kto wytrzyma", `<span class="mut">${hold.i + 1} / ${l.length}</span>`, "Przerwij")}<div><div class="holdclock" id="hold-clock" role="timer">${mmss(Math.floor((Date.now() - hold.at) / 1000))}</div><div class="recap dare" aria-live="polite"><span>${she ? "On robi to dla niej" : "Ona robi to dla niego"}</span><p>${esc(l[hold.i])}</p><div class="bar"><i id="hold-bar"></i></div></div><p class="mut" id="hold-next" style="text-align:center"></p>
  <div class="stack"><button class="btn" data-act="holdend">${she ? "Nie wytrzymała" : "Nie wytrzymał"}!</button>${hold.i < l.length - 1 ? `<button class="btn sec" data-act="holdnext">Następne zadanie ›</button>` : ""}</div></div>`;
  return `${head("Kto wytrzyma", "", "Zamknij")}<div>${scenSeg("holdwho", hold.who, HOLD_WHO)}
  <div class="recap dare">${hold.last ? `<span>${hold.record ? "🏆 Nowy rekord" : "Wynik"}</span><p class="bigtime">${mmss(hold.last)}</p><span>Zadanie ${hold.i + 1} z ${l.length}</span>` : `<b>⏱️</b><p>${she ? "Jak długo ona wytrzyma?" : "Jak długo on wytrzyma?"}</p><span>${she ? "On robi to, co pokazuje ekran" : "Ona robi to, co pokazuje ekran"}</span>`}</div>
  ${HOLD_WHO.some(([w]) => holdBest(w)) ? `<div class="kpi">${HOLD_WHO.map(([w]) => `<div class="card"><strong>${holdBest(w) ? mmss(holdBest(w)) : "–"}</strong><span class="mut">rekord ${w === "ona" ? "jej" : "jego"}</span></div>`).join("")}</div>` : ""}
  <h2>Nowe zadanie co</h2>${scenSeg("holdevery", String(hold.every), HOLD_EVERY)}
  <div class="stack"><button class="btn" data-act="holdstart">${hold.last ? "Jeszcze raz" : "Start"}</button></div><p class="mut">Zadań: ${l.length}. Własne dodasz w zakładce Dane, w „Zadania: kto wytrzyma”. Każde można pominąć.</p></div>`;
}
function holdShow() {
  const l = holdList(hold.who), now = Date.now(), ms = hold.every * 1000; let moved = false;
  while (hold.i < l.length - 1 && now - hold.stepAt >= ms) { hold.i++; hold.stepAt += ms; moved = true; }
  if (moved && sheets.at(-1)?.hold) draw();
  const c = $("#hold-clock"); if (!c) return; c.textContent = mmss(Math.floor((now - hold.at) / 1000));
  const end = hold.i === l.length - 1;
  $("#hold-bar").style.width = end ? "100%" : `${Math.min(100, (now - hold.stepAt) / ms * 100)}%`; $("#hold-next").textContent = end ? "Ostatnie zadanie: tak już do końca" : `Następne za ${Math.ceil((ms - (now - hold.stepAt)) / 1000)} s`;
}
const HOLD_BIN = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5"/></svg>`;
const holdEditHtml = () => { const w = hold.edit, l = holdList(w); return `${head("Kto wytrzyma", "", "Gotowe")}<div>${scenSeg("holdlist", w, HOLD_WHO)}<p class="mut">${w === "ona" ? "To on robi dla niej." : "To ona robi dla niego."} Od łagodnych do niegrzecznych. Dotknij zadania, aby je zmienić. Strzałka przesuwa wyżej, kosz usuwa.</p>
  <div class="stack"><button class="btn" data-act="holditem" data-v="new">Dodaj własne zadanie</button></div>
  <div class="opts holds">${l.map((t, i) => `<div class="optrow"><button data-act="holditem" data-v="${i}"><span class="num">${i + 1}</span><span>${esc(t)}</span></button><button class="bin" data-act="holdup" data-v="${i}" aria-label="Wyżej: ${esc(t)}" ${i ? "" : "disabled"}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button><button class="bin" data-act="holddel" data-v="${i}" aria-label="Usuń: ${esc(t)}" ${l.length > 1 ? "" : "disabled"}>${HOLD_BIN}</button></div>`).join("")}</div>
  ${state.hold?.[w] ? `<div class="stack"><button class="btn txt" data-act="holdreset">Przywróć listę początkową</button></div>` : ""}</div>`; };
const holdItemHtml = () => { const i = hold.item; return `${head(i === null ? "Nowe zadanie" : "Zadanie")}<div><h2>${hold.edit === "ona" ? "Co on robi dla niej" : "Co ona robi dla niego"}</h2><textarea id="hold-text" maxlength="160" aria-label="Treść zadania">${i === null ? "" : esc(holdList(hold.edit)[i])}</textarea><p class="mut">${i === null ? "Trafi na koniec listy. Potem możesz przesunąć je wyżej." : ""}</p><div class="stack"><button class="btn" data-act="holdsave">Zapisz</button></div></div>`; };
const saveHold = f => commit(s => { const l = [...holdList(hold.edit)]; f(l); s.hold = { ...s.hold, [hold.edit]: l }; });
const holdActs = {
  hold: () => { hold.last = 0; openSheet({ hold: true, html: holdHtml, guard: () => hold.on && "Przerwać grę bez zapisywania wyniku?", onclose: holdStop }); },
  holdwho: v => { hold.who = v; hold.last = 0; draw(); }, holdevery: v => { hold.every = +v; draw(); },
  holdstart: () => { hold.on = true; hold.at = hold.stepAt = Date.now(); hold.i = 0; hold.last = 0; keepAwake(); draw(); sheets.at(-1).el.scrollTop = 0; clearInterval(hold.tick); hold.tick = setInterval(holdShow, 250); holdShow(); },
  holdnext: () => { hold.i++; hold.stepAt = Date.now(); draw(); holdShow(); },
  holdend: async () => { const t = Math.max(1, Math.floor((Date.now() - hold.at) / 1000)), w = hold.who; holdStop(); hold.last = t; hold.record = t > holdBest(w); if (hold.record) await commit(s => { s.hold = { ...s.hold, best: { ...s.hold?.best, [w]: t } }; }); draw(); },
  holdedit: () => openSheet({ html: holdEditHtml }), holdlist: v => { hold.edit = v; draw(); },
  holditem: v => { hold.item = v === "new" ? null : +v; openSheet({ html: holdItemHtml }); },
  holdup: async v => { if (await saveHold(l => { const [x] = l.splice(+v, 1); l.splice(+v - 1, 0, x); })) draw(); },
  holdsave: async () => { const t = $("#hold-text").value.replace(/\s+/g, " ").trim(), i = hold.item; if (!t) return toast("Wpisz treść zadania."); if (await saveHold(l => { if (i === null) l.push(t); else l[i] = t; })) { closeSheet(); toast("Zapisano"); } },
  holddel: async v => { if (await ask(`Usunąć „${holdList(hold.edit)[+v]}”?`, "Usuń") && await saveHold(l => { l.splice(+v, 1); })) draw(); },
  holdreset: async () => { if (await ask("Przywrócić listę początkową? Własne zadania z tej listy znikną.", "Przywróć") && await commit(s => { s.hold = { ...s.hold }; delete s.hold[hold.edit]; })) draw(); },
};
