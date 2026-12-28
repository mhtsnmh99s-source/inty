/* „Tak czy nie”: ona, potem on przesuwa te same karty, a losuje się tylko ze wspólnych „tak”.
   Karty powstają z tego, co jest w aplikacji: pozycje, scenariusze, miejsca, gra wstępna i gadżety, razem z własnymi. */
const YN_SIZE = 30;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const yn = { phase: "start", ids: [], order: [], i: 0, yes: { ona: [], on: [] }, left: [], drawn: [], first: "ona" };
let ynBusy = false;
// BDSM hard tylko po wybraniu tego klimatu, więc tutaj go nie ma.
const ynAll = () => [...allPos().map(p => "p:" + p.id), ...SCENARIOS.filter(s => s.mood !== "hard" && !state.sc.hide.includes(s.id)).map(s => "s:" + s.id), ...state.lists.place.map(x => "m:" + x), ...state.lists.fore.filter(x => x !== NONE.fore).map(x => "f:" + x), ...state.gadgets.filter(g => !g.off).map(g => "g:" + g.id)];
function ynCard(id) {
  const v = id.slice(2);
  if (id[0] === "p") { const p = posById(v); return { kind: "Pozycja", name: p.name, text: p.desc, pic: picture(p), pos: p }; }
  if (id[0] === "s") { const s = SCENARIOS.find(x => x.id === v), m = MOODS[s.mood]; return { kind: `Scenariusz · ${m.name}`, icon: m.icon, name: s.title, text: tell(s.start, yn.first), scen: v }; }
  if (id[0] === "g") { const g = state.gadgets.find(x => x.id === v); return { kind: "Gadżet", icon: "🎁", name: g?.name || "Usunięty gadżet", pic: g && images[g.id] ? picture(g) : "" }; }
  return id[0] === "m" ? { kind: "Miejsce", icon: "📍", name: v } : { kind: "Gra wstępna", icon: "💋", name: v };
}
// Najpierw karty, których jeszcze nie było. Gdy się skończą, talia zaczyna się od nowa.
function ynDeal(seen) {
  const all = ynAll(), fresh = mix(all.filter(id => !seen.includes(id))), ids = fresh.slice(0, YN_SIZE);
  if (ids.length === YN_SIZE) return { ids, seen: [...seen, ...ids] };
  ids.push(...mix(all.filter(id => !ids.includes(id))).slice(0, YN_SIZE - ids.length)); return { ids, seen: [...ids] };
}
const ynWho = () => yn.phase === "on" ? "on" : "ona";
const ynFace = c => `<span>${esc(c.kind)}</span>${c.pic ? `<div class="ynpic">${c.pic}</div>` : `<b aria-hidden="true">${c.icon}</b>`}<h2>${esc(c.name)}</h2>${c.text ? `<p>${esc(c.text)}</p>` : ""}`;
function ynHtml() {
  const { phase } = yn, n = yn.yes.ona.filter(id => yn.yes.on.includes(id)).length, top = head("Tak czy nie", "", "Zamknij");
  if (phase === "start") return `${top}<div><div class="recap dare"><b>💘</b><p>${YN_SIZE} kart. Każde ocenia osobno.</p></div><ol class="rules"><li>Zaczyna ona: w prawo „tak”, w lewo „nie”.</li><li>Potem on ocenia te same karty i nie widzi jej odpowiedzi.</li><li>Losujecie tylko z tego, na co oboje macie ochotę.</li></ol><div class="stack"><button class="btn" data-act="ynstart">Zaczynamy</button></div></div>`;
  if (phase === "pass") return `${top}<div><div class="recap dare"><b>🤫</b><p>Ona już wybrała. Teraz telefon dostaje on.</p><span>Te same karty, inna kolejność</span></div><div class="stack"><button class="btn" data-act="ynhis">On zaczyna</button></div></div>`;
  if (phase === "done") {
    const last = yn.drawn.at(-1), c = last && ynCard(last), old = yn.drawn.slice(0, -1).reverse(), more = yn.left.length;
    return `${top}<div><div class="recap dare" aria-live="polite">${c ? ynFace(c) : n ? `<b>🔥</b><p>Wspólne „tak”: ${n}</p><span>Zobaczcie, co wypadnie</span>` : `<b>😅</b><p>Tym razem nic wspólnego</p><span>Spróbujcie z nowymi kartami</span>`}</div>${c?.pos ? howFold(c.pos) : ""}
    <div class="stack">${more ? `<button class="btn" data-act="yndraw">🎲 ${c ? `Losuj jeszcze raz (zostało ${more})` : "Losuj"}</button>` : n ? `<p class="mut" style="text-align:center;margin:0">To już wszystkie Wasze wspólne „tak”.</p>` : ""}${c?.scen ? `<button class="btn sec" data-act="ynscen" data-v="${c.scen}">Otwórz scenariusz</button>` : ""}<button class="btn ${more ? "sec" : ""}" data-act="ynnew">Nowa gra z innymi kartami</button></div>
    ${old.length ? `<h2>Już wylosowane</h2><div class="opts gone">${old.map(id => `<div class="optrow fixed">${esc(ynCard(id).name)}</div>`).join("")}</div>` : ""}</div>`;
  }
  return `${head(phase === "ona" ? "Wybiera ona" : "Wybiera on", `<span class="mut">${yn.i + 1} / ${yn.order.length}</span>`, "Zamknij")}<div data-noswipe><div class="bar"><i style="width:${yn.i / yn.order.length * 100}%"></i></div>
  <div class="deck">${yn.order[yn.i + 1] ? `<div class="yncard under" aria-hidden="true"></div>` : ""}<div class="yncard" id="yncard" aria-live="polite"><em class="yes" aria-hidden="true">TAK</em><em class="no" aria-hidden="true">NIE</em>${ynFace(ynCard(yn.order[yn.i]))}</div></div>
  <div class="ynbtns"><button data-act="ynvote" data-v="no" aria-label="Nie">✕</button><button class="back" data-act="ynback" aria-label="Cofnij ostatnią odpowiedź" ${yn.i ? "" : "disabled"}>↺</button><button class="yes" data-act="ynvote" data-v="yes" aria-label="Tak">♥</button></div>
  <p class="mut" style="text-align:center">W prawo: tak. W lewo: nie.</p></div>`;
}
function ynVote(yes) {
  if (ynBusy || !["ona", "on"].includes(yn.phase)) return; ynBusy = true;
  const el = $("#yncard"), quick = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (el) { el.className = "yncard fly " + (yes ? "is-yes" : "is-no"); el.style.transform = `translateX(${yes ? 130 : -130}%) rotate(${yes ? 18 : -18}deg)`; }
  setTimeout(() => {
    ynBusy = false; const who = ynWho(), id = yn.order[yn.i]; if (yes) yn.yes[who].push(id); yn.i++;
    if (yn.i >= yn.order.length) { if (who === "ona") yn.phase = "pass"; else { yn.phase = "done"; yn.left = mix(yn.yes.ona.filter(x => yn.yes.on.includes(x))); yn.drawn = []; } }
    if (sheets.at(-1)?.yn) draw();
  }, quick ? 0 : 200);
}
let ynDrag = null;
document.addEventListener("pointerdown", e => { const el = e.target.closest?.("#yncard"); if (el && !ynBusy && !ynDrag) { ynDrag = { el, id: e.pointerId, x: e.clientX, at: e.timeStamp, dx: 0 }; el.setPointerCapture?.(e.pointerId); } });
document.addEventListener("pointermove", e => { if (ynDrag?.id !== e.pointerId) return; const { el } = ynDrag, dx = ynDrag.dx = e.clientX - ynDrag.x; el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; el.classList.toggle("is-yes", dx > 40); el.classList.toggle("is-no", dx < -40); });
const ynDrop = (e, cancel) => { if (ynDrag?.id !== e.pointerId) return; const { el, dx, at } = ynDrag; ynDrag = null; if (!cancel && (Math.abs(dx) > 90 || (Math.abs(dx) > 40 && Math.abs(dx) / Math.max(1, e.timeStamp - at) > .5))) ynVote(dx > 0); else { el.classList.remove("is-yes", "is-no"); el.style.transform = ""; } };
document.addEventListener("pointerup", e => ynDrop(e, false)); document.addEventListener("pointercancel", e => ynDrop(e, true));

const gameActs = {
  yn: () => { if (yn.phase === "done" && !yn.left.length) yn.phase = "start"; openSheet({ yn: true, html: ynHtml }); },
  ynstart: async () => { const d = ynDeal(state.yn || []); if (!await commit(s => { s.yn = d.seen; })) return; Object.assign(yn, { phase: "ona", ids: d.ids, order: mix(d.ids), i: 0, yes: { ona: [], on: [] }, left: [], drawn: [], first: oneOf(["on", "ona"]) }); draw(); sheets.at(-1).el.scrollTop = 0; },
  ynhis: () => { Object.assign(yn, { phase: "on", order: mix(yn.ids), i: 0 }); draw(); },
  ynvote: v => ynVote(v === "yes"),
  ynback: () => { if (ynBusy || !yn.i) return; yn.i--; const w = ynWho(); yn.yes[w] = yn.yes[w].filter(id => id !== yn.order[yn.i]); draw(); },
  yndraw: () => { yn.drawn.push(yn.left.pop()); draw(); sheets.at(-1).el.scrollTop = 0; },
  ynscen: v => { makeScenario(v); showScen(); },
  ynnew: async () => { if (yn.left.length && !await ask(`Zostało niewylosowanych: ${yn.left.length}. Zacząć nową grę?`, "Nowa gra")) return; return gameActs.ynstart(); },
};
