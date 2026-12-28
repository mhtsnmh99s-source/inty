"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const MONTHS = ["styczeń","luty","marzec","kwiecień","maj","czerwiec","lipiec","sierpień","wrzesień","październik","listopad","grudzień"];
const MONTHS_GEN = ["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
const PLACES = ["Sypialnia","Salon","Kuchnia","Łazienka","Prysznic","Wanna","U partnera / partnerki","Hotel","Samochód","Plener","Plaża","Namiot","Jacuzzi / basen","Biuro"];
const EJAC = ["W pochwie","W prezerwatywie","W ustach","W odbycie","Na brzuchu","Na piersiach","Na plecach","Na pośladkach","Na udach","Na twarzy","Na dłoniach","Na pościeli","Bez ejakulacji"];
const PARTS = ["Rano", "Przed południem", "Po południu", "Wieczór", "Noc"];
const partOf = h => h < 5 || h >= 22 ? "Noc" : h < 9 ? "Rano" : h < 12 ? "Przed południem" : h < 18 ? "Po południu" : "Wieczór";
const FORE = ["Pocałunki", "Przytulanie", "Pieszczoty", "Masaż", "Pieszczoty dłonią", "Seks oralny", "Striptiz", "Wspólny prysznic", "Czułe słówka", "Zabawa gadżetem", "Nie było"];
const NONE = { ejac: "Bez ejakulacji", fore: "Nie było" }; // te opcje wykluczają pozostałe w swojej liście
const KINDS = ["Pochwowy", "Analny", "Oralny", "Petting"]; // rodzaj stosunku, można wybrać kilka
const INITS = ["On", "Ona", "Wspólnie"];
const RATINGS = [["😤", "Beznadziejnie"], ["😞", "Bardzo słabo"], ["😕", "Słabo"], ["😐", "Tak sobie"], ["🙂", "W porządku"], ["😊", "Dobrze"], ["😏", "Bardzo dobrze"], ["😍", "Świetnie"], ["🤩", "Rewelacyjnie"], ["🔥", "Boski seks"]]; // oceny 1–10
const DURATIONS = [10, 15, 20, 30, 45, 60, 90];
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';
const SOLO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="5"/><path d="M2.500 22a9.500 8.500 0 0 1 19 0z"/></svg>';
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.500 2 12 2 8a5.200 5.200 0 0 1 10-2 5.200 5.200 0 0 1 10 2c0 4-3 7.500-10 13z"/></svg>';
const pad = n => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const ago = k => { const d = new Date(); d.setDate(d.getDate() - k); return iso(d.getFullYear(), d.getMonth(), d.getDate()); };
const todayIso = () => { const d = new Date(); return iso(d.getFullYear(), d.getMonth(), d.getDate()); };
const niceDate = s => { const [y, m, d] = s.split("-"); return `${+d} ${MONTHS_GEN[m - 1]} ${y}`; };
const times = n => n === 1 ? "1 raz" : `${n} razy`;
const dur = m => { m = Math.round(m); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} godz.${m % 60 ? ` ${m % 60} min` : ""}`; };
const dec = n => n.toFixed(1).replace(".", ",");
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* ---------- wygląd ---------- */
const MODES = [["auto", "Jak w iPhonie"], ["light", "Jasny"], ["dark", "Ciemny"]], COLORS = [["gray", "Szary"], ["red", "Czerwony"], ["pink", "Różowy"]];
const validLook = l => ({ mode: MODES.some(m => m[0] === l?.mode) ? l.mode : "auto", color: COLORS.some(c => c[0] === l?.color) ? l.color : "gray" });
// Kopia w localStorage jest po to, żeby kolory były dobre od pierwszej chwili, także na ekranie PIN.
function applyLook(l) {
  const { mode, color } = validLook(l), d = document.documentElement;
  if (mode !== "auto") d.dataset.theme = mode; else if (!PREVIEW) delete d.dataset.theme;
  d.dataset.color = color;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.removeAttribute("media"); m.content = getComputedStyle(d).getPropertyValue("--bg").trim(); });
  try { localStorage.setItem("inty-look", JSON.stringify({ mode, color })); } catch {}
}
const PREVIEW = document.documentElement.hasAttribute("data-preview");
try { applyLook(JSON.parse(localStorage.getItem("inty-look"))); } catch { applyLook(); }
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => applyLook(state.look));

/* ---------- baza w telefonie (IndexedDB) ---------- */
let db, images = {}, savedDraft = null;
const GADGETS = [["g-bielizna", "Bielizna erotyczna"], ["g-pingwinek", "Pingwinek"], ["g-wibrator", "Wibrator"], ["g-dildo", "Dildo"]];
const merge = (a, b) => [...new Set([...a, ...b])];
const oldLists = s => ({ place: merge(PLACES, s.places || []), ejac: merge(EJAC, s.ejac || []), fore: [...FORE] }); // zapis sprzed edytowalnych list
// Uzupełnia wpisy ze starszych wersji: miejsce było pojedynczym tekstem, gry wstępnej i inicjatora nie było.
const OLD_PIC = /^(place|ejac|fore):/; // zdjęcia miejsc i czynności z wersji, która je miała
const fixEntry = e => Object.assign(e, { place: Array.isArray(e.place) ? e.place : e.place ? [e.place] : [], fore: e.fore ?? [], init: e.init ?? "", kind: e.kind ?? [], gear: e.gear ?? [], part: e.part ?? "" });
const emptyState = () => ({ entries: [], favs: [], custom: [], lists: oldLists({}), edits: {}, hidden: [], look: validLook(), sc: { fav: [], hide: [] }, yn: [], ynOwn: [], ynEdit: {}, ynHide: [], hold: {}, talk: [], talkOwn: [], talkFav: [], gadgets: GADGETS.map(([id, name]) => ({ id, name })) });
let state = emptyState();
const openDb = () => new Promise((ok, no) => {
  const r = indexedDB.open("intymnik", 1);
  r.onupgradeneeded = () => { r.result.createObjectStore("kv"); r.result.createObjectStore("img"); };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
async function dropOldPics() {
  const old = Object.keys(images).filter(k => OLD_PIC.test(k)); if (!old.length && !state.icons) return;
  const { icons, ...next } = state;
  try { await write((kv, im) => { kv.put(next, "state"); old.forEach(k => im.delete(k)); }); state = next; old.forEach(k => delete images[k]); } catch {}
}
const write = fn => !db ? Promise.resolve() : new Promise((ok, no) => {
  const t = db.transaction(["kv", "img"], "readwrite");
  t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error);
  fn(t.objectStore("kv"), t.objectStore("img"));
});
async function load() {
  db = await openDb();
  await new Promise((ok, no) => {
    const t = db.transaction(["kv", "img"]);
    t.objectStore("kv").get("state").onsuccess = e => { if (e.target.result) { state = { ...state, ...e.target.result }; if (!e.target.result.lists) state.lists = oldLists(state); state.lists.fore ??= [...FORE]; state.entries.forEach(fixEntry); state.look = validLook(state.look); } };
    t.objectStore("kv").get("draft").onsuccess = e => { savedDraft = e.target.result || null; };
    t.objectStore("kv").get("lock").onsuccess = e => { lock = e.target.result || null; };
    t.objectStore("img").openCursor().onsuccess = e => { const c = e.target.result; if (c) { images[c.key] = c.value; c.continue(); } };
    t.oncomplete = ok; t.onerror = () => no(t.error);
  });
}
// Zmiana trafia na ekran dopiero po udanym zapisie.
async function commit(change, extra) {
  const next = structuredClone(state); change(next);
  try { await write(kv => { kv.put(next, "state"); extra?.(kv); }); state = next; return true; }
  catch { toast("Nie udało się zapisać. Sprawdź wolne miejsce w telefonie."); return false; }
}
// Szkic wpisu przetrwa zamknięcie aplikacji w trakcie wypełniania.
const keepDraft = () => write(kv => kv.put(draft, "draft")).catch(() => {});
const dropDraft = () => write(kv => kv.delete("draft")).catch(() => {});

/* ---------- blokada PIN ---------- */
// PIN chroni dostęp do ekranu aplikacji. Zapisany jest tylko jego skrót; dane w bazie nie są szyfrowane.
const PIN_LEN = 4, GRACE = 30000;
let lock = null, locked = false, typed = "", pinDone = null, pinRun = 0, hiddenAt = 0;
const hashPin = async (pin, salt) => {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  return [...new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: Uint8Array.from(salt), iterations: 200000 }, key, 256))].join();
};
const saveLock = next => write(kv => next ? kv.put(next, "lock") : kv.delete("lock")).then(() => { lock = next; });
function showPad(title, msg = "") {
  const key = (v, t = v, l = v) => `<button data-act="key" data-v="${v}" aria-label="${l}">${t}</button>`;
  $("#lock").innerHTML = `<h1>${esc(title)}</h1><p id="pin-msg" role="status">${esc(msg)}</p><div class="dots" id="dots"></div><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n => key(n)).join("")}${locked ? `<button class="small" data-act="forgot">Nie pamiętam</button>` : `<button class="small" data-act="pincancel">Anuluj</button>`}${key(0)}${key("del", "⌫", "Usuń cyfrę")}</div>${locked && lock?.bio ? `<button class="btn sec face" data-act="bio">Odblokuj Face ID</button>` : ""}`;
  $("#lock").hidden = false; typed = ""; drawDots();
  ["#view", "#tabs", "#sheets"].forEach(x => { $(x).inert = true; });
}
const hidePad = () => { $("#lock").hidden = true; $("#lock").innerHTML = ""; ["#view", "#tabs", "#sheets"].forEach(x => { $(x).inert = false; }); };
const drawDots = () => { $("#dots").innerHTML = Array.from({ length: PIN_LEN }, (_, i) => `<i class="${i < typed.length ? "on" : ""}"></i>`).join(""); };
const readPin = (title, msg) => new Promise(ok => { showPad(title, msg); pinDone = ok; });
function endPin(v) { const f = pinDone; pinDone = null; f?.(v); }
function pressKey(v) {
  if (!pinDone) return;
  typed = v === "del" ? typed.slice(0, -1) : (typed + v).slice(0, PIN_LEN); drawDots();
  if (typed.length === PIN_LEN) endPin(typed);
}
// Zwraca true po poprawnym PIN-ie. Po 5 błędach kolejne próby są coraz bardziej opóźniane.
async function checkPin(title) {
  const run = ++pinRun; let msg = "";
  while (lock && run === pinRun) {
    if (lock.until > Date.now()) {
      showPad(title);
      while (run === pinRun && lock?.until > Date.now()) { $("#pin-msg").textContent = `Za dużo prób. Poczekaj ${Math.ceil((lock.until - Date.now()) / 1000)} s.`; await new Promise(k => setTimeout(k, 250)); }
      msg = ""; continue;
    }
    const pin = await readPin(title, msg); if (pin === null || run !== pinRun) return false;
    const now = lock; if (!now) return true;
    if (await hashPin(pin, now.salt) === now.hash) { if (now.fails) await saveLock({ ...now, fails: 0, until: 0 }).catch(() => {}); return run === pinRun; }
    const fails = now.fails + 1, next = { ...now, fails, until: fails >= 5 ? Date.now() + Math.min(3600, 30 * 2 ** (fails - 5)) * 1000 : 0 };
    await saveLock(next).catch(() => { lock = next; }); msg = "Nieprawidłowy PIN";
  }
  return !lock;
}
// Face ID / Touch ID: iPhone sam sprawdza twarz, aplikacja dostaje tylko potwierdzenie. PIN zostaje jako zapas.
const bioAvailable = async () => !PREVIEW && !!window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(() => false);
const random = n => crypto.getRandomValues(new Uint8Array(n));
async function bioCreate() {
  const c = await navigator.credentials.create({ publicKey: { challenge: random(32), rp: { name: "Inty" }, user: { id: random(16), name: "Inty", displayName: "Inty" }, pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { authenticatorAttachment: "platform", residentKey: "discouraged", userVerification: "required" }, timeout: 60000 } });
  return [...new Uint8Array(c.rawId)];
}
async function bioCheck(signal) {
  const c = await navigator.credentials.get({ signal, publicKey: { challenge: random(32), allowCredentials: [{ type: "public-key", id: Uint8Array.from(lock.bio), transports: ["internal"] }], userVerification: "required", timeout: 60000 } });
  return !!(new Uint8Array(c.response.authenticatorData)[32] & 4); // bit UV: użytkownik zweryfikowany
}
let bioBusy = false, bioAbort = null;
// Dotknięcie przycisku przerywa wcześniejszą, być może zawieszoną próbę i zaczyna nową.
async function bioUnlock(quiet) {
  if (!locked || !lock?.bio) return;
  bioAbort?.abort(); const mine = bioAbort = new AbortController();
  try {
    if (await bioCheck(mine.signal) && locked && mine === bioAbort) { if (lock.fails) await saveLock({ ...lock, fails: 0, until: 0 }).catch(() => {}); pinRun++; endPin(null); }
  } catch { if (!quiet && mine === bioAbort) toast("Face ID nie zadziałało. Wpisz PIN."); } finally { if (mine === bioAbort) bioAbort = null; }
}
async function lockNow() {
  if (!lock || locked) return;
  locked = true; answer(false); pinRun++; endPin(null); document.body.classList.add("locked");
  bioUnlock(true); await checkPin("Wpisz PIN"); locked = false; bioAbort?.abort(); bioAbort = null; document.body.classList.remove("locked"); hidePad();
}
async function newPin() {
  pinRun++; const a = await readPin("Nowy PIN", "Wpisz 4 cyfry"); if (!a) return;
  const b = await readPin("Powtórz PIN", "Wpisz te same 4 cyfry"); if (!b) return;
  if (a !== b) { toast("PIN-y się różnią. Spróbuj ponownie."); return; }
  const salt = [...crypto.getRandomValues(new Uint8Array(16))];
  try { await saveLock({ salt, hash: await hashPin(a, salt), fails: 0, until: 0, ...(lock?.bio ? { bio: lock.bio } : {}) }); toast("Blokada PIN włączona"); } catch { toast("Nie udało się włączyć blokady."); }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { hiddenAt = Date.now(); $("#cover").hidden = false; }
  else { if (Date.now() - hiddenAt > GRACE) lockNow(); $("#cover").hidden = true; }
});
document.addEventListener("keydown", e => { if (pinDone && $("#ask").hidden) { if (/^\d$/.test(e.key)) pressKey(e.key); else if (e.key === "Backspace") pressKey("del"); } });
let toastTimer;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 3000); }

/* ---------- pomocnicze ---------- */
// Poprawki do wbudowanych pozycji są osobno, więc oryginał zawsze można przywrócić.
// Usunięte pozycje są tylko ukryte, żeby stare wpisy i statystyki zachowały nazwy.
const everyPos = () => [...BASE_POSITIONS.map(p => Object.hasOwn(state.edits, p.id) ? { ...p, ...state.edits[p.id] } : p), ...state.custom];
const allPos = () => everyPos().filter(p => !state.hidden.includes(p.id));
const isCustom = id => state.custom.some(p => p.id === id);
const validCat = c => CATEGORIES.some(x => x[0] === c) ? c : "wlasne";
const posById = id => everyPos().find(p => p.id === id) || { id, name: "Nieznana pozycja", desc: "", cat: "" };
const catName = c => c === "wlasne" ? "Własne" : CATEGORIES.find(x => x[0] === c)?.[1] || "";
const tally = list => { const m = new Map(); list.forEach(x => m.set(x, (m.get(x) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]); };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const now = new Date();
const ui = { tab: "home", y: now.getFullYear(), m: now.getMonth(), day: todayIso(), span: "month", sy: now.getFullYear(), sm: now.getMonth(), q: "", open: [], more: [] };
const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;

/* ---------- start ---------- */
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600); return `${h ? h + ":" : ""}${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; };
function homeView() {
  const t = state.timer, last = [...state.entries].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const month = state.entries.filter(e => !e.solo && e.date.startsWith(todayIso().slice(0, 7))).length;
  return `<section class="watch"><button class="dial ${t ? "run" : ""}" data-act="${t ? "stop" : "start"}"><span id="clock" role="timer">${t ? clock(Date.now() - t) : "00:00"}</span><strong>${t ? "Stop" : "Start"}</strong></button>
  <p class="mut">${t ? "Czas biegnie także po zamknięciu aplikacji." : "Stop zapisze czas i otworzy wpis do uzupełnienia."}</p>
  ${t ? `<button class="btn txt" data-act="cancel">Anuluj pomiar</button>` : `<button class="btn sec" data-act="manual">Dodaj wpis bez stopera</button>`}</section>
  ${nearCard()}
  ${todayPick() ? `<div class="card"><div class="row"><div><span class="mut">Wylosowana na dziś</span><br><strong>${esc(posById(todayPick()).name)}</strong></div><button class="chip" data-act="untake">Usuń</button></div></div>` : ""}
  ${banner()}${reminders()}<div class="row"><h2>Ostatnie wpisy</h2>${state.entries.length ? `<button class="chip" data-act="search">🔍 Szukaj</button>` : ""}</div><p class="mut" style="margin:0">Seks w tym miesiącu: ${month}</p>
  ${last.map(e => `<p class="mut" style="margin:14px 0 -4px">${niceDate(e.date)}</p>${entryCard(e)}`).join("") || `<p class="mut">Nic tu jeszcze nie ma.</p>`}`;
}
setInterval(() => { const c = $("#clock"); if (c && state.timer) c.textContent = clock(Date.now() - state.timer); }, 500);
const banner = () => PREVIEW ? `<div class="card"><strong>Wersja próbna</strong><p class="mut">Wpisy zostają w tej przeglądarce i mogą zniknąć. Nie przejdą do wersji zainstalowanej na iPhonie.</p></div>`
  : standalone ? "" : `<div class="card"><strong>Zainstaluj, zanim dodasz wpisy</strong><p class="mut">W Safari wybierz Udostępnij, a potem „Do ekranu początkowego”. Aplikacja z ikony ma osobną pamięć, więc wpisy dodane tutaj się w niej nie pojawią.</p></div>`;

/* ---------- kalendarz ---------- */
function entryCard(e) {
  if (e.solo) return `<button class="card solo" data-act="editsolo" data-v="${esc(e.id)}">${SOLO}<strong>Masturbacja</strong></button>`;
  return `<button class="card" data-act="entry" data-v="${esc(e.id)}"><div class="row"><strong>${esc(e.place.join(", ") || "Bez miejsca")}</strong>${e.rating ? `<span class="score">${RATINGS[e.rating - 1][0]} ${e.rating}/10</span>` : ""}</div>
  <div class="mut">${[e.part, e.dur && dur(e.dur), e.ejac.join(", ")].filter(Boolean).map(esc).join(" · ")}</div>
  ${e.kind.length ? `<div class="mut">Stosunek: ${esc(e.kind.join(", ").toLowerCase())}</div>` : ""}${e.init ? `<div class="mut">Inicjatywa: ${esc(e.init.toLowerCase())}</div>` : ""}${e.fore.length ? `<div class="mut">Gra wstępna: ${esc(e.fore.join(", ").toLowerCase())}</div>` : ""}
  ${e.pos.length ? `<div class="mini">${e.pos.map(posById).map(p => `<div>${picture(p)}<span>${esc(p.name)}</span></div>`).join("")}</div>` : ""}${e.gear.length ? `<div class="mini tiny">${e.gear.map(gadgetById).map(g => `<div>${picture(g)}<span>${esc(g.name)}</span></div>`).join("")}</div>` : ""}${e.note ? `<p class="mut">${esc(e.note)}</p>` : ""}${missing(e).length ? `<div class="todo">Uzupełnij: ${missing(e).map(x => x[1]).join(", ")}</div>` : ""}</button>`;
}
/* Podgląd wpisu: tylko to, co wybrano. Zmiany dopiero po „Edytuj”. */
function entryHtml(id) {
  const e = state.entries.find(x => x.id === id); if (!e) return "";
  const line = (n, v) => v ? `<div><dt>${n}</dt><dd>${v}</dd></div>` : "", list = l => esc(l.join(", ")), miss = missing(e);
  const things = (n, l) => l.length ? `<div class="wide"><dt>${n}</dt><dd>${l.join("")}</dd></div>` : "";
  const thing = (p, act) => `<${act ? `button data-act="detail" data-v="${esc(p.id)}"` : "div"} class="vthing"><span class="thumb">${picture(p)}</span><strong>${esc(p.name)}</strong>${act ? `<i aria-hidden="true">›</i>` : ""}</${act ? "button" : "div"}>`;
  return `${head("Wpis", "", "Zamknij")}<div><h1>${niceDate(e.date)}</h1><dl class="card view">
  ${line("Pora dnia", esc(e.part))}${line("Czas trwania", e.dur ? dur(e.dur) : "")}${line("Gdzie", list(e.place))}${line("Kto zainicjował", esc(e.init))}${line("Gra wstępna", list(e.fore))}
  ${things("Pozycje", e.pos.map(id => thing(posById(id), everyPos().some(p => p.id === id))))}${line("Rodzaj stosunku", list(e.kind))}${things("Użyte gadżety", e.gear.map(id => thing(gadgetById(id))))}
  ${line("Miejsce ejakulacji", list(e.ejac))}${line("Ocena", e.rating ? `${RATINGS[e.rating - 1][0]} ${e.rating}/10<small>${RATINGS[e.rating - 1][1]}</small>` : "")}${e.note ? `<div class="wide"><dt>Notatka</dt><dd class="vnote">${esc(e.note)}</dd></div>` : ""}</dl>
  ${miss.length ? `<div class="todo">Uzupełnij: ${miss.map(x => x[1]).join(", ")}</div>` : ""}<div class="stack"><button class="btn" data-act="edit" data-v="${esc(id)}">Edytuj</button></div></div>`;
}
function calView() {
  const { y, m } = ui, today = todayIso(), n = new Date(y, m + 1, 0).getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const count = Object.fromEntries(tally(state.entries.filter(e => !e.solo).map(e => e.date))), solo = Object.fromEntries(tally(state.entries.filter(e => e.solo).map(e => e.date)));
  const inMonth = state.entries.filter(e => e.date.startsWith(iso(y, m, 1).slice(0, 7))), solos = inMonth.filter(e => e.solo).length, total = inMonth.length - solos;
  let cells = ["pn","wt","śr","cz","pt","so","nd"].map(d => `<span>${d}</span>`).join("") + "<div></div>".repeat(lead);
  for (let d = 1; d <= n; d++) {
    const k = iso(y, m, d), c = count[k] || 0, o = solo[k] || 0;
    cells += `<button data-act="day" data-v="${k}" class="${c ? "has " : o ? "alone " : ""}${k === today ? "today" : ""}" aria-pressed="${k === ui.day}" aria-label="${niceDate(k)}${c ? ", seks: " + c : ""}${o ? ", masturbacja: " + o : ""}" ${k > today ? "disabled" : ""}>${d}${c || o ? `<i${c && o ? ' class="two"' : ""}>${c ? HEART + (c > 1 ? c : "") : ""}${o ? SOLO + (o > 1 ? o : "") : ""}</i>` : ""}</button>`;
  }
  const list = state.entries.filter(e => e.date === ui.day);
  return `<div class="row"><button class="icon" data-act="month" data-v="-1" aria-label="Poprzedni miesiąc">‹</button>
  <div style="text-align:center"><h1 style="margin:0;font-size:26px">${MONTHS[m]} ${y}</h1><span class="mut">${[total && "seks: " + total, solos && "masturbacja: " + solos].filter(Boolean).join(" · ") || "brak wpisów"}</span></div>
  <button class="icon" data-act="month" data-v="1" aria-label="Następny miesiąc">›</button></div>
  <div class="cal">${cells}</div>${total || solos ? `<p class="mut key">${HEART} Seks ${SOLO} Masturbacja</p>` : ""}
  ${ui.day !== today || iso(y, m, 1).slice(0, 7) !== today.slice(0, 7) ? `<button class="chip" data-act="today">Wróć do dziś</button>` : ""}
  <h2>${niceDate(ui.day)}</h2>${list.map(entryCard).join("") || `<p class="mut">Nic tu jeszcze nie ma.</p>`}
  <div class="stack"><button class="btn" data-act="new">Dodaj wpis</button>${state.entries.length ? `<button class="btn sec" data-act="search">Szukaj wpisów</button>` : ""}</div>`;
}

/* ---------- statystyki ---------- */
// Listy pokazują trzy pierwsze pozycje, reszta rozwija się po dotknięciu karty.
function bars(key, rows, none = "Brak danych w tym okresie.") {
  if (!rows.length) return `<p class="mut">${none}</p>`;
  const max = Math.max(...rows.map(r => r[1])), extra = rows.length - 3, open = ui.more.includes(key);
  return `<div class="card" ${extra > 0 ? `data-act="more" data-v="${key}"` : ""}><ul class="bars">${(open ? rows : rows.slice(0, 3)).map(([n, v, text]) => `<li><div class="row"><span>${esc(n)}</span><span>${text || times(v)}</span></div><u style="width:${v / max * 100}%"></u></li>`).join("")}</ul>${extra > 0 ? `<button class="fold morebtn" data-act="more" data-v="${key}" aria-expanded="${open}"><span>${open ? "Zwiń" : `Pokaż pozostałe (${extra})`}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>` : ""}</div>`;
}
/* Rekordy liczone ze wszystkich wpisów. Przerwa: dni od jednego seksu do następnego, a od ostatniego do dziś. */
const dayNo = d => Date.UTC(+d.slice(0, 4), d.slice(5, 7) - 1, +d.slice(8)) / 864e5, daysTxt = n => n === 1 ? "dzień" : "dni";
const range = (a, b) => a === b ? niceDate(a) : a.slice(0, 7) === b.slice(0, 7) ? `${+a.slice(8)}–${niceDate(b)}` : `${niceDate(a)} – ${niceDate(b)}`;
function records() {
  const days = [...new Set(state.entries.filter(e => !e.solo).map(e => e.date))].sort(), today = todayIso(), last = days.at(-1);
  let gap = { n: 0 }, run = { n: 0 }, from = 0;
  days.forEach((d, i) => {
    const next = days[i + 1] || today, n = dayNo(next) - dayNo(d);
    if (n > 1 && n >= gap.n || i === days.length - 1 && n > gap.n) gap = { n, a: d, b: next, now: !days[i + 1] };
    if (i && dayNo(d) - dayNo(days[i - 1]) > 1) from = i;
    if (i - from + 1 >= run.n) run = { n: i - from + 1, a: days[from], b: d };
  });
  const org = {}; state.entries.forEach(e => { const n = +(e.solo || e.ejac.some(x => x !== NONE.ejac)); if (n) org[e.date] = (org[e.date] || 0) + n; });
  const top = Object.entries(org).sort((a, b) => b[1] - a[1] || b[0].localeCompare(a[0]))[0], since = last ? dayNo(today) - dayNo(last) : 0;
  return { gap, run, top, since, last };
}
function recordsHtml() {
  const { gap, run, top, since, last } = records(), icon = e => `<i class="ico" aria-hidden="true">${e}</i>`;
  if (!last && !top) return "";
  const dots = (n, c) => `<div class="dots10 ${c}" aria-hidden="true">${"<i></i>".repeat(Math.min(n, 10))}</div>`;
  return `<h2>Rekordy <small class="mut">od początku</small></h2><div class="recs">
  <div class="card wide">${icon("⏳")}<div><span class="mut">Najdłuższa przerwa w seksie</span><strong>${gap.n ? `${gap.n} <small>${daysTxt(gap.n)}</small>` : "–"}</strong>${gap.n ? `<span class="mut">${gap.now ? `od ${niceDate(gap.a)}, nadal trwa` : range(gap.a, gap.b)}</span>` : ""}
  ${last ? `<div class="meter" aria-hidden="true"><u style="width:${gap.n ? since / gap.n * 100 : 0}%"></u></div><span>${since ? `Od ostatniego seksu: <b>${since} ${daysTxt(since)}</b>` : "Ostatni seks: <b>dzisiaj</b>"}</span>` : ""}</div></div>
  <div class="card">${icon("🔥")}<span class="mut">Najdłuższa passa seksu</span><strong>${run.n ? `${run.n} <small>${run.n === 1 ? "dzień" : "dni z rzędu"}</small>` : "–"}</strong>${run.n ? dots(run.n, "") + `<span class="mut">${range(run.a, run.b)}</span>` : ""}</div>
  <div class="card">${icon("💦")}<span class="mut">Najwięcej orgazmów jednego dnia</span><strong>${top ? top[1] : "–"}</strong>${top ? dots(top[1], "") + `<span class="mut">${niceDate(top[0])}</span>` : ""}</div></div>`;
}
// Przy tej samej ocenie wygrywa nowszy wpis: późniejszy dzień, potem pora dnia, potem później dodany.
function ranking(es) {
  const l = es.map((e, i) => ({ e, i })).filter(x => x.e.rating), newer = (a, b) => b.e.date.localeCompare(a.e.date) || (a.e.part && b.e.part ? PARTS.indexOf(b.e.part) - PARTS.indexOf(a.e.part) : 0) || b.i - a.i;
  const best = [...l].sort((a, b) => b.e.rating - a.e.rating || newer(a, b))[0]?.e, worst = [...l].sort((a, b) => a.e.rating - b.e.rating || newer(a, b))[0]?.e;
  if (!best) return `<p class="mut">Brak ocenionych wpisów w tym okresie.</p>`;
  const item = (t, e) => `<h3>${t}</h3><div class="mut day">${niceDate(e.date)}</div>${entryCard(e)}`;
  return item("🏆 Najlepszy", best) + (worst.rating < best.rating ? item("👎 Najgorszy", worst) : `<p class="mut">Najgorszy pojawi się, gdy będą wpisy z różnymi ocenami.</p>`);
}
function statsView() {
  const { span, sy, sm } = ui, prefix = span === "month" ? iso(sy, sm, 1).slice(0, 7) : span === "year" ? sy + "-" : "";
  const all = state.entries.filter(e => e.date.startsWith(prefix)), es = all.filter(e => !e.solo), solos = all.length - es.length; // wszystkie statystyki poza liczbą dotyczą tylko seksu
  const ds = es.filter(e => e.dur).map(e => e.dur), rs = es.filter(e => e.rating).map(e => e.rating);
  const used = es.flatMap(e => e.pos), name = ([id, n]) => [posById(id).name, n];
  const rated = tally(used).map(([id]) => { const r = es.filter(e => e.rating && e.pos.includes(id)).map(e => e.rating); return [posById(id).name, avg(r), r.length]; })
    .filter(r => r[2]).sort((a, b) => b[1] - a[1] || b[2] - a[2]).map(r => [r[0], r[1], `★ ${dec(r[1])} · ${times(r[2])}`]);
  let cols, on; const split = f => { const l = state.entries.filter(f), o = l.filter(e => e.solo).length; return [l.length - o, o]; };
  if (span === "all") {
    const ys = state.entries.map(e => +e.date.slice(0, 4)), last = Math.max(now.getFullYear(), ...ys), first = Math.max(Math.min(last, ...ys), last - 11);
    cols = Array.from({ length: last - first + 1 }, (_, i) => [first + i, ...split(e => +e.date.slice(0, 4) === first + i)]); on = () => false;
  } else {
    cols = MONTHS.map((_, i) => [i + 1, ...split(e => e.date.startsWith(iso(sy, i, 1).slice(0, 7)))]); on = i => span === "month" && i === sm;
  }
  const max = Math.max(1, ...cols.flatMap(c => [c[1], c[2]])), t = todayIso();
  const atEnd = span === "month" ? prefix >= t.slice(0, 7) : sy >= +t.slice(0, 4);
  return `<h1>Statystyki</h1><div class="seg">${[["month","Miesiąc"],["year","Rok"],["all","Wszystko"]].map(([v, n]) => `<button data-act="span" data-v="${v}" aria-pressed="${v === span}">${n}</button>`).join("")}</div>
  ${span === "all" ? "" : `<div class="row" style="margin-bottom:12px"><button class="icon" data-act="period" data-v="-1" aria-label="Poprzedni okres">‹</button><strong>${span === "month" ? MONTHS[sm] + " " : ""}${sy}</strong><button class="icon" data-act="period" data-v="1" aria-label="Następny okres" ${atEnd ? "disabled" : ""}>›</button></div>`}
  <div class="duo"><button data-act="compare"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20v-7M10 20V8M15 20v-9M20 20V4"/></svg><strong>Porównaj</strong></button><button data-act="health"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 6.500 4.500 4.500 0 0 1 21 8.500C21 11.500 19 15 12 20ZM6.500 11.500H9.500L11 9 13 14 14.500 11.500H17.500"/></svg><strong>Zdrowie</strong></button></div>
  ${state.entries.length ? `<button class="card cmpbtn" data-act="recap"><span class="ico" aria-hidden="true">🏆</span><span><strong>Podsumowanie roku</strong><span class="mut">Najważniejsze liczby i rekordy</span></span><i aria-hidden="true">›</i></button>` : ""}
  <div class="kpi"><div class="card hero"><strong>${es.length}</strong><span class="mut">seks</span></div>
  <div class="card hero alone"><strong>${solos}</strong><span class="mut">masturbacja</span></div>
  <div class="card"><strong>${ds.length ? dur(ds.reduce((a, b) => a + b, 0)) : "–"}</strong><span class="mut">łączny czas</span></div>
  <div class="card"><strong>${ds.length ? dur(avg(ds)) : "–"}</strong><span class="mut">średni czas</span></div>
  <div class="card"><strong>${rs.length ? dec(avg(rs)) : "–"}</strong><span class="mut">średnia ocena na 10</span></div>
  <div class="card"><strong>${ds.length ? dur(Math.max(...ds)) : "–"}</strong><span class="mut">najdłużej</span></div></div>
  <h2>${span === "all" ? "Rok po roku" : `Miesiące ${sy}`}</h2><div class="card"><div class="cols">${cols.map(([l, v, o], i) => `<div class="${on(i) ? "on" : ""}" role="img" aria-label="${span === "all" ? l : MONTHS[i]}: seks ${v}, masturbacja ${o}"><span>${[[v, ""], [o, "alone"]].map(([n, c]) => `<span>${n ? `<b>${n}</b><u class="${c}" style="height:${n / max * 120}px"></u>` : ""}</span>`).join("")}</span><small>${l}</small></div>`).join("")}</div><p class="mut key legend"><i></i>Seks <i class="alone"></i>Masturbacja</p></div>
  ${recordsHtml()}
  <h2>Najczęstsze pozycje</h2>${bars("pos", tally(used).map(name))}
  <h2>Najwyżej oceniane pozycje</h2>${bars("rated", rated)}
  <h2>♥ Ulubione pozycje</h2>${bars("favs", tally(used.filter(id => state.favs.includes(id))).map(name), state.favs.length ? "Żadna ulubiona nie była użyta w tym okresie." : "Oznacz pozycję sercem w zakładce Pozycje.")}
  <h2>Kategorie pozycji</h2>${bars("cat", tally(used.map(id => catName(posById(id).cat))))}
  <h2>Rodzaj stosunku</h2>${bars("kind", tally(es.flatMap(e => e.kind)))}
  <h2>Gadżety</h2>${bars("gear", tally(es.flatMap(e => e.gear)).map(([id, n]) => [gadgetById(id).name, n]))}
  <h2>Miejsce ejakulacji</h2>${bars("ejac", tally(es.flatMap(e => e.ejac)))}
  <h2>Gra wstępna</h2>${bars("fore", tally(es.flatMap(e => e.fore)))}
  <h2>Kto zainicjował</h2>${bars("init", tally(es.map(e => e.init).filter(Boolean)))}
  <h2>Pora dnia</h2>${bars("part", PARTS.map(v => [v, es.filter(e => e.part === v).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]))}
  <h2>Gdzie</h2>${bars("place", tally(es.flatMap(e => e.place)))}
  <h2>Ranking seksu</h2>${ranking(es)}`;
}

/* ---------- losowanie ---------- */
let game = null, spinTimer, poolKind = "";
const poolOf = k => { const tried = new Set(state.entries.flatMap(e => e.pos)); return k === "fav" ? allPos().filter(p => state.favs.includes(p.id)) : k === "new" ? allPos().filter(p => !tried.has(p.id)) : allPos(); };
const pool = () => poolOf(poolKind);
const POOL_EMPTY = { fav: "Nie masz jeszcze ulubionych. W zakładce Pozycje dotknij pozycji i wybierz „Dodaj do ulubionych”.", new: "Wszystkie pozycje już wypróbowane!", "": "Lista pozycji jest pusta." };
const todayPick = () => state.pick?.date === todayIso() && allPos().some(p => p.id === state.pick.id) ? state.pick.id : "";
const gameCard = p => `<div class="big">${picture(p)}</div><h2>${esc(p.name)}</h2>`;
function posGameHtml() {
  const p = game && posById(game.id), n = pool().length, chosen = p && !game.spin && todayPick() === p.id;
  return `${head("Losuj pozycję", "", "Zamknij")}<div><div class="seg pools">${[["", "Wszystkie"], ["fav", "♥ Ulubione"], ["new", "Niepróbowane"]].map(([v, t]) => `<button data-act="pool" data-v="${v}" aria-pressed="${v === poolKind}" ${game?.spin ? "disabled" : ""}>${t}<small>${poolOf(v).length}</small></button>`).join("")}</div>
  ${n ? "" : `<p class="mut">${POOL_EMPTY[poolKind]}</p>`}
  <div id="reel" class="card reel ${game && !game.spin ? "won" : ""}" aria-live="${game?.spin ? "off" : "polite"}">${p ? gameCard(p) + (game.spin ? "" : `<p>${esc(p.desc)}</p>${howFold(p)}`) : `<div class="big"><div class="ph" style="--h:345" aria-hidden="true">?</div></div><h2>Dotknij „Losuj”</h2>`}</div>
  <div class="stack">${chosen ? `<p class="score" style="text-align:center;margin:0">Dziś gracie tę pozycję</p><button class="btn" data-act="toclock">Przejdź do stopera</button>` : p && !game.spin ? `<button class="btn" data-act="take">Dziś ta pozycja</button>` : ""}
  <button class="btn ${p && !game.spin ? "sec" : ""}" data-act="spin" ${game?.spin || !n ? "disabled" : ""}>${game?.spin ? "Losowanie…" : p ? "Losuj jeszcze raz" : "Losuj"}</button></div></div>`;
}
const gameView = () => `<h1>Gry</h1><div class="tiles"><button class="card tile" data-act="posgame"><span aria-hidden="true">🎲</span><strong>Losuj pozycję</strong><small class="mut">Jedna na dziś</small></button><button class="card tile" data-act="scenarios"><span aria-hidden="true">🎬</span><strong>Scenariusze</strong><small class="mut">Plan na cały wieczór</small></button><button class="card tile" data-act="dares"><span aria-hidden="true">🔥</span><strong>Wyzwania</strong><small class="mut">Dla niej i dla niego</small></button><button class="card tile" data-act="yn"><span aria-hidden="true">💘</span><strong>Tak czy nie</strong><small class="mut">Na co macie ochotę oboje</small></button><button class="card tile" data-act="hold"><span aria-hidden="true">⏱️</span><strong>Kto wytrzyma</strong><small class="mut">Stoper i coraz odważniej</small></button><button class="card tile" data-act="talk"><span aria-hidden="true">💬</span><strong>Rozmowa</strong><small class="mut">Pytania, które zbliżają</small></button><button class="card tile wide" data-act="near"><span aria-hidden="true">📅</span><strong>30 dni bliskości</strong><small class="mut">Codziennie jedna mała rzecz tylko dla Was</small></button></div>`;
const posGame = () => sheets.at(-1)?.game;
function spin() {
  if (game?.spin) return;
  const all = pool(); if (!all.length) return;
  const rnd = not => { const l = all.length > 1 ? all.filter(p => p.id !== not) : all; return l[Math.floor(Math.random() * l.length)].id; };
  const result = rnd(game?.id); let left = matchMedia("(prefers-reduced-motion: reduce)").matches || all.length === 1 ? 0 : 14;
  const step = () => {
    if (left-- <= 0) { game = { id: result }; if (posGame()) draw(); return; }
    game = { id: rnd(game?.id), spin: true };
    if (posGame()) { if (left === 13 || !$("#reel")) draw(); else $("#reel").innerHTML = gameCard(posById(game.id)); }
    spinTimer = setTimeout(step, 60 + (14 - left) * 14);
  };
  clearTimeout(spinTimer); step();
}

/* ---------- pozycje ---------- */
// Dopóki pozycja nie ma obrazka, kafelek pokazuje neutralną planszę z inicjałem.
const label = p => (p.num ? p.num + ". " : "") + p.name;
const picture = p => images[p.id] ? `<img src="${esc(images[p.id])}" alt="" loading="lazy">` : `<div class="ph" style="--h:${Math.max(0, CATEGORIES.findIndex(c => c[0] === p.cat)) * 31 + 340}" aria-hidden="true">${esc([...p.name][0])}</div>`;
const posFilters = () => `<input id="q" type="search" placeholder="Szukaj po nazwie lub numerze" aria-label="Szukaj pozycji" value="${esc(ui.q)}">`;
// Kategorie są zwinięte; wyszukiwanie pokazuje trafienia we wszystkich.
function posGrid(picked, action = "detail") {
  const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l"), q = plain(ui.q.trim());
  const used = Object.fromEntries(tally(state.entries.flatMap(e => e.pos)));
  const list = allPos().filter(p => /^\d+$/.test(q) && p.num === q || plain(p.name + " " + p.desc).includes(q));
  const tile = p => `<button class="pos" data-act="${action}" data-v="${esc(p.id)}" ${picked ? `aria-pressed="${picked.includes(p.id)}"` : ""}>${picture(p)}<span><b>${state.favs.includes(p.id) ? "♥ " : ""}${esc(label(p))}</b>${picked?.includes(p.id) ? "<em>Wybrana</em>" : used[p.id] ? `<em>${times(used[p.id])}</em>` : ""}</span></button>`;
  return [...(q ? [] : [["fav","♥ Ulubione"]]), ...CATEGORIES, ["wlasne","Własne"]].map(([c, n]) => {
    const ps = list.filter(p => c === "fav" ? state.favs.includes(p.id) : p.cat === c); if (!ps.length) return "";
    const open = q || ui.open.includes(c), chosen = picked ? ps.filter(p => picked.includes(p.id)).length : 0;
    return `<section class="group"><button class="fold" data-act="fold" data-v="${c}" aria-expanded="${!!open}"><b>${n}</b><span>${chosen ? `<em>wybrane: ${chosen}</em> · ` : ""}${ps.length}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${open ? `<div class="plist">${ps.map(tile).join("")}</div>` : ""}</section>`;
  }).join("") || `<p class="mut">Nic nie znaleziono.</p>`;
}
const drawGrid = () => { const s = sheets.at(-1); (s ? s.el : $("#view")).querySelector("#grid").innerHTML = posGrid(s?.picker && draft.pos, s?.bulk ? "assign" : s?.picker ? "pick" : "detail"); };
const posView = () => `<h1>Pozycje</h1><p class="mut">${allPos().length} pozycji. Dotknij kategorii, aby ją rozwinąć lub zwinąć.</p>${posFilters()}<div id="grid">${posGrid()}</div><div class="stack"><button class="btn sec" data-act="addpos">Dodaj własną pozycję</button><label class="btn sec">Dodaj wiele obrazków<input id="bulk" type="file" accept="image/*" multiple hidden></label>${state.hidden.length ? `<button class="btn txt" data-act="trash">Usunięte pozycje (${state.hidden.length})</button>` : ""}</div>`;

/* ---------- dane ---------- */
const setView = () => `<h1>Dane</h1><div class="card"><strong>Wszystko jest tylko w tym telefonie</strong><p class="mut">Aplikacja niczego nie wysyła do internetu. Usunięcie jej ikony kasuje też wpisy, dlatego co jakiś czas zapisz kopię.</p><p>Wpisy: ${state.entries.length}<br>Obrazki: ${Object.keys(images).length}</p></div>
<p class="mut">Kopię możesz zaszyfrować hasłem. Na nowym telefonie zainstaluj aplikację i wybierz „Wczytaj kopię”.</p>
<h2>Wygląd</h2><div class="seg">${MODES.map(([v, n]) => `<button data-act="mode" data-v="${v}" aria-pressed="${state.look.mode === v}">${n}</button>`).join("")}</div>
<div class="themes">${COLORS.map(([v, n]) => `<button data-act="color" data-v="${v}" aria-pressed="${state.look.color === v}"><i class="sw-${v}"></i>${n}</button>`).join("")}</div>
<h2>Edytuj kafelki</h2><p class="mut">Zmiana nazw, usuwanie, zdjęcia gadżetów, zadania i karty do gier, pytania do rozmowy.</p><div class="opts">${[["opts", "place", "Miejsca", state.lists.place.length], ["opts", "fore", "Gra wstępna", state.lists.fore.length], ["opts", "ejac", "Miejsca ejakulacji", state.lists.ejac.length], ["gears", "", "Gadżety", state.gadgets.filter(g => !g.off).length], ["holdedit", "", "Zadania: kto wytrzyma", holdList("ona").length + holdList("on").length], ["ynedit", "", "Karty: tak czy nie", ynAll().length], ["nearedit", "", "Zadania: 30 dni bliskości", nearPool().length], ["talkedit", "", "Własne pytania do rozmowy", (state.talkOwn || []).length]].map(([a, v, n, k]) => `<button data-act="${a}" data-v="${v}"><span style="flex:1">${n}</span><span class="mut">${k} ›</span></button>`).join("")}</div>
<h2>Blokada PIN</h2><p class="mut">${lock ? "Włączona. Aplikacja pyta o PIN po uruchomieniu i po 30 sekundach w tle." : "Wyłączona. Każdy, kto odblokuje telefon, może otworzyć aplikację."} PIN-u nie da się odzyskać, można tylko usunąć dane i wczytać kopię.${lock ? "" : " Po włączeniu PIN-u możesz dodać Face ID."}</p>
<div class="stack" style="margin-bottom:28px">${lock ? `${PREVIEW ? `<p class="mut">Face ID działa tylko w aplikacji zainstalowanej na iPhonie.</p>` : lock.bio ? `<button class="btn sec" data-act="biooff">Wyłącz Face ID</button>` : `<button class="btn" data-act="bioon">Włącz Face ID</button>`}<button class="btn sec" data-act="pinchange">Zmień PIN</button><button class="btn txt" data-act="pinoff">Wyłącz blokadę</button>` : `<button class="btn sec" data-act="pinon">Włącz blokadę PIN</button>`}</div>
<h2>Kopia zapasowa</h2>${state.entries.length ? `<p class="mut">${backupLine()}</p>` : ""}<div class="stack">${PREVIEW ? `<p class="mut">Zapis kopii do pliku działa w wersji zainstalowanej, nie w podglądzie.</p>` : `<button class="btn" data-act="export">Zapisz kopię</button>`}<label class="btn sec">Wczytaj kopię<input id="import" type="file" hidden></label><button class="btn txt" data-act="wipe">Usuń wszystkie dane</button></div>`;

function render() {
  $("#view").innerHTML = { home: homeView, cal: calView, stats: statsView, game: gameView, pos: posView, set: setView }[ui.tab]();
  document.querySelectorAll("#tabs button").forEach(b => b.dataset.v === ui.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
}

/* ---------- gadżety ---------- */
const gadgetById = id => state.gadgets.find(g => g.id === id) || { id, name: "Nieznany gadżet" };
const gearTiles = (list, action, sel) => list.map(g => `<button class="gad" data-act="${action}" data-v="${esc(g.id)}" ${sel ? `aria-pressed="${sel.includes(g.id)}"` : ""}>${picture(g)}<span>${esc(g.name)}</span></button>`).join("");
const gearPick = () => `<div class="gads">${gearTiles(state.gadgets.filter(g => !g.off || draft.gear.includes(g.id)), "gear", draft.gear)}</div><div class="chips"><button class="chip" data-act="newgear">+ Własny</button></div>`;
let gearForm;
const gearHtml = () => `${head(gearForm.id ? "Gadżet" : "Nowy gadżet")}<div>${gearForm.img ? `<img class="shot" src="${esc(gearForm.img)}" alt="">` : ""}<h2>Nazwa</h2><input id="g-name" maxlength="60" aria-label="Nazwa" value="${esc(gearForm.name)}"><div class="stack"><label class="btn sec">${gearForm.img ? "Zmień zdjęcie" : "Dodaj zdjęcie"}<input id="g-file" type="file" accept="image/*" hidden></label><button class="btn" data-act="savegear">Zapisz</button>${gearForm.id ? `<button class="btn txt" data-act="delgear">Usuń gadżet</button>` : ""}</div></div>`;
function openGear(id) { gearForm = { id, name: id ? gadgetById(id).name : "", img: id && images[id] || "", fresh: false }; openSheet({ html: gearHtml }); }

/* ---------- arkusze ---------- */
let sheets = [];
function openSheet(s) { sheets.push(s); const el = document.createElement("section"); el.className = "sheet"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); $("#sheets").append(el); s.el = el; draw(s); document.body.style.overflow = "hidden"; }
function draw(s = sheets.at(-1)) { const y = s.el.scrollTop, x = s.el.querySelector(".scroll")?.scrollLeft; s.el.innerHTML = s.html(); s.el.scrollTop = y; if (x) s.el.querySelector(".scroll").scrollLeft = x; }
function closeSheet() { sheets.pop()?.el.remove(); if (sheets.length) draw(); else { document.body.style.overflow = ""; render(); } }
const head = (title, right = "", left = "Anuluj") => `<header><button data-act="close">${left}</button><strong>${esc(title)}</strong>${right || "<span></span>"}</header>`;

let settle;
function ask(text, yes) {
  $("#ask").innerHTML = `<div class="card" role="alertdialog" aria-modal="true"><p>${esc(text)}</p><div class="stack"><button class="btn" data-act="yes">${esc(yes)}</button><button class="btn sec" data-act="no">Wróć</button></div></div>`;
  $("#ask").hidden = false; $("#ask .sec").focus(); return new Promise(ok => { settle = ok; });
}
function answer(v) { $("#ask").hidden = true; settle?.(v); settle = null; }

let draft, original;
const chipSet = (key, list, sel) => `<div class="chips">${list.map(v => `<button class="chip" data-act="${key}" data-v="${esc(v)}" aria-pressed="${sel.includes(v)}">${esc(v)}</button>`).join("")}<button class="chip" data-act="newopt" data-v="${key}">+ Własne</button></div>`;
// Klucz opcji: "place:Salon", "ejac:W ustach", "fore:Masaż".
const optName = k => k.slice(k.indexOf(":") + 1), isFixed = (key, name) => NONE[key] === name;
const LISTS = { place: "Miejsca", ejac: "Miejsca ejakulacji", fore: "Gra wstępna" }, NEW_TITLE = { place: "Nowe miejsce", ejac: "Nowe miejsce ejakulacji", fore: "Nowa czynność" };
const row = (action, v, thumb, name, del) => `<div class="optrow"><button data-act="${action}" data-v="${esc(v)}">${thumb}${esc(name)}</button>${del ? `<button class="bin" data-act="${del}" data-v="${esc(v)}" aria-label="Usuń: ${esc(name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5"/></svg></button>` : ""}</div>`;
const optsHtml = key => `${head(LISTS[key], "", "Gotowe")}<div><p class="mut">Dotknij nazwy, aby ją zmienić. Kosz usuwa z listy.</p><div class="opts">${state.lists[key].map(v => isFixed(key, v) ? `<div class="optrow fixed">${esc(v)}<span class="mut">stała</span></div>` : row("editopt", key + ":" + v, "", v, "binopt")).join("")}</div><div class="stack"><button class="btn sec" data-act="newopt" data-v="${key}">Dodaj własne</button></div></div>`;
let optForm;
function openOpt(key, name) {
  optForm = { key, old: name, name };
  openSheet({ html: () => `${head(optForm.old || NEW_TITLE[key], `<button data-act="saveopt">Zapisz</button>`)}<div><h2>Nazwa</h2><input id="o-name" maxlength="60" aria-label="Nazwa" value="${esc(optForm.name)}"><div class="stack"><button class="btn" data-act="saveopt">Zapisz</button>${optForm.old ? `<button class="btn txt" data-act="delopt">Usuń z listy</button>` : ""}</div></div>` });
}
const formOpen = () => sheets.some(s => s.form);
const union = (a, b) => [...new Set([...a, ...b])];
const hint = (filled, text, cls = "need") => filled ? "" : ` <small class="${cls}">${text}</small>`;
const formHtml = () => `${head(draft.id ? "Edycja wpisu" : "Nowy wpis", `<button data-act="save">Zapisz</button>`)}<div>
<h2>Dzień</h2><div class="chips" style="margin-bottom:10px">${[["Dziś", 0], ["Wczoraj", 1], ["Przedwczoraj", 2]].map(([n, k]) => `<button class="chip" data-act="date" data-v="${ago(k)}" aria-pressed="${draft.date === ago(k)}">${n}</button>`).join("")}</div><input id="f-date" type="date" aria-label="Dzień" max="${todayIso()}" value="${draft.date}">
<h2>Pora dnia${hint(draft.part, "domyślnie wieczór", "mut")}</h2><div class="chips">${PARTS.map(v => `<button class="chip" data-act="part" data-v="${v}" aria-pressed="${draft.part === v}">${v}</button>`).join("")}</div>
<h2 data-need="dur">Czas trwania <span id="dur-now" class="score">${draft.dur ? dur(draft.dur) : hint(0, "wymagane")}</span></h2><div class="chips" style="margin-bottom:10px">${DURATIONS.map(d => `<button class="chip" data-act="dur" data-v="${d}" aria-pressed="${draft.dur === d}">${d} min</button>`).join("")}</div><input id="f-dur" type="number" inputmode="numeric" min="1" max="1440" placeholder="Inny czas w minutach" aria-label="Czas w minutach" value="${draft.dur || ""}">
<h2 data-need="place">Gdzie${hint(draft.place.length, "wymagane")}</h2>${chipSet("place", union(state.lists.place, draft.place), draft.place)}
<h2>Kto zainicjował${hint(draft.init, "domyślnie wspólnie", "mut")}</h2><div class="chips">${INITS.map(v => `<button class="chip" data-act="init" data-v="${v}" aria-pressed="${draft.init === v}">${v}</button>`).join("")}</div>
<h2>Gra wstępna${hint(draft.fore.length, "domyślnie nie było", "mut")}</h2>${chipSet("fore", union(state.lists.fore, draft.fore), draft.fore)}
<h2 data-need="pos">Pozycje${hint(draft.pos.length, "wymagane")}</h2>${draft.pos.length ? `<div class="plist" style="margin-bottom:10px">${draft.pos.map(id => { const p = posById(id); return `<div class="pos">${picture(p)}<span><b>${esc(p.name)}</b></span><button class="x" data-act="unpick" data-v="${esc(id)}" aria-label="Usuń: ${esc(p.name)}">×</button></div>`; }).join("")}</div>` : ""}<button class="btn ${draft.pos.length ? "sec" : "pulse"}" data-act="picker">${draft.pos.length ? "Dodaj kolejne pozycje" : "Wybierz pozycje"}</button>
<h2 data-need="kind">Rodzaj stosunku${hint(draft.kind.length, "wymagane, można kilka")}</h2><div class="chips">${KINDS.map(v => `<button class="chip" data-act="kind" data-v="${v}" aria-pressed="${draft.kind.includes(v)}">${v}</button>`).join("")}</div>
<h2>Gadżety</h2>${gearPick()}
<h2>Miejsce ejakulacji</h2>${chipSet("ejac", union(state.lists.ejac, draft.ejac), draft.ejac)}
<h2 data-need="rating">Ocena <span class="score">${draft.rating ? draft.rating + "/10" : hint(0, "wymagane")}</span></h2><div class="stars">${Array.from({ length: 10 }, (_, i) => `<button data-act="rate" data-v="${i + 1}" class="${i < draft.rating ? "on" : ""}" aria-label="${i + 1} na 10: ${RATINGS[i][1]}">${STAR}</button>`).join("")}</div><p class="verdict" role="status">${draft.rating ? `<span aria-hidden="true">${RATINGS[draft.rating - 1][0]}</span> ${RATINGS[draft.rating - 1][1]}` : ""}</p>
<h2>Notatka</h2><textarea id="f-note" aria-label="Notatka" placeholder="Opcjonalnie">${esc(draft.note)}</textarea>
<div class="stack"><button class="btn" data-act="save">Zapisz</button>${draft.id ? `<button class="btn txt" data-act="del">Usuń wpis</button>` : ""}</div></div>`;
const blank = (date, min = null) => ({ id: "", date, part: "", place: [], init: "", fore: [], pos: date === todayIso() && todayPick() ? [todayPick()] : [], kind: [], ejac: [], gear: [], dur: min, rating: 0, note: "" });
// fresh = false: szkic po stoperze lub przywrócony, zamknięcie zawsze pyta o potwierdzenie
function openForm(e, fresh = true) { draft = fixEntry(structuredClone(e)); original = fresh ? JSON.stringify(draft) : ""; openSheet({ form: true, html: formHtml }); }
const pickHtml = () => `${head("Pozycje", `<span class="mut">${draft.pos.length} wybrane</span>`, "Gotowe")}<div><p class="mut">Dotknij pozycji, aby ją zaznaczyć lub odznaczyć.</p>${posFilters()}<div id="grid">${posGrid(draft.pos, "pick")}</div></div>`;
function detailHtml(id) {
  const p = posById(id), es = state.entries.filter(e => e.pos.includes(id)), r = avg(es.filter(e => e.rating).map(e => e.rating)), fav = state.favs.includes(id);
  return `${head("Pozycja", "", "Zamknij")}<div><h1>${esc(label(p))}</h1><p class="mut">${esc(catName(p.cat))}</p><div class="big">${picture(p)}</div><p>${esc(p.desc)}</p>${howHtml(p)}
  ${es.length ? `<div class="kpi used"><div class="card"><strong>${times(es.length)}</strong><span class="mut">użyta, ostatnio ${niceDate(es.map(e => e.date).sort().at(-1))}</span></div><div class="card"><strong>${r ? `${RATINGS[Math.round(r) - 1][0]} ${dec(r)}` : "–"}</strong><span class="mut">${r ? "średnia ocena na 10" : "jeszcze bez oceny"}</span></div></div>` : `<p><strong>Jeszcze nie próbowana</strong></p>`}
  <div class="stack"><button class="btn" data-act="fav" data-v="${esc(id)}">${fav ? "Usuń z ulubionych" : "♥ Dodaj do ulubionych"}</button><label class="btn sec">${images[id] ? "Zmień obrazek" : "Dodaj obrazek"}<input type="file" accept="image/*" data-img="${esc(id)}" hidden></label>
  <button class="btn sec" data-act="editpos" data-v="${esc(id)}">Edytuj nazwę, numer i opis</button>
  ${images[id] ? `<button class="btn txt" data-act="delimg" data-v="${esc(id)}">Usuń obrazek</button>` : ""}${state.hidden.includes(id) ? `<button class="btn" data-act="restore" data-v="${esc(id)}">Przywróć pozycję</button>` : `<button class="btn txt" data-act="delpos" data-v="${esc(id)}">Usuń pozycję</button>`}</div></div>`;
}
const kindHtml = date => `${head("Nowy wpis")}<div><h2>${date === todayIso() ? "Dzisiaj" : niceDate(date)}</h2><div class="kinds"><button data-act="sex">${HEART}<strong>Seks</strong><span>Przejdź do szczegółów</span></button><button data-act="solo">${SOLO}<strong>Masturbacja</strong><span>Zapisz od razu</span></button></div></div>`;
const openKind = date => openSheet({ date, html: () => kindHtml(date) });
let soloForm;
const soloHtml = () => `${head("Masturbacja", `<button data-act="savesolo">Zapisz</button>`)}<div><h2>Dzień</h2><input id="s-date" type="date" aria-label="Data" max="${todayIso()}" value="${esc(soloForm.date)}"><div class="stack"><button class="btn" data-act="savesolo">Zapisz</button><button class="btn txt" data-act="delsolo">Usuń wpis</button></div></div>`;
let posForm;
function openPosForm(id, img) {
  posForm = { id, img }; const p = id ? posById(id) : { name: "", desc: "", cat: "wlasne" };
  openSheet({ html: () => `${head(id ? "Edycja pozycji" : "Nowa pozycja")}<div>${img ? `<img class="shot" src="${img}" alt="Dodawany obrazek">` : ""}<h2>Nazwa</h2><input id="p-name" maxlength="80" aria-label="Nazwa" value="${esc(p.name)}"><h2>Numer</h2><input id="p-num" inputmode="numeric" maxlength="4" placeholder="Opcjonalnie, np. z książki" aria-label="Numer" value="${esc(p.num || "")}"><h2>Kategoria</h2><select id="p-cat" aria-label="Kategoria">${[["wlasne", "Własne"], ...CATEGORIES].map(([c, n]) => `<option value="${c}" ${c === p.cat ? "selected" : ""}>${n}</option>`).join("")}</select><h2>Krótki opis</h2><textarea id="p-desc" maxlength="600" aria-label="Opis">${esc(p.desc)}</textarea>${howFields(p)}<div class="stack"><button class="btn" data-act="savepos">Zapisz</button>${id && Object.hasOwn(state.edits, id) ? `<button class="btn txt" data-act="resetpos">Przywróć oryginalne</button>` : ""}</div></div>` });
}
// Wiele obrazków: po kolei, każdy zapisywany od razu po wskazaniu pozycji.
let queue = [], done = 0;
const bulkHtml = () => `${head(`Obrazek ${done + 1} z ${done + queue.length}`, `<button data-act="skip">Pomiń</button>`, "Zakończ")}<div><img class="shot" src="${queue[0]}" alt="Obrazek do przypisania"><p>Do której pozycji należy ten obrazek?</p>${posFilters()}<div class="stack"><button class="btn sec" data-act="newfrom">Utwórz z nim nową pozycję</button></div><div id="grid">${posGrid(null, "assign")}</div></div>`;
function nextImage() { queue.shift(); done++; ui.q = ""; if (queue.length) { draw(); sheets.at(-1).el.scrollTop = 0; } else { closeSheet(); toast("To już wszystkie obrazki"); } }
async function saveImage(id, data) { try { await write((kv, im) => im.put(data, id)); images[id] = data; return true; } catch { toast("Nie udało się zapisać obrazka."); return false; } }
async function toJpeg(f, max = 900) {
  const url = URL.createObjectURL(f);
  try {
    const im = new Image(); im.src = url; await im.decode();
    const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", .82);
  } finally { URL.revokeObjectURL(url); }
}


/* ---------- obsługa ---------- */
const toggle = (a, v) => a.includes(v) ? a.filter(x => x !== v) : [...a, v];
function shift(yk, mk, by) { const d = new Date(ui[yk], ui[mk] + by, 1); ui[yk] = d.getFullYear(); ui[mk] = d.getMonth(); }
let saving = false, ready = false; // ready: wszystkie dane i obrazki wczytane z bazy
// Zwracają true, gdy użytkownik potwierdził i element został usunięty.
async function removeOpt(key, old) {
  const used = state.entries.some(e => e[key].includes(old));
  if (!await ask(`Usunąć „${old}” z listy?${used ? " Nazwa zostanie w dotychczasowych wpisach." : ""}`, "Usuń")) return;
  if (!await commit(s => { s.lists[key] = s.lists[key].filter(x => x !== old); })) return;
  toast("Usunięto"); return true;
}
async function removeGear(id) {
  const used = state.entries.some(e => e.gear.includes(id));
  if (!await ask(`Usunąć „${gadgetById(id).name}”?${used ? " Zostanie w dotychczasowych wpisach." : ""}`, "Usuń gadżet")) return;
  if (!await commit(s => { if (used) s.gadgets.find(g => g.id === id).off = true; else s.gadgets = s.gadgets.filter(g => g.id !== id); })) return;
  if (!used) { write((k, im) => im.delete(id)).catch(() => {}); delete images[id]; }
  if (formOpen() && !state.entries.some(e => e.id === draft.id && e.gear.includes(id))) { draft.gear = draft.gear.filter(x => x !== id); keepDraft(); }
  toast("Usunięto gadżet"); return true;
}
/* Kopia: zwykły JSON albo "INTY1" + sól (16) + IV (12) + AES-256-GCM. Klucz z hasła: PBKDF2-SHA-256, 600 000 iteracji. */
let backup = null, working = false;
const MAGIC = new TextEncoder().encode("INTY1");
const backupKey = async (pass, salt, use) => crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 }, await crypto.subtle.importKey("raw", new TextEncoder().encode(pass.normalize("NFC")), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, [use]);
async function encryptBackup(text, pass) {
  const salt = random(16), iv = random(12), data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await backupKey(pass, salt, "encrypt"), new TextEncoder().encode(text));
  return new Uint8Array(await new Blob([MAGIC, salt, iv, data]).arrayBuffer());
}
const isEncrypted = b => MAGIC.every((x, i) => b[i] === x);
const decryptBackup = async (b, pass) => new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(21, 33) }, await backupKey(pass, b.slice(5, 21), "decrypt"), b.subarray(33)));
const exportHtml = () => `${head("Kopia zapasowa", "", backup ? "Gotowe" : "Anuluj")}<div>${working ? `<p class="mut" role="status">Przygotowuję kopię…</p>` : backup ? `<h2>Kopia jest gotowa i sprawdzona</h2><p>${esc(backup.name)} · ${Math.max(.1, backup.size / 1e6).toFixed(1).replace(".", ",")} MB</p><p class="mut">Wybierz „Zachowaj w Plikach”.</p><div class="stack"><button class="btn" data-act="savefile">Zapisz plik</button></div>`
  : `<h2>Ustaw hasło kopii</h2><p class="mut">Bez hasła nikt nie odczyta pliku, Ty też nie. Zapisz je np. w aplikacji Hasła.</p><div class="stack"><input id="b-pass" type="password" autocomplete="new-password" placeholder="Hasło, co najmniej 8 znaków" aria-label="Hasło"><input id="b-pass2" type="password" autocomplete="new-password" placeholder="Powtórz hasło" aria-label="Powtórz hasło"><button class="btn" data-act="encexport">Utwórz zaszyfrowaną kopię</button><button class="btn txt" data-act="plainexport">Zapisz bez hasła</button></div>`}</div>`;
// Kopia jest przed zapisaniem odczytywana z powrotem i porównywana z danymi w aplikacji.
async function makeBackup(pass) {
  const sheet = sheets.at(-1), same = () => sheets.at(-1) === sheet; working = true; draw();
  try {
    const text = JSON.stringify({ app: "intymnik", v: 3, made: todayIso(), state, images }), n = x => Object.keys(x).length, cnt = [state.entries.length, state.custom.length, n(images)].join();
    const bytes = pass ? await encryptBackup(text, pass) : text, back = pass ? await decryptBackup(bytes, pass) : text, b = readBackup(JSON.parse(back));
    if (back !== text || [b.next.entries.length, b.next.custom.length, n(b.pics)].join() !== cnt) throw 0;
    if (same()) backup = new File([bytes], `kopia-${todayIso()}.${pass ? "inty" : "json"}`, { type: pass ? "application/octet-stream" : "application/json" });
  } catch { toast("Nie udało się przygotować kopii. Nic nie zapisano."); } finally { working = false; if (same()) draw(); }
}
async function restoreText(text) {
  let next, pics;
  try { ({ next, pics } = readBackup(JSON.parse(text))); } catch { return toast("To nie jest prawidłowa kopia."); }
  if (!await ask(`Kopia zawiera wpisy: ${next.entries.length}, obrazki: ${Object.keys(pics).length}. Zastąpić nią obecne dane?`, "Zastąp")) return;
  try { await write((kv, im) => { kv.put(next, "state"); im.clear(); Object.entries(pics).forEach(([k, v]) => im.put(v, k)); }); state = next; images = pics; applyLook(state.look); render(); toast("Wczytano kopię"); }
  catch { toast("Nie udało się wczytać kopii."); }
}
async function eraseAll() {
  try { await write((k, im) => { k.clear(); im.clear(); }); } catch { toast("Nie udało się usunąć danych."); return false; }
  state = emptyState(); images = {}; game = null; lock = null; toast("Usunięto dane"); return true;
}
function pickOption(key, v) { if (key === "ejac") { draft.ejac = draft.ejac.length === 1 && draft.ejac[0] === v ? [] : [v]; return draw(); } const none = NONE[key]; draft[key] = toggle(draft[key].filter(x => v === none ? x === v : x !== none), v); draw(); }
async function savedBackup() { if (await commit(s => { s.backupAt = todayIso(); delete s.backupLater; })) toast("Zapisano kopię"); }
const acts = {
  ...cmpActs, ...extraActs, ...scenActs, ...healthActs, ...dareActs, ...gameActs, ...holdActs, ...talkActs, ...nearActs,
  tab: v => { ui.tab = v; ui.q = ""; ui.open = []; render(); scrollTo(0, 0); },
  month: v => { shift("y", "m", +v); render(); },
  span: v => { ui.span = v; render(); },
  period: v => { shift("sy", "sm", ui.span === "year" ? 12 * v : +v); if (iso(ui.sy, ui.sm, 1) > todayIso()) { const d = new Date(); ui.sy = d.getFullYear(); ui.sm = d.getMonth(); } render(); },
  today: () => { const d = new Date(); ui.y = d.getFullYear(); ui.m = d.getMonth(); ui.day = todayIso(); render(); },
  day: v => { ui.day = v; render(); },
  start: async () => { if (!state.timer && await commit(s => { s.timer = Date.now(); })) render(); },
  stop: async () => {
    const t = state.timer; if (!t) return;
    const d = new Date(t), e = { ...blank(iso(d.getFullYear(), d.getMonth(), d.getDate()), Math.min(1440, Math.max(1, Math.round((Date.now() - t) / 60000)))), id: uid(), part: partOf(d.getHours()) };
    if (await commit(s => { delete s.timer; delete s.pick; s.entries.push(e); }, kv => kv.put(e, "draft"))) { ui.day = e.date; render(); openForm(e); toast(`Zapisano czas: ${dur(e.dur)}`); }
  },
  cancel: async () => { if (await ask("Anulować pomiar? Czas nie zostanie zapisany.", "Anuluj pomiar") && await commit(s => { delete s.timer; })) render(); },
  manual: () => openKind(todayIso()),
  sex: () => { const { date } = sheets.at(-1); closeSheet(); openForm(blank(date)); },
  solo: async () => {
    if (saving) return; saving = true; const { date } = sheets.at(-1);
    const ok = await commit(s => { s.entries.push({ ...blank(date), id: uid(), pos: [], solo: true }); }); saving = false;
    if (ok) { ui.day = date; ui.y = +date.slice(0, 4); ui.m = +date.slice(5, 7) - 1; closeSheet(); toast("Zapisano masturbację"); }
  },
  editsolo: v => { const e = state.entries.find(e => e.id === v); soloForm = { id: v, date: e.date }; openSheet({ html: soloHtml }); },
  savesolo: async () => {
    const { id, date } = soloForm; if (!/^\d{4}-\d\d-\d\d$/.test(date) || date > todayIso()) return toast("Wybierz dzień, najpóźniej dzisiejszy.");
    if (await commit(s => { s.entries.find(e => e.id === id).date = date; })) { ui.day = date; ui.y = +date.slice(0, 4); ui.m = +date.slice(5, 7) - 1; closeSheet(); toast("Zapisano"); }
  },
  delsolo: async () => { if (await ask("Usunąć ten wpis?", "Usuń wpis") && await commit(s => { s.entries = s.entries.filter(e => e.id !== soloForm.id); })) { closeSheet(); toast("Usunięto"); } },
  date: v => { draft.date = v; draw(); },
  yes: () => answer(true), no: () => answer(false),
  new: () => openKind(ui.day),
  entry: v => openSheet({ entry: v, html: () => entryHtml(v) }),
  edit: v => openForm(state.entries.find(e => e.id === v)),
  close: async () => { const g = sheets.at(-1).guard?.(); if (g && !await ask(g, "Przerwij")) return; if (sheets.at(-1).form) { if (JSON.stringify(draft) !== original && !await ask("Odrzucić niezapisane zmiany?", "Odrzuć")) return; dropDraft(); } if (sheets.at(-1).bulk) { if (!await ask(`Nieprzypisane obrazki: ${queue.length}. Zakończyć? Przypisane już są zapisane.`, "Zakończ")) return; queue = []; } sheets.at(-1).onclose?.(); closeSheet(); },
  part: v => { draft.part = draft.part === v ? "" : v; draw(); },
  place: v => pickOption("place", v),
  fore: v => pickOption("fore", v),
  kind: v => { draft.kind = toggle(draft.kind, v); draw(); },
  init: v => { draft.init = draft.init === v ? "" : v; draw(); },
  ejac: v => pickOption("ejac", v),
  dur: v => { draft.dur = draft.dur === +v ? null : +v; draw(); },
  rate: v => { draft.rating = draft.rating === +v ? 0 : +v; draw(); },
  unpick: v => { draft.pos = toggle(draft.pos, v); draw(); },
  pick: v => { draft.pos = toggle(draft.pos, v); keepDraft(); draw(); },
  opts: v => openSheet({ html: () => optsHtml(v) }),
  editopt: v => openOpt(v.slice(0, v.indexOf(":")), optName(v)),
  newopt: v => openOpt(v, ""),
  saveopt: async () => {
    if (saving) return;
    const { key, old } = optForm, name = optForm.name.trim(); if (!name) return toast("Wpisz nazwę.");
    if (name !== old && state.lists[key].includes(name)) return toast("Taka nazwa już jest na liście.");
    saving = true;
    const ok = await commit(s => {
      const l = s.lists[key]; if (old) l[l.indexOf(old)] = name; else l.push(name);
      if (old && old !== name) s.entries.forEach(e => { e[key] = merge(e[key].map(x => x === old ? name : x), []); });
    });
    saving = false; if (!ok) return;
    if (!old && formOpen()) { draft[key] = key === "ejac" ? [name] : [...draft[key].filter(x => x !== NONE[key]), name]; keepDraft(); }
    closeSheet(); toast("Zapisano");
  },
  delopt: async () => { if (await removeOpt(optForm.key, optForm.old)) closeSheet(); },
  binopt: async v => { if (await removeOpt(v.slice(0, v.indexOf(":")), optName(v))) draw(); },
  gear: v => { draft.gear = toggle(draft.gear, v); draw(); },
  newgear: () => openGear(""),
  gears: () => openSheet({ html: () => `${head("Gadżety", "", "Gotowe")}<div><p class="mut">Dotknij nazwy, aby ją zmienić lub dodać zdjęcie. Kosz usuwa z listy.</p><div class="opts">${state.gadgets.filter(g => !g.off).map(g => row("editgear", g.id, images[g.id] ? `<img class="pic" src="${esc(images[g.id])}" alt="">` : `<span class="pic none" aria-hidden="true">${esc([...g.name][0])}</span>`, g.name, "bingear")).join("")}</div><div class="stack"><button class="btn sec" data-act="newgear">Dodaj własny gadżet</button></div></div>` }),
  editgear: v => openGear(v),
  savegear: async () => {
    if (saving) return; const { id, img, fresh } = gearForm, name = gearForm.name.trim(); if (!name) return toast("Wpisz nazwę.");
    saving = true;
    try {
      const nid = id || "g-" + uid();
      if (!await commit(s => { if (id) s.gadgets.find(g => g.id === id).name = name; else s.gadgets.push({ id: nid, name }); })) return;
      if (fresh && !await saveImage(nid, img)) return;
      if (!id && formOpen()) { draft.gear.push(nid); keepDraft(); }
      closeSheet(); toast("Zapisano gadżet");
    } finally { saving = false; }
  },
  delgear: async () => { if (await removeGear(gearForm.id)) closeSheet(); },
  bingear: async v => { if (await removeGear(v)) draw(); },
  picker: () => { ui.q = ""; ui.open = []; openSheet({ picker: true, html: pickHtml }); },
  more: v => { ui.more = toggle(ui.more, v); const y = scrollY; render(); scrollTo(0, y); $(`button[data-act="more"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  fold: v => { if (ui.q.trim()) return; ui.open = toggle(ui.open, v); drawGrid(); (sheets.at(-1)?.el || document).querySelector(`[data-act="fold"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  save: async () => {
    if (saving) return;
    if (!/^\d{4}-\d\d-\d\d$/.test(draft.date) || draft.date > todayIso()) return toast("Wybierz dzień, najpóźniej dzisiejszy.");
    if (draft.dur !== null && !(Number.isInteger(draft.dur) && draft.dur >= 1 && draft.dur <= 1440)) return toast("Podaj czas od 1 do 1440 minut.");
    const miss = missing(draft);
    if (miss.length) { sheets.at(-1).el.querySelector(`[data-need="${miss[0][0]}"]`).scrollIntoView({ block: "center" }); return toast(`Uzupełnij: ${miss.map(x => x[1]).join(", ")}.`); }
    saving = true;
    const e = { ...draft, id: draft.id || uid(), note: draft.note.trim(), part: draft.part || "Wieczór", init: draft.init || "Wspólnie", fore: draft.fore.length ? draft.fore : [NONE.fore] };
    const ok = await commit(s => { const i = s.entries.findIndex(x => x.id === e.id); i < 0 ? s.entries.push(e) : s.entries[i] = e; if (s.pick && e.pos.includes(s.pick.id)) delete s.pick; }, kv => kv.delete("draft"));
    saving = false; if (!ok) return;
    ui.day = e.date; ui.y = +e.date.slice(0, 4); ui.m = +e.date.slice(5, 7) - 1; closeSheet(); toast("Zapisano");
  },
  del: async () => { if (await ask("Usunąć ten wpis?", "Usuń wpis") && await commit(s => { s.entries = s.entries.filter(e => e.id !== draft.id); }, kv => kv.delete("draft"))) { const { id } = draft; closeSheet(); if (sheets.at(-1)?.entry === id) closeSheet(); toast("Usunięto"); } },
  detail: v => openSheet({ html: () => detailHtml(v) }),
  fav: async v => { if (await commit(s => { s.favs = toggle(s.favs, v); })) draw(); },
  delimg: async v => { if (!await ask("Usunąć obrazek?", "Usuń obrazek")) return; try { await write((k, im) => im.delete(v)); delete images[v]; draw(); } catch { toast("Nie udało się usunąć obrazka."); } },
  delpos: async v => {
    const used = state.entries.some(e => e.pos.includes(v));
    if (!await ask(`Usunąć pozycję „${posById(v).name}”? ${used ? "Zostanie w dotychczasowych wpisach i statystykach. " : ""}Możesz ją później przywrócić na dole zakładki Pozycje.`, "Usuń pozycję")) return;
    if (!await commit(s => { s.hidden.push(v); s.favs = s.favs.filter(x => x !== v); if (s.pick?.id === v) delete s.pick; })) return;
    if (game?.id === v) game = null;
    closeSheet(); toast("Usunięto pozycję");
  },
  trash: () => openSheet({ html: () => `${head("Usunięte pozycje", "", "Zamknij")}<div>${state.hidden.length ? state.hidden.map(id => `<div class="card row"><strong>${esc(label(posById(id)))}</strong><button class="chip" data-act="restore" data-v="${esc(id)}">Przywróć</button></div>`).join("") : `<p class="mut">Nie ma usuniętych pozycji.</p>`}</div>` }),
  restore: async v => { if (await commit(s => { s.hidden = s.hidden.filter(x => x !== v); })) { draw(); toast("Przywrócono pozycję"); } },
  addpos: () => openPosForm(""),
  editpos: v => openPosForm(v),
  savepos: async () => {
    if (saving) return;
    const p = { name: $("#p-name").value.trim(), desc: $("#p-desc").value.trim(), cat: $("#p-cat").value, num: $("#p-num").value.trim() }, { id, img } = posForm; if (!p.name) return toast("Wpisz nazwę."); if (!/^\d*$/.test(p.num)) return toast("Numer może zawierać tylko cyfry."); Object.assign(p, readHow(id, p.desc));
    saving = true;
    try {
      const nid = id || "w-" + uid();
      if (!await commit(s => { if (!id) s.custom.push({ id: nid, ...p }); else if (isCustom(id)) { const c = s.custom.find(x => x.id === id); delete c.how; Object.assign(c, p); } else s.edits[id] = p; })) return;
      const ok = !img || await saveImage(nid, img);
      closeSheet(); if (img && ok) nextImage(); if (ok) toast("Zapisano pozycję");
    } finally { saving = false; }
  },
  resetpos: async () => { if (await commit(s => { delete s.edits[posForm.id]; })) { closeSheet(); toast("Przywrócono oryginał"); } },
  skip: () => nextImage(),
  newfrom: () => openPosForm("", queue[0]),
  assign: async v => {
    if (saving || images[v] && !await ask(`„${posById(v).name}” ma już obrazek. Zastąpić go?`, "Zastąp")) return;
    saving = true; const ok = await saveImage(v, queue[0]); saving = false;
    if (ok) { toast(`Dodano: ${posById(v).name}`); nextImage(); }
  },
  pool: v => { poolKind = v; game = null; draw(); },
  spin, take: async () => { if (await commit(s => { s.pick = { date: todayIso(), id: game.id }; })) draw(); },
  posgame: () => openSheet({ game: true, html: posGameHtml }), toclock: () => { while (sheets.length) closeSheet(); acts.tab("home"); },
  untake: async () => { if (await commit(s => { delete s.pick; })) render(); },
  mode: async v => { if (await commit(s => { s.look.mode = v; })) { applyLook(state.look); render(); } },
  color: async v => { if (await commit(s => { s.look.color = v; })) { applyLook(state.look); render(); } },
  key: v => pressKey(v),
  pincancel: () => { pinRun++; endPin(null); if (!locked) hidePad(); },
  pinon: async () => { await newPin(); if (!locked) hidePad(); render(); },
  pinchange: async () => { if (await checkPin("Obecny PIN")) await newPin(); if (!locked) hidePad(); render(); },
  pinoff: async () => { if (await checkPin("Obecny PIN")) { try { await saveLock(null); toast("Blokada wyłączona"); } catch { toast("Nie udało się wyłączyć blokady."); } } if (!locked) hidePad(); render(); },
  bio: () => bioUnlock(false),
  bioon: async () => {
    if (bioBusy) return; bioBusy = true;
    try {
      if (!await bioAvailable()) return toast("Face ID nie jest dostępne na tym urządzeniu.");
      const bio = await bioCreate(); if (!lock) return; await saveLock({ ...lock, bio }); render(); toast("Face ID włączone");
    } catch { toast("Nie udało się włączyć Face ID."); } finally { bioBusy = false; }
  },
  biooff: async () => { const { bio, ...rest } = lock; try { await saveLock(rest); render(); toast("Face ID wyłączone"); } catch { toast("Nie udało się wyłączyć Face ID."); } },
  forgot: async () => {
    if (!await ask("Bez PIN-u można tylko usunąć wszystkie wpisy i obrazki, a potem wczytać kopię. Usunąć dane?", "Usuń wszystko")) return;
    if (await eraseAll()) { while (sheets.length) sheets.pop().el.remove(); document.body.style.overflow = ""; pinRun++; endPin(null); render(); }
  },
  export: () => { backup = null; openSheet({ html: exportHtml, onclose: () => { backup = null; } }); },
  encexport: async () => {
    const p = $("#b-pass").value; if (p.length < 8) return toast("Hasło musi mieć co najmniej 8 znaków."); if (p !== $("#b-pass2").value) return toast("Hasła się różnią.");
    makeBackup(p);
  },
  plainexport: async () => { if (await ask("Każdy, kto dostanie ten plik, zobaczy wpisy i zdjęcia. Zapisać bez hasła?", "Zapisz bez hasła")) makeBackup(""); },
  savefile: async () => {
    const file = backup; if (!file) return;
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return savedBackup(); } catch (e) { if (e.name === "AbortError") return; } }
    const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); await savedBackup();
  },
  pwok: async () => {
    if (saving) return; saving = true; const s = sheets.at(-1); toast("Odszyfrowuję…");
    try { const t = await decryptBackup(s.bytes, $("#i-pass").value); sheets.pop().el.remove(); if (!sheets.length) document.body.style.overflow = ""; saving = false; await restoreText(t); }
    catch { toast("Złe hasło albo uszkodzony plik."); } finally { saving = false; }
  },
  wipe: async () => { if (await ask("Usunąć wszystkie wpisy, ustawienia, obrazki i PIN? Tego nie da się cofnąć.", "Usuń wszystko") && await eraseAll()) render(); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (!b || b.disabled || !ready) return; acts[b.dataset.act](b.dataset.v); if (["part","fore","init","kind","place","ejac","dur","rate","unpick","gear","date"].includes(b.dataset.act)) keepDraft(); });
document.addEventListener("input", e => {
  const { id, value } = e.target;
  if (id === "s-q") { find.q = value; drawFound(); }
  if (id === "q") { ui.q = value; drawGrid(); }
  if (id === "o-name") optForm.name = value;
  if (id === "g-name") gearForm.name = value;
  if (id === "f-date") draft.date = value;
  if (id === "s-date") soloForm.date = value;
  if (id === "f-note") { draft.note = value; keepDraft(); }
  if (id === "f-dur") { draft.dur = value === "" ? null : +value; $("#dur-now").innerHTML = draft.dur > 0 ? dur(draft.dur) : hint(0, "wymagane"); e.target.closest(".sheet").querySelectorAll('[data-act="dur"]').forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === draft.dur)); }
});
document.addEventListener("change", async e => {
  if (e.target.dataset.cmp) return cmpChange(e.target.dataset.cmp, e.target.value);
  if (/^f-/.test(e.target.id)) { keepDraft(); if (e.target.id === "f-date") draw(); return; }
  const f = e.target.files?.[0]; if (!f) return;
  if (e.target.dataset.img) {
    try { if (await saveImage(e.target.dataset.img, await toJpeg(f))) { draw(); toast("Dodano obrazek"); } } catch { toast("Nie udało się dodać tego obrazka."); }
  }
  if (e.target.id === "g-file") { try { gearForm.img = await toJpeg(f); gearForm.fresh = true; draw(); } catch { toast("Nie udało się dodać tego zdjęcia."); } }
  if (e.target.id === "bulk") {
    const files = [...e.target.files]; e.target.value = ""; let bad = 0; queue = []; done = 0; toast("Wczytuję obrazki…");
    for (const x of files) try { queue.push(await toJpeg(x)); } catch { bad++; }
    if (bad) toast(`Nie udało się wczytać: ${bad}`);
    if (queue.length) { ui.q = ""; ui.open = []; openSheet({ bulk: true, html: bulkHtml }); }
  }
  if (e.target.id === "import") {
    e.target.value = "";
    const bytes = new Uint8Array(await f.arrayBuffer().catch(() => new ArrayBuffer(0)));
    if (!isEncrypted(bytes)) return restoreText(new TextDecoder().decode(bytes));
    openSheet({ bytes, html: () => `${head("Hasło kopii")}<div><p class="mut">Ta kopia jest zaszyfrowana.</p><div class="stack"><input id="i-pass" type="password" autocomplete="current-password" placeholder="Hasło" aria-label="Hasło"><button class="btn" data-act="pwok">Odszyfruj</button></div></div>` });
  }
});
function readBackup(b) {
  if (b.app !== "intymnik") throw 0;
  const strs = a => (Array.isArray(a) ? a : []).filter(x => typeof x === "string"), s = b.state;
  const entries = s.entries.map(e => {
    if (!/^\d{4}-(0[1-9]|1[0-2])-\d\d$/.test(e.date)) throw 0;
    return { id: String(e.id || uid()), date: e.date, part: PARTS.includes(e.part) ? e.part : "", place: typeof e.place === "string" ? (e.place ? [e.place] : []) : strs(e.place), init: INITS.includes(e.init) ? e.init : "", fore: strs(e.fore), pos: strs(e.pos), kind: strs(e.kind).filter(k => KINDS.includes(k)), ejac: strs(e.ejac), gear: strs(e.gear), dur: +e.dur > 0 ? +e.dur : null, rating: Math.min(10, Math.max(0, Math.round(+e.rating || 0))), note: String(e.note || ""), ...(e.solo === true ? { solo: true } : {}) };
  });
  const custom = (s.custom || []).map(p => ({ id: String(p.id), name: String(p.name), desc: String(p.desc || ""), cat: validCat(p.cat), num: /^\d{1,4}$/.test(p.num) ? String(p.num) : "", ...(cleanHow(p.how) ? { how: cleanHow(p.how) } : {}) }));
  const edits = Object.fromEntries(Object.entries(s.edits || {}).filter(([k, p]) => p?.name && BASE_POSITIONS.some(b => b.id === k)).map(([k, p]) => [k, { name: String(p.name), desc: String(p.desc || ""), cat: validCat(p.cat), num: /^\d{1,4}$/.test(p.num) ? String(p.num) : "", ...(cleanHow(p.how) ? { how: cleanHow(p.how) } : {}) }]));
  const gadgets = Array.isArray(s.gadgets) ? s.gadgets.filter(g => g?.id && g.name).map(g => ({ id: String(g.id), name: String(g.name), ...(g.off ? { off: true } : {}) })) : emptyState().gadgets;
  const pics = Object.fromEntries(Object.entries(b.images || {}).filter(([k, v]) => !OLD_PIC.test(k) && typeof v === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)));
  return { next: { entries, favs: strs(s.favs), custom, lists: s.lists ? { place: merge(strs(s.lists.place), []), ejac: merge(strs(s.lists.ejac), []), fore: s.lists.fore ? merge(strs(s.lists.fore), []) : [...FORE] } : oldLists({ places: strs(s.places), ejac: strs(s.ejac) }), edits, hidden: strs(s.hidden), gadgets, look: validLook(s.look), sc: { fav: strs(s.sc?.fav), hide: strs(s.sc?.hide) }, yn: strs(s.yn), ...(s.near ? { near: cleanNear(s.near) } : {}), ynOwn: cleanYnOwn(s.ynOwn), ynEdit: cleanYnEdit(s.ynEdit), ynHide: strs(s.ynHide), talk: strs(s.talk), talkOwn: cleanTalk(s.talkOwn), talkFav: strs(s.talkFav), hold: cleanHold(s.hold), ...(/^\d{4}-\d\d-\d\d$/.test(b.made) ? { backupAt: b.made } : {}) }, pics };
}
$("#view").innerHTML = `<p class="mut" role="status">Wczytuję dane…</p>`;
load().catch(e => { if (!PREVIEW) throw e; db = null; }).then(() => { ready = true; applyLook(state.look); lockNow(); render(); dropOldPics(); if (savedDraft) openForm(savedDraft, false); navigator.storage?.persist?.().catch(() => {}); })
  .catch(() => { $("#view").innerHTML = "<h1>Brak dostępu do pamięci</h1><p>Wyłącz tryb prywatny w Safari i otwórz aplikację ponownie.</p>"; });
if (!PREVIEW && "serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
