/* Zdrowie: częstotliwość wytrysków na tle badań o prostacie. Korzysta z danych i funkcji z app.js, compare.js i extra.js.
   Progi: Rider i in., European Urology 2016 (PMID 27033442): 21+ na miesiąc wobec 4–7 na miesiąc. */
const GOAL = 21, ENOUGH_DAYS = 14;
const ZONES = [[0, "0–3", "Do poprawy", "low"], [4, "4–7", "Do poprawy", "low"], [8, "8–12", "Dobrze", "mid"], [13, "13–20", "Dobrze", "mid"], [21, "21+", "Bardzo dobrze", "top"]];
const ZONE_TEXT = { low: "To poziom odniesienia z badania (4–7) albo mniej. Częstsze wytryski wiązały się z niższym ryzykiem raka prostaty.", mid: "To więcej niż poziom odniesienia z badania (4–7). Im bliżej 21, tym korzystniejszy był wynik.", top: "To zakres, w którym w badaniu ryzyko raka prostaty było wyraźnie niższe niż przy 4–7." };
const SPANS = { 30: "30 dni", 90: "90 dni", 365: "Rok", 0: "Całość" };
const num1 = n => dec(n).replace(/,0$/, "");
const hp = { span: 30, year: null };
const zoneOf = n => ZONES.findLastIndex(z => Math.round(n) >= z[0]);
const isEjac = e => e.solo || e.ejac.some(x => x !== NONE.ejac);
function healthData() {
  const days = state.entries.map(e => dayNo(e.date)), first = days.length ? Math.min(...days) : null, today = dayNo(todayIso()), seen = first === null ? 0 : today - first + 1, ej = state.entries.filter(isEjac);
  const count = (from, to) => ej.filter(e => { const d = dayNo(e.date); return d >= from && d <= to; }).length;
  const len = hp.span ? Math.min(hp.span, seen) : seen, n = len ? count(today - len + 1, today) : 0, rate = len ? n / len * 30 : 0;
  const prev = hp.span && seen >= hp.span * 2 ? count(today - hp.span * 2 + 1, today - hp.span) / hp.span * 30 : null;
  return { seen, len, n, rate, prev, first, today, ej, unknown: state.entries.filter(e => !e.solo && !e.ejac.length && dayNo(e.date) > today - len).length };
}
function healthTrend(h) {
  if (!hp.span) return "";
  if (h.prev === null) return `<div class="card"><strong>Zmiana w czasie</strong><p class="mut">Porównanie z wcześniejszym okresem pojawi się, gdy uzbiera się ${hp.span * 2} dni wpisów. Teraz jest ${h.seen}.</p></div>`;
  const d = h.rate - h.prev, top = h.rate >= GOAL && h.prev >= GOAL, [i, t, x] = top ? ["✅", "Stale w najlepszym zakresie", "Oba okresy są powyżej progu 21."] : Math.abs(d) < 1 ? ["➡️", "Bez większych zmian", "Częstotliwość jest podobna jak wcześniej."] : d > 0 ? ["📈", "Zmiana na korzyść", "Zbliżasz się do progu 21."] : ["📉", "Zmiana na niekorzyść", "Oddalasz się od progu 21."];
  return `<div class="card row htrend"><span class="ico" aria-hidden="true">${i}</span><div><strong>${t}</strong><span class="mut">Poprzednie ${SPANS[hp.span] === "Rok" ? "365 dni" : SPANS[hp.span]}: ${num1(h.prev)}, teraz: ${num1(h.rate)} na 30 dni. ${x}</span></div></div>`;
}
function healthYear(h) {
  const y = hp.year ?? now.getFullYear(), firstY = new Date(h.first * 864e5).getUTCFullYear(), t = todayIso().slice(0, 7), from = state.entries.reduce((a, e) => e.date < a ? e.date : a, todayIso()).slice(0, 7);
  const ms = MONTHS.map((name, i) => { const k = iso(y, i, 1).slice(0, 7); return { name, k, n: k < from || k > t ? null : h.ej.filter(e => e.date.startsWith(k)).length }; }), max = Math.max(GOAL * 1.15, ...ms.map(m => m.n || 0)), px = n => Math.round(n / max * 150);
  const full = ms.filter(m => m.n !== null && m.k < t), num = c => full.filter(m => ZONES[zoneOf(m.n)][3] === c).length;
  return `<h2>Miesiąc po miesiącu</h2><div class="row" style="margin-bottom:12px"><button class="icon" data-act="hyear" data-v="${y - 1}" aria-label="Poprzedni rok" ${y <= firstY ? "disabled" : ""}>‹</button><strong>${y}</strong><button class="icon" data-act="hyear" data-v="${y + 1}" aria-label="Następny rok" ${y >= now.getFullYear() ? "disabled" : ""}>›</button></div>
  <div class="card"><div class="hcols"><div class="goal" style="bottom:${px(GOAL) + 24}px"><span>próg 21</span></div>${ms.map((m, i) => `<div role="img" aria-label="${m.name}: ${m.n === null ? "brak danych" : m.n + (m.k === t ? ", miesiąc trwa" : "")}">${m.n === null ? "" : `<b>${m.n}</b>`}<u class="${m.k === t ? "part" : ""}" style="height:${m.n ? px(m.n) : 0}px"></u><small>${i + 1}</small></div>`).join("")}</div>
  <p class="mut">Liczba wytrysków w miesiącu.${ms.some(m => m.k === t) ? " Słabszy kolor: miesiąc jeszcze trwa." : ""}</p></div>
  ${full.length ? `<p class="mut">Ile pełnych miesięcy było w danym zakresie:</p><div class="kpi three">${[["top", "21 i więcej"], ["mid", "8–20"], ["low", "poniżej 8"]].map(([c, l]) => `<div class="card"><strong>${num(c)}</strong><span class="mut">${l}</span></div>`).join("")}</div>` : ""}`;
}
function healthHtml() {
  const h = healthData(), z = zoneOf(h.rate), [, , label, cls] = ZONES[z], ready = h.len >= ENOUGH_DAYS, miss = Math.max(0, GOAL - h.rate) / 30 * 7;
  const link = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a></li>`;
  return `${head("Zdrowie prostaty", "", "Zamknij")}<div>
  <div class="seg">${Object.entries(SPANS).sort((a, b) => (+a[0] || 1e9) - (+b[0] || 1e9)).map(([k, n]) => `<button data-act="hspan" data-v="${k}" aria-pressed="${hp.span === +k}">${n}</button>`).join("")}</div>
  ${!h.seen ? `<div class="card"><strong>Nie ma jeszcze wpisów</strong><p class="mut">Ocena pojawi się po ${ENOUGH_DAYS} dniach od pierwszego wpisu.</p></div>` : `<div class="recap health"><span>${ready ? "Częstotliwość" : "Za mało danych na ocenę"}</span>${ready ? `<b>${label}</b>` : ""}<strong>${ready ? num1(h.rate) : h.n}</strong><span>${ready ? "wytrysków na 30 dni" : `${plural(h.n, "wytrysk", "wytryski", "wytrysków")} w ${h.len} dni`}</span>${ready && hp.span && h.len < hp.span ? `<em>Wstępnie, na podstawie ${h.len} dni</em>` : ""}</div>
  ${ready ? `<div class="card"><div class="zones" role="img" aria-label="Twój zakres: ${ZONES[z][1]} na miesiąc">${ZONES.map((x, i) => `<div class="z${i} ${i === z ? "on" : ""}"><i></i><small>${x[1]}</small></div>`).join("")}</div><p>${ZONE_TEXT[cls]}</p>${miss ? `<p class="mut">Do progu 21 brakuje średnio ${num1(Math.max(.1, miss))} na tydzień.</p>` : ""}</div>` : `<p class="mut">Ocena pojawi się po ${ENOUGH_DAYS} dniach od pierwszego wpisu.</p>`}
  ${h.unknown ? `<p class="mut">Nie wliczono: ${entriesTxt(h.unknown)} bez zaznaczonego miejsca ejakulacji.</p>` : ""}${healthTrend(h)}${healthYear(h)}`}
  <h2>Ile potrzeba?</h2><div class="card hinfo"><p><strong>Nie ma oficjalnej normy.</strong> Lekarze nie zalecają konkretnej liczby. Najlepszą wskazówką jest duże badanie prawie 32 tysięcy mężczyzn.</p><p>Ci, którzy mieli <strong>21 lub więcej wytrysków w miesiącu</strong> (około 5 w tygodniu), chorowali na raka prostaty rzadziej niż ci, którzy mieli ich 4–7:</p><div class="kpi"><div class="card"><strong>−19%</strong><span class="mut">gdy mieli 20–29 lat</span></div><div class="card"><strong>−22%</strong><span class="mut">gdy mieli 40–49 lat</span></div></div><p>Liczył się każdy wytrysk: z seksu, masturbacji i nocny.</p></div>
  <h2>Czego to nie mówi</h2><div class="card hinfo"><ul><li>Ta ocena dotyczy tylko częstotliwości. Nie pokazuje, w jakim stanie jest Twoja prostata.</li><li>Badanie wykazało związek, a nie przyczynę. Różnica dotyczyła głównie raka niskiego ryzyka, a część lekarzy uważa ją za bardzo małą.</li><li>Nazwy ocen i granica 8 to uproszczenie tej aplikacji, a nie norma medyczna.</li><li>Rzadszy seks nie oznacza choroby. Nie rób nic na siłę.</li></ul></div>
  <h2>Co sprawdza prostatę naprawdę</h2><div class="card hinfo"><ul><li><strong>Badanie PSA i rozmowa z lekarzem:</strong> zwykle od 50. roku życia, a przy większym ryzyku, np. raku prostaty u ojca lub brata, od 45.</li><li><strong>48 godzin przed PSA</strong> bez wytrysku, bo może on chwilowo podnieść wynik.</li><li><strong>Nie czekaj z wizytą,</strong> gdy trudno oddać mocz, boli przy oddawaniu moczu lub wytrysku albo pojawi się krew w moczu lub nasieniu.</li></ul></div>
  <details class="card hinfo"><summary>Źródła i sposób liczenia</summary><p>Jeden wpis to jeden wytrysk. Liczą się masturbacja oraz seks z zaznaczonym miejscem ejakulacji. „Bez ejakulacji” się nie liczy. Wynik jest przeliczony na 30 dni.</p><ul>${link("https://pubmed.ncbi.nlm.nih.gov/27033442/", "Rider i in., European Urology 2016")}${link("https://link.springer.com/article/10.1186/s12885-025-15410-3", "Przegląd badań, BMC Cancer 2025")}${link("https://www.mayoclinic.org/diseases-conditions/prostate-cancer/expert-answers/prostate-cancer/faq-20057800", "Mayo Clinic: czy częsty seks chroni prostatę")}${link("https://pubmed.ncbi.nlm.nih.gov/8638359/", "Wytrysk a wynik PSA, 1996")}${link("https://www.cancer.org/cancer/types/prostate-cancer/detection-diagnosis-staging/tests.html", "American Cancer Society: badanie PSA")}</ul></details></div>`;
}
const healthActs = { health: () => { hp.year = null; openSheet({ html: healthHtml }); }, hspan: v => { hp.span = +v; draw(); }, hyear: v => { hp.year = +v; draw(); } };
