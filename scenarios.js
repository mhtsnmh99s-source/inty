/* Scenariusze: teksty i losowanie. Korzysta z danych i funkcji z app.js, compare.js i extra.js.
   Wiersz: tytuł | miejsca | początek | gra wstępna | zwrot. {L} = kto prowadzi, {P} = druga osoba; końcówki: g = jego/jej, d = mu/jej, a = go/ją, i = nim/nią, n = niego/nią, l = nim/niej. */
const PLACE_CODE = { S: "Sypialnia", L: "Salon", K: "Kuchnia", B: "Łazienka", P: "Prysznic", W: "Wanna", U: "U partnera / partnerki", H: "Hotel", C: "Samochód", O: "Plener", E: "Plaża", N: "Namiot", J: "Jacuzzi / basen", F: "Biuro" };
const MOODS = {
  wanilia: { name: "Wanilia", icon: "🤍", about: "Czule i spokojnie", cats: ["twarza", "bok", "jezdziec", "siedzace", "kamasutra"],
    go: ["Bez pośpiechu, w jednym rytmie.", "Patrzcie na siebie i trzymajcie się za ręce.", "Zacznijcie bardzo powoli i przyspieszajcie dopiero, gdy oboje tego chcecie.", "Zostańcie blisko, skóra przy skórze.", "Mówcie sobie, co jest teraz najprzyjemniejsze."],
    end: ["Zostańcie w objęciach, aż oddechy się uspokoją.", "Wtulcie się w siebie i powiedzcie po jednej rzeczy, która była najlepsza.", "Długi pocałunek i wspólne leżenie bez telefonów."],
    rows: `Powolny wieczór | SLUH | Wyłączcie telefony i przygaście światło. Usiądźcie blisko i przez chwilę tylko się obejmujcie. | {L} całuje {Pa} od ust po szyję, bez śpieszenia się dalej. Ubrania znikają po jednej rzeczy. | Zatrzymajcie się na minutę w bezruchu, patrząc sobie w oczy, a potem wróćcie do ruchu jeszcze wolniej.
Sto pocałunków | SLUH | Połóżcie się obok siebie w ubraniach. Jedyna zasada: na początku wolno tylko całować. | {L} szuka miejsc, w których pocałunek działa na {Pn} najmocniej. {P} pokazuje je dłonią. | Zamieńcie się: teraz to {P} całuje, a {L} tylko przyjmuje.
Po długim dniu | SLU | {L} zdejmuje {Pd} buty i ubranie z całego dnia. Bez rozmów o pracy. | Rozluźniający masaż karku i pleców, który powoli schodzi coraz niżej. | {P} przejmuje inicjatywę i oddaje całą uwagę, którą właśnie dostaje.
Tylko dłonie | SLUH | Usiądźcie naprzeciwko siebie, kolana przy kolanach. | Przez kilka minut używajcie tylko dłoni. {P} prowadzi {Lg} rękę i pokazuje tempo oraz nacisk. | Splećcie palce i nie puszczajcie ich aż do końca.
Film w tle | LU | Włączcie film, który oboje znacie, i wskoczcie pod jeden koc. | {Lg} dłoń wędruje pod kocem, najpierw niewinnie. Kto pierwszy straci wątek, ten zaczyna całować. | Wyłączcie dźwięk filmu i zostawcie tylko jego światło.
Ciepła kąpiel | WBJ | Napuśćcie ciepłej wody i wejdźcie razem. {P} opiera się plecami o {Ln}. | {L} myje {Pa} powoli, omijając najczulsze miejsca aż do ostatniej chwili. | Odwróćcie się twarzą w twarz i dopasujcie oddechy.
Jak pierwszy raz | SLUH | Udawajcie, że dopiero się poznajecie dotykiem. Pytajcie: „mogę tutaj?”. | {L} rozbiera {Pa} tak, jakby to był pierwszy raz, i zatrzymuje się przy każdym nowym miejscu. | Powiedzcie sobie szeptem, co wtedy najbardziej Was w sobie pociągało.
Szeptem | SNUH | Zgaście światło. Od tej chwili wolno mówić tylko szeptem. | {L} szepcze {Pd} do ucha, co zaraz się wydarzy, i dopiero potem to robi. | Teraz całkowita cisza: porozumiewacie się tylko oddechem i dłońmi.
Pod kołdrą | SUN | Schowajcie się razem pod kołdrą, jeszcze w bieliźnie. | Pieszczoty przez materiał, długo i cierpliwie. Bieliznę zdejmuje {P}, gdy już nie może wytrzymać. | Odrzućcie kołdrę i zobaczcie się w całości.
Lustro | SBH | Ustawcie się przed lustrem. {L} staje za {Pi}. | {L} rozbiera {Pa} przed lustrem i pieści, a {P} patrzy. | Znajdźcie ułożenie, w którym oboje widzicie odbicie.
Kolacja, potem my | KLU | Ugotujcie coś prostego razem, w samych koszulach. | Między jednym a drugim daniem {L} karmi {Pa} i całuje po każdym kęsie. | Deser zostaje na później. Najpierw {P} wybiera, co dalej.
Jedna piosenka | SLUH | Ułóżcie playlistę z czterech powolnych piosenek. | Przez pierwszą tylko tańczycie, przez drugą {L} rozbiera {Pa} w rytm muzyki. | Od tej piosenki to muzyka ustala tempo. Żadne z Was nie może jej wyprzedzić.` },
  romans: { name: "Romantyczny", icon: "🕯️", about: "Świece, masaż i dużo czasu", cats: ["twarza", "siedzace", "bok", "kamasutra"],
    go: ["Powoli, z pocałunkami przy każdej zmianie rytmu.", "Oprzyjcie czoło o czoło i oddychajcie razem.", "Zostawcie jedną dłoń na sercu drugiej osoby.", "Tempo spokojne jak fale: narasta i opada.", "Niech pocałunek trwa tak długo, jak ta pozycja."],
    end: ["Dopijcie to, co zostało w kieliszkach, i porozmawiajcie przy świecach.", "Okryjcie się jednym kocem i powiedzcie sobie coś, czego dawno nie było.", "Masaż dłoni i długie przytulanie na zakończenie."],
    rows: `Przy świecach | SLHU | Zapalcie kilka świec w bezpiecznym miejscu i włączcie cichą muzykę. | {L} rozprowadza ciepły olejek po {Pg} plecach, a potem po reszcie ciała. | Zdmuchnijcie wszystkie świece poza jedną.
List | SLUH | Każde pisze na kartce trzy zdania: czego dziś pragnie. Wymieńcie się kartkami. | {L} czyta na głos {Pg} kartkę i spełnia pierwsze zdanie co do słowa. | Teraz kolej na drugą kartkę: {P} spełnia to, co na niej jest.
Randka w domu | LKU | Ubierzcie się jak na prawdziwą randkę i zjedzcie coś dobrego. | Taniec w salonie. {L} rozpina {Pd} ubranie tak wolno, jak pozwala piosenka. | Zostawcie na sobie po jednej rzeczy, która najbardziej się Wam podoba.
Masaż dla dwojga | SHU | Rozłóżcie duży ręcznik i podgrzejcie olejek w dłoniach. | Dziesięć minut masażu całego ciała. {L} zostawia najczulsze miejsca na sam koniec. | {P} siada na {Ll} i odwzajemnia masaż, tym razem całym ciałem.
Hotelowa ucieczka | H | Zawieście „Nie przeszkadzać” i zasłońcie do połowy zasłony. | Szampan albo sok w kieliszkach. {L} zlizuje kroplę z {Pg} skóry. | Podejdźcie do okna z zasłoniętą firanką i zostańcie tam przez chwilę.
Zachód słońca | EOL | Usiądźcie na kocu i obejrzyjcie zachód. Zostańcie tam tylko wtedy, gdy naprawdę nikogo nie ma. | {L} okrywa Was kocem i całuje {Pa}, gdy robi się ciemno. | Poczekajcie z finałem, aż zobaczycie pierwszą gwiazdę.
Płatki i jedwab | SH | Pościel jak z hotelu, kilka płatków róży i miękka szarfa. | {L} przesuwa szarfą po {Pg} skórze, od stóp do ust. | Obwiążcie szarfą swoje splecione dłonie.
Wanna przy świecach | WJ | Woda, piana i jedna świeca. Usiądźcie naprzeciw siebie. | {L} masuje {Pd} stopy i łydki, a dłonie powoli wędrują wyżej. | Przysuńcie się tak blisko, żeby woda przestała Was dzielić.
Album wspomnień | SLU | Obejrzyjcie razem kilka zdjęć z początków związku. | Odtwórzcie swój pierwszy pocałunek. {L} zaczyna, {P} dopowiada, jak to pamięta. | Dodajcie coś, na co wtedy brakło Wam odwagi.
Trzy zmysły | SLHU | Przygotujcie coś do smakowania, coś pachnącego i coś miękkiego. | {P} zamyka oczy, a {L} po kolei budzi smak, zapach i dotyk. | Otwórzcie oczy i nie odwracajcie od siebie wzroku.
Deszcz za oknem | SLUN | Uchylcie okno, żeby było słychać deszcz, albo włączcie jego nagranie. | Pocałunki w rytm kropel: raz rzadkie, raz gęste. {L} wybiera miejsca. | Niech rytm przyspieszy jak ulewa, a potem znów zwolni.
Powiedz mi | SLUH | Połóżcie się twarzą do siebie i mówcie na zmianę, co w sobie kochacie. | Przy każdym zdaniu {L} całuje miejsce, o którym mowa. | Teraz zamiast słów niech wystarczą spojrzenia.` },
  ogien: { name: "Namiętny", icon: "🔥", about: "Szybko i spontanicznie", cats: ["stojace", "tyl", "meble", "jezdziec"],
    go: ["Mocno i pewnie, bez zastanawiania się.", "Trzymajcie się blisko i nie zwalniajcie.", "Zmieniajcie tempo bez zapowiedzi: szybko, wolno, znowu szybko.", "Dłonie na biodrach, rytm narasta z każdą chwilą.", "Zatrzymajcie się tuż przed szczytem i zacznijcie od nowa."],
    end: ["Opadnijcie tam, gdzie jesteście, i śmiejcie się z bałaganu.", "Złapcie oddech w objęciach, a potem razem pod prysznic.", "Szklanka wody na pół i jeszcze jeden zachłanny pocałunek."],
    rows: `Od progu | LKU | Zaczyna się, gdy tylko zamkną się drzwi. Żadnego „cześć”, tylko pocałunek. | {L} przyciska {Pa} do ściany i zdejmuje tylko to, co przeszkadza. | Zmieńcie miejsce w połowie: następny pokój, następna ściana.
Dziesięć minut | SLKBU | Nastawcie minutnik na dziesięć minut. Tyle macie, ani chwili więcej. | Dwie minuty na rozpalenie: {L} używa ust i dłoni jednocześnie. | Gdy minutnik zadzwoni, zdecydujcie: kończycie czy nastawiacie drugi raz.
Na blacie | K | Kuchnia, późny wieczór. Odsuńcie wszystko z blatu. | {L} sadza {Pa} na blacie i całuje od kolan w górę. | {P} schodzi z blatu i odwraca role: teraz {L} jest przy ścianie.
Para na szybie | P | Gorący prysznic i zaparowana szyba. | {L} namydla {Pa} i dociska do ciepłych kafelków. | Zmieńcie wodę na chłodniejszą na kilka sekund, a potem wróćcie do gorącej.
Bez rozbierania | LKUF | Zasada: ubrania zostają. Odsuwacie tylko tyle, ile trzeba. | {L} wsuwa dłoń pod {Pg} ubranie i nie przestaje całować. | Kto pierwszy złamie zasadę i coś zdejmie, ten oddaje prowadzenie.
Wiadomość | SLUH | W ciągu dnia wysyłajcie sobie coraz śmielsze wiadomości, bez zdjęć. | {L} robi dokładnie to, co było w ostatniej wiadomości. | {P} dodaje na głos dalszy ciąg i od razu go realizuje.
Winda | HU | Wracacie do pokoju i udajecie, że nic się nie dzieje. Dłonie grzecznie przy sobie. | Za drzwiami cała powściągliwość znika. {L} rozpina, {P} zrywa. | Światło zostaje włączone. Chcecie wszystko widzieć.
Zaparowane szyby | C | Zaparkujcie na prywatnym, ustronnym terenie i zgaście silnik. | Pocałunki jak na pierwszej randce. {L} odsuwa fotel. | Ściszcie głosy i zwolnijcie, jakby ktoś mógł usłyszeć.
Po kłótni na niby | SLU | Zagrajcie krótką, udawaną sprzeczkę o drobiazg. | Godzicie się zachłannie. {L} przerywa {Pd} w pół zdania pocałunkiem. | Kto wygrał kłótnię? Zwycięzca wybiera, jak kończycie.
Trzy ściany | LKBU | Wybierzcie trzy miejsca w mieszkaniu. W żadnym nie zostajecie dłużej niż kilka minut. | W pierwszym miejscu tylko usta. {L} klęka przed {Pi}. | Przenieście się do drugiego, nie odrywając się od siebie.
Środek nocy | SHU | Kto pierwszy obudzi się w nocy, budzi drugą osobę pocałunkiem. Umówcie się na to wcześniej. | Po ciemku i na wpół we śnie. {L} przyciąga {Pa} do siebie. | Zapalcie na chwilę małe światło, spójrzcie na siebie i zgaście je znowu.
Zanim wyjdziemy | SLBU | Jesteście już ubrani do wyjścia. Macie kwadrans zapasu. | {L} poprawia {Pd} ubranie, tylko że coraz bardziej w dół. | Spróbujcie nie zepsuć fryzur. Powodzenia.` },
  bdsm: { name: "BDSM light", icon: "⛓️", about: "Oddanie kontroli, zawsze z hasłem", cats: ["tyl", "jezdziec", "meble", "twarza"],
    go: ["{L} ustala tempo, a {P} pyta o zgodę, zanim skończy.", "{L} zatrzymuje się, gdy tylko chce, i każe czekać.", "{P} mówi głośno, co czuje. {L} słucha i decyduje.", "{L} trzyma {Pa} pewnie za biodra lub nadgarstki.", "Na każde „proszę” {L} odpowiada: „jeszcze nie” albo „teraz”."],
    end: ["Zdejmijcie wszystko, co krępowało. Koc, woda i długie przytulanie, a potem rozmowa: co było dobre, a co zmienić.", "{L} obejmuje {Pa} i masuje nadgarstki. Powiedzcie sobie, co było najmocniejsze.", "Wróćcie do zwykłych ról: czuły pocałunek, ciepła herbata i spokojna rozmowa."],
    rows: `Bez wzroku | SHU | Przygaście światło. {L} zawiązuje {Pd} oczy miękką szarfą. | {L} dotyka raz dłonią, raz ustami, raz czymś chłodnym. {P} zgaduje, co to. | {L} milknie na chwilę i każe czekać na następny dotyk.
Związane dłonie | SHU | {L} luźno wiąże {Pg} nadgarstki szarfą nad głową. | {L} całuje całe {Pg} ciało, a {P} nie może odwzajemnić dotyku. | {L} uwalnia {Pd} jedną dłoń i mówi, do czego wolno jej użyć.
Zasady domu | SLU | {L} podaje trzy zasady na dziś, np. „patrz na mnie”, „pytaj o zgodę”, „nie śpiesz się”. | {P} rozbiera się powoli według {Lg} wskazówek. | Złamana zasada oznacza przerwę: minuta bezruchu i zaczynacie od nowa.
Na krawędzi | SHU | Umowa: {P} kończy dopiero, gdy {L} na to pozwoli. | {L} doprowadza {Pa} blisko szczytu i odpuszcza. Trzy razy. | Czwarty raz jest inny: {L} nie przestaje, ale {P} musi o to poprosić.
Lód i ciepło | SHU | Przygotujcie kostki lodu i ciepły ręcznik. {P} zamyka oczy. | {L} przesuwa lód po {Pg} szyi i brzuchu, a zaraz potem grzeje to miejsce ustami. | {P} wybiera: zimno czy ciepło. {L} robi odwrotnie.
Klaps za każdy uśmiech | SLU | Ustalcie skalę siły od 1 do 5 i zacznijcie od 1. | {P} przechyla się przez {Lg} kolana. Klapsy na zmianę z głaskaniem. | {P} mówi numer, a {L} dopasowuje siłę. Nigdy mocniej, niż padło.
Sługa i władza | SLH | {L} siada wygodnie i wydaje polecenia. {P} klęka obok. | {P} pieści {La} dokładnie tak, jak słyszy: gdzie, jak mocno, jak długo. | {L} nagradza posłuszeństwo i zajmuje się {Pi} z taką samą uwagą.
Cisza absolutna | SHU | {P} nie może wydać żadnego dźwięku. Sygnał stop bez słów: trzy stuknięcia dłonią. | {L} robi wszystko, żeby tę ciszę złamać. | Zakaz zostaje zniesiony. Teraz ma być głośno.
Nieruchomo | SLHU | {P} kładzie dłonie na wezgłowiu lub oparciu i nie może ich ruszyć. | {L} krąży wokół {Pg} ust i ud, coraz bliżej. | Każde poruszenie dłoni przedłuża oczekiwanie o dziesięć sekund. {L} liczy na głos.
Obroża na wieczór | SHU | Wybierzcie symbol: wstążkę na nadgarstku albo apaszkę luźno na ramionach. Dopóki {P} ma go na sobie, prowadzi {L}. | {L} prowadzi {Pa} za rękę i ustawia dokładnie tak, jak chce. | {P} może oddać symbol. Wtedy role się odwracają.
Przesłuchanie | LSU | {P} siada na krześle z rękami za oparciem. {L} chodzi dookoła. | {L} pyta o fantazje. Szczera odpowiedź to pieszczota, wymijająca to przerwa. | {L} spełnia jedną z usłyszanych fantazji, tę najbardziej wykonalną.
Karta życzeń | SLHU | {P} wypisuje: „tak”, „może” i „nie”. {L} wybiera tylko z „tak”. | {L} zaczyna od pierwszego „tak” i pyta {Pa}, czy chce więcej. | {L} pyta o jedno „może”. Jeśli pada „tak”, próbujecie delikatnie, a jeśli „nie”, wracacie do listy.` },
  hard: { name: "BDSM hard", icon: "🖤", about: "Pełna kontrola, ból i dyscyplina", cats: ["tyl", "meble", "stojace", "jezdziec"],
    go: ["{L} narzuca mocne, równe tempo. {P} ma tylko utrzymać pozycję.", "{L} trzyma {Pa} mocno za biodra i nie pozwala przejąć rytmu.", "{P} liczy ruchy na głos. Pomyłka oznacza liczenie od nowa.", "{L} przerywa w najlepszym momencie i każe błagać o ciąg dalszy.", "{L} łapie {Pa} za włosy tuż przy skórze i mówi do ucha, co będzie dalej.", "{P} kończy tylko na wyraźny rozkaz. Bez rozkazu ma wytrzymać."],
    end: ["Rozwiążcie wszystko powoli. Koc, woda, coś słodkiego i przytulanie, minimum piętnaście minut. Jutro zapytajcie się nawzajem, jak się czujecie.", "{L} chłodzi i smaruje kremem zaczerwienione miejsca, a potem długo trzyma {Pa} w ramionach. Żadnych rozkazów, tylko czułość.", "{L} mówi {Pd}, co było najlepsze i za co dziękuje. Potem spokojna rozmowa: co powtórzyć, a czego więcej nie robić."],
    rows: `Trening posłuszeństwa | SLH | {P} klęka nago na poduszce, z dłońmi na udach i wzrokiem w podłodze. {L} zostaje w ubraniu. | {L} wydaje krótkie rozkazy: wstań, odwróć się, usta, dłonie. Za każde zawahanie klaps. | {L} każe {Pd} prosić pełnym zdaniem o to, co ma się teraz stać.
Dziesięć uderzeń | SLH | {P} opiera się o łóżko lub stół i wypina pośladki. Ustalcie skalę siły od 1 do 10 i górną granicę. | Najpierw rozgrzewka dłonią, potem dziesięć mocniejszych uderzeń dłonią lub packą. {P} liczy każde i dziękuje. | Ostatnie trzy uderzenia {L} rozdziela pieszczotą, bez zapowiedzi, co będzie następne.
Cztery rogi łóżka | SH | {L} przywiązuje {Pd} nadgarstki i kostki do czterech rogów łóżka i zasłania oczy. | {L} ma całe ciało do dyspozycji: usta, paznokcie, lekkie ugryzienia, lód. Bez kolejności i bez ostrzeżenia. | {L} uwalnia nogi, ale dłonie zostają związane.
Zakaz orgazmu | SLH | {L} ogłasza zakaz: dziś {P} nie może skończyć bez pozwolenia. | {L} doprowadza {Pa} na samą krawędź pięć razy i za każdym razem przerywa. {P} musi ostrzegać na czas. | {P} dostaje jedną szansę, żeby przekonać {La} do zniesienia zakazu. Słowami albo ustami.
Bez litości | SH | {P} leży ze związanymi nad głową dłońmi. Umowa: dziś jeden orgazm to za mało. | {L} pieści {Pa} do pierwszego orgazmu i po krótkiej chwili zaczyna od nowa. | Druga runda jest wolniejsza, ale dużo dłuższa. {L} pilnuje, czy {P} nadal mówi „zielone”.
Gorący wosk | SH | Rozłóżcie stary ręcznik. Używajcie tylko świecy do masażu lub do zabaw z woskiem, nigdy zwykłej. {L} najpierw sprawdza ciepło na sobie. | {L} kapie wosk z wysokości na {Pg} plecy i pośladki, robi przerwę po każdej kropli i omija twarz oraz miejsca intymne. | {L} zdejmuje zastygły wosk paznokciami, powoli i bez pośpiechu.
Na krótkiej smyczy | SLH | {P} dostaje na nadgarstki mankiety lub szarfy z krótkim paskiem. Koniec paska trzyma {L}. | {L} prowadzi {Pa} na czworakach po pokoju i nagradza dotykiem za każdy dobrze wykonany rozkaz. | {L} skraca pasek i przyciąga {Pa} do siebie, bez słowa.
Kara za nieposłuszeństwo | SLU | {P} przyznaje się do trzech przewinień z ostatniego tygodnia, prawdziwych albo zmyślonych. | {L} wyznacza karę za każde: klapsy, stanie w kącie nago, minuta pieszczot ustami na kolanach. | Kary odbyte. {L} sprawdza, czy skrucha była szczera, i bierze to, na co ma ochotę, w ustalonych granicach.
Mebel | SL | {P} zastyga w wyznaczonej pozycji i ma pozostać jak mebel: bez ruchu i bez głosu. | {L} siada obok, pije kawę i pieści {Pa} od niechcenia. Każde drgnięcie to klaps. | „Mebel” dostaje pozwolenie na głos. {L} chce teraz usłyszeć wszystko.
Własność na jedną noc | SH | {L} pisze zmywalnym markerem na {Pg} skórze słowo, które oboje wybraliście. | {P} spełnia rozkazy ustami i dłońmi, tak długo, jak trzeba. {L} chwali albo każe powtórzyć. | {L} ustawia {Pa} przed lustrem i każe patrzeć.
Zmysły odcięte | SH | {P} ma zasłonięte oczy i słuchawki z muzyką, a dłonie związane. W jednej ręce trzyma pęk kluczy: upuszczenie go znaczy stop. | {L} zaskakuje: długo nic, potem usta, klaps, lód, znowu nic. | {L} zdejmuje słuchawki i mówi {Pd} do ucha, co zaraz się stanie.
Godzina bez prawa głosu | SLH | Nastawcie minutnik na godzinę. Do sygnału {P} mówi tylko „tak”, „nie”, „dziękuję” i hasło bezpieczeństwa. | {L} decyduje o wszystkim: o ubraniu, pozycji ciała i każdym dotyku. {P} dostaje klapsy za zbędne słowa. | {L} pyta: „mocniej?”. {P} odpowiada tylko jednym z dozwolonych słów.` },
  role: { name: "Odgrywanie ról", icon: "🎭", about: "Na chwilę jesteście kimś innym", cats: ["jezdziec", "tyl", "meble", "stojace", "siedzace"],
    go: ["Zostańcie w rolach, także w tym, jak do siebie mówicie.", "Pierwszy raz ze sobą: trochę niepewnie, a potem bez hamulców.", "Szeptem, bo w tej historii nikt nie może się dowiedzieć.", "Niech postać powie to, czego Wy na co dzień nie mówicie.", "Grajcie dalej, nawet gdy zbiera się Wam na śmiech."],
    end: ["Wyjdźcie z ról i powiedzcie, która kwestia była najlepsza.", "„To jak masz na imię?” i już zwyczajne, czułe przytulanie.", "Zostańcie w objęciach i wymyślcie dalszy ciąg tej historii."],
    rows: `Nieznajomi w barze | LHU | Udajecie, że widzicie się pierwszy raz. {L} podchodzi i proponuje drinka. | Flirt, przypadkowe dotknięcia i w końcu: „idziemy do mnie?”. Pierwszy pocałunek dopiero za drzwiami. | {P} wyznaje, że od początku właśnie o to chodziło, i przejmuje prowadzenie.
Masażysta i gość | SHU | {L} przygotowuje „gabinet”: ręcznik, olejek, cicha muzyka. {P} przychodzi na wizytę. | Zaczyna się profesjonalnie. Z czasem {Lg} dłonie schodzą tam, gdzie nie obejmuje ich cennik. | {P} prosi o przedłużenie wizyty i mówi, czym zapłaci.
Fotograf na planie | SL | {L} jest fotografem bez aparatu i kadruje dłońmi. {P} pozuje. | {L} poprawia ułożenie {Pg} ciała, za każdym razem odrobinę za długo. | „Ostatnie ujęcie robimy razem”. {L} wchodzi w kadr.
Tajni agenci | HLU | Każde ma tajną informację. Trzeba ją wydobyć wdziękiem. | {L} przeszukuje {Pa} bardzo dokładnie. | {P} zdradza sekret: jedną prawdziwą fantazję. Misja się zmienia.
Trener osobisty | SL | {L} prowadzi trening: rozciąganie w parach, w obcisłych strojach. | {L} koryguje {Pg} postawę dłońmi i ciałem. Rozgrzewka robi się gorąca. | Ostatnia seria: {P} narzuca tempo, a {L} liczy powtórzenia.
Król i królowa | SH | {P} zasiada na tronie z poduszek. {L} przybywa z prośbą. | {L} składa hołd pocałunkami, od dłoni po uda. | Prośba zostaje wysłuchana, ale na {Pg} warunkach.
Sąsiedzi | LKU | {L} puka do drzwi: skończył się cukier. {P} otwiera w szlafroku. | Rozmowa się nie klei, za to spojrzenia tak. Szlafrok sam się rozwiązuje. | „Ktoś może nas usłyszeć”. Od tej chwili tylko szeptem.
Obsługa pokoju | H | {P} zamawia coś na wieczór. {L} puka i pyta, czego jeszcze trzeba. | {P} ma długą listę życzeń. {L} realizuje je po kolei. | „Klient nasz pan” przestaje obowiązywać: teraz {L} dyktuje warunki.
Artysta i muza | SL | {L} rysuje palcem po skórze zamiast po płótnie. {P} leży nieruchomo. | Linie prowadzą od obojczyka przez brzuch coraz niżej. Potem to samo ustami. | Muza ma dość pozowania i przyciąga {La} do siebie.
Spotkanie po latach | HLU | Byliście kiedyś parą i wpadacie na siebie przypadkiem. | Wspominacie, co kiedyś działało. {L} sprawdza, czy nadal działa. | {P} pokazuje coś, czego dawniej między Wami nie było.
Wampir o północy | SH | Ciemny pokój i jedna lampka. {L} pojawia się bez słowa. | Pocałunki na szyi, delikatne ząbki i powolne zdejmowanie ubrań. | Przemiana gotowa: teraz obie strony są równie nienasycone.
Szef kuchni | K | {L} prowadzi degustację. {P} siada przy stole z zamkniętymi oczami. | Czekolada, owoce, bita śmietana: najpierw na łyżeczce, potem na skórze. | {P} ocenia danie i zamawia dokładkę, już bez jedzenia.` },
  gra: { name: "Zabawa i wyzwania", icon: "🎲", about: "Zadania, kostka i limity czasu", cats: ["jezdziec", "akrobatyczne", "siedzace", "tyl", "stojace"],
    go: ["Wytrzymajcie w niej dwie minuty bez zmiany.", "Kto pierwszy się roześmieje, dostaje zadanie od drugiej osoby.", "Policzcie razem do trzydziestu, zmieniając tempo co dziesięć.", "Jeśli nie wychodzi, wymyślcie własną wersję i nadajcie jej nazwę.", "{P} ocenia pozycję w skali 1–10 i mówi, co by podniosło wynik."],
    end: ["Przyznajcie sobie nagrody: za pomysł, za odwagę i za najlepszą minę.", "Przegrany robi wygranej osobie herbatę i masaż stóp.", "Wymyślcie po jednym zadaniu na następny raz i zapiszcie je w notatce."],
    rows: `Rzut kostką | SLHU | Przygotujcie kostkę i sześć zadań, np. 1 pocałunek, 2 masaż, 3 usta, 4 dłonie, 5 taniec, 6 dowolne życzenie. | Rzucacie na zmianę, a każde zadanie trwa minutę. Zaczyna {L}. | Ostatni rzut decyduje o tempie: parzyste szybko, nieparzyste wolno.
Rozbierany quiz | LSU | Każde przygotowuje pięć pytań o Was. Zła odpowiedź kosztuje jedną część ubrania. | Gdy ubrania się skończą, karą są pieszczoty przez minutę. {L} pilnuje czasu. | Pytanie finałowe: „co mam teraz zrobić?”. Odpowiedź obowiązuje.
Minuta na zmianę | SLHU | Ustawcie minutnik na powtarzane sygnały co minutę. | Przez minutę daje {L}, przez następną {P}. Bez wyjątków, nawet w najlepszym momencie. | Skróćcie zmiany do trzydziestu sekund.
Prawda czy wyzwanie | LSUHN | Klasyczne zasady, ale wszystkie pytania i zadania dotyczą tylko Was dwojga. | {L} zaczyna od łagodnego wyzwania, a każde następne jest śmielsze. | Od teraz same wyzwania.
Mapa ciała | SLU | {P} kładzie się i zamyka oczy. | {L} całuje dziesięć różnych miejsc, a {P} ocenia je od 1 do 10. Zapamiętajcie trzy najlepsze. | Wykorzystajcie całą trójkę naraz.
Kto wytrzyma | SLHU | Zakład: kto dłużej zachowa kamienną twarz, wybiera nagrodę. | {L} próbuje złamać {Pa} pieszczotami, potem zamiana. | Wygrana osoba odbiera nagrodę natychmiast.
Trzy karteczki | SLHU | Każde pisze trzy krótkie życzenia i wrzuca je do miski. | {L} losuje pierwszą karteczkę i zaczyna. Nie zdradzajcie, kto ją napisał. | Losujecie następną karteczkę w trakcie, bez przerywania.
Zakazane słowo | SLU | Wybierzcie słowo, którego nie wolno powiedzieć, np. „tak”. | {L} zadaje pytania i pieści {Pa} tak, żeby słowo samo się wymknęło. | Kto powie zakazane słowo, przez pięć minut spełnia polecenia.
Turniej w grę | LU | Wybierzcie szybką grę: karty, wojnę na kciuki albo grę na telefonie. | Po każdej rundzie wygrana osoba dostaje minutę pieszczot dowolnego rodzaju. Sędziuje {L}. | Runda finałowa toczy się już bez ubrań.
Ślepa degustacja | KLU | {P} zamyka oczy. {L} przygotowuje pięć smaków. | Za każdy odgadnięty smak pocałunek tam, gdzie {P} wskaże. Za pudło wybiera {L}. | Ostatnim smakiem jesteście Wy.
Czerwone, zielone | SLHU | Hasła: „zielone” znaczy ruch, „żółte” wolniej, a „czerwone” bezruch. | {L} steruje kolorami, a {P} musi się słuchać. | Światłami steruje teraz {P}, i to w najlepszym momencie.
Nowy pokój | LKBU | Losujecie miejsce w domu, w którym jeszcze tego nie było. | {L} ma trzy minuty, żeby je przygotować: koc, poduszki, światło. | Dodajcie jeden element, który znajdziecie w zasięgu ręki.` },
  poranek: { name: "Leniwy poranek", icon: "☀️", about: "Bez pośpiechu, na pół we śnie", cats: ["bok", "siedzace", "twarza", "jezdziec"],
    go: ["Leniwie, małymi ruchami, prawie bez wysiłku.", "Zostańcie wtuleni i pozwólcie, by rytm sam się znalazł.", "Z zamkniętymi oczami, tylko na dotyk.", "Im wolniej, tym lepiej. Nigdzie się nie śpieszycie.", "Przeciągnijcie się jak koty i dopiero wtedy przyspieszcie."],
    end: ["Jeszcze dziesięć minut drzemki w objęciach.", "Śniadanie w łóżku i kawa na pół.", "Wspólny prysznic i dzień zaczęty najlepiej, jak się da."],
    rows: `Pięć minut drzemki | SHU | Budzik dzwoni, wyłączacie go i wtulacie się z powrotem. | {L} przytula się od tyłu i sennie całuje {Pg} kark. | Dzwoni druga drzemka. Macie wybór: wstać albo przyspieszyć.
Słońce na pościeli | SHU | Odsłońcie okno na tyle, by słońce wpadło na łóżko. | {L} całuje te miejsca na {Pg} skórze, na które pada światło. | Przesuńcie się za słońcem na drugą stronę łóżka.
Śniadanie poczeka | KSU | Kawa się parzy, a Wy jesteście w samych koszulkach. | {L} obejmuje {Pa} od tyłu przy kuchennym blacie i wsuwa dłonie pod koszulkę. | Kawa gotowa. Wypijcie po łyku i wróćcie do siebie.
Niedziela bez planów | SLU | Nie wstajecie do południa. To jedyny plan. | Leniwe głaskanie na zmianę. {L} zaczyna od włosów i pleców. | Zróbcie przerwę na coś słodkiego w łóżku i zacznijcie drugi raz.
Obudź mnie tak | SHU | Umówcie się wieczorem: rano {L} budzi {Pa} pocałunkami. | Pocałunki schodzą coraz niżej, aż sen zupełnie minie. | {P} budzi się na dobre i odwdzięcza tym samym.
Poranny prysznic | P | Jeszcze zaspani wchodzicie razem pod ciepłą wodę. | {L} myje {Pd} włosy i plecy, a piana spływa coraz niżej. | Oprzyjcie się o ścianę i pozwólcie, żeby woda lała się między Wami.
Poranek pod namiotem | N | Śpiwory połączone w jeden, na zewnątrz śpiewają ptaki. | Rozgrzewacie się nawzajem dłońmi. {L} zaczyna od {Pg} chłodnych palców. | Bądźcie tak cicho, żeby nie spłoszyć ptaków.
Wczorajszy sen | SHU | Opowiedzcie sobie, co się Wam śniło. Można zmyślać. | {L} odgrywa najlepszy fragment {Pg} snu. | Dopiszcie zakończenie, które przerwał budzik.
Gazeta i kawa | LU | Kanapa, kawa i niby każde czyta swoje. | {Lg} stopa wędruje po {Pg} nodze, aż czytanie traci sens. | Zabierzcie sobie nawzajem telefony i odłóżcie je daleko.
Jedna koszulka | SLU | {P} zakłada {Lg} koszulkę i nic więcej. | {L} odzyskuje swoją własność centymetr po centymetrze. | Koszulka zmienia właściciela, a razem z nią prowadzenie.
Joga we dwoje | SL | Kilka powolnych rozciągnięć w parze, na macie lub dywanie. | Przy każdym rozciągnięciu {L} pomaga {Pd} dłonią i całuje odsłonięte miejsce. | Zsynchronizujcie oddech: wdech razem, wydech razem, ruch tylko na wydechu.
Kąpiel zamiast budzika | WJ | Zamiast kawy ciepła woda. {P} opiera głowę na {Lg} ramieniu. | {Lg} dłonie leniwie krążą pod wodą, najpierw po brzuchu, potem niżej. | {P} odwraca się przodem i siada bliżej.` },
};
const SCENARIOS = Object.entries(MOODS).flatMap(([mood, m]) => m.rows.trim().split("\n").map((r, i) => { const [title, places, start, fore, twist] = r.replace(/\u00ad/g, "").split("|").map(x => x.trim()); return { id: `${mood}-${i + 1}`, mood, title, places: [...places].map(c => PLACE_CODE[c]), start, fore, twist }; }));
const PAUSES = ["Krótka przerwa: woda, śmiech i pocałunki. Potem zacznijcie jeszcze raz, wolniej.", "Zwolnijcie i na kilka minut wróćcie do samych ust i dłoni.", "Połóżcie się obok siebie. Każde mówi, na co ma jeszcze ochotę.", "Zmieńcie światło albo muzykę i zacznijcie drugą część wieczoru."];
const LENGTHS = { short: ["Szybki", "ok. 15 min", 1], normal: ["Zwykły", "ok. 40 min", 2], long: ["Długi", "ok. 90 min", 3] };

/* Które pozycje pasują do miejsca. */
const ONLY_IN = { prysznic: ["Prysznic"], samochod: ["Samochód"], pralka: ["Łazienka"], blat: ["Kuchnia", "Łazienka"], stol: ["Kuchnia", "Salon", "Biuro"], "stol-tyl": ["Kuchnia", "Salon", "Biuro"], "skraj-lozka": ["Sypialnia", "Hotel", "U partnera / partnerki"], taboret: ["Kuchnia"], schody: [], hustawka: [], kanapa: ["Salon"], podlokietnik: ["Salon", "Hotel"], fotel: ["Salon", "Hotel", "Biuro"], "fotel-bujany": ["Salon"] };
const PLACE_ONLY = { "Samochód": ["samochod", "jezdziec", "jezdziec-pochylony", "lotos", "siedzac-bokiem"], "Prysznic": ["prysznic", "stojac-twarza", "stojac-tyl", "stojac-noga", "przy-scianie", "przy-scianie-tyl"], "Wanna": ["lotos", "jezdziec", "jezdziec-pochylony", "odwrotny-jezdziec", "siedzac-bokiem"], "Jacuzzi / basen": ["lotos", "jezdziec", "jezdziec-pochylony", "stojac-twarza", "stojac-tyl"] };
const OUTSIDE = ["Plener", "Plaża", "Namiot"], NEEDS_CHAIR = ["krzeslo-przod", "krzeslo-tyl"];
function fits(p, place) {
  if (["oralne", "pieszczoty"].includes(p.cat)) return false; // te rzeczy są w opisie gry wstępnej
  if (PLACE_ONLY[place]) return PLACE_ONLY[place].includes(p.id);
  if (ONLY_IN[p.id]) return ONLY_IN[p.id].includes(place);
  if (OUTSIDE.includes(place)) return p.cat !== "meble" && !NEEDS_CHAIR.includes(p.id) && !(place === "Namiot" && ["stojace", "akrobatyczne"].includes(p.cat));
  return !(["Kuchnia", "Łazienka", "Biuro"].includes(place) && !["stojace", "meble", "wlasne"].includes(p.cat) && ![...NEEDS_CHAIR, "na-pieska-stojac", "pochylona"].includes(p.id));
}
const sc = { mood: "", len: "normal", lead: "any", from: "", now: null, open: [] };
const oneOf = l => l[Math.floor(Math.random() * l.length)];
const scenPlaces = s => { const l = s.places.filter(p => state.lists.place.includes(p)); return l.length ? l : s.places; };
// Najpierw pozycje z wybranej puli pasujące do klimatu, potem dowolne z puli, na końcu dowolne pasujące do miejsca.
function scenPos(s, place, not) {
  const ok = l => l.filter(p => fits(p, place) && !not.includes(p.id)), mood = p => p.cat === "wlasne" || MOODS[s.mood].cats.includes(p.cat), own = ok(poolOf(sc.from)), all = ok(allPos());
  for (const l of [own.filter(mood), own, all.filter(mood), all]) if (l.length) return oneOf(l).id;
  return null;
}
function makeScenario(id) {
  const s = SCENARIOS.find(x => x.id === id), place = oneOf(scenPlaces(s)), pos = [], go = [], gear = state.gadgets.filter(g => !g.off);
  for (let i = 0; i < LENGTHS[sc.len][2]; i++) { const p = scenPos(s, place, pos); if (p) { pos.push(p); go.push(oneOf(MOODS[s.mood].go.filter(x => !go.includes(x)))); } }
  sc.now = { id, place, pos, go, len: sc.len, from: sc.from, lead: sc.lead === "any" ? oneOf(["on", "ona", "swap"]) : sc.lead, first: sc.lead === "ona" ? "ona" : sc.lead === "on" ? "on" : oneOf(["on", "ona"]), gear: gear.length && Math.random() < .5 ? oneOf(gear).id : "", end: oneOf(MOODS[s.mood].end), pause: oneOf(PAUSES) };
  if (sc.now.lead !== "swap") sc.now.first = sc.now.lead;
}
const FORMS = { on: { "": "on", g: "jego", d: "mu", a: "go", i: "nim", n: "niego", l: "nim" }, ona: { "": "ona", g: "jej", d: "jej", a: "ją", i: "nią", n: "nią", l: "niej" } };
const tell = (t, first) => t.replace(/\{([LP])([gdainl]?)\}/g, (_, who, f) => FORMS[(who === "L") === (first === "on") ? "on" : "ona"][f]).replace(/(^|[.!?…]\s+|: „)(\p{Ll})/gu, (m, a, b) => a.includes("„") ? m : a + b.toUpperCase());
function scenSteps(n) {
  const s = SCENARIOS.find(x => x.id === n.id), t = x => tell(x, n.first), use = i => n.pos[i] ? { pos: n.pos[i], i, text: t(n.go[i]) } : null, g = n.gear && gadgetById(n.gear);
  const l = [["Początek", { text: t(s.start) }], ["Gra wstępna", { text: t(s.fore) }]];
  if (g) l.push(["Dodatek", { gear: g, text: "Wykorzystajcie ten dodatek, gdy oboje macie na to ochotę." }]);
  if (use(0)) l.push(["Rozwinięcie", use(0)]);
  l.push(["Zmiana", { ...(use(1) || {}), text: t(s.twist) + (n.lead === "swap" ? ` Od teraz prowadzi ${FORMS[n.first === "on" ? "ona" : "on"][""]}.` : "") + (use(1) ? " " + use(1).text : "") }]);
  if (n.len === "long") { l.push(["Oddech", { text: n.pause }]); if (use(2)) l.push(["Finał", use(2)]); }
  l.push(["Na koniec", { text: t(n.end) }]); return l;
}

const scenSeg = (act, now, opts) => `<div class="seg">${opts.map(([v, n]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${now === v}">${n}</button>`).join("")}</div>`;
const LEADS = [["any", "Dowolnie"], ["on", "On"], ["ona", "Ona"], ["swap", "Na zmianę"]];
const scenPool = mood => SCENARIOS.filter(s => !state.sc.hide.includes(s.id) && (!mood || (mood === "fav" ? state.sc.fav.includes(s.id) : s.mood === mood)));
function scenListHtml() {
  const n = scenPool(sc.mood).length, groups = Object.keys(MOODS).filter(m => !sc.mood || sc.mood === "fav" || sc.mood === m);
  const chip = (v, t) => `<button class="chip" data-act="scmood" data-v="${v}" aria-pressed="${sc.mood === v}">${t}</button>`;
  return `${head("Scenariusze", "", "Zamknij")}<div><h2>Klimat</h2><div class="chips">${chip("", "Wszystkie")}${Object.entries(MOODS).map(([k, m]) => chip(k, `${m.icon} ${m.name}`)).join("")}${chip("fav", "♥ Ulubione")}</div>
  <h2>Długość</h2>${scenSeg("sclen", sc.len, Object.entries(LENGTHS).map(([k, [t]]) => [k, t]))}<h2>Kto prowadzi</h2>${scenSeg("sclead", sc.lead, LEADS)}<h2>Pozycje</h2>${scenSeg("scfrom", sc.from, [["", "Wszystkie"], ["fav", "Ulubione"], ["new", "Niepróbowane"]])}
  <button class="btn" data-act="scroll" ${n ? "" : "disabled"}>🎲 Losuj scenariusz</button>${n ? (sc.mood ? "" : `<p class="mut">BDSM hard losuje się tylko po wybraniu tego klimatu.</p>`) : `<p class="mut">${sc.mood === "fav" ? "Nie masz jeszcze ulubionych scenariuszy." : "Wszystkie scenariusze z tego klimatu są ukryte."}</p>`}
  ${n ? `<h2>Albo wybierz z listy</h2>${groups.map(k => { const l = scenPool(k).filter(s => sc.mood !== "fav" || state.sc.fav.includes(s.id)), open = sc.mood || sc.open.includes(k); return l.length ? `<section class="group"><button class="fold" data-act="scfold" data-v="${k}" aria-expanded="${!!open}"><b>${MOODS[k].icon} ${MOODS[k].name}<small class="mut">${MOODS[k].about}</small></b><span>${l.length}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${open ? `<div class="opts sclist">${l.map(s => `<button data-act="scopen" data-v="${s.id}"><span>${state.sc.fav.includes(s.id) ? "♥ " : ""}${s.title}</span><i aria-hidden="true">›</i></button>`).join("")}</div>` : ""}</section>` : ""; }).join("")}` : ""}
  ${state.sc.hide.length ? `<button class="btn txt" data-act="scunhide">Przywróć ukryte scenariusze (${state.sc.hide.length})</button>` : ""}</div>`;
}
const again = (what, v, label) => `<button class="again" data-act="scagain" data-v="${what}${v}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.300 6.300M20 4v7h-7"/></svg></button>`;
function scenHtml() {
  const n = sc.now, s = SCENARIOS.find(x => x.id === n.id), m = MOODS[s.mood], fav = state.sc.fav.includes(s.id), miss = n.from && n.pos.some(id => !poolOf(n.from).some(p => p.id === id));
  return `${head("Scenariusz", "", "Zamknij")}<div><div class="recap scen"><span>${m.icon} ${m.name}</span><b>${s.title}</b><span>${LENGTHS[n.len][1]} · prowadzi ${n.lead === "swap" ? `najpierw ${n.first}, potem zamiana` : n.lead}</span></div>
  <div class="card row where"><span><span class="mut">Gdzie</span><strong>📍 ${esc(n.place)}</strong></span>${scenPlaces(s).length > 1 ? again("place", "", "Wylosuj inne miejsce") : ""}</div>
  ${s.mood === "hard" ? `<div class="card safe"><strong>Zanim zaczniecie</strong><ul><li>Oboje chcecie właśnie tego i jesteście trzeźwi. Ustalcie granice i najmocniejszy dozwolony poziom.</li><li><b>Zielone</b>: dalej. <b>Żółte</b>: lżej. <b>Czerwone</b>: natychmiast koniec. Gdy nie można mówić: trzy stuknięcia albo upuszczony przedmiot.</li><li>Uderzajcie tylko w pośladki i uda. Nigdy w nerki, kręgosłup, szyję ani głowę.</li><li>Żadnego duszenia i niczego zaciśniętego na szyi.</li><li>Pod więzami mają się mieścić dwa palce, a nożyczki leżą obok. Drętwienie lub zimne dłonie: rozwiązujecie od razu.</li><li>Związana osoba nigdy nie zostaje sama.</li></ul></div>` : s.mood === "bdsm" ? `<div class="card safe"><strong>Zanim zaczniecie</strong><p>Ustalcie hasło, po którym wszystko natychmiast się kończy, oraz to, czego nie robicie. Wiążcie luźno, nigdy na szyi, i nie zostawiajcie związanej osoby samej.</p></div>` : ""}
  ${miss ? `<p class="mut">Zabrakło ${n.from === "fav" ? "ulubionych" : "niepróbowanych"} pozycji do tego miejsca, więc część jest z całej listy.</p>` : ""}
  <ol class="steps">${scenSteps(n).map(([t, x]) => `<li><h3>${t}</h3>${x.pos ? `<div class="steppos"><div class="thumb">${picture(posById(x.pos))}</div><div><strong>${esc(posById(x.pos).name)}</strong><span class="mut">${esc(posById(x.pos).desc)}</span></div>${again("pos", x.i, "Wylosuj inną pozycję")}</div>${howFold(posById(x.pos))}` : ""}${x.gear ? `<div class="steppos"><div class="thumb">${picture(x.gear)}</div><div><strong>${esc(x.gear.name)}</strong></div>${again("gear", "", "Wylosuj inny gadżet")}</div>` : ""}<p>${esc(x.text)}</p></li>`).join("")}</ol>
  <p class="mut">To tylko propozycja. Zmieniajcie i pomijajcie, co chcecie.</p>
  <div class="stack"><button class="btn" data-act="scentry">Zrób z tego wpis</button><button class="btn sec" data-act="scroll">🎲 Losuj inny</button><button class="btn sec" data-act="scfav">${fav ? "Usuń z ulubionych" : "♥ Dodaj do ulubionych"}</button><button class="btn txt" data-act="schide">Nie pokazuj więcej tego scenariusza</button></div></div>`;
}
const showScen = () => { if (sheets.at(-1).scen) { draw(); sheets.at(-1).el.scrollTop = 0; } else openSheet({ scen: true, html: scenHtml }); };
const setSc = (k, v) => () => { sc[k] = v; draw(); };
const scenActs = {
  scenarios: () => openSheet({ html: scenListHtml }),
  scmood: v => setSc("mood", v)(), sclen: v => setSc("len", v)(), sclead: v => setSc("lead", v)(), scfrom: v => setSc("from", v)(), scfold: v => { if (!sc.mood) setSc("open", toggle(sc.open, v))(); },
  scopen: v => { makeScenario(v); showScen(); },
  scroll: () => { const l = scenPool(sc.mood).filter(s => sc.mood || s.mood !== "hard"), other = l.filter(s => s.id !== sc.now?.id); if (!l.length) return toast("Nie ma już czego losować."); makeScenario(oneOf(other.length ? other : l).id); showScen(); },
  scagain: v => {
    const n = sc.now, s = SCENARIOS.find(x => x.id === n.id);
    if (v === "place") { n.place = oneOf(scenPlaces(s).filter(p => p !== n.place)); n.pos = n.pos.map((id, i) => fits(posById(id), n.place) ? id : scenPos(s, n.place, n.pos.filter((_, j) => j !== i)) || id); }
    else if (v === "gear") { const l = state.gadgets.filter(g => !g.off && g.id !== n.gear); if (!l.length) return toast("Masz tylko jeden gadżet."); n.gear = oneOf(l).id; }
    else { const i = +v.slice(3), p = scenPos(s, n.place, n.pos); if (!p) return toast("Nie ma innej pasującej pozycji."); n.pos[i] = p; }
    draw();
  },
  scfav: async () => { const id = sc.now.id; if (await commit(s => { s.sc.fav = toggle(s.sc.fav, id); })) draw(); },
  schide: async () => { const id = sc.now.id; if (await commit(s => { s.sc.hide = union(s.sc.hide, [id]); s.sc.fav = s.sc.fav.filter(x => x !== id); })) { closeSheet(); toast("Ukryto scenariusz"); } },
  scunhide: async () => { if (await commit(s => { s.sc.hide = []; })) { draw(); toast("Przywrócono scenariusze"); } },
  scentry: () => { const n = sc.now; while (sheets.length) closeSheet(); openForm({ ...blank(todayIso()), place: [n.place], pos: [...n.pos], gear: n.gear ? [n.gear] : [], init: { on: "On", ona: "Ona", swap: "Wspólnie" }[n.lead] }, false); keepDraft(); },
};
