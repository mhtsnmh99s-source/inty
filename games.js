/* „Tak czy nie”: ona, potem on przesuwa te same karty, a losuje się tylko ze wspólnych „tak”.
   Karty to same krótkie opisy, bez nazw i obrazków: pierwsze zdania wyzwań, opisy pozycji i sposoby użycia gadżetów z listy w Danych.
   Każdą można zmienić albo usunąć, a własne dopisać w zakładce Dane. */
const YN_SIZE = 30;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const yn = { phase: "start", ids: [], order: [], i: 0, yes: { ona: [], on: [] }, left: [], drawn: [] };
const ynEd = { k: "f", id: null, who: "" };
let ynBusy = false;
const YN_KIND = [["f", "Gra wstępna", "💋", 14], ["s", "Seks", "🔥", 10], ["g", "Gadżety", "🎁", 6]], YN_DOER = [["ona", "Ona"], ["on", "On"], ["", "Razem"]];
const YN_GEAR = [["Już w czasie gry wstępnej", ""], ["W trakcie seksu", ""], ["Moment i tempo wybiera ona", "ona"], ["Moment i tempo wybiera on", "on"], ["Jedno używa, drugie tylko patrzy", ""]];
// Zdania, które działają tylko jako gra na czas albo nie mają sensu bez dalszego ciągu.
const YN_SKIP = /minut|polecenie|lewej ręki|Naprzemiennie|miejsca w domu|^Udajesz|alfabet|jednej piosenki|^Leżycie|leży nieruchomo|^Siadasz na krześle|^Prosisz/, YN_NAMES = /^Jak |\b69\b|jeźdź|jeździ|misjonarsk|huśtawk/i;
const textId = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
let ynBase;
const ynStock = () => ynBase ??= [
  ...["ona", "on"].flatMap(who => dares()[who].filter(d => d.level !== "L").map(d => d.text.match(/^.*?[.!?…](?=\s|$)/)?.[0] || d.text).filter(t => !YN_SKIP.test(t)).map(t => ({ id: `t:${who}:${textId(t)}`, k: /gadżet/i.test(t) ? "g" : "f", who, text: t.replace(/\.$/, "") }))),
  ...BASE_POSITIONS.map(p => ({ id: "o:" + p.id, k: "s", who: "", text: BASE_DESC[p.id] })).filter(x => x.text.length > 17 && !YN_NAMES.test(x.text))];
function ynAll() {
  const gone = new Set(state.ynHide || []), ed = state.ynEdit || {};
  return [...ynStock(), ...state.gadgets.filter(g => !g.off).flatMap(g => YN_GEAR.map(([t, who], i) => ({ id: `z:${g.id}:${i}`, k: "g", who, text: `${g.name}. ${t}` }))), ...(state.ynOwn || [])].filter(x => !gone.has(x.id)).map(x => Object.hasOwn(ed, x.id) ? { ...x, text: ed[x.id] } : x);
}
const cleanYnOwn = l => (Array.isArray(l) ? l : []).filter(x => /^w[\w-]+$/.test(x?.id) && typeof x.text === "string" && x.text.trim()).map(x => ({ id: x.id, k: YN_KIND.some(([k]) => k === x.k) ? x.k : "f", who: ["ona", "on"].includes(x.who) ? x.who : "", text: x.text.trim().slice(0, 200) }));
const cleanYnEdit = o => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k, v]) => /^[toz]:/.test(k) && typeof v === "string" && v.trim()).map(([k, v]) => [k, v.trim().slice(0, 200)]));
const ynCard = id => ynAll().find(x => x.id === id) || { id, k: "f", who: "", text: "Usunięta karta" };
// Najpierw karty, których jeszcze nie było. Każdy rodzaj zaczyna się od nowa, gdy się skończy.
function ynDeal(seen) {
  const all = ynAll(), used = new Set(seen.filter(id => all.some(x => x.id === id))), ids = [];
  const take = (pool, n) => {
    pool = pool.filter(id => !ids.includes(id)); let got = mix(pool.filter(id => !used.has(id))).slice(0, n);
    if (got.length < n) { pool.forEach(id => used.delete(id)); got = [...got, ...mix(pool.filter(id => !got.includes(id))).slice(0, n - got.length)]; }
    got.forEach(id => used.add(id)); ids.push(...got);
  };
  for (const [k, , , n] of YN_KIND) take(all.filter(x => x.k === k).map(x => x.id), n);
  if (ids.length < YN_SIZE) take(all.map(x => x.id), YN_SIZE - ids.length);
  return { ids, seen: [...used] };
}
const ynWho = () => yn.phase === "on" ? "on" : "ona";
const ynFace = c => { const [, name, ico] = YN_KIND.find(([k]) => k === c.k); return `<span>${name}${c.who ? ` · robi ${c.who}` : ""}</span><b aria-hidden="true">${ico}</b><h2>${esc(c.text)}</h2>`; };
function ynHtml() {
  const { phase } = yn, n = yn.yes.ona.filter(id => yn.yes.on.includes(id)).length, top = head("Tak czy nie", "", "Zamknij");
  if (phase === "start") return `${top}<div><div class="recap dare"><b>💘</b><p>${YN_SIZE} kart. Każde ocenia osobno.</p></div><ol class="rules"><li>Zaczyna ona: w prawo „tak”, w lewo „nie”.</li><li>Potem on ocenia te same karty i nie widzi jej odpowiedzi.</li><li>Losujecie tylko z tego, na co oboje macie ochotę.</li></ol><div class="stack"><button class="btn" data-act="ynstart">Zaczynamy</button></div></div>`;
  if (phase === "pass") return `${top}<div><div class="recap dare"><b>🤫</b><p>Ona już wybrała. Teraz telefon dostaje on.</p><span>Te same karty, inna kolejność</span></div><div class="stack"><button class="btn" data-act="ynhis">On zaczyna</button></div></div>`;
  if (phase === "done") {
    const last = yn.drawn.at(-1), c = last && ynCard(last), old = yn.drawn.slice(0, -1).reverse(), more = yn.left.length;
    return `${top}<div><div class="recap dare" aria-live="polite">${c ? ynFace(c) : n ? `<b>🔥</b><p>Wspólne „tak”: ${n}</p><span>Zobaczcie, co wypadnie</span>` : `<b>😅</b><p>Tym razem nic wspólnego</p><span>Spróbujcie z nowymi kartami</span>`}</div>
    <div class="stack">${more ? `<button class="btn" data-act="yndraw">🎲 ${c ? `Losuj jeszcze raz (zostało ${more})` : "Losuj"}</button>` : n ? `<p class="mut" style="text-align:center;margin:0">To już wszystkie Wasze wspólne „tak”.</p>` : ""}<button class="btn ${more ? "sec" : ""}" data-act="ynnew">Nowa gra z innymi kartami</button></div>
    ${old.length ? `<h2>Już wylosowane</h2><div class="opts gone">${old.map(id => `<div class="optrow fixed">${esc(ynCard(id).text)}</div>`).join("")}</div>` : ""}</div>`;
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

const ynEditHtml = () => { const l = ynAll().filter(x => x.k === ynEd.k), own = l.filter(x => x.id[0] === "w"), rest = l.filter(x => x.id[0] !== "w"), list = a => `<div class="opts asks">${a.map(x => row("ynitem", x.id, "", x.text + (x.who ? ` (robi ${x.who})` : ""), "yndel")).join("")}</div>`; return `${head("Karty: tak czy nie", "", "Gotowe")}<div>${scenSeg("ynkind", ynEd.k, YN_KIND)}<p class="mut">Dotknij karty, aby ją zmienić. Kosz usuwa.${ynEd.k === "g" ? " Karty z nazwami powstają z Waszej listy gadżetów." : ""}</p><div class="stack"><button class="btn" data-act="ynitem" data-v="">Dodaj własną kartę</button></div>${own.length ? `<h2>Własne (${own.length})</h2>${list(own)}` : ""}${rest.length ? `<h2>Gotowe (${rest.length})</h2>${list(rest)}` : ""}${(state.ynHide || []).length || Object.keys(state.ynEdit || {}).length ? `<div class="stack"><button class="btn txt" data-act="ynreset">Przywróć gotowe karty</button></div>` : ""}</div>`; };
const ynItemHtml = () => { const x = ynEd.id && ynCard(ynEd.id); return `${head(x ? "Karta" : "Nowa karta")}<div>${x && x.id[0] !== "w" ? "" : `<h2>Kto to robi</h2>${scenSeg("yndoer", ynEd.who, YN_DOER)}`}<h2>Opis</h2><textarea id="yn-text" maxlength="200" aria-label="Opis" placeholder="Krótko: co robicie">${esc(x?.text || "")}</textarea><div class="stack"><button class="btn" data-act="ynsave">Zapisz</button></div></div>`; };
const gameActs = {
  ynedit: () => openSheet({ html: ynEditHtml }), ynkind: v => { ynEd.k = v; draw(); sheets.at(-1).el.scrollTop = 0; },
  ynitem: v => { ynEd.id = v || null; ynEd.who = v ? ynCard(v).who : "ona"; openSheet({ html: ynItemHtml }); },
  yndoer: v => { ynEd.who = v; sheets.at(-1).el.querySelectorAll("[data-act=yndoer]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); },
  ynsave: async () => {
    const text = $("#yn-text").value.replace(/\s+/g, " ").trim(), { id, k, who } = ynEd; if (!text) return toast("Wpisz opis.");
    if (await commit(s => { const l = s.ynOwn || []; if (!id) s.ynOwn = [...l, { id: "w" + crypto.randomUUID(), k, who, text }]; else if (id[0] === "w") s.ynOwn = l.map(x => x.id === id ? { ...x, who, text } : x); else s.ynEdit = { ...s.ynEdit, [id]: text }; })) { closeSheet(); toast("Zapisano"); }
  },
  yndel: async v => { if (await ask(`Usunąć „${ynCard(v).text}”?`, "Usuń") && await commit(s => { if (v[0] === "w") s.ynOwn = s.ynOwn.filter(x => x.id !== v); else { s.ynHide = [...(s.ynHide || []), v]; if (s.ynEdit) delete s.ynEdit[v]; } })) draw(); },
  ynreset: async () => { if (await ask("Przywrócić gotowe karty? Twoje zmiany w nich znikną, a własne karty zostaną.", "Przywróć") && await commit(s => { s.ynHide = []; s.ynEdit = {}; })) draw(); },
  yn: () => { if (yn.phase === "done" && !yn.left.length) yn.phase = "start"; openSheet({ yn: true, html: ynHtml }); },
  ynstart: async () => { const d = ynDeal(state.yn || []); if (!await commit(s => { s.yn = d.seen; })) return; Object.assign(yn, { phase: "ona", ids: d.ids, order: mix(d.ids), i: 0, yes: { ona: [], on: [] }, left: [], drawn: [] }); draw(); sheets.at(-1).el.scrollTop = 0; },
  ynhis: () => { Object.assign(yn, { phase: "on", order: mix(yn.ids), i: 0 }); draw(); },
  ynvote: v => ynVote(v === "yes"),
  ynback: () => { if (ynBusy || !yn.i) return; yn.i--; const w = ynWho(); yn.yes[w] = yn.yes[w].filter(id => id !== yn.order[yn.i]); draw(); },
  yndraw: () => { yn.drawn.push(yn.left.pop()); draw(); sheets.at(-1).el.scrollTop = 0; },
  ynnew: async () => { if (yn.left.length && !await ask(`Zostało niewylosowanych: ${yn.left.length}. Zacząć nową grę?`, "Nowa gra")) return; return gameActs.ynstart(); },
};
