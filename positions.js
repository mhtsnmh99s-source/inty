// Katalog pozycji. Format wiersza: "id | nazwa | opis".
// Nie zmieniaj id: są zapisane we wpisach i przypisane do obrazków.
const CATEGORIES = [
["kamasutra", "Oryginalna Kamasutra", `
ks-utphullaka|Szeroko otwarta|Ona na plecach, głowa nisko, biodra uniesione
ks-vijrimbhitaka|Ziewająca|Ona na plecach, uda uniesione i szeroko rozchylone
ks-indrani|Pozycja Indrani|Ona na plecach, zgięte nogi przyciągnięte do boków
ks-samputa|Zamknięta|Nogi obojga wyprostowane, ciała ułożone równolegle
ks-pidita|Naciskająca|Jak zamknięta, ona mocno zaciska uda
ks-veshtita|Oplatająca|Ona krzyżuje udo z udem partnera
ks-vadavaka|Klacz|Ona utrzymuje partnera siłą mięśni
ks-bhugnaka|Wznosząca się|Ona na plecach, obie nogi uniesione prosto w górę
ks-jrimbhitaka|Nogi na ramionach|Ona opiera obie nogi na ramionach partnera
ks-utpiditaka|Ściśnięta|Jej stopy oparte o klatkę piersiową partnera
ks-ardhapiditaka|Półściśnięta|Jedna stopa na klatce partnera, druga noga prosta
ks-venudaritaka|Rozszczepiony bambus|Jedna noga na ramieniu, druga prosta, na zmianę
ks-shulachitaka|Wbijanie gwoździa|Jedna stopa przy czole partnera, druga noga prosta
ks-karkataka|Krab|Jej nogi zgięte i ułożone na brzuchu
ks-uda|Skrzyżowane uda|Uda uniesione i ułożone jedno na drugim
ks-padmasana|Lotos leżący|Ona na plecach ze skrzyżowanymi łydkami
ks-paravrittaka|Obrotowa|On obraca się w trakcie, nie rozłączając ciał
ks-sthita|Wsparta|Na stojąco, opierając się o siebie lub o ścianę
ks-avalambitaka|Zawieszona|On oparty o ścianę, ona siedzi na jego splecionych dłoniach
ks-dhenuka|Krowa|Ona na dłoniach i stopach, on za nią
ks-samdamsha|Szczypce|Ona na górze, długo zaciska mięśnie
ks-bhramara|Bączek|Ona na górze, obraca się jak koło
ks-prenkholita|Huśtawka|Ona na górze, kołysze biodrami na boki
`],
["twarza", "Twarzą w twarz", `
misjonarska|Misjonarska|Ona na plecach, on na górze
misjonarska-poduszka|Misjonarska z poduszką|Poduszka pod jej biodrami
cat|CAT|Misjonarska z przesunięciem w górę i kołysaniem
motyl|Motyl|Ona na skraju łóżka z uniesionymi biodrami, on stoi
kowadlo|Kowadło|Jej nogi wysoko na ramionach partnera
muszla|Muszla|Jej kostki przyciągnięte w stronę głowy
kwiat|Rozkwitający kwiat|Kolana przyciągnięte do klatki, on klęczy
viennese|Ostryga wiedeńska|Nogi założone za głowę, wymaga gibkości
oplot|Oplot|Jej nogi splecione wokół jego bioder
kleczacy|Klęczący nad leżącą|On klęczy, jej biodra na jego udach
delikates|Delikates|On klęczy, ona siada okrakiem nad jego udem
mostek-ona|Mostek|Ona wygięta w mostek, on klęczy
orzel|Rozpostarty orzeł|Ona na plecach, nogi szeroko rozłożone
wahadlo|Wahadło|Obie jej nogi oparte na jednym ramieniu partnera
nozyce-przod|Nożyce|Nogi partnerów splecione jak ostrza nożyc
`],
["jezdziec", "Ona na górze", `
jezdziec|Na jeźdźca|On na plecach, ona siedzi twarzą do niego
odwrotny-jezdziec|Odwrócony jeździec|On na plecach, ona siedzi tyłem do niego
amazonka|Amazonka|Ona kuca nad nim, on z przyciągniętymi kolanami
jezdziec-kucany|Jeździec w przysiadzie|Ona na stopach zamiast na kolanach
jezdziec-pochylony|Jeździec pochylony|Ona leży klatką na jego klatce
jezdziec-odchylony|Jeździec odchylony|Ona odchyla się i opiera o jego uda
jezdziec-boczny|Jeździec boczny|Ona siedzi bokiem do partnera
odwrotna-misjonarska|Odwrócona misjonarska|Ona leży na nim z wyprostowanymi nogami
rodeo|Rodeo|Odwrócony jeździec z pochyleniem do przodu
andromacha|Andromacha|Jego kolana ugięte stanowią oparcie dla jej pleców
wir|Karuzela|Ona powoli obraca się wokół własnej osi
`],
["tyl", "Od tyłu", `
na-pieska|Na pieska|Ona na kolanach i dłoniach, on klęczy za nią
na-pieska-niski|Na pieska z niskim tułowiem|Jej klatka i ramiona oparte o łóżko
na-pieska-stojac|Na pieska przy łóżku|Ona klęczy na skraju, on stoi
lezacy-piesek|Leżący piesek|Ona płasko na brzuchu, on na górze
slon|Słoń|Ona na brzuchu, on wsparty na rękach nad nią
zaba|Żaba|Ona na brzuchu z rozłożonymi zgiętymi kolanami
tygrys|Tygrys|Ona na kolanach, on kuca nad nią
sfinks|Sfinks|Ona oparta na przedramionach, jedna noga zgięta
kleczac-razem|Klęcząc razem|Oboje klęczą, on obejmuje ją od tyłu
pochylona|Pochylona|Ona stoi pochylona do przodu, on za nią
nad-poduszka|Przez poduszkę|Ona na brzuchu, wysoka poduszka pod biodrami
`],
["bok", "Na boku", `
lyzeczka|Na łyżeczkę|Oboje na boku, on za nią
lyzeczka-noga|Łyżeczka z uniesioną nogą|Ona unosi górną nogę
bok-twarza|Na boku twarzą w twarz|Oboje na boku, zwróceni do siebie
splecione-nogi|Splecione nogi|Na boku, nogi partnerów przeplecione
t-kwadrat|Litera T|On na boku, ona na plecach prostopadle do niego
precel|Precel|Ona na boku, on klęczy między jej nogami
nozyce-bok|Nożyce boczne|Oboje na boku, głowy w przeciwnych kierunkach
rolka|Zwinięta|Ona na boku z kolanami przy klatce, on klęczy
lyzeczka-odchylona|Łyżeczka odchylona|Górne części ciał odsunięte od siebie
leniwy-poranek|Leniwy poranek|On na boku, jej nogi przełożone przez jego biodro
`],
["siedzace", "Na siedząco", `
lotos|Lotos|On siedzi po turecku, ona na nim twarzą do niego
krzeslo-przod|Na krześle twarzą w twarz|On na krześle, ona okrakiem na nim
krzeslo-tyl|Na krześle tyłem|On na krześle, ona siedzi tyłem do niego
fotel-bujany|Fotel bujany|Oboje siedzą objęci i kołyszą się
pajak|Pająk|Oboje siedzą odchyleni, oparci na rękach
krab-siedzacy|Dwa kraby|Siedząc naprzeciw, nogi zgięte po bokach partnera
v-siedzace|Litera V|Ona siedzi z nogami na jego ramionach
kanapa|Kanapa|On siedzi oparty, ona klęczy nad nim
siedzac-bokiem|Bokiem na kolanach|Ona siedzi bokiem na jego kolanach
zlota-brama|Złota brama|Siedzą naprzeciw, jej stopy oparte za nim
`],
["stojace", "Na stojąco", `
stojac-twarza|Stojąc twarzą w twarz|Oboje stoją, objęci
stojac-noga|Stojąc z uniesioną nogą|Ona obejmuje jedną nogą jego biodro
stojac-tyl|Stojąc od tyłu|Oboje stoją, on za nią
przy-scianie|Przy ścianie|Ona oparta plecami o ścianę
przy-scianie-tyl|Przodem do ściany|Ona opiera dłonie o ścianę
na-rekach|Na rękach|On ją unosi, ona oplata go nogami
prysznic|Pod prysznicem|Na stojąco, z oparciem o ścianę i matą na podłodze
schody|Na schodach|Różnica wysokości stopni wyrównuje wzrost
tancerka|Tancerka|Ona na jednej nodze, druga na jego ramieniu
`],
["meble", "Z użyciem mebli", `
blat|Na blacie|Ona siedzi na blacie, on stoi
stol|Na stole|Ona leży na plecach na stole, on stoi
stol-tyl|Oparta o stół|Ona pochylona nad stołem, on za nią
skraj-lozka|Skraj łóżka|Ona na plecach na skraju, on klęczy na podłodze
podlokietnik|Przez podłokietnik|Ona pochylona przez podłokietnik kanapy
fotel|W fotelu|Ona w fotelu z nogami na oparciach, on klęczy
taboret|Na hokerze|Ona siedzi wysoko, on stoi
samochod|Na siedzeniu auta|Odsunięty fotel, ona okrakiem na nim (na postoju)
pralka|Na pralce|Ona siedzi na pralce, on stoi
`],
["oralne", "Oralne", `
oral-jej|Seks oralny dla niej|Ona leży, partner między jej nogami
oral-jemu|Seks oralny dla niego|On leży, partnerka przy nim
szescdziesiat-dziewiec|69|Oboje jednocześnie, głowy w przeciwnych kierunkach
szescdziesiat-dziewiec-bok|69 na boku|Jak 69, oboje leżą na boku
siad-na-twarzy|Siad nad twarzą|Ona klęczy nad jego głową
oral-kleczac|Klęcząc przed partnerem|Jedno stoi, drugie klęczy
oral-skraj|Na skraju łóżka|Jedno siedzi na skraju, drugie klęczy
kivin|Metoda Kivina|Partner ułożony prostopadle do leżącej
oral-tyl|Oralnie od tyłu|Ona na kolanach, partner za nią
oral-odwrocona|Głowa poza łóżkiem|Jedno leży z głową na skraju, drugie stoi
`],
["pieszczoty", "Dłonie i pieszczoty", `
reka-jej|Pieszczoty dłonią dla niej|Pobudzanie dłonią
reka-jemu|Pieszczoty dłonią dla niego|Pobudzanie dłonią
wzajemna-reka|Wzajemne pieszczoty|Oboje dłońmi jednocześnie
masturbacja-razem|Wspólna masturbacja|Każde pieści siebie, obok siebie
ocieranie|Ocieranie|Kontakt ciał bez penetracji
miedzy-piersiami|Między piersiami|Pobudzanie z użyciem piersi
miedzy-udami|Między udami|Kontakt między zaciśniętymi udami
masaz|Masaż erotyczny|Masaż całego ciała
zabawki|Z gadżetem|Zabawa z użyciem gadżetów erotycznych
`],
["akrobatyczne", "Akrobatyczne", `
taczka|Taczka|Ona na rękach, on stoi i trzyma jej uda
taczka-siedzac|Taczka siedząca|Ona na rękach, on siedzi na skraju łóżka
helikopter|Śmigło|On na górze, zwrócony w przeciwną stronę
most-on|Most|On w mostku, ona na górze
swieca|Świeca|Ona w świecy na barkach, on stoi lub klęczy
wodospad|Wodospad|On z głową i barkami na podłodze, ona na górze
wodospad-ona|Odwrócony wodospad|Jej barki na podłodze, biodra na łóżku
akrobata|Akrobata|Ona na nim tyłem, odchylona do leżenia
pilo-driver|Pług|Jej biodra wysoko nad głową, on kuca
stojaca-szesc|69 na stojąco|On stoi i trzyma ją głową w dół
wiszaca|Zawieszona na barkach|On klęczy, jej kolana zahaczone o jego ramiona
hustawka|Na huśtawce|Z użyciem huśtawki przeznaczonej do seksu
`]];
const BASE_POSITIONS = CATEGORIES.flatMap(([cat, , rows]) => rows.trim().split("\n").map(r => {
  const [id, name, desc] = r.split("|"); return { id, name, desc, cat };
}));
