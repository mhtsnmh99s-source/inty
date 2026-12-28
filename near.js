/* „30 dni bliskości”: jedno zadanie dziennie, co trzecie zmysłowe. Pominięty dzień nie przepada, zadanie czeka.
   Nowe zadania dopisuj na końcu listy, bo telefon pamięta numer zadania. */
const NEAR_TASKS = {
c: `Przytulcie się na całą minutę, bez słów i bez telefonu.
Powiedzcie sobie po trzy rzeczy, za które jesteście dziś wdzięczni.
Wypijcie razem kawę albo herbatę, siedząc blisko siebie.
Wyślijcie sobie w ciągu dnia wiadomość, która wywoła uśmiech.
Pójdźcie na spacer za rękę, choćby na dziesięć minut.
Zróbcie sobie nawzajem masaż dłoni.
Obejrzyjcie razem stare zdjęcia i wybierzcie ulubione.
Zatańczcie w kuchni do jednej piosenki.
Zjedzcie kolację przy świecach, nawet jeśli to kanapki.
Napiszcie do siebie krótki liścik i schowajcie go tam, gdzie druga osoba go znajdzie.
Pocałujcie się na powitanie tak długo, żeby policzyć do dziesięciu.
Połóżcie telefony w innym pokoju na cały wieczór.
Opowiedzcie sobie o najlepszej chwili dzisiejszego dnia.
Zróbcie dziś coś miłego za drugą osobę, bez zapowiadania.
Ugotujcie razem coś, czego jeszcze nie było.
Patrzcie sobie w oczy przez dwie minuty. Śmiech jest dozwolony.
Zaplanujcie wspólny weekend, choćby tylko w marzeniach.
Powiedzcie sobie po jednym komplemencie, którego jeszcze nie było.
Zróbcie wspólne zdjęcie, takie tylko dla Was.
Posłuchajcie piosenki, która kojarzy Wam się z początkami.
Przynieście sobie nawzajem śniadanie albo kawę do łóżka.
Zadajcie sobie jedno pytanie z gry „Rozmowa” i odpowiedzcie bez pośpiechu.
Połóżcie się spać o tej samej godzinie i zaśnijcie w objęciach.
Rozczeszcie albo pogłaszczcie sobie włosy, powoli i czule.
Kupcie sobie drobiazg do dziesięciu złotych, który mówi „myślę o Tobie”.
Usiądźcie pod jednym kocem i nie róbcie zupełnie nic przez kwadrans.
Powiedzcie sobie, co najbardziej podziwiacie w drugiej osobie.
Wymyślcie Wasz tajny znak, który oznacza „kocham Cię”.
Zagrajcie w grę planszową albo karty. Wygrana osoba dostaje masaż.
Popatrzcie razem w niebo, z okna, balkonu albo ławki.
Przytulcie się od razu po przebudzeniu, zanim wstaniecie.
Opowiedzcie sobie, jak wspominacie swoją pierwszą randkę.
Zróbcie sobie masaż karku po całym dniu.
Zjedzcie razem deser jedną łyżeczką.
Podziękujcie sobie za coś, co zwykle dzieje się niezauważone.
Przeczytajcie sobie na głos fragment ulubionej książki.
Wybierzcie jedno marzenie i zróbcie dziś pierwszy mały krok.
Posprzątajcie coś razem przy głośnej muzyce.
Zróbcie listę pięciu miejsc, które chcecie zobaczyć we dwoje.
Pożegnajcie się dziś rano dłuższym pocałunkiem niż zwykle.
Powiedzcie sobie, w czym możecie sobie jutro pomóc.
Weźcie się za ręce podczas oglądania filmu i nie puszczajcie do napisów.
Zróbcie herbatę dokładnie taką, jaką lubi druga osoba.
Narysujcie siebie nawzajem w minutę. Talent nie jest potrzebny.
Wspomnijcie chwilę, w której poczuliście, że jesteście świetnym zespołem.
Zróbcie coś, co robiliście na początku związku.
Spędźcie wieczór tylko przy świecach albo małej lampce.
Napiszcie wspólnie trzy życzenia na ten rok.
Oprzyjcie się o siebie plecami i oddychajcie w jednym rytmie przez trzy minuty.
Pochwalcie się nawzajem przed kimś bliskim.
Umówcie się na randkę: kto, gdzie i kiedy. Zapiszcie ją w kalendarzu.
Zróbcie sobie masaż stóp przy ulubionej muzyce.
Powiedzcie sobie „dobranoc” zdaniem, które druga osoba zapamięta.
Pójdźcie na lody, ciastko albo kawę, jak na pierwszej randce.
Zamieńcie się na jeden dzień jednym domowym obowiązkiem.
Opowiedzcie sobie, co było dziś trudne. Druga osoba tylko słucha i przytula.
Wymyślcie Wasz własny toast i wznieście go czymkolwiek.
Zróbcie dziś pięć przytuleń, każde w innym miejscu w domu.
Znajdźcie piosenkę, która od dziś będzie Wasza.
Powiedzcie sobie, na co najbardziej cieszycie się w przyszłości.`,
z: `Całujcie się przez pięć minut i nie róbcie nic więcej.
Weźcie razem prysznic i umyjcie sobie nawzajem plecy.
Zróbcie sobie masaż całego ciała ciepłym olejkiem.
Powiedzcie sobie szeptem, co najbardziej Was w sobie pociąga.
Załóżcie dziś bieliznę, która spodoba się drugiej osobie.
Zaśnijcie dziś bez ubrań, skóra przy skórze.
Wyślijcie sobie w ciągu dnia wiadomość, od której robi się gorąco.
Rozbierzcie się nawzajem bardzo powoli, przy przygaszonym świetle.
Pokażcie sobie dłonią, gdzie dziś chcecie być dotykani.
Opowiedzcie sobie po jednej fantazji. Bez oceniania.
Zasłońcie jednej osobie oczy i zgadujcie, czym jest dotykana.
Pocałujcie się w pięciu miejscach, których zwykle nie całujecie.
Wylosujcie jedno wyzwanie z gry „Wyzwania” i zróbcie je oboje.
Zatańczcie blisko siebie w bieliźnie.
Weźcie wspólną kąpiel przy świecach.
Przez cały dzień dotykajcie się przelotnie. Resztę zostawcie na wieczór.
Wypróbujcie dziś pozycję, której jeszcze nie znacie.
Uwiedźcie się jak na pierwszej randce, od nowa.
Dziś prowadzi tylko jedna osoba. Druga pozwala się rozpieszczać.
Zamieńcie się rolami z poprzedniego razu: teraz prowadzi druga osoba.
Kochajcie się dziś dwa razy wolniej niż zwykle.
Wybierzcie na bliskość inne miejsce niż sypialnia.
Nakarmcie się owocami albo czekoladą, na zmianę i bez pośpiechu.
Powtórzcie Wasz ulubiony wieczór, najdokładniej jak się da.
Pieśćcie się tylko dłońmi i zobaczcie, dokąd Was to zaprowadzi.
Wylosujcie scenariusz i odegrajcie choć jego początek.
Powiedzcie sobie po jednej rzeczy, której chcecie częściej.
Całujcie szyję i kark drugiej osoby, aż poprosi o więcej.
Zagrajcie w „Tak czy nie” i zróbcie jedną z wylosowanych rzeczy.
Zarezerwujcie dziś godzinę tylko dla siebie i spędźcie ją w łóżku.` };
const NEAR_KIND = [["c", "Czułe", "🤍"], ["z", "Zmysłowe", "🔥"]], NEAR_DAYS = 30;
const NEAR_ALL = Object.entries(NEAR_TASKS).flatMap(([k, t]) => t.split("\n").map((text, i) => ({ id: k + i, k, text })));
const near = { edit: "c", id: null, k: "c", busy: false };
const nearOf = s => ({ on: false, now: "", done: [], seen: [], own: [], ed: {}, hide: [], best: 0, ...s.near });
const nearPool = (n = nearOf(state)) => [...NEAR_ALL, ...n.own].filter(x => !n.hide.includes(x.id)).map(x => Object.hasOwn(n.ed, x.id) ? { ...x, text: n.ed[x.id] } : x);
// Dni z rzędu liczą się do dziś albo do wczoraj, żeby licznik nie zerował się rano.
function nearStreak(done, today = todayIso()) {
  const d = new Set(done.map(x => dayNo(x.date))); let t = dayNo(today), n = 0; if (!d.has(t)) t--;
  while (d.has(t)) { n++; t--; } return n;
}
const nearToday = n => !!n.done.length && n.done.at(-1).date >= todayIso();
function nearPick(n, not) {
  const all = nearPool(n), k = (n.done.length + 1) % 3 ? "c" : "z", kind = all.filter(x => x.k === k), pool = kind.length ? kind : all, seen = new Set(n.seen); if (!pool.length) return n;
  let left = pool.filter(x => !seen.has(x.id)); if (!left.length) { pool.forEach(x => seen.delete(x.id)); left = pool.filter(x => x.id !== not); if (!left.length) left = pool; }
  const x = oneOf(left); seen.add(x.id); return { ...n, now: x.id, seen: [...seen] };
}
const saveNear = f => commit(s => { s.near = f(nearOf(s)); });
const nearReady = async () => { const n = nearOf(state); if (n.on && n.done.length < NEAR_DAYS && !nearToday(n) && !nearPool(n).some(x => x.id === n.now)) await saveNear(x => nearPick(x)); };
const daysWord = n => plural(n, "dzień", "dni", "dni");
function nearHtml() {
  const n = nearOf(state), c = n.done.length, end = c >= NEAR_DAYS, did = nearToday(n), x = nearPool(n).find(t => t.id === n.now), st = nearStreak(n.done), top = head("30 dni bliskości", "", "Zamknij");
  if (!n.on) return `${top}<div><div class="recap dare"><b aria-hidden="true">📅</b><p>Codziennie jedna mała rzecz tylko dla Was</p></div><ol class="rules"><li>Każdego dnia dostajecie jedno zadanie. Co trzecie jest zmysłowe.</li><li>Po zrobieniu dotknijcie „Zrobione”. Następne pojawi się jutro.</li><li>Pominięty dzień nie przepada. Zadanie czeka, aż będziecie gotowi.</li></ol><div class="stack"><button class="btn" data-act="nearstart">Zaczynamy</button></div></div>`;
  const kind = x && NEAR_KIND.find(([k]) => k === x.k);
  return `${top}<div><div class="recap dare" aria-live="polite">${end ? `<b aria-hidden="true">🏆</b><p>30 dni za Wami!</p><span>To był kawał pięknej bliskości</span>` : did ? `<b aria-hidden="true">💞</b><p>Na dziś gotowe</p><span>Jutro dzień ${c + 1}. z ${NEAR_DAYS}</span>` : `<span>Dzień ${c + 1}. z ${NEAR_DAYS}${kind ? ` · ${kind[2]} ${kind[1].toLowerCase()}` : ""}</span><p>${x ? esc(x.text) : "Dodajcie zadanie w zakładce Dane"}</p>`}</div>
  <div class="stack">${end ? `<button class="btn" data-act="nearstart">Zacznij kolejne 30 dni</button>` : !did && x ? `<button class="btn" data-act="neardone">Zrobione</button><button class="btn sec" data-act="nearswap">Wylosuj inne</button>` : ""}</div>
  <div class="kpi"><div class="card"><strong>${st} ${daysWord(st)}</strong><span class="mut">z rzędu</span></div><div class="card"><strong>${n.best} ${daysWord(n.best)}</strong><span class="mut">najdłużej</span></div></div>
  <h2>Wasze dni (${c} z ${NEAR_DAYS})</h2><div class="days30">${Array.from({ length: NEAR_DAYS }, (_, i) => i < c ? `<button class="yes" data-act="nearshow" data-v="${i}" aria-label="Dzień ${i + 1}, zrobione">♥</button>` : `<span class="${i === c && !did ? "now" : ""}">${i + 1}</span>`).join("")}</div>
  ${c ? `<p class="mut">Dotknij serduszka, aby zobaczyć, co było tego dnia.</p>` : ""}
  <div class="stack">${did ? `<button class="btn txt" data-act="nearundo">Cofnij dzisiejsze „Zrobione”</button>` : ""}${!end ? `<button class="btn txt" data-act="nearstop">Zakończ i zacznij od nowa</button>` : ""}</div></div>`;
}
const nearCard = () => { const n = nearOf(state); return n.on && n.done.length < NEAR_DAYS && !nearToday(n) ? `<button class="card cmpbtn" data-act="near"><span class="ico" aria-hidden="true">📅</span><span><strong>Dzień ${n.done.length + 1}. z ${NEAR_DAYS}</strong><span class="mut">Dzisiejsze zadanie czeka</span></span><i aria-hidden="true">›</i></button>` : ""; };
const nearEditHtml = () => { const l = nearPool().filter(x => x.k === near.edit), n = nearOf(state), own = l.filter(x => x.id[0] === "w"), rest = l.filter(x => x.id[0] !== "w"), list = a => `<div class="opts asks">${a.map(x => row("nearitem", x.id, "", x.text, "neardel")).join("")}</div>`; return `${head("Zadania: 30 dni", "", "Gotowe")}<div>${scenSeg("nearkind", near.edit, NEAR_KIND)}<p class="mut">Dotknij zadania, aby je zmienić. Kosz usuwa. Zmysłowe trafiają się co trzeci dzień.</p><div class="stack"><button class="btn" data-act="nearitem" data-v="">Dodaj własne zadanie</button></div>${own.length ? `<h2>Własne (${own.length})</h2>${list(own)}` : ""}${rest.length ? `<h2>Gotowe (${rest.length})</h2>${list(rest)}` : ""}${n.hide.length || Object.keys(n.ed).length ? `<div class="stack"><button class="btn txt" data-act="nearreset">Przywróć gotowe zadania</button></div>` : ""}</div>`; };
const nearItemHtml = () => `${head(near.id ? "Zadanie" : "Nowe zadanie")}<div><h2>Treść zadania</h2><textarea id="near-text" maxlength="200" aria-label="Treść zadania" placeholder="Co dziś zrobicie razem?">${esc(nearPool().find(x => x.id === near.id)?.text || "")}</textarea><div class="stack"><button class="btn" data-act="nearsave">Zapisz</button></div></div>`;
function cleanNear(o) {
  if (!o || typeof o !== "object") return undefined;
  const txt = (v, n = 200) => typeof v === "string" ? v.trim().slice(0, n) : "", arr = a => Array.isArray(a) ? a : [], ids = a => arr(a).filter(x => typeof x === "string"), day = d => /^\d{4}-\d\d-\d\d$/.test(d);
  return { on: o.on === true, now: txt(o.now, 60), best: Math.max(0, Math.floor(+o.best) || 0), seen: ids(o.seen), hide: ids(o.hide), done: arr(o.done).filter(x => day(x?.date) && txt(x.text)).slice(0, NEAR_DAYS).map(x => ({ id: txt(x.id, 60), date: x.date, text: txt(x.text) })),
    own: arr(o.own).filter(x => /^w[\w-]+$/.test(x?.id) && txt(x.text)).map(x => ({ id: x.id, k: x.k === "z" ? "z" : "c", text: txt(x.text) })), ed: Object.fromEntries(Object.entries(o.ed && typeof o.ed === "object" ? o.ed : {}).filter(([k, v]) => /^[cz]\d+$/.test(k) && txt(v)).map(([k, v]) => [k, txt(v)])) };
}
// Po północy albo po powrocie do aplikacji pokazuje się zadanie na nowy dzień.
document.addEventListener("visibilitychange", async () => { if (!document.hidden && sheets.at(-1)?.near) { await nearReady(); if (sheets.at(-1)?.near) draw(); } });
const nearActs = {
  near: async () => { if (near.busy) return; near.busy = true; try { await nearReady(); openSheet({ near: true, html: nearHtml }); } finally { near.busy = false; } },
  nearstart: async () => { if (await saveNear(n => nearPick({ ...n, on: true, now: "", done: [] }))) { draw(); sheets.at(-1).el.scrollTop = 0; } },
  neardone: async () => {
    if (near.busy) return; near.busy = true;
    try { if (nearToday(nearOf(state))) return; if (await saveNear(n => { const x = nearPool(n).find(t => t.id === n.now), done = [...n.done, { id: x.id, date: todayIso(), text: x.text }]; return { ...n, done, now: "", best: Math.max(n.best, nearStreak(done)) }; })) { draw(); sheets.at(-1).el.scrollTop = 0; } } finally { near.busy = false; }
  },
  nearswap: async () => { if (await saveNear(n => nearPick(n, n.now))) draw(); },
  nearundo: async () => { if (await saveNear(n => { const x = n.done.at(-1); return { ...n, done: n.done.slice(0, -1), now: x.id }; })) { await nearReady(); draw(); } },
  nearshow: v => { const x = nearOf(state).done[+v]; toast(`${x.date.split("-").reverse().join(".")}: ${x.text}`); },
  nearstop: async () => { if (await ask("Zakończyć te 30 dni? Serduszka znikną, a najdłuższa seria zostanie.", "Zakończ") && await saveNear(n => ({ ...n, on: false, now: "", done: [] }))) { draw(); sheets.at(-1).el.scrollTop = 0; } },
  nearedit: () => openSheet({ html: nearEditHtml }), nearkind: v => { near.edit = v; draw(); sheets.at(-1).el.scrollTop = 0; },
  nearitem: v => { near.id = v || null; openSheet({ html: nearItemHtml }); },
  nearsave: async () => {
    const text = $("#near-text").value.replace(/\s+/g, " ").trim(), id = near.id; if (!text) return toast("Wpisz treść zadania.");
    if (await saveNear(n => !id ? { ...n, own: [...n.own, { id: "w" + crypto.randomUUID(), k: near.edit, text }] } : id[0] === "w" ? { ...n, own: n.own.map(x => x.id === id ? { ...x, text } : x) } : { ...n, ed: { ...n.ed, [id]: text } })) { closeSheet(); toast("Zapisano"); }
  },
  neardel: async v => { const x = nearPool().find(t => t.id === v); if (await ask(`Usunąć „${x.text}”?`, "Usuń") && await saveNear(n => v[0] === "w" ? { ...n, own: n.own.filter(t => t.id !== v) } : { ...n, hide: [...n.hide, v] })) draw(); },
  nearreset: async () => { if (await ask("Przywrócić gotowe zadania? Twoje zmiany w nich znikną, a własne zostaną.", "Przywróć") && await saveNear(n => ({ ...n, hide: [], ed: {} }))) draw(); },
};
