/* Wyzwania. Wiersz: poziom (L łagodne, G gorące, O ostre) i sekundy (0 = bez limitu) | tekst do osoby, która wykonuje zadanie.
   Formy partnera jak w scenarios.js: {} on/ona, {a} go/ją, {d} mu/jej, {g} jego/jej, {i} nim/nią, {n} niego/nią, {l} nim/niej. */
const DARE_BOTH = `
L60|Całujesz {a} po całym ciele, ale omijasz usta i miejsca intymne. Jeśli {} poprosi o więcej, czas liczy się od nowa.
L60|Zbliżasz usta do {g} ust na milimetr i zostajesz tak przez minutę. Kto pierwszy pocałuje, przegrywa i spełnia jedno życzenie.
L120|Pieścisz {a} samym oddechem: szyja, brzuch, wewnętrzna strona ud. Bez dotyku.
L0|Szepczesz {d} do ucha dokładnie, co zrobisz za chwilę. Potem robisz tylko połowę.
G60|Zdejmujesz {d} bieliznę samymi zębami. Ręce trzymasz za plecami.
G90|Wodzisz kostką lodu po {g} ciele, a mokry ślad osuszasz językiem.
G0|Zasłaniasz {d} oczy i dotykasz pięcioma różnymi rzeczami. {} zgaduje, czym. Za każdy błąd dostaje klapsa.
G120|Pieścisz {a} przez bieliznę samymi ustami. Bielizna zostaje na miejscu.
L0|Mówisz {d} swoją fantazję, o której jeszcze nie było mowy. Patrzysz przy tym prosto w oczy.
O60|Siadasz naprzeciwko i pieścisz się powoli. {} patrzy, ale nie może dotknąć ani siebie, ani Ciebie.
O180|Doprowadzasz {a} dłonią prawie na szczyt, a potem zabierasz rękę i całujesz w czoło.
L60|Piszesz językiem na {g} brzuchu jedno słowo. {} musi je odgadnąć, inaczej piszesz niżej.
G0|Przez następne pięć minut wolno Ci używać tylko lewej ręki. Udowodnij, że to wystarczy.
G90|Ssiesz {d} palec tak, jakby to było coś zupełnie innego. Bez odwracania wzroku.
G60|Kładziesz się na {l} całym ciałem i poruszasz biodrami bardzo wolno, ale nie dochodzi do niczego więcej.
L0|Wybierasz jedno miejsce na {g} ciele, które zwykle pomijasz. Poświęcasz mu całą minutę.
G120|Masujesz {d} pośladki naoliwionymi dłońmi. Kciuki za każdym razem kończą odrobinę bliżej środka.
L0|Zostawiasz {d} malinkę w miejscu, którego nie zobaczy nikt poza Tobą.
G60|Trzymasz {g} nadgarstki nad głową i całujesz szyję, dopóki {} nie zacznie się wić.
L0|Rozbierasz się przed {i} tak wolno, jak potrafisz. Ostatnią rzecz oddajesz prosto do {g} ręki.
G90|Liżesz linię od {g} kolana aż do pachwiny, raz jedną nogę, raz drugą. Na środku się nie zatrzymujesz.
L0|Mówisz {d} trzy rzeczy, które najbardziej podniecają Cię w {g} ciele. Każdą z nich całujesz.
G120|{} leży nieruchomo, a Ty robisz wszystko, żeby to złamać. Za każde drgnięcie zabierasz rękę na pięć sekund.
L60|Całujesz {a} tak, jakbyście mieli się nie widzieć przez miesiąc. Dłonie trzymasz wyłącznie na {g} twarzy.
L0|Kończysz zdanie: „Gdyby nikt nas nie widział, teraz bym…”. A potem to pokazujesz.
G90|Wsuwasz dłoń pod {g} bieliznę i trzymasz ją tam całkowicie nieruchomo. To {} ma się poruszać.
L0|Nagrywasz {d} głosówkę z tym, na co masz teraz ochotę. Odsłuchujecie ją razem i od razu kasujecie.
G60|Wsuwasz {d} do ust swój palec i patrzysz, co z nim zrobi. Potem dotykasz nim {g} sutka.
O180|Pieścisz {a} ustami w rytm jednej piosenki. Gdy piosenka się kończy, Ty też przestajesz.
L0|Od teraz do następnego losowania wolno Ci mówić wyłącznie szeptem i wyłącznie nieprzyzwoicie.
G60|Przyciskasz {a} do ściany i całujesz, a udo wsuwasz między {g} nogi.
G0|Prosisz, żeby {} pokazał{x} Ci dłonią na Twojej dłoni, jak mocno i jak szybko. Potem powtarzasz to bez pomocy.
L90|Masz zasłonięte oczy. Odnajdujesz ustami trzy miejsca, które wskaże {}: „cieplej”, „zimniej”.
G60|Klękasz przed {i} i całujesz uda. Do środka wolno Ci dojść dopiero w ostatnich pięciu sekundach.
G0|Wymieniasz szeptem miejsca w domu, w których jeszcze tego nie było. {} wybiera jedno i idziecie tam teraz.
L120|Dajesz {d} masaż głowy i karku, siedząc nago za {g} plecami. Całe Twoje ciało ma dotykać {g} pleców.
L60|Delikatnie gryziesz: płatek ucha, bark, biodro, wnętrze uda. Po każdym ugryzieniu pocałunek.
O0|Dajesz {d} dziesięć klapsów. {} liczy na głos, a po dziesiątym całujesz każde zaczerwienione miejsce.
G90|Rozprowadzasz olejek na {g} klatce piersiowej swoją klatką piersiową. Ręce nie pomagają.
O0|{} wydaje Ci jedno polecenie na najbliższą minutę. Wykonujesz bez słowa sprzeciwu.
G60|Ocierasz się o {g} udo i nie ukrywasz, jak bardzo Ci dobrze.
O0|Wybierasz jeden gadżet i używasz go na {l} tam, gdzie zwykle się go nie używa.
G120|Całujesz i ssiesz {d} sutki na zmianę: jeden delikatnie, drugi mocniej. {} mówi, który wygrywa.
O0|Ustawiasz {a} przed lustrem, stajesz z tyłu i pieścisz. {} musi patrzeć w lustro przez cały czas.
L60|Przeciągasz paznokciami po {g} plecach od karku po pośladki, raz ledwo wyczuwalnie, raz mocniej.
L90|Karmisz {a} owocem albo czekoladą prosto z ust. Każdy kęs kończy się dłuższym pocałunkiem.
O0|Wiążesz {d} dłonie szarfą, luźno, i przez trzy minuty robisz, co chcesz. Hasło bezpieczeństwa ustalacie wcześniej.
G60|Pieścisz {a} wyłącznie czubkiem języka. Trasę wybierasz Ty, a tempo ma być irytująco wolne.
O0|Pokazujesz {d}, jak pieścisz się, gdy nikt nie patrzy. Bez udawania i bez pośpiechu.
G120|Rozgrzewasz usta ciepłą herbatą i całujesz {g} podbrzusze. Potem łyk zimnej wody i jeszcze raz to samo.
L0|Zakładasz na siebie jedną rzecz z {g} szafy i nic poza nią. Zostaje na Tobie do końca.
G60|Leżycie na boku, twarzą w twarz. Pieścisz {a} dłonią, a {} nie może zamknąć oczu ani na chwilę.
G0|Opowiadasz {d} ze szczegółami Wasz najlepszy raz. W trakcie opowieści Twoja dłoń ilustruje, co się działo.
G90|Całujesz {g} kark i plecy, a jedną ręką sięgasz do przodu. {} nie może się odwrócić.
L0|Zadajesz {d} trzy bezwstydne pytania. Za każdą szczerą odpowiedź nagradzasz językiem.
G180|Pieścisz {a} dłonią i co trzydzieści sekund całkowicie zmieniasz tempo.
G60|Przytrzymujesz {g} biodra, żeby nie mogły się ruszyć, i całujesz tuż obok miejsca, w którym {} Cię chce.
L0|Wchodzicie razem pod prysznic. Myjesz {a} samymi dłońmi i dokładniej, niż to konieczne.
G90|Siadasz na {l} okrakiem w bieliźnie i kołyszesz biodrami tak, żeby {} zaczął{y} prosić o więcej.
O0|Mówisz {d} „jeszcze nie” za każdym razem, gdy próbuje przyśpieszyć. Wytrzymaj co najmniej trzy razy.
`;
const DARE_HER = `
O60|Ssiesz mu bez użycia rąk przez minutę. Dłonie trzymasz splecione za plecami.
O90|Liżesz go od samej podstawy po czubek, jak lody, których nie wolno pogryźć. Ani razu nie bierzesz go do ust.
O60|Bierzesz do ust tylko sam czubek i pracujesz wyłącznie językiem.
O120|Pieścisz go ustami i cały czas patrzysz mu prosto w oczy. Gdy odwrócisz wzrok, zaczynasz od nowa.
O0|Bierzesz go do ust, gdy jest jeszcze miękki, i zostajesz tak, aż poczujesz, jak rośnie.
O60|Siadasz na nim i nie ruszasz biodrami. Pracują tylko Twoje mięśnie w środku.
O90|Wsuwasz go między swoje piersi, a na górze za każdym razem czeka na niego Twój język.
O0|Wsuwasz palec w siebie, a potem dajesz mu go do posmakowania.
G60|Trzymasz jego dłonie na swoich piersiach i ocierasz się o niego pośladkami. Jemu nie wolno ruszyć biodrami.
G120|Pieścisz go dwiema naoliwionymi dłońmi naraz: gdy jedna schodzi z góry, druga już zaczyna.
O0|Siadasz mu na twarzy i mówisz, co ma robić. Schodzisz dopiero, gdy sama zechcesz.
O60|Mruczysz z nim w ustach. Niski dźwięk, długi oddech, żadnego pośpiechu.
O90|Wpuszczasz go tylko na centymetr i kręcisz biodrami. Głębiej wejdzie dopiero, gdy ładnie poprosi.
G0|Zakładasz szpilki i nic poza nimi. Opierasz się o stół i patrzysz na niego przez ramię, dopóki nie podejdzie.
O60|Pieścisz językiem jego jądra, a dłonią bardzo powoli przesuwasz po nim w górę i w dół.
O120|Dosiadasz go tyłem i poruszasz się tak, żeby miał jak najlepszy widok. Jego ręce zostają pod głową.
G0|Kładziesz jego dłoń na swoich majtkach, żeby poczuł, jak bardzo jesteś mokra. Potem odchodzisz na dziesięć kroków.
G60|Owijasz go swoimi majtkami i pieścisz przez materiał.
O90|Robisz mu dobrze ustami, ale przestajesz za każdym razem, gdy jęknie.
O0|Doprowadzasz się na sam brzeg na jego oczach, a wykończenie oddajesz jego językowi.
G60|Przesuwasz się po nim swoją wilgocią, w górę i w dół, ale nie wpuszczasz go do środka.
O0|Mówisz mu, w którym miejscu ma dziś skończyć, i powtarzasz to za każdym razem, gdy zwolni.
O90|Klękasz tyłem, wypinasz się i pieścisz się sama. On może tylko patrzeć i komentować.
O120|Bierzesz go do ust tak głęboko, jak Ci wygodnie, i wracasz jak najwolniej. Liczysz powroty na palcach jego dłoni.
G0|Dajesz mu taniec na kolanach do jednej piosenki. Jeśli Cię dotknie, piosenka leci od początku.
G60|Trzymasz go w dłoni przy swoim policzku i mówisz mu, co za chwilę z nim zrobisz.
O90|Ssiesz mu i jednocześnie pieścisz się sama. On ma słyszeć, że jest Ci dobrze.
G0|Siadasz na blacie, rozchylasz nogi i przywołujesz go jednym palcem. Bez ani jednego słowa.
G60|Zaciskasz go między udami, z odrobiną olejku, i kołyszesz biodrami w przód i w tył.
L0|Wkładasz mu do kieszeni swoje majtki i zachowujesz się przez pięć minut, jakby nic się nie stało.
O90|Dosiadasz go i zatrzymujesz się w połowie drogi. Tam zostajesz i poruszasz się tylko o centymetr.
O0|Wybierasz pozycję, w której czujesz go najgłębiej, i ustawiasz Was w niej bez tłumaczenia.
G60|Opuszczasz piersi na jego twarz i dajesz mu tylko tyle, ile zdoła złapać ustami.
O120|Naprzemiennie: trzy ruchy ustami, trzy ruchy biodrami na nim. Jemu nie wolno wybierać, co woli.
O0|Kładziesz się na brzuchu, zamykasz oczy i mówisz: „Zrób ze mną to, o czym myślisz od rana”.
G60|Opuszkami palców zataczasz kółka na samym czubku, z dużą ilością lubrykantu. Nigdzie indziej go nie dotykasz.
G0|Prowadzisz jego rękę i używasz jego palców dokładnie tak, jak używasz własnych.
G90|Całujesz go namiętnie w usta i w tym samym czasie robisz mu dobrze dłonią. Jego jęki mają zostać w Twoich ustach.
G0|Udajesz, że musicie być zupełnie cicho, bo ktoś śpi za ścianą. A potem robisz wszystko, żeby mu się nie udało.
O60|Leżysz z głową na krawędzi łóżka i liżesz go od spodu. To Ty trzymasz jego biodra i ustalasz odległość.
O120|Dosiadasz go i dyktujesz mu na głos, kiedy ma się unieść, a kiedy zamrzeć.
L0|Zostawiasz ślad szminki w najniższym miejscu, do którego dosięgniesz ustami.
O60|Palcem delikatnie uciskasz miejsce za jego jądrami, a ustami robisz to, co lubi najbardziej.
O0|Prosisz go, żeby skończył dopiero wtedy, gdy powiesz jego imię. I długo go nie mówisz.
L60|Siadasz mu na kolanach, rozpinasz jego koszulę guzik po guziku i całujesz każdy odsłonięty kawałek skóry.
L0|Zakładasz jego koszulę na gołe ciało i przechodzisz przed nim tak, jakbyś szukała czegoś na najniższej półce.
L60|Przesuwasz końcówkami włosów po jego klatce, brzuchu i udach. Nie używasz niczego innego.
L0|Szepczesz mu, jakiej bielizny dziś na sobie nie masz, i nie pozwalasz sprawdzić przez całą minutę.
L90|Siadasz przed nim tyłem, a on ma rozpiąć Ci stanik ustami. Ty mu tego nie ułatwiasz.
L60|Całujesz jego dłoń: wnętrze, nadgarstek i każdy palec z osobna. Wzrok masz cały czas wbity w jego oczy.
L0|Wybierasz swoją najładniejszą bieliznę i pytasz go, czy wolałby ją zobaczyć na Tobie, czy na podłodze.
L60|Tańczysz z nim bardzo blisko, bez muzyki. Biodra mają mówić więcej niż usta.
L0|Smarujesz usta czymś słodkim i pozwalasz mu zgadywać smak tak długo, aż trafi.
L90|Leżysz na nim i całujesz tylko jego szyję. Gdy poczujesz pod sobą, że działa, uśmiechasz się i nie przestajesz.
O120|Klękasz, otwierasz usta i czekasz. To on decyduje, kiedy i jak wolno, a dwa klepnięcia w udo znaczą stop.
O0|Przechylasz się przez jego kolana i prosisz o pięć klapsów. Po każdym mówisz, czy następny ma być mocniejszy.
O0|Przywiązujesz mu ręce do wezgłowia, luźno, i używasz go dla własnej przyjemności. On dochodzi dopiero po Tobie.
O90|Pieścisz go ustami do samej krawędzi, przestajesz, liczysz do dziesięciu i zaczynasz od nowa. I tak aż do końca czasu.
O0|Przez dziesięć minut odpowiadasz na każde jego polecenie tylko „tak” albo „czerwone”. „Czerwone” przerywa zabawę.
O60|Wsuwasz w siebie gadżet, a jego bierzesz do ust. Oba rytmy mają być takie same.
`;
const DARE_HIM = `
O60|Liżesz ją bez użycia rąk przez minutę. Dłonie trzymasz za plecami.
O120|Wypisujesz językiem na jej łechtaczce cały alfabet. Literę, przy której jęknie, powtarzasz do skutku.
O60|Całujesz jej wargi dokładnie tak, jak całuje się usta: powoli i z językiem.
O90|Zatrzymujesz język tuż przy łechtaczce i trzymasz go nieruchomo. Resztę robi ona biodrami.
O0|Wchodzisz w nią tylko na sam początek i zostajesz tak, dopóki sama nie przyciągnie Cię głębiej.
O60|Wchodzisz głęboko i ani drgniesz. Możesz tylko całować i szeptać, jak bardzo Ci w niej dobrze.
O120|Dwa palce w środku, wolny ruch „chodź do mnie”, a usta wyżej. Tempo masz utrzymać co do sekundy.
O0|Klękasz przed nią, gdy stoi, zakładasz sobie jej nogę na ramię i nie wstajesz, dopóki nie chwyci Cię za włosy.
G60|Przesuwasz członkiem po jej łechtaczce w górę i w dół. Do środka nie wchodzisz, choćby prosiła.
O90|Dziewięć płytkich pchnięć, jedno głębokie. Ona liczy na głos, a gdy się pomyli, zaczynasz od nowa.
G0|Kładziesz ją na brzuchu i całujesz kręgosłup, kręg po kręgu, aż dojdziesz językiem dużo niżej.
O60|Ssiesz delikatnie jej łechtaczkę i mruczysz. Ma poczuć wibracje, a nie nacisk.
G120|Pieścisz ją palcami, a ona opowiada Ci swoją fantazję. Gdy przerywa opowieść, Ty też przerywasz.
L0|Bierzesz ją na ręce i zanosisz tam, gdzie się jej nie spodziewa. Tam ją rozbierasz.
G90|Całujesz piersi dookoła, coraz ciaśniejszym kołem. Do sutka docierasz dopiero w ostatnich dziesięciu sekundach.
G60|Trzymasz całą dłoń na jej majtkach i tylko lekko dociskasz w rytmie jej oddechu.
O0|Odsuwasz jej bieliznę na bok i nie zdejmujesz jej ani teraz, ani później.
O120|Liżesz ją od tyłu, gdy klęczy. Jedną ręką trzymasz ją w talii, drugą sięgasz do przodu.
O0|Doprowadzasz ją do samej krawędzi trzy razy. Za czwartym pytasz: „Teraz?” i czekasz na odpowiedź.
G60|Chwytasz ją za biodra, odwracasz jednym ruchem i całujesz kark tak, żeby poczuła zęby.
O90|Wchodzisz w nią tak wolno, że trwa to całe dziesięć sekund. Wychodzisz tak samo. I jeszcze raz.
O0|Mówisz jej, że dziś kończysz dopiero po niej. I dotrzymujesz słowa.
G60|Rozchylasz jej uda i tylko patrzysz. Mówisz na głos, co widzisz i co Ci to robi.
G120|Trzymasz gadżet tam, gdzie lubi, i całujesz ją bez przerwy. Moc zwiększasz tylko wtedy, gdy poprosi.
G0|Siadasz na krześle i czekasz. Ona ma się na Tobie poruszać, a Tobie nie wolno jej dotknąć, choćby korciło.
G60|Drażnisz jej sutek językiem, a drugi w tym samym rytmie palcami. Potem zamiana.
O90|Podkładasz poduszkę pod jej biodra i liżesz szerokim, płaskim językiem. Bardzo wolno, z dołu do góry.
O0|Opierasz ją o stół, kucasz za nią i robisz to, na co masz ochotę od początku wieczoru.
O60|Wsuwasz w nią jeden palec i nie poruszasz nim. Ona ma go ścisnąć pięć razy, zanim dostanie drugi.
O120|Kładziesz głowę między jej udami i liżesz dokładnie tak, jak dyktuje: „wyżej”, „wolniej”, „tak zostań”.
L0|Ściągasz jej majtki, chowasz do kieszeni i oddajesz dopiero jutro.
G90|Pieścisz ją, stojąc za nią: jedna dłoń na piersi, druga między nogami, usta przy uchu.
O60|Uderzasz lekko członkiem o jej łechtaczkę, w nierównym rytmie, żeby nie wiedziała, kiedy będzie następny raz.
O0|Zatrzymujesz się w najlepszym momencie, wychodzisz i kończysz dzieło językiem.
O120|Kładziesz jej nogi na swoich ramionach i całujesz kostki, łydki i kolana, nie przerywając ruchu biodrami.
G0|Mówisz jej cztery zdania o tym, jak smakuje, jak pachnie, jak brzmi i jak wygląda, gdy dochodzi.
O60|Przykładasz kciuk do jej łechtaczki i trzymasz lekki, stały nacisk. Poruszasz się tylko w środku.
O90|Dajesz jej klapsa, potem głaszczesz, potem liżesz. W tej kolejności, ale w nieprzewidywalnym tempie.
O0|Pieścisz się nad nią i pozwalasz jej zdecydować, gdzie i kiedy skończysz.
G60|Trzymasz jej włosy zebrane w dłoni, blisko skóry, i prowadzisz jej pocałunek tak, jak chcesz.
O120|Liżesz ją, a wolną ręką sięgasz do jej ust. Ma ssać Twoje palce w tym samym rytmie.
L0|Budujesz napięcie bez dotyku: opowiadasz jej ze szczegółami, co zrobisz, gdy skończysz mówić. Mówisz co najmniej minutę.
O60|Leżysz na plecach i wysuwasz język. Ona siada i robi z nim, co chce.
G0|Obracasz ją na bok, przytulasz od tyłu i kochasz się z nią tak wolno, żeby pierwsza powiedziała „szybciej”.
L60|Rozpinasz jej sukienkę albo bluzkę tak wolno, że sama zaczyna Ci pomagać. Wtedy zaczynasz od nowa.
L60|Stajesz za nią, odgarniasz włosy i całujesz kark. Dłonie trzymasz grzecznie na jej talii.
L0|Klękasz i zdejmujesz jej buty oraz skarpetki albo pończochy. Każdą stopę kończysz pocałunkiem w kostkę.
L90|Rysujesz palcem po jej nagich plecach. Ona zgaduje rysunek, a za każdy trafiony całujesz ją w to samo miejsce.
L0|Mówisz jej, w którym momencie dnia pomyślałeś o niej nago i co dokładnie było w tej myśli.
L60|Całujesz wnętrze jej nadgarstka i idziesz w górę aż do obojczyka. Druga ręka czeka na swoją kolej.
L0|Zdejmujesz koszulkę, przyciągasz ją do siebie i tańczycie do jednej wolnej piosenki. Bez pośpiechu i bez żartów.
L120|Masujesz jej stopy i łydki. Wyżej wolno Ci wejść dopiero wtedy, gdy sama rozchyli kolana.
L0|Całujesz ją w środku jej zdania, tak żeby zapomniała, co mówiła. Potem prosisz, żeby dokończyła.
L60|Opierasz czoło o jej czoło i opowiadasz szeptem, od czego dziś zaczniesz. Dotknąć wolno Ci tylko jej włosów.
O0|Kładziesz ją sobie przez kolana i dajesz pięć klapsów. Między nimi sprawdzasz palcami, jak bardzo jej się podoba.
O0|Przywiązujesz jej nadgarstki do wezgłowia, luźno, i liżesz ją tak długo, aż dojdzie. A potem pytasz, czy jeszcze raz.
O90|Bierzesz ją mocno od tyłu, jedną ręką trzymasz włosy blisko skóry i mówisz do ucha, co o niej myślisz.
O120|Ustawiasz ją na czworakach i drażnisz na zmianę językiem i samym czubkiem. Wchodzisz dopiero, gdy poprosi pełnym zdaniem.
O0|Przez dziesięć minut decydujesz o każdym jej ruchu. Ona odpowiada tylko „tak” albo „czerwone”, a „czerwone” przerywa zabawę.
O60|Wsuwasz w nią gadżet i nie ruszasz nim, tylko liżesz obok. Ma wytrzymać bez ruchu do końca czasu.
`;
const dareRows = (t, who, partner) => t.trim().split("\n").map(r => { const i = r.indexOf("|"); return { level: r[0], sec: +r.slice(1, i), text: r.slice(i + 1).replace("{x}", partner === "ona" ? "a" : "").replace("zaczął{y}", partner === "ona" ? "zaczęła" : "zaczął").replace(/\{([gdainl]?)\}/g, (_, f) => FORMS[partner][f]).replace(/(^|[.!?…]\s+)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase()), who }; });
let DARES; // powstaje przy pierwszym użyciu, bo FORMS jest w scenarios.js
const dares = () => DARES ??= { ona: [...dareRows(DARE_HER, "ona", "on"), ...dareRows(DARE_BOTH, "ona", "on")], on: [...dareRows(DARE_HIM, "on", "ona"), ...dareRows(DARE_BOTH, "on", "ona")] };
const LEVELS = { "": ["Wszystkie", ""], L: ["Łagodne", "💋"], G: ["Gorące", "🔥"], O: ["Ostre", "🌶️"] };
const dare = { mode: "ona", level: "", now: null, left: {}, end: 0, tick: null };
const mmss = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const stopDare = () => { clearInterval(dare.tick); dare.tick = null; };
// Każde wyzwanie wraca dopiero wtedy, gdy przejdą wszystkie pozostałe.
function nextDare() {
  stopDare(); const last = dare.now, who = dare.mode !== "swap" ? dare.mode : last ? (last.who === "ona" ? "on" : "ona") : oneOf(["on", "ona"]);
  const key = who + dare.level, all = dares()[who].filter(d => !dare.level || d.level === dare.level);
  if (!dare.left[key]?.length) dare.left[key] = all.filter(d => d !== last);
  dare.now = dare.left[key].splice(Math.floor(Math.random() * dare.left[key].length), 1)[0];
}
function dareHtml() {
  const d = dare.now, n = { ona: "niej", on: "niego" };
  return `${head("Wyzwania", "", "Zamknij")}<div>${scenSeg("daremode", dare.mode, [["ona", "Dla niej"], ["on", "Dla niego"], ["swap", "Na zmianę"]])}${scenSeg("darelevel", dare.level, Object.entries(LEVELS).map(([k, [n]]) => [k, n]))}
  <p class="mut">${dare.mode === "swap" ? "Raz zadanie dostaje ona, raz on." : `Zadanie wykonuje ${dare.mode === "ona" ? "ona" : "on"}.`}</p>
  <div class="recap dare" aria-live="polite">${d ? `<span>Dla ${n[d.who]} · ${LEVELS[d.level][1]} ${LEVELS[d.level][0].toLowerCase()}</span><p>${esc(d.text)}</p>${d.sec ? `<button data-act="daretime" id="dare-clock">▶ Start ${mmss(d.sec)}</button>` : ""}` : `<b>🔥</b><p>Gotowi?</p>`}</div>
  <div class="stack"><button class="btn" data-act="dareroll">${!d ? "🎲 Losuj wyzwanie" : dare.mode === "swap" ? `🎲 Teraz dla ${n[d.who === "ona" ? "on" : "ona"]}` : "🎲 Losuj następne"}</button></div>
  <p class="mut">Oboje musicie mieć na to ochotę. Każde wyzwanie można pominąć albo zmienić po swojemu.${["", "O"].includes(dare.level) ? " Przed ostrymi ustalcie hasło, po którym od razu przestajecie." : ""}</p></div>`;
}
const dareActs = {
  dares: () => { dare.now = null; openSheet({ html: dareHtml, onclose: stopDare }); },
  daremode: v => { if (dare.mode === v) return; stopDare(); dare.mode = v; dare.now = null; draw(); },
  darelevel: v => { if (dare.level === v) return; stopDare(); dare.level = v; if (dare.now && v && dare.now.level !== v) dare.now = null; draw(); },
  dareroll: () => { nextDare(); draw(); sheets.at(-1).el.scrollTop = 0; },
  daretime: () => {
    if (dare.tick) { stopDare(); return draw(); }
    dare.end = Date.now() + dare.now.sec * 1000;
    const show = () => { const el = $("#dare-clock"), left = Math.ceil((dare.end - Date.now()) / 1000); if (!el) return stopDare(); if (left > 0) el.textContent = `■ ${mmss(left)}`; else { stopDare(); el.textContent = "✓ Czas minął · jeszcze raz"; navigator.vibrate?.(300); toast("Czas minął"); } };
    dare.tick = setInterval(show, 250); show();
  },
};
