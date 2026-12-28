/* Wyzwania. Wiersz: sekundy (0 = bez limitu) | tekst do osoby, która wykonuje zadanie.
   Formy partnera jak w scenarios.js: {} on/ona, {a} go/ją, {d} mu/jej, {g} jego/jej, {i} nim/nią, {n} niego/nią, {l} nim/niej. */
const DARE_BOTH = `
60|Całujesz {a} po całym ciele, ale omijasz usta i miejsca intymne. Jeśli {} poprosi o więcej, czas liczy się od nowa.
60|Zbliżasz usta do {g} ust na milimetr i zostajesz tak przez minutę. Kto pierwszy pocałuje, przegrywa i spełnia jedno życzenie.
120|Pieścisz {a} samym oddechem: szyja, brzuch, wewnętrzna strona ud. Bez dotyku.
0|Szepczesz {d} do ucha dokładnie, co zrobisz za chwilę. Potem robisz tylko połowę.
60|Zdejmujesz {d} bieliznę samymi zębami. Ręce trzymasz za plecami.
90|Wodzisz kostką lodu po {g} ciele, a mokry ślad osuszasz językiem.
0|Zasłaniasz {d} oczy i dotykasz pięcioma różnymi rzeczami. {} zgaduje, czym. Za każdy błąd dostaje klapsa.
120|Pieścisz {a} przez bieliznę samymi ustami. Bielizna zostaje na miejscu.
0|Mówisz {d} swoją fantazję, o której jeszcze nie było mowy. Patrzysz przy tym prosto w oczy.
60|Siadasz naprzeciwko i pieścisz się powoli. {} patrzy, ale nie może dotknąć ani siebie, ani Ciebie.
180|Doprowadzasz {a} dłonią prawie na szczyt, a potem zabierasz rękę i całujesz w czoło.
60|Piszesz językiem na {g} brzuchu jedno słowo. {} musi je odgadnąć, inaczej piszesz niżej.
0|Przez następne pięć minut wolno Ci używać tylko lewej ręki. Udowodnij, że to wystarczy.
90|Ssiesz {d} palec tak, jakby to było coś zupełnie innego. Bez odwracania wzroku.
60|Kładziesz się na {l} całym ciałem i poruszasz biodrami bardzo wolno, ale nie dochodzi do niczego więcej.
0|Wybierasz jedno miejsce na {g} ciele, które zwykle pomijasz. Poświęcasz mu całą minutę.
120|Masujesz {d} pośladki naoliwionymi dłońmi. Kciuki za każdym razem kończą odrobinę bliżej środka.
0|Zostawiasz {d} malinkę w miejscu, którego nie zobaczy nikt poza Tobą.
60|Trzymasz {g} nadgarstki nad głową i całujesz szyję, dopóki {} nie zacznie się wić.
0|Rozbierasz się przed {i} tak wolno, jak potrafisz. Ostatnią rzecz oddajesz prosto do {g} ręki.
90|Liżesz linię od {g} kolana aż do pachwiny, raz jedną nogę, raz drugą. Na środku się nie zatrzymujesz.
0|Mówisz {d} trzy rzeczy, które najbardziej podniecają Cię w {g} ciele. Każdą z nich całujesz.
120|{} leży nieruchomo, a Ty robisz wszystko, żeby to złamać. Za każde drgnięcie zabierasz rękę na pięć sekund.
60|Całujesz {a} tak, jakbyście mieli się nie widzieć przez miesiąc. Dłonie trzymasz wyłącznie na {g} twarzy.
0|Kończysz zdanie: „Gdyby nikt nas nie widział, teraz bym…”. A potem to pokazujesz.
90|Wsuwasz dłoń pod {g} bieliznę i trzymasz ją tam całkowicie nieruchomo. To {} ma się poruszać.
0|Nagrywasz {d} głosówkę z tym, na co masz teraz ochotę. Odsłuchujecie ją razem i od razu kasujecie.
60|Wsuwasz {d} do ust swój palec i patrzysz, co z nim zrobi. Potem dotykasz nim {g} sutka.
180|Pieścisz {a} ustami w rytm jednej piosenki. Gdy piosenka się kończy, Ty też przestajesz.
0|Od teraz do następnego losowania wolno Ci mówić wyłącznie szeptem i wyłącznie nieprzyzwoicie.
60|Przyciskasz {a} do ściany i całujesz, a udo wsuwasz między {g} nogi.
0|Prosisz, żeby {} pokazał{x} Ci dłonią na Twojej dłoni, jak mocno i jak szybko. Potem powtarzasz to bez pomocy.
90|Masz zasłonięte oczy. Odnajdujesz ustami trzy miejsca, które wskaże {}: „cieplej”, „zimniej”.
60|Klękasz przed {i} i całujesz uda. Do środka wolno Ci dojść dopiero w ostatnich pięciu sekundach.
0|Wymieniasz szeptem miejsca w domu, w których jeszcze tego nie było. {} wybiera jedno i idziecie tam teraz.
120|Dajesz {d} masaż głowy i karku, siedząc nago za {g} plecami. Całe Twoje ciało ma dotykać {g} pleców.
60|Delikatnie gryziesz: płatek ucha, bark, biodro, wnętrze uda. Po każdym ugryzieniu pocałunek.
0|Dajesz {d} dziesięć klapsów. {} liczy na głos, a po dziesiątym całujesz każde zaczerwienione miejsce.
90|Rozprowadzasz olejek na {g} klatce piersiowej swoją klatką piersiową. Ręce nie pomagają.
0|{} wydaje Ci jedno polecenie na najbliższą minutę. Wykonujesz bez słowa sprzeciwu.
60|Ocierasz się o {g} udo i nie ukrywasz, jak bardzo Ci dobrze.
0|Wybierasz jeden gadżet i używasz go na {l} tam, gdzie zwykle się go nie używa.
120|Całujesz i ssiesz {d} sutki na zmianę: jeden delikatnie, drugi mocniej. {} mówi, który wygrywa.
0|Ustawiasz {a} przed lustrem, stajesz z tyłu i pieścisz. {} musi patrzeć w lustro przez cały czas.
60|Przeciągasz paznokciami po {g} plecach od karku po pośladki, raz ledwo wyczuwalnie, raz mocniej.
90|Karmisz {a} owocem albo czekoladą prosto z ust. Każdy kęs kończy się dłuższym pocałunkiem.
0|Wiążesz {d} dłonie szarfą, luźno, i przez trzy minuty robisz, co chcesz. Hasło bezpieczeństwa ustalacie wcześniej.
60|Pieścisz {a} wyłącznie czubkiem języka. Trasę wybierasz Ty, a tempo ma być irytująco wolne.
0|Pokazujesz {d}, jak pieścisz się, gdy nikt nie patrzy. Bez udawania i bez pośpiechu.
120|Rozgrzewasz usta ciepłą herbatą i całujesz {g} podbrzusze. Potem łyk zimnej wody i jeszcze raz to samo.
0|Zakładasz na siebie jedną rzecz z {g} szafy i nic poza nią. Zostaje na Tobie do końca.
60|Leżycie na boku, twarzą w twarz. Pieścisz {a} dłonią, a {} nie może zamknąć oczu ani na chwilę.
0|Opowiadasz {d} ze szczegółami Wasz najlepszy raz. W trakcie opowieści Twoja dłoń ilustruje, co się działo.
90|Całujesz {g} kark i plecy, a jedną ręką sięgasz do przodu. {} nie może się odwrócić.
0|Zadajesz {d} trzy bezwstydne pytania. Za każdą szczerą odpowiedź nagradzasz językiem.
180|Pieścisz {a} dłonią i co trzydzieści sekund całkowicie zmieniasz tempo.
60|Przytrzymujesz {g} biodra, żeby nie mogły się ruszyć, i całujesz tuż obok miejsca, w którym {} Cię chce.
0|Wchodzicie razem pod prysznic. Myjesz {a} samymi dłońmi i dokładniej, niż to konieczne.
90|Siadasz na {l} okrakiem w bieliźnie i kołyszesz biodrami tak, żeby {} zaczął{y} prosić o więcej.
0|Mówisz {d} „jeszcze nie” za każdym razem, gdy próbuje przyśpieszyć. Wytrzymaj co najmniej trzy razy.
`;
const DARE_HER = `
60|Ssiesz mu bez użycia rąk przez minutę. Dłonie trzymasz splecione za plecami.
90|Liżesz go od samej podstawy po czubek, jak lody, których nie wolno pogryźć. Ani razu nie bierzesz go do ust.
60|Bierzesz do ust tylko sam czubek i pracujesz wyłącznie językiem.
120|Pieścisz go ustami i cały czas patrzysz mu prosto w oczy. Gdy odwrócisz wzrok, zaczynasz od nowa.
0|Bierzesz go do ust, gdy jest jeszcze miękki, i zostajesz tak, aż poczujesz, jak rośnie.
60|Siadasz na nim i nie ruszasz biodrami. Pracują tylko Twoje mięśnie w środku.
90|Wsuwasz go między swoje piersi, a na górze za każdym razem czeka na niego Twój język.
0|Wsuwasz palec w siebie, a potem dajesz mu go do posmakowania.
60|Trzymasz jego dłonie na swoich piersiach i ocierasz się o niego pośladkami. Jemu nie wolno ruszyć biodrami.
120|Pieścisz go dwiema naoliwionymi dłońmi naraz: gdy jedna schodzi z góry, druga już zaczyna.
0|Siadasz mu na twarzy i mówisz, co ma robić. Schodzisz dopiero, gdy sama zechcesz.
60|Mruczysz z nim w ustach. Niski dźwięk, długi oddech, żadnego pośpiechu.
90|Wpuszczasz go tylko na centymetr i kręcisz biodrami. Głębiej wejdzie dopiero, gdy ładnie poprosi.
0|Zakładasz szpilki i nic poza nimi. Opierasz się o stół i patrzysz na niego przez ramię, dopóki nie podejdzie.
60|Pieścisz językiem jego jądra, a dłonią bardzo powoli przesuwasz po nim w górę i w dół.
120|Dosiadasz go tyłem i poruszasz się tak, żeby miał jak najlepszy widok. Jego ręce zostają pod głową.
0|Kładziesz jego dłoń na swoich majtkach, żeby poczuł, jak bardzo jesteś mokra. Potem odchodzisz na dziesięć kroków.
60|Owijasz go swoimi majtkami i pieścisz przez materiał.
90|Robisz mu dobrze ustami, ale przestajesz za każdym razem, gdy jęknie.
0|Doprowadzasz się na sam brzeg na jego oczach, a wykończenie oddajesz jego językowi.
60|Przesuwasz się po nim swoją wilgocią, w górę i w dół, ale nie wpuszczasz go do środka.
0|Mówisz mu, w którym miejscu ma dziś skończyć, i powtarzasz to za każdym razem, gdy zwolni.
90|Klękasz tyłem, wypinasz się i pieścisz się sama. On może tylko patrzeć i komentować.
120|Bierzesz go do ust tak głęboko, jak Ci wygodnie, i wracasz jak najwolniej. Liczysz powroty na palcach jego dłoni.
0|Dajesz mu taniec na kolanach do jednej piosenki. Jeśli Cię dotknie, piosenka leci od początku.
60|Trzymasz go w dłoni przy swoim policzku i mówisz mu, co za chwilę z nim zrobisz.
90|Ssiesz mu i jednocześnie pieścisz się sama. On ma słyszeć, że jest Ci dobrze.
0|Siadasz na blacie, rozchylasz nogi i przywołujesz go jednym palcem. Bez ani jednego słowa.
60|Zaciskasz go między udami, z odrobiną olejku, i kołyszesz biodrami w przód i w tył.
0|Wkładasz mu do kieszeni swoje majtki i zachowujesz się przez pięć minut, jakby nic się nie stało.
90|Dosiadasz go i zatrzymujesz się w połowie drogi. Tam zostajesz i poruszasz się tylko o centymetr.
0|Wybierasz pozycję, w której czujesz go najgłębiej, i ustawiasz Was w niej bez tłumaczenia.
60|Opuszczasz piersi na jego twarz i dajesz mu tylko tyle, ile zdoła złapać ustami.
120|Naprzemiennie: trzy ruchy ustami, trzy ruchy biodrami na nim. Jemu nie wolno wybierać, co woli.
0|Kładziesz się na brzuchu, zamykasz oczy i mówisz: „Zrób ze mną to, o czym myślisz od rana”.
60|Opuszkami palców zataczasz kółka na samym czubku, z dużą ilością lubrykantu. Nigdzie indziej go nie dotykasz.
0|Prowadzisz jego rękę i używasz jego palców dokładnie tak, jak używasz własnych.
90|Całujesz go namiętnie w usta i w tym samym czasie robisz mu dobrze dłonią. Jego jęki mają zostać w Twoich ustach.
0|Udajesz, że musicie być zupełnie cicho, bo ktoś śpi za ścianą. A potem robisz wszystko, żeby mu się nie udało.
60|Leżysz z głową na krawędzi łóżka i liżesz go od spodu. To Ty trzymasz jego biodra i ustalasz odległość.
120|Dosiadasz go i dyktujesz mu na głos, kiedy ma się unieść, a kiedy zamrzeć.
0|Zostawiasz ślad szminki w najniższym miejscu, do którego dosięgniesz ustami.
60|Palcem delikatnie uciskasz miejsce za jego jądrami, a ustami robisz to, co lubi najbardziej.
0|Prosisz go, żeby skończył dopiero wtedy, gdy powiesz jego imię. I długo go nie mówisz.
`;
const DARE_HIM = `
60|Liżesz ją bez użycia rąk przez minutę. Dłonie trzymasz za plecami.
120|Wypisujesz językiem na jej łechtaczce cały alfabet. Literę, przy której jęknie, powtarzasz do skutku.
60|Całujesz jej wargi dokładnie tak, jak całuje się usta: powoli i z językiem.
90|Zatrzymujesz język tuż przy łechtaczce i trzymasz go nieruchomo. Resztę robi ona biodrami.
0|Wchodzisz w nią tylko na sam początek i zostajesz tak, dopóki sama nie przyciągnie Cię głębiej.
60|Wchodzisz głęboko i ani drgniesz. Możesz tylko całować i szeptać, jak bardzo Ci w niej dobrze.
120|Dwa palce w środku, wolny ruch „chodź do mnie”, a usta wyżej. Tempo masz utrzymać co do sekundy.
0|Klękasz przed nią, gdy stoi, zakładasz sobie jej nogę na ramię i nie wstajesz, dopóki nie chwyci Cię za włosy.
60|Przesuwasz członkiem po jej łechtaczce w górę i w dół. Do środka nie wchodzisz, choćby prosiła.
90|Dziewięć płytkich pchnięć, jedno głębokie. Ona liczy na głos, a gdy się pomyli, zaczynasz od nowa.
0|Kładziesz ją na brzuchu i całujesz kręgosłup, kręg po kręgu, aż dojdziesz językiem dużo niżej.
60|Ssiesz delikatnie jej łechtaczkę i mruczysz. Ma poczuć wibracje, a nie nacisk.
120|Pieścisz ją palcami, a ona opowiada Ci swoją fantazję. Gdy przerywa opowieść, Ty też przerywasz.
0|Bierzesz ją na ręce i zanosisz tam, gdzie się jej nie spodziewa. Tam ją rozbierasz.
90|Całujesz piersi dookoła, coraz ciaśniejszym kołem. Do sutka docierasz dopiero w ostatnich dziesięciu sekundach.
60|Trzymasz całą dłoń na jej majtkach i tylko lekko dociskasz w rytmie jej oddechu.
0|Odsuwasz jej bieliznę na bok i nie zdejmujesz jej ani teraz, ani później.
120|Liżesz ją od tyłu, gdy klęczy. Jedną ręką trzymasz ją w talii, drugą sięgasz do przodu.
0|Doprowadzasz ją do samej krawędzi trzy razy. Za czwartym pytasz: „Teraz?” i czekasz na odpowiedź.
60|Chwytasz ją za biodra, odwracasz jednym ruchem i całujesz kark tak, żeby poczuła zęby.
90|Wchodzisz w nią tak wolno, że trwa to całe dziesięć sekund. Wychodzisz tak samo. I jeszcze raz.
0|Mówisz jej, że dziś kończysz dopiero po niej. I dotrzymujesz słowa.
60|Rozchylasz jej uda i tylko patrzysz. Mówisz na głos, co widzisz i co Ci to robi.
120|Trzymasz gadżet tam, gdzie lubi, i całujesz ją bez przerwy. Moc zwiększasz tylko wtedy, gdy poprosi.
0|Siadasz na krześle i czekasz. Ona ma się na Tobie poruszać, a Tobie nie wolno jej dotknąć, choćby korciło.
60|Drażnisz jej sutek językiem, a drugi w tym samym rytmie palcami. Potem zamiana.
90|Podkładasz poduszkę pod jej biodra i liżesz szerokim, płaskim językiem. Bardzo wolno, z dołu do góry.
0|Opierasz ją o stół, kucasz za nią i robisz to, na co masz ochotę od początku wieczoru.
60|Wsuwasz w nią jeden palec i nie poruszasz nim. Ona ma go ścisnąć pięć razy, zanim dostanie drugi.
120|Kładziesz głowę między jej udami i liżesz dokładnie tak, jak dyktuje: „wyżej”, „wolniej”, „tak zostań”.
0|Ściągasz jej majtki, chowasz do kieszeni i oddajesz dopiero jutro.
90|Pieścisz ją, stojąc za nią: jedna dłoń na piersi, druga między nogami, usta przy uchu.
60|Uderzasz lekko członkiem o jej łechtaczkę, w nierównym rytmie, żeby nie wiedziała, kiedy będzie następny raz.
0|Zatrzymujesz się w najlepszym momencie, wychodzisz i kończysz dzieło językiem.
120|Kładziesz jej nogi na swoich ramionach i całujesz kostki, łydki i kolana, nie przerywając ruchu biodrami.
0|Mówisz jej cztery zdania o tym, jak smakuje, jak pachnie, jak brzmi i jak wygląda, gdy dochodzi.
60|Przykładasz kciuk do jej łechtaczki i trzymasz lekki, stały nacisk. Poruszasz się tylko w środku.
90|Dajesz jej klapsa, potem głaszczesz, potem liżesz. W tej kolejności, ale w nieprzewidywalnym tempie.
0|Pieścisz się nad nią i pozwalasz jej zdecydować, gdzie i kiedy skończysz.
60|Trzymasz jej włosy zebrane w dłoni, blisko skóry, i prowadzisz jej pocałunek tak, jak chcesz.
120|Liżesz ją, a wolną ręką sięgasz do jej ust. Ma ssać Twoje palce w tym samym rytmie.
0|Budujesz napięcie bez dotyku: opowiadasz jej ze szczegółami, co zrobisz, gdy skończysz mówić. Mówisz co najmniej minutę.
60|Leżysz na plecach i wysuwasz język. Ona siada i robi z nim, co chce.
0|Obracasz ją na bok, przytulasz od tyłu i kochasz się z nią tak wolno, żeby pierwsza powiedziała „szybciej”.
`;
const dareRows = (t, who, partner) => t.trim().split("\n").map(r => { const i = r.indexOf("|"); return { sec: +r.slice(0, i), text: r.slice(i + 1).replace("{x}", partner === "ona" ? "a" : "").replace("zaczął{y}", partner === "ona" ? "zaczęła" : "zaczął").replace(/\{([gdainl]?)\}/g, (_, f) => FORMS[partner][f]).replace(/(^|[.!?…]\s+)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase()), who }; });
let DARES; // powstaje przy pierwszym użyciu, bo FORMS jest w scenarios.js
const dares = () => DARES ??= { ona: [...dareRows(DARE_HER, "ona", "on"), ...dareRows(DARE_BOTH, "ona", "on")], on: [...dareRows(DARE_HIM, "on", "ona"), ...dareRows(DARE_BOTH, "on", "ona")] };
const dare = { mode: "ona", now: null, left: { on: [], ona: [] }, end: 0, tick: null };
const mmss = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const stopDare = () => { clearInterval(dare.tick); dare.tick = null; };
// Każde wyzwanie wraca dopiero wtedy, gdy przejdą wszystkie pozostałe.
function nextDare() {
  stopDare(); const last = dare.now, who = dare.mode !== "swap" ? dare.mode : last ? (last.who === "ona" ? "on" : "ona") : oneOf(["on", "ona"]);
  if (!dare.left[who].length) dare.left[who] = dares()[who].map((_, i) => i).filter(i => dares()[who][i] !== last);
  dare.now = dares()[who][dare.left[who].splice(Math.floor(Math.random() * dare.left[who].length), 1)[0]];
}
function dareHtml() {
  const d = dare.now, n = { ona: "niej", on: "niego" };
  return `${head("Wyzwania", "", "Zamknij")}<div>${scenSeg("daremode", dare.mode, [["ona", "Dla niej"], ["on", "Dla niego"], ["swap", "Na zmianę"]])}
  <p class="mut">${dare.mode === "swap" ? "Raz zadanie dostaje ona, raz on." : `Zadanie wykonuje ${dare.mode === "ona" ? "ona" : "on"}.`}</p>
  <div class="recap dare" aria-live="polite">${d ? `<span>Wyzwanie dla ${n[d.who]}</span><p>${esc(d.text)}</p>${d.sec ? `<button data-act="daretime" id="dare-clock">▶ Start ${mmss(d.sec)}</button>` : ""}` : `<b>🔥</b><p>Gotowi?</p>`}</div>
  <div class="stack"><button class="btn" data-act="dareroll">${!d ? "🎲 Losuj wyzwanie" : dare.mode === "swap" ? `🎲 Teraz dla ${n[d.who === "ona" ? "on" : "ona"]}` : "🎲 Losuj następne"}</button></div>
  <p class="mut">Oboje musicie mieć na to ochotę. Każde wyzwanie można pominąć albo zmienić po swojemu.</p></div>`;
}
const dareActs = {
  dares: () => { dare.now = null; openSheet({ html: dareHtml, onclose: stopDare }); },
  daremode: v => { if (dare.mode === v) return; stopDare(); dare.mode = v; dare.now = null; draw(); },
  dareroll: () => { nextDare(); draw(); sheets.at(-1).el.scrollTop = 0; },
  daretime: () => {
    if (dare.tick) { stopDare(); return draw(); }
    dare.end = Date.now() + dare.now.sec * 1000;
    const show = () => { const el = $("#dare-clock"), left = Math.ceil((dare.end - Date.now()) / 1000); if (!el) return stopDare(); if (left > 0) el.textContent = `■ ${mmss(left)}`; else { stopDare(); el.textContent = "✓ Czas minął · jeszcze raz"; navigator.vibrate?.(300); toast("Czas minął"); } };
    dare.tick = setInterval(show, 250); show();
  },
};
