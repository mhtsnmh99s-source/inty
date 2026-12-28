/* „Rozmowa”: pytania dla par. Nowe dopisuj na końcu listy, bo telefon pamięta numer pytania.
   Pytanie z minusem na początku jest wycofane (mogło budzić napięcie): zostaje tylko u kogoś, kto ma je w ulubionych. */
const TALKS = {
g: ["Głębokie", "🌊", `-Czego się teraz boisz, a jeszcze mi o tym nie mówisz?
Kiedy ostatnio coś wzruszyło Cię do łez?
Co z dzieciństwa nadal w Tobie mieszka?
W jakich chwilach czujesz się przy mnie najbezpieczniej?
-Czego nie umiesz sobie wybaczyć?
-Jaką część siebie ukrywasz przed większością ludzi?
-Kiedy czujesz się samotnie, nawet jeśli ktoś jest obok?
Czego potrzebujesz ode mnie, gdy masz zły dzień?
-Które zdanie usłyszane dawno temu nadal pamiętasz?
Co najbardziej zmieniło Cię w ostatnich latach?
-O co trudno Ci mnie poprosić?
-Jak poznać, że udajesz, że wszystko jest w porządku?
Za co najbardziej się cenisz, choć rzadko mówisz to na głos?
-Czego nauczyło Cię największe rozczarowanie?
-Jaką rozmowę odkładasz od dawna?
-Co w naszych kłótniach boli Cię najbardziej?
Jak mam Cię przytulić, kiedy słowa nie pomagają?
Kto w Twoim życiu pokazał Ci, czym jest dobroć?
-Czego zazdrościsz innym, gdy jesteś ze sobą zupełnie szczerze?
-Z jakiego marzenia rezygnujesz po cichu?
Co daje Ci siłę, kiedy brakuje już wszystkiego?
Co ostatnio sprawiło, że czujesz prawdziwą dumę z siebie?
-Czego nie rozumieją w Tobie nawet bliscy?
-Co chcesz usłyszeć od rodziców, choćby raz?
Który dzień swojego życia chcesz przeżyć jeszcze raz, bez zmieniania niczego?
-Który dzień swojego życia chcesz zmienić i dlaczego właśnie ten?
-Co sprawia, że zamykasz się w sobie?
Po czym poznajesz, że komuś naprawdę ufasz?
-Jaka jest najtrudniejsza prawda, którą znasz o sobie?
-Czego boisz się w bliskości?
-Co chcesz mi powiedzieć, ale nie znajdujesz dobrego momentu?
Jaki ciężar niesiesz teraz i jak mogę wziąć jego kawałek?
-Za czym tęsknisz, choć to już nie wróci?
Jakim człowiekiem chcesz być za dziesięć lat?
-Co z Twojej codzienności najbardziej Cię męczy?
Kiedy czujesz, że naprawdę Cię słucham?
-Kiedy masz wrażenie, że Cię nie słucham?
Jaką radę dasz sobie sprzed dziesięciu lat?
Co uważasz za swoją największą odwagę?
-Czego nie chcesz powtórzyć po swojej rodzinie?
Co ze swojego rodzinnego domu chcesz zachować na zawsze?
Jak wygląda dzień, po którym zasypiasz ze spokojem?
Które wspomnienie chronisz najmocniej?
-Za co chcesz mnie przeprosić, nawet jeśli to drobiazg?
-Za co czekasz na moje przeprosiny?
-Co pomaga Ci wrócić do mnie po kłótni?
W jakiej ważnej sprawie masz dziś inne zdanie niż kiedyś?
O czym myślisz, gdy nie możesz zasnąć?
-O co nigdy Cię nie pytam, a szkoda?
Czego uczysz się teraz o sobie?
Co daje Ci poczucie, że jesteś dokładnie w dobrym miejscu?
Jaka cecha pomaga Ci przejść przez trudniejsze dni?
Czyja wiara w Ciebie dodała Ci kiedyś skrzydeł?
Co w sobie coraz bardziej lubisz?
Jaka wartość jest dla Ciebie najważniejsza i skąd ją masz?
Co sprawia, że czujesz się naprawdę sobą?
Jaka dobra rada została z Tobą na całe życie?
Co Cię ostatnio poruszyło w dobrym sensie?
Jakie małe zwycięstwo z ostatnich miesięcy warto uczcić?
Co przy mnie przychodzi Ci łatwiej niż przy innych?
W czym możemy być dla siebie jeszcze większym oparciem?
Jakie słowa dodają Ci odwagi?
Kiedy czujesz największy spokój?
Czego nauczyła Cię miłość?
Co chcesz, żeby ludzie czuli, gdy są blisko Ciebie?
Za jaką decyzję dziękujesz dziś sobie sprzed lat?
Co w naszym związku daje Ci najwięcej siły?
Jaki talent w sobie chcesz jeszcze rozwinąć?
Co znaczy dla Ciebie słowo „razem”?
Jaki mój sposób okazywania miłości trafia do Ciebie najmocniej?
Kiedy czujesz, że naprawdę Cię pragnę?
Co dzieje się w Twoim ciele, gdy patrzę na Ciebie trochę za długo?
Jakie pragnienie najłatwiej wyznać mi po ciemku?
Co sprawia, że przy mnie puszczają Ci wszystkie hamulce?
Kiedy najbardziej chcesz, żeby zamiast słów był już tylko mój pocałunek?`],
f: ["Filozoficzne", "🌌", `Czy miłość to uczucie, czy decyzja podejmowana codziennie?
Czy ludzie naprawdę się zmieniają, czy tylko lepiej siebie poznają?
Co jest ważniejsze: być szczęśliwie razem czy razem dojrzewać?
-Czy istnieje jedna właściwa osoba, czy właściwą osobą się staje?
Jeśli nic nie trwa wiecznie, to co nadaje temu wartość?
-Czy prawdę trzeba mówić zawsze, nawet gdy rani?
Czym różni się samotność od bycia w samotności?
-Czy da się kochać kogoś, kogo się nie rozumie?
Co zostaje z człowieka, gdy zabierzemy mu wspomnienia?
-Czy chcesz znać datę swojej śmierci?
-Czy wolność i związek się wykluczają, czy uzupełniają?
Co to znaczy dobrze przeżyć życie?
-Czy można wybaczyć i nie zapomnieć?
Wierzysz, że spotykamy się przypadkiem?
-Czy bez cierpienia umiemy docenić szczęście?
Gdy statek wymieni wszystkie deski, czy to ten sam statek? A my po dwudziestu latach?
-Czy lepiej żałować tego, co się zrobiło, czy tego, czego się nie zrobiło?
-Co jest przeciwieństwem miłości?
-Czy zazdrość mówi coś o miłości, czy tylko o lęku?
Czy możesz znać mnie lepiej, niż ja znam siebie?
Gdyby pieniądze nie istniały, czym mierzylibyśmy sukces?
-Czy przebaczenie jest dla tego, kto zawinił, czy dla tego, kto wybacza?
Czy dom to miejsce, czy ludzie?
-Gdyby dało się usunąć jedno bolesne wspomnienie, czy warto?
Czy dobro jest dobre, jeśli robimy je dla siebie?
Kiedy człowiek staje się naprawdę dorosły?
Czy przeznaczenie i wolny wybór mogą istnieć razem?
-Co jest odważniejsze: zostać czy odejść?
Czy piękno istnieje, gdy nikt na nie nie patrzy?
Ile z tego, kim jesteś, to Twój własny wybór?
-Czy lepiej kochać za bardzo, czy za mało?
Czy cisza między dwojgiem ludzi coś znaczy?
Co powinno po nas zostać?
-Czy da się być szczęśliwym obok kogoś, kto nie jest?
Gdyby życie było książką, jaki tytuł ma obecny rozdział?
-Czy czas leczy rany, czy uczy z nimi żyć?
-Czy każdy zasługuje na drugą szansę?
-Co jest silniejsze: przyzwyczajenie czy namiętność?
Czy trzeba kochać siebie, żeby umieć kochać kogoś?
-Gdyby Twoje życie miało trwać jeszcze rok, co znika z niego od razu?
Z czego nie zrezygnujesz nigdy, bez względu na wszystko?
Czy szczęście się znajduje, czy buduje?
-Czy tajemnice w związku mogą być czymś dobrym?
Co robi z nieznajomych najbliższych sobie ludzi?
Czy nieśmiertelność to dar, czy kara?
-Czy można tęsknić za kimś, kto siedzi obok?
-Co w dzisiejszym świecie najbardziej oddala ludzi od siebie?
Skąd wiesz, że jesteś tam, gdzie masz być?
Czy miłość powinna być łatwa?
Jedno pytanie, na które wszechświat musi odpowiedzieć: o co pytasz?
Po czym poznać, że miłość dojrzewa?
Czy dwoje ludzi może mieć jedną wspólną duszę?
Co sprawia, że zwykły dzień staje się ważny?
Czy dobro wraca?
Czy wdzięczność może być przepisem na szczęście?
Co jest piękniejsze: czekanie na coś czy ta chwila, gdy to się dzieje?
Czego dorośli mogą się uczyć od dzieci?
Czy śmiech może być formą miłości?
Jaki kolor, dźwięk i smak ma miłość?
Co ludzie za sto lat powinni wiedzieć o miłości?
Czy najlepsze chwile dzieją się przypadkiem, czy dlatego, że je zauważamy?
Czym jest dla Ciebie bogactwo, jeśli nie liczymy pieniędzy?
Dobroć to Twoja supermoc. Jak jej jutro używasz?
Czy można nauczyć się zachwytu?
Co czyni życie pięknym, nawet gdy nie jest idealne?
Co jest bardziej kuszące: to, co widać, czy to, co zostaje pod ubraniem?
Czy pożądanie zaczyna się w ciele, czy w głowie? Gdzie zaczyna się u Ciebie?
Czy czekanie zwiększa ochotę? Ile wytrzymasz, jeśli zacznę teraz?
Gdzie dokładnie kończy się czułość, a zaczyna pokusa? Pokaż mi to miejsce.
Gdyby dziś obowiązywała tylko jedna zasada: „żadnych zasad”, co robimy najpierw?`],
r: ["Romantyczne", "❤️", `Co pierwsze przyszło Ci do głowy, gdy się poznaliśmy?
Po czym poznajesz, że to między nami jest poważne?
Który nasz pocałunek pamiętasz najlepiej?
Za jaki mój drobny gest kochasz mnie najbardziej?
Która piosenka jest o nas?
W jakich chwilach patrzysz na mnie i myślisz: „mam szczęście”?
Jaki zapach kojarzy Ci się ze mną?
Opisz nasz idealny dzień, od poranka aż po zaśnięcie.
Co takiego robię, że czujesz moją miłość?
Która nasza podróż była najpiękniejsza i co ją taką zrobiło?
Co chcesz ze mną przeżyć po raz pierwszy?
Jak wyglądamy oboje za trzydzieści lat?
Które moje słowa nosisz w sobie do dziś?
Co w moim wyglądzie lubisz, a nigdy o tym nie mówisz?
Jaki nasz zwyczaj chcesz zachować na zawsze?
Gdzie zabierasz mnie, jeśli mamy tylko jedną noc?
Kiedy najbardziej za mną tęsknisz?
Co mówisz o mnie innym, kiedy mnie nie ma?
Jaki moment z naszego początku chcesz przeżyć jeszcze raz?
Czym Cię zaskakuję, mimo że znamy się tak dobrze?
Co czujesz, gdy biorę Cię za rękę?
Piszesz do mnie list miłosny. Jakie są jego trzy pierwsze zdania?
W jakich chwilach podobam Ci się najbardziej?
Jaką randkę wymyślasz na najbliższą sobotę?
Która nasza zwykła chwila okazała się wyjątkowa?
Jakie wspólne marzenie chcesz spełnić w tym roku?
Co sprawia, że jesteśmy dobrą drużyną?
Czego się przy mnie uczysz?
W czym jestem dla Ciebie domem?
Co w nas zmieniło się na lepsze od początku?
Jak mam Cię obudzić, żeby dzień zaczął się pięknie?
Co rozśmieszyło nas razem najbardziej?
Gdyby ktoś kręcił o nas film, jaka jest pierwsza scena?
Jaka jest ostatnia scena filmu o nas?
Jaki mój czuły gest chcesz widzieć częściej?
Który trudny czas zbliżył nas najbardziej?
Jaki komplement ode mnie pamiętasz najdłużej?
Co jest naszym małym światem, którego nikt inny nie rozumie?
-Za co dziękujesz mi zbyt rzadko?
O czym marzysz, gdy leżymy obok siebie w ciszy?
Jaki prezent bez pieniędzy sprawi Ci największą radość?
Jakie miejsce na świecie jest „nasze”?
Co obiecujesz mi dziś, tak po prostu?
Kiedy czujesz, że patrzymy w tę samą stronę?
Jak chcesz świętować naszą kolejną rocznicę?
Co we mnie Cię uspokaja?
Co we mnie sprawia, że serce bije Ci szybciej?
Które nasze zdjęcie zabierasz ze sobą na koniec świata?
Czego życzysz nam na następne dziesięć lat?
Dlaczego właśnie ja?
Za co chcesz mi dziś podziękować?
Po jakim geście poznajesz, że kocham Cię po uszy?
Jaką porą roku jest teraz nasza miłość?
Co czujesz, gdy widzisz mnie po całym dniu?
Jaki toast wznosisz za nas?
Gdzie całujesz mnie najpierw, jeśli mamy przed sobą całą noc?
Jak wygląda wieczór, w którym uwodzisz mnie od nowa?
Co szepczesz mi do ucha w restauracji, żebyśmy nie doczekali deseru?
Jak rozbierasz mnie, gdy nigdzie nam się nie śpieszy?
Który mój pocałunek sprawia, że miękną Ci kolana?`],
p: ["Wspomnienia", "📸", `Co najlepiej pamiętasz z naszej pierwszej randki?
Jakie były Twoje pierwsze myśli po naszym pierwszym pocałunku?
Która nasza przygoda nadaje się na opowieść dla wnuków?
Jaka nasza wpadka dziś już tylko śmieszy?
Które wspólne wakacje chcesz powtórzyć i dlaczego?
Jaki wspólny posiłek pamiętasz do dziś?
Co mieliśmy na sobie w dniu, który najlepiej pamiętasz?
Jaka była nasza najbardziej spontaniczna decyzja?
Którą naszą noc wspominasz z uśmiechem?
Co opowiadasz o mnie przyjaciołom z samego początku?
Jaki prezent ode mnie ma dla Ciebie największe znaczenie?
W jakim miejscu zostawiliśmy kawałek naszej historii?
Jaka piosenka od razu przenosi Cię do naszych początków?
Co pokochaliśmy razem, a wcześniej nikt z nas tego nie znał?
Który poranek z nami w roli głównej pamiętasz najlepiej?
Co sprawiło, że przy mnie jest Ci jak w domu?
Jaką wiadomość ode mnie pamiętasz albo nadal masz w telefonie?
Która nasza rozmowa trwała najdłużej i o czym była?
Jaki był najpiękniejszy zachód słońca, który widzieliśmy razem?
Co razem zbudowaliśmy, urządziliśmy albo naprawiliśmy z dumą?
Które święta z nami były najcieplejsze?
Jaki szczegół z naszych początków pamiętasz tylko Ty?
Jakie miejsce z dzieciństwa chcesz mi pokazać?
Jaka jest Twoja ulubiona historia o Twoich dziadkach lub rodzicach?
Jaka zabawa z dzieciństwa dawała Ci najwięcej radości?
Jaki zapach przenosi Cię do najlepszych lat?
Który nasz taniec był najlepszy, nawet jeśli to było w kuchni?
Kiedy najbardziej było widać, że jesteśmy świetnym zespołem?
Jakie nasze pierwsze wspólne zdjęcie pamiętasz?
Które wspomnienie z nami włączasz sobie w gorszy dzień?
Która nasza noc wraca do Ciebie w myślach najczęściej?
Kiedy tak bardzo nie mogliśmy się od siebie oderwać, że reszta świata poczekała?
Jakie jest najbardziej nietypowe miejsce, w którym mieliśmy na siebie ochotę?
Co pamiętasz z chwili, gdy po raz pierwszy zobaczyliśmy się bez ubrań?
Który nasz raz chcesz powtórzyć jeszcze dziś i od czego zaczynamy?`],
m: ["Marzenia", "✨", `Gdzie budzimy się jutro, jeśli możemy być wszędzie?
Jaki jest nasz wymarzony dom i co widać z okna?
Czego chcesz się nauczyć razem ze mną?
Jakie trzy miejsca musimy razem zobaczyć?
Co robimy pierwszego dnia po dużej wygranej?
Jak wygląda nasza wymarzona starość?
Jaką tradycję zaczynamy od tego roku?
Jaki szalony pomysł możemy zrealizować w najbliższy miesiąc?
Gdybyśmy otwierali razem mały biznes, co to jest?
Jaki weekend tylko dla nas planujesz jako pierwszy?
O jakiej przygodzie marzysz, a jeszcze o niej nie wiem?
Co chcesz świętować z nami za rok?
Gdybyśmy mieli rok wolnego, jak go spędzamy?
Jaki koncert, film albo spektakl chcesz przeżyć ze mną?
Co dobrego możemy zrobić razem dla innych?
Jaki nasz wspólny cel najbardziej Cię cieszy?
Jak wygląda nasz idealny wieczór za dwadzieścia lat?
Jakie marzenie z dzieciństwa możemy jeszcze spełnić?
Co wpisujemy na naszą listę „zrobimy to razem”?
Jaki jeden wieczór w tygodniu może być tylko nasz i co wtedy robimy?
Gdybyśmy pisali książkę o nas, jaki ma tytuł?
Jakie zwierzę do nas pasuje i jak ma na imię?
Czym chcesz mnie kiedyś zaskoczyć?
Jaka podróż bez planu kusi Cię najbardziej?
Czego nowego chcesz spróbować ze mną w tym miesiącu?
Jaki list piszemy do nas samych za pięć lat?
Z czego będziemy razem dumni, gdy spojrzymy wstecz?
Jakie małe marzenie możemy spełnić już jutro?
Gdybyśmy mogli zamieszkać w innym kraju na trzy miesiące, który to kraj?
Co w naszej przyszłości cieszy Cię już teraz?
Mamy hotel, jedną noc i wyłączone telefony. Co się dzieje po zamknięciu drzwi?
W jakim nowym miejscu chcesz się ze mną kochać?
O jakiej naszej nocy marzysz, choć jeszcze się nie wydarzyła?
Co chcesz, żeby czekało na Ciebie w sypialni, gdy wrócisz jutro do domu?
Gdybyśmy mieli cały dzień nie wychodzić z łóżka, jaki jest plan?`],
c: ["Dzieci i rodzina", "🏡", `Jaką wartość najbardziej chcesz przekazać dzieciom?
Jaka moja cecha będzie dla dziecka najpiękniejszym prezentem?
Którą swoją cechę chcesz zobaczyć w dziecku?
Jaką bajkę z dzieciństwa warto czytać kolejnym pokoleniom?
Jaki rodzinny zwyczaj chcesz przekazać dalej?
Co znaczy dla Ciebie słowo „rodzina”?
Jak wygląda idealna rodzinna niedziela?
Czego dziecko może nauczyć się, patrząc na nas?
Co chcesz, żeby dziecko zawsze o nas wiedziało?
W czym uzupełniamy się jako mama i tata?
Jakie wspomnienie z dzieciństwa chcesz podarować także dziecku?
Jaką kołysankę pamiętasz? Zanuć mi kawałek.
Jaka zabawa z dzieckiem sprawi Ci najwięcej radości?
Co dziecko odziedziczy po Tobie, a co po mnie? Zgadujmy.
Jakie imię ma dla Ciebie piękne znaczenie?
Jak chcesz pokazywać dziecku, że się kochamy?
Jaka rodzinna podróż Ci się marzy?
Co w Twoim domu rodzinnym dawało Ci poczucie ciepła?
Czego dzieci mogą nauczyć nas, dorosłych?
Jaki zapach albo smak ma się dziecku kojarzyć z naszym domem?
Jak dbamy o nas dwoje, gdy w domu są dzieci?
Jaką rodzinną tradycję świąteczną tworzymy tylko po swojemu?
Jakie zdanie każde dziecko powinno słyszeć codziennie?
Co rozczula Cię, gdy widzisz mnie z dzieckiem?
Kto z nas pierwszy ulegnie prośbie o jeszcze jedną bajkę?
Co jest dla Ciebie najpiękniejsze w byciu rodzicem?
Jak wspieramy dziecko, gdy wybierze zupełnie inną drogę niż nasza?
Co napiszesz w liście do dziecka na osiemnaste urodziny?
Jaką historię o nas opowiemy dzieciom jako pierwszą?
Jak ma wyglądać nasz stół, gdy usiądzie przy nim cała rodzina?
Czego nauczyli Cię rodzice lub dziadkowie, a Ty chcesz podać to dalej?
Jaki wieczorny rytuał jest najlepszy dla całej rodziny?
Jakimi dziadkami kiedyś będziemy?
Po czym poznać szczęśliwy dom?
Za co chcesz mi podziękować, gdy myślisz o naszej rodzinie?`],
d: ["Wdzięczność", "🌻", `Za co z dzisiejszego dnia możesz mi podziękować?
Jaka moja cecha ułatwia Ci życie?
Co robię dobrze, choć wcale tego nie zauważam?
Po czym czujesz, że jestem po Twojej stronie?
Jaki mój drobiazg poprawia Ci humor?
W czym mnie podziwiasz?
Co dzięki mnie jest w Twoim życiu lepsze?
Która moja decyzja zrobiła na Tobie wrażenie?
Jaka moja mocna strona pomaga nam obojgu?
Co w naszym domu lubisz najbardziej?
Kto nam kibicuje i jak możemy mu podziękować?
Wymień trzy rzeczy, za które mnie lubisz, nie tylko kochasz.
Jaki mój uśmiech znasz tylko Ty?
Co sprawia, że chcesz wracać do domu?
Za który mój wysiłek należy mi się medal?
Jaki mój dobry nawyk chcesz przejąć?
Co w naszej codzienności jest małym luksusem?
Kiedy moja obecność znaczy dla Ciebie więcej niż słowa?
Jaką supermoc mamy jako para?
Co ostatnio zrobiliśmy razem naprawdę dobrze?
Która moja pasja jest dla Ciebie urocza?
Jak mogę sprawić, że jutro będzie Ci lżej?
Co lubisz w tym, jak do Ciebie mówię?
Za co lubisz nasze zwykłe wieczory?
Jakie jedno słowo najlepiej mnie opisuje i dlaczego?
Co w moim charakterze pasuje do Twojego jak puzzle?
Jaki nasz sukces jest wart kolacji na mieście?
Za co dziękujesz losowi, gdy na nas patrzysz?
Co moja rodzina lub przyjaciele wnieśli dobrego do Twojego życia?
Jaką naszą zaletę widać od razu z zewnątrz?
Za jaką naszą noc chcesz mi podziękować i co było w niej najlepsze?
Która część mojego ciała zasługuje dziś na osobne podziękowanie? Jak dziękujesz?
Co robię dłońmi, za co należą mi się brawa?
Jaki mój ruch w sypialni zasługuje na medal?
Jak chcesz mi się dziś odwdzięczyć, bez użycia słów?`],
z: ["Zabawne", "😄", `Którą parę z bajki najbardziej przypominamy?
Jakie jedzenie najlepiej mnie opisuje?
Co robimy, jeśli na jeden dzień zamieniamy się ciałami?
Jaki mój dziwny nawyk jest dla Ciebie słodki?
Kto z nas dłużej przetrwa na bezludnej wyspie i dlaczego?
Jaki pseudonim artystyczny do mnie pasuje?
Gdyby nasz związek był programem w telewizji, jak się nazywa?
Jaką supermoc mi dajesz i do czego jej używam w domu?
Co myśli o nas nasza kanapa?
Jaki jest nasz najgłupszy wspólny żart?
Jakie zwierzę najbardziej mnie przypomina?
Które z nas lepiej udaje, że nie zasnęło na filmie?
Jaki taniec popisowy robimy na weselu znajomych?
Co ląduje w naszej walizce, choć nigdy się nie przydaje?
Jakie trzy rzeczy ratuję z pożaru, oczywiście poza Tobą?
Jaką mam minę, gdy dopada mnie głód? Pokaż.
Gdybyśmy okradali bank, jaką rolę ma każde z nas?
Jaki przepis nie wychodzi nam nigdy, a i tak go robimy?
Jakim emoji opisujesz mnie rano, a jakim wieczorem?
Jaka piosenka leci, gdy wchodzę do pokoju?
Gdyby nasze telefony umiały mówić, co o nas zdradzą?
Jaki konkurs wygrywamy jako para bez treningu?
Naśladuj mnie przez dziesięć sekund. Co pokazujesz?
Jaką karę dostaje osoba, która zje ostatni kawałek ciasta?
Na jaki temat możesz mówić przez godzinę, a ja i tak słucham?
Jaki film o nas ma najlepszy zwiastun: komedia, akcja czy romans?
Gdyby nasza miłość była pizzą, co na niej jest?
Jakie zabawne słowo znamy tylko my?
Kto z nas szybciej śmieje się w poważnej sytuacji?
Jaki napis nosimy na wspólnych koszulkach?
Zgaduj z zamkniętymi oczami, czym Cię dotykam. Co dostaję, jeśli się pomylisz?
Jaki tekst na podryw działa na Ciebie tak źle, że aż dobrze?
Gramy w rozbieranego. W co gramy i kto szybciej zostaje bez niczego?
Jaki kryptonim nadajemy ochocie na siebie, gdy wokół są ludzie?
Gdyby nasza sypialnia miała recenzje w internecie, co piszesz i ile dajesz gwiazdek?`],
b: ["Bliskość", "🔥", `Jaki dotyk uspokaja Cię najszybciej?
Gdzie najbardziej lubisz moje pocałunki?
Co sprawia, że czujesz się przy mnie atrakcyjnie?
Jaki nasz wieczór we dwoje chcesz powtórzyć w szczegółach?
Jaka pora dnia jest najlepsza na czułość?
Co w moim głosie działa na Ciebie najbardziej?
Jaki pocałunek lubisz najbardziej: krótki, powolny czy zachłanny?
W jakim ubraniu podobam Ci się najbardziej?
Jaki gest w ciągu dnia zapowiada Ci dobry wieczór?
Jaka muzyka pasuje do nas w sypialni?
Co chcesz usłyszeć ode mnie szeptem?
Jaka nowa pieszczota Cię ciekawi?
Kiedy czujesz się przy mnie najbardziej swobodnie?
Które miejsce na moim ciele lubisz najbardziej?
Jak lubisz zasypiać: w objęciach, za rękę czy plecami do siebie?
Co jest dla Ciebie najlepszą grą wstępną, jeszcze przed dotykiem?
Jaki mój zapach lubisz najbardziej?
Opisz idealny masaż. Gdzie zaczynam?
Jakie światło i jaki nastrój lubisz najbardziej?
Co w naszej bliskości jest wyjątkowe?
Jaką fantazję chcesz mi dziś opowiedzieć?
Co robię w łóżku, że chcesz jeszcze?
Jaki moment tuż po lubisz najbardziej?
Jaka myśl o mnie wpada Ci do głowy w środku dnia?
Gdzie chcesz się ze mną całować po raz pierwszy?
Co znaczy dla Ciebie czułość?
Jakie słowo lub imię lubisz słyszeć, gdy jesteśmy blisko?
Ile trwa idealne przytulenie? Sprawdźmy od razu.
Jaki wieczór bez pośpiechu planujesz dla nas?
Co lubisz robić najbardziej, gdy mamy cały dzień tylko dla siebie?
Gdzie chcesz teraz poczuć moje usta?
Co mam Ci dziś zrobić bardzo, bardzo powoli?
Co podnieca Cię bardziej: gdy prowadzisz, czy gdy oddajesz mi ster?
Które miejsce na Twoim ciele zbyt długo czeka na mój dotyk? Poprowadź moją dłoń.
Czego nie wolno mi dziś pominąć, zanim zaśniemy?`],
q: ["Znasz mnie?", "🔍", `Jaka jest moja ulubiona pora roku i dlaczego?
Co zamawiam prawie zawsze w restauracji?
Co najszybciej mnie rozśmiesza?
Jak najlepiej poprawić mi humor?
O czym mogę opowiadać bez końca?
Jaki jest mój ulubiony deser?
Co robię najpierw po przebudzeniu?
Jaki prezent ucieszy mnie najbardziej?
Jaki film mogę oglądać w kółko?
Które moje osiągnięcie cieszy mnie najbardziej?
Jak wygląda mój idealny dzień wolny?
Jaki zapach uwielbiam?
Kto jest dla mnie autorytetem?
Jaka piosenka zawsze poprawia mi nastrój?
O jakiej podróży marzę?
Co lubię w sobie najbardziej?
Jak lubię odpoczywać po długim dniu?
Jaki drobny gest zawsze mnie rozczula?
Co w dzieciństwie było moją ulubioną zabawą?
Jaki był mój wymarzony zawód w dzieciństwie?
Jaki kolor najbardziej do mnie pasuje?
Jaka jest moja ulubiona rzecz w naszym domu?
Co zabieram na bezludną wyspę?
Co mnie relaksuje szybciej: kąpiel, spacer czy serial?
Jaka jest moja ulubiona część dnia?
Jaki nasz dzień uważam za jeden z najlepszych?
Jaki komplement sprawia mi największą przyjemność?
Czego chcę się jeszcze w życiu nauczyć?
Jakie przytulenie lubię najbardziej?
Co teraz najbardziej mnie cieszy?
Które miejsce na mojej szyi działa na mnie najmocniej? Sprawdź ustami.
Co najszybciej rozbudza we mnie ochotę?
Jaką bieliznę najchętniej na Tobie widzę?
Po czym poznajesz, że mam na Ciebie ochotę, zanim cokolwiek powiem?
O jakiej pieszczocie myślę teraz? Masz trzy próby, każdą pokaż.`] };
const TALK_ALL = Object.entries(TALKS).flatMap(([k, [, , t]]) => t.split("\n").map((x, i) => ({ id: k + i, kind: k, text: x.replace(/^-/, ""), ...(x[0] === "-" ? { off: true } : {}) })));
const TALK_KINDS = { ...TALKS, w: ["Własne", "✏️"], fav: ["Ulubione", "♥"] };
const talk = { kind: "", now: "", first: "", busy: false, item: null };
const talkAll = () => [...TALK_ALL.filter(q => !q.off || talkFav(q.id)), ...(state.talkOwn || []).map(q => ({ ...q, kind: "w" }))], talkFav = id => (state.talkFav || []).includes(id);
const talkPool = k => talkAll().filter(q => !k || (k === "fav" ? talkFav(q.id) : q.kind === k));
const cleanTalk = l => (Array.isArray(l) ? l : []).filter(q => /^w[\w-]+$/.test(q?.id) && typeof q.text === "string" && q.text.trim()).map(q => ({ id: q.id, text: q.text.trim().slice(0, 240) }));
function talkView() {
  const q = talkAll().find(x => x.id === talk.now), n = talkPool(talk.kind).length, favs = talk.kind === "fav" ? talkPool("fav") : [], on = q && talkFav(q.id);
  const none = talk.kind === "fav" ? "Dotknij serduszka przy pytaniu, a trafi tutaj" : "Własne pytania dodasz w zakładce Dane";
  return `${head("Rozmowa", "", "Zamknij")}<div><div class="chips scroll talkrow">${[["", "Wszystkie"], ...Object.entries(TALK_KINDS).map(([k, [t, ico]]) => [k, `${ico} ${t}`])].map(([k, t]) => `<button class="chip" data-act="talkkind" data-v="${k}" aria-pressed="${talk.kind === k}">${t}</button>`).join("")}</div>
  <div class="bubble" aria-live="polite">${q ? `<button class="heart" data-act="talkheart" data-v="${esc(q.id)}" aria-pressed="${on}" aria-label="Ulubione pytanie">${on ? "♥" : "♡"}</button><span>${TALK_KINDS[q.kind][1]} ${TALK_KINDS[q.kind][0]}</span><p>${esc(q.text)}</p>` : `<b aria-hidden="true">💬</b><p>${n ? "Odłóżcie resztę świata na chwilę" : none}</p>`}</div>
  ${n || q ? `<p class="mut" style="text-align:center">${q ? (q.kind === "q" ? `Pyta ${talk.first === "ona" ? "on" : "ona"}, zgaduje ${talk.first}. Potem zamiana.` : `Odpowiadacie oboje. Zaczyna ${talk.first}.`) : "Losujecie pytanie i oboje na nie odpowiadacie. Bez pośpiechu i bez oceniania."}</p>` : ""}
  <div class="stack">${talk.kind === "w" && !n ? `<button class="btn" data-act="talkitem" data-v="">Dodaj własne pytanie</button>` : `<button class="btn" data-act="talkroll" ${n ? "" : "disabled"}>${q ? "Następne pytanie" : "Losuj pytanie"}</button>`}</div>
  ${favs.length ? `<h2>Ulubione pytania (${favs.length})</h2><div class="opts asks">${favs.map(x => `<button data-act="talkshow" data-v="${esc(x.id)}">${esc(x.text)}</button>`).join("")}</div>` : ""}</div>`;
}
const talkEditHtml = () => { const l = state.talkOwn || []; return `${head("Własne pytania", "", "Gotowe")}<div><p class="mut">${l.length ? "Dotknij pytania, aby je zmienić. Kosz usuwa." : "Nie masz jeszcze własnych pytań. Będą się losować razem z pozostałymi."}</p><div class="stack"><button class="btn" data-act="talkitem" data-v="">Dodaj własne pytanie</button></div>${l.length ? `<div class="opts asks">${l.map(q => row("talkitem", q.id, "", q.text, "talkdel")).join("")}</div>` : ""}</div>`; };
const talkItemHtml = () => `${head(talk.item ? "Pytanie" : "Nowe pytanie")}<div><textarea id="talk-text" maxlength="240" aria-label="Treść pytania" placeholder="O co chcesz zapytać?">${esc((state.talkOwn || []).find(q => q.id === talk.item)?.text || "")}</textarea><div class="stack"><button class="btn" data-act="talksave">Zapisz</button></div></div>`;
const nextFirst = () => talk.first ? (talk.first === "ona" ? "on" : "ona") : oneOf(["ona", "on"]);
const talkActs = {
  talk: () => openSheet({ talk: true, html: talkView }),
  talkkind: v => { if (talk.kind === v) return; talk.kind = v; if (!talkPool(v).some(q => q.id === talk.now)) talk.now = ""; draw(); },
  talkshow: v => { talk.now = v; talk.first = nextFirst(); draw(); sheets.at(-1).el.scrollTop = 0; },
  talkheart: async v => { const on = talkFav(v); if (await commit(s => { const l = (s.talkFav || []).filter(x => x !== v); s.talkFav = on ? l : [...l, v]; })) draw(); },
  // Pytanie wraca dopiero wtedy, gdy przejdą wszystkie pozostałe z wybranego rodzaju, także po zamknięciu aplikacji.
  talkroll: async () => {
    if (talk.busy) return; talk.busy = true;
    try {
      const all = talkPool(talk.kind), seen = new Set(state.talk || []); if (!all.length) return; let left = all.filter(q => !seen.has(q.id));
      if (!left.length) { all.forEach(q => seen.delete(q.id)); left = all.length > 1 ? all.filter(q => q.id !== talk.now) : all; }
      const q = oneOf(left); seen.add(q.id); if (!await commit(s => { s.talk = [...seen]; })) return;
      talk.now = q.id; talk.first = nextFirst(); if (sheets.at(-1)?.talk) { draw(); sheets.at(-1).el.scrollTop = 0; }
    } finally { talk.busy = false; }
  },
  talkedit: () => openSheet({ html: talkEditHtml }),
  talkitem: v => { talk.item = v || null; openSheet({ html: talkItemHtml }); },
  talksave: async () => {
    const text = $("#talk-text").value.replace(/\s+/g, " ").trim(), id = talk.item; if (!text) return toast("Wpisz pytanie.");
    if (talkAll().some(q => q.id !== id && q.text.toLowerCase() === text.toLowerCase())) return toast("To pytanie już jest na liście.");
    if (await commit(s => { const l = s.talkOwn || []; s.talkOwn = id ? l.map(q => q.id === id ? { id, text } : q) : [...l, { id: "w" + crypto.randomUUID(), text }]; })) { closeSheet(); toast("Zapisano"); }
  },
  talkdel: async v => {
    const q = (state.talkOwn || []).find(x => x.id === v); if (!q || !await ask(`Usunąć „${q.text}”?`, "Usuń")) return;
    if (await commit(s => { s.talkOwn = s.talkOwn.filter(x => x.id !== v); for (const k of ["talk", "talkFav"]) s[k] = (s[k] || []).filter(x => x !== v); })) { if (talk.now === v) talk.now = ""; draw(); toast("Usunięto"); }
  },
};
