// M15: the twelve sign handbooks for 2027 ("<Znak> 2027: priručnik za tvoju godinu"), one per sign, sold on Gumroad
// like the big guide (D64). The Serbian text is taken from the handbooks themselves (title, motto, Gorica's opening
// letter, the task for the year, the word for each month); the English text is our short summary. The handbooks are in
// Serbian, which the English pages say. No price on the site (D50). Images: `components/sections/products/prirucnici/`.
import type { Lang } from '../i18n/core';
import type { LocaleText } from './products';

export interface Handbook {
  /** URL slug, the same in both languages: `<serbian sign slug>-2027`. */
  id: string;
  /** English sign key, as in `i18n/horoscope.ts`. */
  sign: string;
  /** Serbian sign slug (file names of the images). */
  slug: string;
  name: LocaleText;
  /** The handbook's subtitle, "Godina …". */
  title: LocaleText;
  motto: LocaleText;
  /** Heading of the drawing of the year (page 7). */
  drawing: LocaleText;
  /** Gorica's opening letter (page 3): the greeting and the paragraphs. */
  greeting: string;
  letter: string[];
  /** "Zadatak za 2027." (page 6). */
  task: string;
  /** The word for each month, January to December (page 5). */
  words: string[];
  /** English summary for the English page. */
  summaryEn: string;
  pages: number;
  /** Cover background, whether text on it is light or dark, and a darker accent that reads on white (4.5:1). */
  bg: string;
  ink: 'light' | 'dark';
  accent: string;
  gumroadUrl: string;
}

export const handbooks: Handbook[] = [
  {
    id: "ovan-2027",
    sign: "aries",
    slug: "ovan",
    name: {"sr": "Ovan", "en": "Aries"},
    title: {"sr": "Godina zrelih odluka", "en": "The year of mature decisions"},
    motto: {"sr": "Nije važno ko prvi krene, već ko zna kuda ide.", "en": "It isn't who starts first that matters, but who knows where they are going."},
    drawing: {"sr": "Tvoja godina u obliku roga", "en": "Your year in the shape of a ram's horn"},
    greeting: "Dragi Ovne,",
    letter: ["verovatno ti je prva misao bila: preskoči uvod i pokaži mi šta da radim. U redu. Ali zadrži se jedan minut, jer je upravo to tema tvoje 2027. godine.", "Navikao si ili navikla si da kreneš pre drugih. Ove godine nebo od tebe traži nešto teže: da znaš kada da kreneš. Prva tri meseca usporavaju. April otvara vrata. Leto donosi ponude, a kraj godine pokazuje šta si od toga zaista izgradio ili izgradila.", "Ovaj priručnik nije spisak događaja koji će ti se sigurno desiti. On ti pokazuje teme, trenutke i pitanja, a odluke su tvoje.", "Nosi ga sa sobom, piši po njemu i vraćaj mu se svakog prvog u mesecu. Pet minuta je dovoljno."],
    task: "Zadrži hrabrost, a dodaj joj strpljenje. Saturn u tvom znaku ne gasi vatru. On joj gradi ognjište.",
    words: ["Uspori", "Posmatraj", "Pripremi se", "Kreni", "Uredi", "Slušaj", "Dogovori se", "Stvaraj", "Prilagodi se", "Proveri", "Pojačaj", "Utvrdi"],
    summaryEn: "Saturn and Neptune spend all of 2027 in Aries. The first three months slow you down, April opens the door, summer brings offers, and the end of the year shows what you have really built.",
    pages: 55,
    bg: "#D7201A",
    ink: "light",
    accent: "#C01C14",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/ovan-2027",
  },
  {
    id: "bik-2027",
    sign: "taurus",
    slug: "bik",
    name: {"sr": "Bik", "en": "Taurus"},
    title: {"sr": "Godina dubokog korena", "en": "The year of deep roots"},
    motto: {"sr": "Što raste polako, ima dublji koren.", "en": "What grows slowly has deeper roots."},
    drawing: {"sr": "Tvoja godina je pun krug", "en": "Your year is a full circle"},
    greeting: "Dragi Biče,",
    letter: ["nemoj da žuriš. Ovaj priručnik nije napravljen da se pročita za jedno veče. Skuvaj nešto toplo, sedi na svoje omiljeno mesto i počni odavde.", "Godine iza tebe nisu bile mirne. Uran je dugo prolazio kroz tvoj znak i pomerao ono što je delovalo nepomično. Sada je to prošlo. U 2027. ne moraš više da spasavaš staro, već da odlučiš šta vredi gajiti dalje.", "Prva polovina godine je tiha. Traži odmor, red u kući i nekoliko iskrenih pogleda unazad. Od kraja jula dolazi druga muzika: više ljubavi, stvaranja i razloga za osmeh.", "Ovde nema sigurnih predviđanja. Ima tema, dobrih trenutaka i pitanja. Odluke su, kao i uvek, tvoje. I smeš da ih doneseš polako."],
    task: "Razlikuj mir od navike. Mir te puni, a navika te samo drži na istom mestu. Ove godine zadrži prvo, a drugo slobodno pusti.",
    words: ["Odmori", "Popusti", "Pokaži se", "Zatvori krug", "Procvetaj", "Naplati", "Sredi dom", "Zaljubi se", "Rasporedi", "Saslušaj", "Otvori vidik", "Uberi"],
    summaryEn: "Uranus has left your sign. In 2027 you no longer have to rescue the old, only decide what is worth growing. A quiet first half, then more love, creativity and joy from late July.",
    pages: 56,
    bg: "#27843D",
    ink: "light",
    accent: "#1F7034",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/bik-2027",
  },
  {
    id: "blizanci-2027",
    sign: "gemini",
    slug: "blizanci",
    name: {"sr": "Blizanci", "en": "Gemini"},
    title: {"sr": "Godina novog poglavlja", "en": "The year of a new chapter"},
    motto: {"sr": "Za promenu je nekada dovoljan otvoren prozor.", "en": "Sometimes an open window is all a change needs."},
    drawing: {"sr": "Tvoja godina ima dva stuba", "en": "Your year stands on two pillars"},
    greeting: "Dragi Blizanče,",
    letter: ["verovatno ovo čitaš uz još tri otvorena prozora na telefonu. U redu je. Priručnik je tako i napravljen: kratko, jasno, pa nazad u život.", "Uran je cele godine u tvom znaku i budi ono što je u tebi dugo čekalo red. Drugačiji posao, drugačiji grad, drugačija frizura ili samo hrabrost da kažeš šta zaista misliš. Ovo je početak novog poglavlja.", "Do kraja jula reč ti otvara vrata: učiš, pišeš, pregovaraš, upoznaješ. Posle toga priča se seli kući. Pitanje „šta je novo?“ polako postaje „gde mi je dobro?“.", "Nećeš ovde naći sigurna predviđanja. Naći ćeš teme, dobre trenutke i pitanja na koja samo ti imaš odgovor. Možda i dva, poznajem te."],
    task: "Razlikuj ono što zaista želiš da promeniš od onoga od čega samo želiš da pobegneš. Oba osećaja su stvarna. Samo prvi ima adresu.",
    words: ["Oslušni", "Predomisli se", "Otputuj", "Progovori", "Utišaj", "Zablistaj", "Potpiši", "Ugnezdi se", "Flertuj", "Pospremi", "Uigraj se", "Ispričaj"],
    summaryEn: "Uranus spends the whole year in Gemini and wakes up what has waited its turn. Until late July words open doors; after that the story moves home.",
    pages: 56,
    bg: "#F8CD1E",
    ink: "dark",
    accent: "#7A5C00",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/blizanci-2027",
  },
  {
    id: "rak-2027",
    sign: "cancer",
    slug: "rak",
    name: {"sr": "Rak", "en": "Cancer"},
    title: {"sr": "Godina mekog oklopa", "en": "The year of soft armour"},
    motto: {"sr": "I more ima pravo na oseku.", "en": "Even the sea has a right to its low tide."},
    drawing: {"sr": "Tvoja godina je plima i oseka", "en": "Your year is a tide"},
    greeting: "Dragi Rače,",
    letter: ["pretpostavljam da je pre otvaranja ove stranice neko od tebe već dobio ručak, poruku „javi kad stigneš“ i podsetnik na tuđi rođendan. Sada sedi. Ovo je za tebe.", "Ova godina te vuče na dve strane. Saturn i Neptun su gore, u polju karijere, i traže ozbiljnost i oprez. Dole je kuća, koja takođe zove. Između njih si ti, i to je mesto koje ove godine učiš da čuvaš.", "Meki oklop znači granicu koja štiti, a pušta toplinu da prođe. Ne moraš uvek da budeš osoba koja popušta da bi svima bilo lepo. Mir za tvojim stolom vredi samo ako i ti sediš za njim.", "Ovde nema sigurnih predviđanja. Ima plime, ima oseke, ima dobrih dana za veliki korak i pitanja na koja odgovaraš samo sebi."],
    task: "Nauči da kažeš šta ti treba pre nego što se umoriš od čekanja. Ljudi koji te vole najčešće samo ne vide.",
    words: ["Sačekaj", "Izgovori", "Poveruj", "Preuzmi", "Okupi", "Povuci se", "Izađi", "Kaži cenu", "Otvori kuću", "Voli", "Podeli teret", "Zagrli"],
    summaryEn: "Saturn and Neptune pull you towards career, while home calls too. A soft armour is a boundary that protects and still lets warmth through.",
    pages: 56,
    bg: "#F4FBF8",
    ink: "dark",
    accent: "#0F6B55",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/rak-2027",
  },
  {
    id: "lav-2027",
    sign: "leo",
    slug: "lav",
    name: {"sr": "Lav", "en": "Leo"},
    title: {"sr": "Godina prave krune", "en": "The year of the true crown"},
    motto: {"sr": "Kada se Sunce na tren sakrije, vidi mu se kruna.", "en": "When the Sun hides for a moment, you can see its crown."},
    drawing: {"sr": "Tvoja godina je griva", "en": "Your year is a mane"},
    greeting: "Dragi Lave,",
    letter: ["da, i tvoj priručnik ima lepe korice. Znam da si to prvo primetio ili primetila.", "Jupiter je do 26. jula u tvom znaku. Takav gost svrati jednom u dvanaest godina i donese sve veće: želje, prilike, smeh, apetit. Saturn mu iz daljine drži meru. Zajedno traže da se vidiš, i to sa dobrim razlogom.", "A onda, 2. avgusta, u tvom znaku se događa potpuno pomračenje Sunca. Dok Mesec zakloni disk, oko njega zasija kruna koja je inače nevidljiva. To je slika tvoje godine. Vrediš i kada reflektor nije uključen.", "Ovde nema sigurnih predviđanja. Ima velikih dana, dana za meru i pitanja na koja je najbolje odgovoriti bez publike."],
    task: "Ove godine ne prihvataj svaku priliku samo zato što ti laska. Pitaj da li ti donosi radost kada se aplauz završi.",
    words: ["Ukroti", "Ustupi reč", "Zapleši", "Zariči", "Popni se", "Proslavi", "Predahni", "Kruniši se", "Izračunaj", "Ugrej dom", "Igraj se", "Zahvali"],
    summaryEn: "Jupiter is in Leo until 26 July, and on 2 August there is a total solar eclipse in your sign. You shine even when the spotlight is off.",
    pages: 56,
    bg: "#FB7400",
    ink: "dark",
    accent: "#A84B00",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/lav-2027",
  },
  {
    id: "devica-2027",
    sign: "virgo",
    slug: "devica",
    name: {"sr": "Devica", "en": "Virgo"},
    title: {"sr": "Godina tvoje žetve", "en": "The year of your harvest"},
    motto: {"sr": "Klas se ne ispravlja lenjirom.", "en": "An ear of wheat is not straightened with a ruler."},
    drawing: {"sr": "Tvoja godina je klas", "en": "Your year is an ear of wheat"},
    greeting: "Draga Devico,",
    letter: ["ako si već proverila ili proverio ima li negde štamparske greške, nastavi slobodno. Tvoje oko je ionako najoštrije u kući.", "Prva polovina godine je tiho polje pod snegom. Završavaš staro, odmaraš se, razvrstavaš šta je tvoje, a šta si nosila ili nosio tuđe. Spolja se malo vidi. Ispod zemlje se sve dešava.", "Od 26. jula Jupiter je u tvom znaku, prvi put posle dvanaest godina. Krajem avgusta mu se pridružuju Venera i mlad Mesec. To je tvoja žetva: prilika, pohvala, nov početak. I molim te, nemoj tada da kažeš da nije ništa posebno.", "Ovde nema sigurnih predviđanja. Ima dobrih dana, upozorenja i pitanja. Godina ne mora da bude pod kontrolom da bi bila dobra."],
    task: "Vežbaj rečenicu „ovo je dovoljno dobro“. Izgovori je naglas bar jednom nedeljno, i to pre nego što prepraviš svoj posao treći put.",
    words: ["Olabavi", "Rastereti se", "Osloni se", "Raščisti", "Istraži", "Istakni se", "Otvori vrata", "Zakorači", "Požanji", "Reci prosto", "Smesti se", "Raduj se"],
    summaryEn: "A quiet first half under the snow, then Jupiter enters Virgo on 26 July for the first time in twelve years. Late summer is your harvest.",
    pages: 56,
    bg: "#8F5D36",
    ink: "light",
    accent: "#7E5230",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/devica-2027",
  },
  {
    id: "vaga-2027",
    sign: "libra",
    slug: "vaga",
    name: {"sr": "Vaga", "en": "Libra"},
    title: {"sr": "Godina čvrstog mosta", "en": "The year of a solid bridge"},
    motto: {"sr": "Most drže dve obale.", "en": "A bridge is held by two banks."},
    drawing: {"sr": "Tvoja godina je most", "en": "Your year is a bridge"},
    greeting: "Draga Vago,",
    letter: ["prvo da te umirim: nećeš morati da biraš odakle da počneš. Počinje se odavde, pa redom.", "Saturn i Neptun su cele godine u tvom polju partnerstva. To su dva veoma različita gosta. Jedan pita „da li je ovo ozbiljno?“, a drugi šapuće „biće divno“. Između njih se vidi ko zaista stoji na drugoj obali i da li i on gradi.", "Ti odlično čuvaš mir. Ove godine učiš da ga praviš, a to je glasniji posao. Ponekad znači da kažeš šta te boli, šta više ne želiš i gde je tvoja strana mosta.", "Ovde nema sigurnih predviđanja. Ima dobrih dana, dana za oprez i pitanja na koja odgovaraš bez glasanja i bez drugog mišljenja."],
    task: "Razlikuj mir od tišine. U miru možeš da dišeš. U tišini samo čekaš da prođe.",
    words: ["Utihni", "Zapitaj se", "Očaraj", "Razgovaraj", "Obaveži se", "Zaviri dalje", "Istupi", "Proberi", "Izaberi sebe", "Odmeri", "Javi se", "Okiti dom"],
    summaryEn: "Saturn and Neptune spend the year in your house of partnership and show who really stands on the other bank. You are good at keeping peace; this year you learn to make it.",
    pages: 56,
    bg: "#E1D2FB",
    ink: "dark",
    accent: "#5E43A6",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/vaga-2027",
  },
  {
    id: "skorpija-2027",
    sign: "scorpio",
    slug: "skorpija",
    name: {"sr": "Škorpija", "en": "Scorpio"},
    title: {"sr": "Godina nove kože", "en": "The year of a new skin"},
    motto: {"sr": "Koža postane tesna kada rasteš.", "en": "Skin gets tight when you grow."},
    drawing: {"sr": "Tvoja godina ima žaoku", "en": "Your year has a sting"},
    greeting: "Draga Škorpijo,",
    letter: ["ne moraš odmah da mi veruješ. Pročitaj nekoliko strana, proveri datume, pa odluči. Znam da ćeš ionako tako.", "U 2027. se istovremeno pomeraju posao, kuća, navike i novac. Zvuči kao mnogo, ali se sve svodi na jedno pitanje: šta želiš da zadržiš, a šta je odavno tesno? Tvoj znak bolje od svih zna da se presvuče i ostane svoj.", "Proleće donosi dva puna Meseca u tvom znaku, u aprilu i maju. Jesen donosi Mars, Veneru i mlad Mesec, sve kod tebe. Prvo vidiš, pa onda kreneš.", "Ovde nema sigurnih predviđanja i nema tajni koje ti krijemo. Ima dobrih dana, upozorenja i pitanja. Odgovore slobodno zadrži za sebe."],
    task: "Razlikuj oprez od sumnje. Oprez gleda činjenice i smiri se. Sumnja ih ima dovoljno, pa traži još.",
    words: ["Preispitaj", "Otključaj", "Omekšaj", "Zaleči", "Približi se", "Podeli tajnu", "Otplovi", "Povedi", "Zagrizi", "Presvuci se", "Zaradi", "Oprosti"],
    summaryEn: "Work, home, habits and money shift at once. Two full Moons in Scorpio in spring, and Mars, Venus and a new Moon in your sign in autumn.",
    pages: 56,
    bg: "#5C0D22",
    ink: "light",
    accent: "#6B0F28",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/skorpija-2027",
  },
  {
    id: "strelac-2027",
    sign: "sagittarius",
    slug: "strelac",
    name: {"sr": "Strelac", "en": "Sagittarius"},
    title: {"sr": "Godina dalekog cilja", "en": "The year of a distant goal"},
    motto: {"sr": "Pre nego što poleti, strela ide unazad.", "en": "Before it flies, the arrow goes back."},
    drawing: {"sr": "Tvoja godina je strela", "en": "Your year is an arrow"},
    greeting: "Dragi Strelče,",
    letter: ["dobra vest: ovaj priručnik staje u telefon, pa može svuda sa tobom. Druga dobra vest: kratak je. Znam da ti je pažnja već na aerodromu.", "Godina počinje povlačenjem tetive. Stari planovi se vraćaju, posao traži ispravke, a ti imaš utisak da sve stoji. Ne stoji. Luk se zateže. Što mirnije to prođe, to strela dalje leti.", "Do 26. jula Jupiter, tvoj vladar, širi ti vidik. Posle toga ulazi u polje karijere i pita ono što retko čuješ: dobro, a šta tačno gađaš? U novembru, kada su Mars, Venera i mlad Mesec u tvom znaku, strela je u vazduhu.", "Ovde nema sigurnih predviđanja. Ima pravaca, dobrih dana i pitanja. Put biraš ti."],
    task: "Sloboda je kada umeš da izabereš i ostaneš uz svoj izbor. Ove godine izaberi jednu metu i daj joj više od jednog pokušaja.",
    words: ["Nanišani", "Ispravi kurs", "Svrati kući", "Zagrej srce", "Uvedi red", "Upoznaj", "Zaroni", "Odapni", "Pogodi", "Smiri korak", "Poleti", "Uživaj"],
    summaryEn: "The year starts by drawing the bowstring. Jupiter widens your view until 26 July, then asks what exactly you are aiming at. In November the arrow is in the air.",
    pages: 56,
    bg: "#0A6591",
    ink: "light",
    accent: "#0A6591",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/strelac-2027",
  },
  {
    id: "jarac-2027",
    sign: "capricorn",
    slug: "jarac",
    name: {"sr": "Jarac", "en": "Capricorn"},
    title: {"sr": "Godina podeljenog tereta", "en": "The year of a shared load"},
    motto: {"sr": "Na vrh se stiže i odmorom.", "en": "You also reach the top by resting."},
    drawing: {"sr": "Tvoja godina je planina", "en": "Your year is a mountain"},
    greeting: "Dragi Jarče,",
    letter: ["pretpostavljam da imaš tačno dvanaest minuta za ovo pismo. Dovoljno je. Ostatak priručnika može u rokovnik, između dva sastanka.", "Saturn, tvoj vladar, cele godine je u polju doma i porodice. Temelji traže pažnju: kuća, roditelji, stare odluke, umor o kom ne pričaš. Neptun je tu i pomalo zamagljuje ko je za šta odgovoran. Zato je tema godine jednostavna: nije svaki teret tvoj.", "Počinješ i završavaš mladim Mesecom u svom znaku, 7. januara i 27. decembra. Između je uspon. Od 26. jula pogled se širi, a krajem novembra Mars i Venera zajedno ulaze u tvoj znak. To je završnica kakvu voliš.", "Ovde nema sigurnih predviđanja. Ima rokova, dobrih dana i pitanja. Jedno od njih glasi: kada si se poslednji put odmorio ili odmorila pre nego što je moralo?"],
    task: "Pre svake nove obaveze pitaj: da li je ovo moje, da li je sada i da li mora ovoliko? Tri pitanja, pola ranca manje.",
    words: ["Postavi cilj", "Razvedri se", "Pozovi", "Utemelji", "Obraduj se", "Pojednostavi", "Zastani", "Razduži se", "Vodi", "Udruži se", "Odloži ranac", "Osvoji vrh"],
    summaryEn: "Saturn spends the year in your house of home and family: not every load is yours. You begin and end the year with a new Moon in Capricorn.",
    pages: 56,
    bg: "#432719",
    ink: "light",
    accent: "#4C3120",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/jarac-2027",
  },
  {
    id: "vodolija-2027",
    sign: "aquarius",
    slug: "vodolija",
    name: {"sr": "Vodolija", "en": "Aquarius"},
    title: {"sr": "Godina nove struje", "en": "The year of a new current"},
    motto: {"sr": "Reka je ista, voda je uvek nova.", "en": "The river is the same, the water is always new."},
    drawing: {"sr": "Tvoja godina ima dva talasa", "en": "Your year has two waves"},
    greeting: "Draga Vodolijo,",
    letter: ["ako čitaš ovo od kraja ka početku ili samo neparne strane, u redu je. Radi i tako.", "Pluton je cele godine u tvom znaku, a u 2027. stižu i dve eklipse kod tebe, u februaru i avgustu. To je jaka struja. Menja se kako se predstavljaš, šta trpiš i šta ti je postalo dosadno. Uran, tvoj vladar, za to vreme u polju ljubavi i stvaranja smišlja nove igre.", "Želja za promenom ti nikada nije nedostajala. Ove godine uz nju dodaj jedno pitanje: zašto baš ovo? Kada znaš odgovor, promena ima koren i traje.", "Ovde nema sigurnih predviđanja. Ima datuma, ideja i pitanja. Slobodno dopiši svoja, verovatno su zanimljivija."],
    task: "Pre svake velike promene završi rečenicu: „Ovo menjam zato što…“ Ako piše samo „dosadno mi je“, dovoljna je nova ruta do posla.",
    words: ["Isključi se", "Počni ponovo", "Pokaži lice", "Nauči", "Ukoreni se", "Izmisli", "Osveži dan", "Priđi", "Raširi mapu", "Objavi", "Poveži", "Sanjaj"],
    summaryEn: "Pluto is in Aquarius all year, and two eclipses fall in your sign, in February and August. Change gets roots once you know why you want it.",
    pages: 56,
    bg: "#8CCEF1",
    ink: "dark",
    accent: "#1A6795",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/vodolija-2027",
  },
  {
    id: "ribe-2027",
    sign: "pisces",
    slug: "ribe",
    name: {"sr": "Ribe", "en": "Pisces"},
    title: {"sr": "Godina tvoje vrednosti", "en": "The year of your worth"},
    motto: {"sr": "Živa riba pliva i uzvodno.", "en": "A live fish also swims upstream."},
    drawing: {"sr": "Tvoja godina su dve ribe", "en": "Your year is two fish"},
    greeting: "Draga Ribo,",
    letter: ["možda ovo čitaš u kadi, u autobusu ili usred tuđe priče koju slušaš već četrdeset minuta. Reci toj osobi da se vraćaš za pola sata. Vratićeš se. Ovo je tvojih pola sata.", "Saturn i Neptun su cele godine u polju novca i vrednosti. Zvuči kao bankarska tema, a zapravo je veoma lična: koliko vrede tvoje vreme, tvoj dar i tvoje „da“? Dugo si davala ili davao više nego što je pisalo na računu.", "U martu je mlad Mesec u tvom znaku i tada izranjaš. Od 26. jula Jupiter dovodi važne ljude, u ljubavi i u poslu. Sa njima je lepo kada već znaš svoju cenu.", "Ovde nema sigurnih predviđanja. Ima dobrih struja, plićaka i pitanja. Osećajnost ostaje. Samo dobija obalu."],
    task: "Pre nego što kažeš „da“, pitaj: da li to želim ili samo ne želim da razočaram? Razlika se oseti u stomaku, odmah.",
    words: ["Razmrsi", "Ispusti teret", "Izroni", "Proceni se", "Reci glasno", "Razmesti", "Zapevaj", "Pruži ruku", "Vidi jasno", "Zaplovi", "Zauzmi se", "Daruj"],
    summaryEn: "Saturn and Neptune are in your house of money and worth: what are your time, your gift and your yes worth? A new Moon in Pisces in March, important people from late July.",
    pages: 56,
    bg: "#AE6CD0",
    ink: "dark",
    accent: "#7E3FA3",
    gumroadUrl: "https://astromicroscope.gumroad.com/l/ribe-2027",
  },
];

export function handbookBySign(sign: string): Handbook | undefined {
  return handbooks.find((h) => h.sign === sign);
}

export function isHandbook(id: string): boolean {
  return handbooks.some((h) => h.id === id);
}

/** "Ovan 2027" / "Aries 2027". */
export function handbookName(h: Handbook, lang: Lang): string {
  return `${h.name[lang]} 2027`;
}
