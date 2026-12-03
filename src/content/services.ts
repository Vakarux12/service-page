import { APP } from '../config';

/**
 * ONE data file for every service page.
 *
 * - Add a service: add an object to SERVICES. The homepage and footer link it
 *   to the live app via appServiceUrl (this site does not emit /paslaugos/* pages).
 * - Add a city: add an object to CITIES (only when Verko really works there).
 *
 * City tokens, replaced per city in every string below:
 *   {mieste}  locative   (Vilniuje)
 *   {miesto}  genitive   (Vilniaus)
 *   {miestas} nominative (Vilnius)
 *
 * Values in [SQUARE BRACKETS] are placeholders still to be filled in
 * (never put guessed prices here; `npm run check` lists what is left).
 */

export interface City {
  key: string;
  /** URL suffix, e.g. "vilniuje" -> /paslaugos/buto-valymas-vilniuje */
  slug: string;
  nom: string;
  gen: string;
  loc: string;
  /** Wikidata / Wikipedia for areaServed.sameAs */
  sameAs: string;
}

export const CITIES: City[] = [
  {
    key: 'vilnius',
    slug: 'vilniuje',
    nom: 'Vilnius',
    gen: 'Vilniaus',
    loc: 'Vilniuje',
    sameAs: 'https://www.wikidata.org/wiki/Q216',
  },
  // { key: 'kaunas', slug: 'kaune', nom: 'Kaunas', gen: 'Kauno', loc: 'Kaune', sameAs: 'https://www.wikidata.org/wiki/Q4115712' },
];

export type Category = 'valymas' | 'lauko' | 'meistro' | 'nesimas';

export const CATEGORIES: Record<Category, { name: string; text: string }> = {
  valymas: { name: 'Valymas', text: 'Namai ir langai' },
  lauko: { name: 'Lauko darbai', text: 'Lapai, sniegas, žolė' },
  meistro: { name: 'Meistro darbai', text: 'Baldai, pakabinimas, montavimas' },
  nesimas: { name: 'Nešimas ir kraustymas', text: 'Kraustymas, nešimas, išvežimas' },
};

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  /** URL key, page slug = `${key}-${city.slug}` */
  key: string;
  category: Category;
  /** Nominative, e.g. "Buto valymas" (lists, breadcrumbs, table) */
  name: string;
  /** Accusative, lower case, e.g. "buto valymą" ("Kas įeina į buto valymą") */
  acc: string;
  /** Main search terms (first one is the primary term) */
  terms: string[];
  /** schema.org Service.serviceType */
  serviceType: string;
  /** <title>, max 60 characters after city tokens are replaced */
  title: string;
  /** meta description, max 155 characters */
  description: string;
  h1: string;
  /** 2–3 sentence direct answer under the H1: what, price range, how via Verko */
  answer: string;
  /** Short text for the /paslaugos hub card and related links */
  summary: string;
  included: string[];
  includedNote?: string;
  price: {
    /** Typical range, e.g. "40–80 €". Placeholder until filled from real platform data. */
    range: string;
    /** Short phrase for the price table on /kainos */
    basis: string;
    factors: string[];
    /** "Galutinė kaina priklauso nuo …" (genitive phrase) */
    dependsOn: string;
  };
  /** Service-specific FAQ. The price and payment questions are added automatically. */
  faq: Faq[];
  related: string[];
  photo?: 'cleaning' | 'snow' | 'furniture' | 'moving';
  photoAlt?: string;
  /** Override the sitemap <lastmod> for this service (YYYY-MM-DD) */
  updated?: string;
}

const PRICE = '[KAINA: nuo–iki €]';

export const SERVICES: Service[] = [
  {
    key: 'buto-valymas',
    category: 'valymas',
    name: 'Buto valymas',
    acc: 'buto valymą',
    terms: ['buto valymas', 'namų valymas', 'valytoja', 'generalinis valymas'],
    serviceType: 'Buto ir namų valymas',
    title: 'Buto valymas {mieste}: valytoja iš kaimynystės | Verko',
    description:
      'Buto ir namų valymas {mieste}: įprastas ar generalinis. Paskelbkite darbą nemokamai, gaukite valytojų pasiūlymus ir atsiskaitykite tiesiogiai.',
    h1: 'Buto valymas {mieste}: nuo dulkių ant palangės iki orkaitės',
    answer:
      'Buto valymas {mieste} – tai įprastas ar generalinis namų valymas, kurį atlieka valytoja ar padėjėjas iš jūsų rajono. Tokia paslauga {mieste} paprastai kainuoja ' +
      PRICE +
      ', o tiksli kaina priklauso nuo buto dydžio ir darbų apimties. Per Verko darbą paskelbiate nemokamai, gaunate kaimynų pasiūlymus su jų kaina ir atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Įprastas ar generalinis buto valymas: dulkės, grindys, virtuvė ir vonia.',
    included: [
      'Dulkių valymas nuo paviršių, lentynų ir palangių',
      'Grindų siurbimas ir plovimas',
      'Virtuvės valymas: stalviršiai, viryklė, spintelių fasadai',
      'Vonios kambario ir tualeto valymas',
      'Veidrodžių ir stiklinių paviršių valymas',
      'Šiukšlių išnešimas',
    ],
    includedNote:
      'Generalinis valymas paprastai apima ir sunkiau pasiekiamas vietas: orkaitę, šaldytuvo ar spintelių vidų, radiatorius. Ko tiksliai reikia, aprašote skelbdami darbą.',
    price: {
      range: PRICE,
      basis: 'Buto dydis, valymo tipas',
      dependsOn: 'buto dydžio, valymo tipo ir to, kiek darbo reikia',
      factors: [
        'Buto dydis ir kambarių skaičius',
        'Įprastas ar generalinis valymas',
        'Kaip seniai valyta ir kiek nešvarumų',
        'Ar reikia valyti orkaitę, šaldytuvą ar langus',
        'Kas atsineša valymo priemones',
        'Kada reikia: skubiai, savaitgalį ar vakare',
      ],
    },
    faq: [
      {
        q: 'Kuo generalinis valymas skiriasi nuo įprasto?',
        a: 'Įprastas valymas – tai reguliari priežiūra: dulkės, grindys, virtuvė ir vonia. Generalinis valymas yra išsamesnis, nes valomos ir sunkiau pasiekiamos vietos, pavyzdžiui, orkaitė, šaldytuvas, spintelių vidus ar radiatoriai. Skelbime parašykite, kurio valymo jums reikia, kad padėjėjai galėtų tiksliau pasiūlyti kainą.',
      },
      {
        q: 'Kas atsineša valymo priemones?',
        a: 'Tai sutariate su padėjėju. Skelbdami darbą galite nurodyti, ar priemonės bus vietoje, ar padėjėjas turėtų atsinešti savo. Detales galite aptarti pokalbyje programėlėje.',
      },
      {
        q: 'Kaip rasti patikimą valytoją {mieste}?',
        a: 'Kiekvieną darbą prieš jam pasirodant kitiems peržiūri Verko komanda. Prieš priimdami pasiūlymą matote padėjėjo profilį, atsiliepimus ir darbų nuotraukas. Jūsų adresas saugomas užšifruotas ir parodomas tik priėmus pasiūlymą, o atvykimas patvirtinamas QR kodu.',
      },
      {
        q: 'Kada atvyks valytoja?',
        a: 'Skelbdami darbą nurodote, kada jums patogu, o padėjėjai pasiūlyme parašo, kada gali atvykti. Taip iš karto matote, kuris pasiūlymas tinka pagal laiką. Pasirinktą laiką galite patikslinti pokalbyje.',
      },
    ],
    related: ['langu-valymas', 'daiktu-isvezimas', 'pagalba-kraustantis'],
    photo: 'cleaning',
    photoAlt: 'Moteris valo virtuvės spinteles',
  },
  {
    key: 'langu-valymas',
    category: 'valymas',
    name: 'Langų valymas',
    acc: 'langų valymą',
    terms: ['langų valymas', 'langų plovimas'],
    serviceType: 'Langų valymas',
    title: 'Langų valymas {mieste}: langų plovimas | Verko',
    description:
      'Langų valymas ir plovimas {mieste}: butuose, namuose ir balkonuose. Paskelbkite darbą nemokamai, palyginkite kaimynų pasiūlymus ir mokėkite tiesiogiai.',
    h1: 'Langų valymas {mieste}: stiklai, rėmai ir balkonas',
    answer:
      'Langų valymas {mieste} – tai langų stiklų, rėmų ir palangių plovimas bute ar name, kurį atlieka padėjėjas iš jūsų kaimynystės. Langų plovimas {mieste} paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo langų skaičiaus ir dydžio. Per Verko darbą paskelbiate nemokamai, gaunate pasiūlymus su kaina ir su padėjėju atsiskaitote tiesiogiai.',
    summary: 'Langų stiklų, rėmų, palangių ir balkono stiklų plovimas.',
    included: [
      'Langų stiklų plovimas iš vidaus ir iš lauko, jei pasiekiama saugiai',
      'Rėmų ir tarpinių nuvalymas',
      'Palangių valymas',
      'Balkono ar lodžijos stiklų plovimas',
      'Stiklinių durų ir pertvarų valymas',
    ],
    includedNote:
      'Jei langai aukštai ir iš lauko pasiekiami tik su specialia įranga, aiškiai tai parašykite skelbime.',
    price: {
      range: PRICE,
      basis: 'Langų skaičius ir dydis',
      dependsOn: 'langų skaičiaus, dydžio ir to, ar plauti iš abiejų pusių',
      factors: [
        'Langų skaičius ir dydis',
        'Ar plauti iš abiejų pusių',
        'Aukštas ir ar langai lengvai pasiekiami',
        'Ar yra balkonas, lodžija ar stoglangiai',
        'Kaip stipriai langai užteršti, pavyzdžiui, po remonto',
        'Kas atsineša priemones',
      ],
    },
    faq: [
      {
        q: 'Ar langai plaunami ir iš lauko pusės?',
        a: 'Tai priklauso nuo to, ar langus iš lauko galima pasiekti saugiai. Skelbime nurodykite aukštą ir kokie tai langai, o padėjėjai pasiūlyme parašys, ką gali atlikti. Taip išvengsite nesusipratimų dar prieš atvykstant.',
      },
      {
        q: 'Kada geriausia plauti langus?',
        a: 'Dažniausiai langai plaunami pavasarį ir rudenį, kai nėra didelių šalčių ar kaitros. Šąlant vanduo ant stiklo užšąla, todėl žiemą langus iš lauko plauti nepatogu. Laiką su padėjėju derinate patys.',
      },
      {
        q: 'Ar galima užsisakyti langų plovimą po remonto?',
        a: 'Taip. Skelbime parašykite, kad langai po remonto, nes dažų, glaisto ar statybinių dulkių valymas užtrunka ilgiau. Pridėkite nuotrauką, kad padėjėjai tiksliau įvertintų darbą ir pasiūlytų kainą.',
      },
      {
        q: 'Ar reikia pačiam turėti langų valymo priemones?',
        a: 'Nebūtinai. Skelbime nurodykite, ar priemonės bus vietoje, ar padėjėjas turėtų atsinešti savo. Padėjėjas tai įvertins siūlydamas kainą.',
      },
    ],
    related: ['buto-valymas', 'pakabinimas-ir-montavimas', 'daiktu-isvezimas'],
  },
  {
    key: 'lapu-grebimas',
    category: 'lauko',
    name: 'Lapų grėbimas',
    acc: 'lapų grėbimą',
    terms: ['lapų grėbimas', 'kiemo tvarkymas'],
    serviceType: 'Lapų grėbimas ir kiemo tvarkymas',
    title: 'Lapų grėbimas {mieste}: kiemo tvarkymas | Verko',
    description:
      'Lapų grėbimas ir kiemo tvarkymas {mieste}. Paskelbkite darbą nemokamai, gaukite kaimynų pasiūlymus su kaina ir atsiskaitykite su padėjėju tiesiogiai.',
    h1: 'Lapų grėbimas {mieste}: sugrėbti, į maišus ir išvežti',
    answer:
      'Lapų grėbimas {mieste} – tai nukritusių lapų sugrėbimas kieme, sode ar prie namo ir, jei reikia, jų sudėjimas į maišus. Toks kiemo tvarkymas paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo ploto ir lapų kiekio. Per Verko darbą paskelbiate nemokamai, kaimynai pasiūlo savo kainą, o atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Lapų sugrėbimas kieme ar sode, sudėjimas į maišus ir takelių nušlavimas.',
    included: [
      'Lapų grėbimas vejoje, takeliuose ir prie tvoros',
      'Lapų sudėjimas į maišus ar komposto krūvą',
      'Takelių ir terasos nušlavimas',
      'Smulkių šakų surinkimas',
      'Rudeninis kiemo sutvarkymas prieš žiemą',
    ],
    includedNote:
      'Jei lapus reikia išvežti, parašykite tai skelbime: išvežimą galima sutarti kartu arba paskelbti atskirą daiktų išvežimo darbą.',
    price: {
      range: PRICE,
      basis: 'Kiemo plotas, lapų kiekis',
      dependsOn: 'kiemo ploto, lapų kiekio ir to, ar lapus reikia išvežti',
      factors: [
        'Kiemo plotas',
        'Lapų kiekis ir ar jie šlapi',
        'Ar lapus sudėti į maišus, ar išvežti',
        'Krūmai, gėlynai ar šlaitai',
        'Kas turi grėblius ir maišus',
      ],
    },
    faq: [
      {
        q: 'Ar padėjėjas išveš surinktus lapus?',
        a: 'Tai sutariate atskirai. Skelbdami darbą parašykite, ar lapus palikti maišuose, ar juos reikia išvežti. Išvežimui dažnai reikia automobilio, todėl tai gali turėti įtakos kainai.',
      },
      {
        q: 'Ar reikia turėti savo grėblius ir maišus?',
        a: 'Skelbime galite nurodyti, ar įrankiai ir maišai bus vietoje. Jei ne, parašykite, kad padėjėjas turėtų atsinešti savo. Jis tai įvertins siūlydamas kainą.',
      },
      {
        q: 'Kada geriausia grėbti lapus?',
        a: 'Dažniausiai lapai grėbiami spalį ir lapkritį, kai nukrenta didžioji jų dalis. Kartais verta tvarkyti du kartus: rudens viduryje ir prieš pirmąjį sniegą. Darbą Verko galite paskelbti tada, kai jums patogu.',
      },
      {
        q: 'Ar galima užsisakyti ir kitus kiemo tvarkymo darbus?',
        a: 'Taip. Skelbime galite aprašyti viską, ko reikia: lapų grėbimą, šakų surinkimą ar takelių nušlavimą. Žolės pjovimui ar sniego valymui galite paskelbti atskirus darbus, kai jų prireiks.',
      },
    ],
    related: ['zoles-pjovimas', 'sniego-valymas', 'daiktu-isvezimas'],
  },
  {
    key: 'sniego-valymas',
    category: 'lauko',
    name: 'Sniego valymas',
    acc: 'sniego valymą',
    terms: ['sniego valymas', 'kiemo valymas žiemą'],
    serviceType: 'Sniego valymas',
    title: 'Sniego valymas {mieste}: kiemo valymas žiemą | Verko',
    description:
      'Sniego valymas {mieste}: kiemai, takeliai, įvažiavimai ir automobiliai. Paskelbkite darbą nemokamai ir gaukite pasiūlymus iš kaimynų netoliese.',
    h1: 'Sniego valymas {mieste}: takelis, kiemas ir atkasta mašina',
    answer:
      'Sniego valymas {mieste} – tai sniego nukasimas nuo kiemo, takelių, įvažiavimo ar automobilio stovėjimo vietos, kurį atlieka padėjėjas iš jūsų rajono. Kiemo valymas žiemą paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo ploto ir sniego kiekio. Per Verko darbą paskelbiate nemokamai, gaunate pasiūlymus su kaina ir atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Sniego nukasimas nuo kiemo, takelių, įvažiavimo ir automobilio.',
    included: [
      'Sniego nukasimas nuo takelių ir laiptų',
      'Kiemo ir įvažiavimo nuvalymas',
      'Automobilio atkasimas ir nuvalymas',
      'Sniego nuvalymas prie vartų ir šiukšlių konteinerių',
      'Takų pabarstymas smėliu ar druska, jei priemonės yra vietoje',
    ],
    includedNote:
      'Skelbime nurodykite, ar sniegą reikia nuvalyti vieną kartą, ar po kiekvieno snygio. Tolesnes sąlygas aptariate su padėjėju.',
    price: {
      range: PRICE,
      basis: 'Plotas, sniego kiekis',
      dependsOn: 'valomo ploto, sniego kiekio ir to, ar reikia barstyti takus',
      factors: [
        'Valomas plotas',
        'Sniego storis ir ar jis suslūgęs ar apledėjęs',
        'Ar sniegą tik sustumti, ar ir išvežti',
        'Paros laikas: anksti ryte ar vakare',
        'Ar reikia pabarstyti takus',
      ],
    },
    faq: [
      {
        q: 'Ar galima užsisakyti sniego valymą anksti ryte?',
        a: 'Taip. Skelbdami darbą nurodykite, iki kada sniegas turi būti nuvalytas, pavyzdžiui, prieš išvažiuojant į darbą. Padėjėjai pasiūlyme parašo, kada gali atvykti, tad iš karto matysite, kas spės laiku.',
      },
      {
        q: 'Kaip greitai padėjėjai sužinos apie mano darbą?',
        a: 'Padėjėjai gauna pranešimus apie naujus darbus netoliese, todėl jūsų skelbimą pamato žmonės iš aplinkinių gatvių. Prieš darbui pasirodant kitiems, jį peržiūri Verko komanda.',
      },
      {
        q: 'Ar padėjėjas atsineš kastuvą?',
        a: 'Skelbime parašykite, ar kastuvai ir barstymo priemonės yra vietoje. Jei ne, nurodykite, kad padėjėjas turėtų atsinešti savo įrankius. Jis tai įvertins siūlydamas kainą.',
      },
      {
        q: 'Ar galima susitarti dėl sniego valymo visai žiemai?',
        a: 'Kiekvienas darbas Verko skelbiamas atskirai, todėl po snygio galite tiesiog paskelbti naują darbą. Ilgesnio susitarimo sąlygas, jei jų reikia, aptariate su padėjėju patys.',
      },
    ],
    related: ['lapu-grebimas', 'zoles-pjovimas', 'daiktu-isvezimas'],
    photo: 'snow',
    photoAlt: 'Vyras kasa sniegą prie namo',
  },
  {
    key: 'zoles-pjovimas',
    category: 'lauko',
    name: 'Žolės pjovimas',
    acc: 'žolės pjovimą',
    terms: ['žolės pjovimas', 'vejos pjovimas'],
    serviceType: 'Žolės ir vejos pjovimas',
    title: 'Žolės pjovimas {mieste}: vejos pjovimas | Verko',
    description:
      'Žolės ir vejos pjovimas {mieste}: kiemai, sodai ir apleisti sklypai. Paskelbkite darbą nemokamai, palyginkite pasiūlymus ir mokėkite tiesiogiai.',
    h1: 'Žolės pjovimas {mieste}: veja, kraštai ir apleisti sklypai',
    answer:
      'Žolės pjovimas {mieste} – tai vejos nupjovimas kieme, sode ar prie namo vejapjove ar trimeriu, kurį atlieka padėjėjas iš jūsų rajono. Vejos pjovimas paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo ploto ir žolės aukščio. Per Verko darbą paskelbiate nemokamai, kaimynai pasiūlo savo kainą, o atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Vejos pjovimas vejapjove, kraštų apipjovimas trimeriu ir žolės sugrėbimas.',
    included: [
      'Vejos pjovimas vejapjove',
      'Kraštų ir sunkiai pasiekiamų vietų apipjovimas trimeriu',
      'Nupjautos žolės sugrėbimas',
      'Žolės sudėjimas į maišus ar komposto krūvą',
      'Takelių nušlavimas po darbo',
    ],
    price: {
      range: PRICE,
      basis: 'Vejos plotas, žolės aukštis',
      dependsOn: 'vejos ploto, žolės aukščio ir to, kas atsiveža įrangą',
      factors: [
        'Vejos plotas',
        'Žolės aukštis ir kaip seniai pjauta',
        'Reljefas, šlaitai ir kliūtys',
        'Ar padėjėjas atsiveža savo vejapjovę',
        'Ar reikia išvežti nupjautą žolę',
      ],
    },
    faq: [
      {
        q: 'Ar padėjėjas atsiveš vejapjovę?',
        a: 'Skelbime nurodykite, ar vejapjovė ir trimeris yra vietoje. Jei ne, parašykite, kad reikia atsivežti savo įrangą. Padėjėjas tai įvertins siūlydamas kainą.',
      },
      {
        q: 'Kaip dažnai reikia pjauti žolę?',
        a: 'Šiltuoju sezonu veją tenka pjauti reguliariai, nes žolė auga greitai, ypač pavasarį ir po lietaus. Labai apaugusią veją pjauti užtrunka ilgiau, todėl tai verta paminėti skelbime.',
      },
      {
        q: 'Ką padėjėjas darys su nupjauta žole?',
        a: 'Tai sutariate su padėjėju. Skelbime parašykite, ar žolę sugrėbti ir palikti, sudėti į maišus, ar išvežti. Išvežimui dažnai reikia automobilio, todėl tai gali keisti kainą.',
      },
      {
        q: 'Ar galima užsisakyti apleisto sklypo šienavimą?',
        a: 'Taip, tik tai aiškiai aprašykite ir pridėkite nuotrauką. Aukštai žolei ir piktžolėms dažnai reikia trimerio ar krūmapjovės, todėl padėjėjai iš anksto turi žinoti, kas jų laukia.',
      },
    ],
    related: ['lapu-grebimas', 'sniego-valymas', 'daiktu-isvezimas'],
  },
  {
    key: 'baldu-surinkimas',
    category: 'meistro',
    name: 'Baldų surinkimas',
    acc: 'baldų surinkimą',
    terms: ['baldų surinkimas', 'IKEA baldų surinkimas'],
    serviceType: 'Baldų surinkimas',
    title: 'Baldų ir IKEA baldų surinkimas {mieste} | Verko',
    description:
      'Baldų surinkimas {mieste}: spintos, lovos, stalai ir IKEA baldai. Paskelbkite darbą nemokamai, gaukite pasiūlymus iš kaimynų ir mokėkite tiesiogiai.',
    h1: 'Baldų surinkimas {mieste}: IKEA spintos, lovos ir tvirtinimas prie sienos',
    answer:
      'Baldų surinkimas {mieste} – tai naujų spintų, lovų, stalų, komodų ar lentynų surinkimas pagal instrukciją, įskaitant ir IKEA baldų surinkimą. Ši paslauga paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo baldų kiekio ir sudėtingumo. Per Verko darbą paskelbiate nemokamai, gaunate kaimynų pasiūlymus ir atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Spintų, lovų, stalų ir IKEA baldų surinkimas, tvirtinimas prie sienos.',
    included: [
      'Spintų, komodų ir lentynų surinkimas',
      'Lovų, stalų ir kėdžių surinkimas',
      'IKEA ir kitų plokščiose pakuotėse parduodamų baldų surinkimas',
      'Baldų pritvirtinimas prie sienos, kad neapvirstų',
      'Senų baldų išardymas',
      'Pakuočių sutvarkymas po darbo',
    ],
    price: {
      range: PRICE,
      basis: 'Baldų kiekis ir sudėtingumas',
      dependsOn: 'baldų kiekio, jų sudėtingumo ir to, ar reikia tvirtinti prie sienos',
      factors: [
        'Baldų skaičius ir dydis',
        'Sudėtingumas: stumdomos durys, stalčiai, mechanizmai',
        'Ar reikia tvirtinti prie sienos ir kokia siena',
        'Ar pirma reikia išardyti senus baldus',
        'Ar baldus reikia užnešti į aukštą',
      ],
    },
    faq: [
      {
        q: 'Ar galima užsisakyti IKEA baldų surinkimą?',
        a: 'Taip. Skelbime nurodykite baldo pavadinimą arba pridėkite jo ar pakuotės nuotrauką. Tada padėjėjas iš anksto žinos, ką reikės surinkti, ir galės tiksliau pasiūlyti kainą.',
      },
      {
        q: 'Ar padėjėjas turės įrankius?',
        a: 'Skelbime parašykite, ar reikia, kad padėjėjas atsineštų savo įrankius, pavyzdžiui, suktuvą ar grąžtą. Tai ypač svarbu, jei baldus reikia tvirtinti prie sienos.',
      },
      {
        q: 'Ar galima pritvirtinti spintą prie sienos?',
        a: 'Taip, tai galima nurodyti skelbime. Parašykite, kokia siena: betoninė, mūrinė ar gipso kartono, nes nuo to priklauso reikalingi tvirtinimo elementai ir darbo trukmė.',
      },
      {
        q: 'Ar padėjėjas išveš pakuotes ir senus baldus?',
        a: 'Tai sutariate su padėjėju. Jei reikia išvežti daug kartono ar senus baldus, galite tai įtraukti į tą patį darbą arba paskelbti atskirą daiktų išvežimo darbą.',
      },
    ],
    related: ['pakabinimas-ir-montavimas', 'pagalba-kraustantis', 'daiktu-isvezimas'],
    photo: 'furniture',
    photoAlt: 'Baldų surinkimas su suktuvu',
  },
  {
    key: 'pakabinimas-ir-montavimas',
    category: 'meistro',
    name: 'Pakabinimas ir montavimas',
    acc: 'pakabinimą ir montavimą',
    terms: ['TV pakabinimas', 'lentynų montavimas', 'užuolaidų karnizų montavimas'],
    serviceType: 'Televizorių, lentynų ir karnizų pakabinimas ir montavimas',
    title: 'TV pakabinimas ir montavimas {mieste} | Verko',
    description:
      'TV pakabinimas, lentynų ir užuolaidų karnizų montavimas {mieste}. Paskelbkite darbą nemokamai, gaukite kaimynų pasiūlymus ir mokėkite tiesiogiai.',
    h1: 'Pakabinimas ir montavimas {mieste}: televizoriai, lentynos ir karnizai',
    answer:
      'Pakabinimas ir montavimas {mieste} – tai TV pakabinimas ant sienos, lentynų, užuolaidų karnizų, paveikslų ar veidrodžių montavimas, kurį atlieka padėjėjas iš jūsų rajono. Toks darbas paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo daiktų kiekio ir sienos tipo. Per Verko darbą paskelbiate nemokamai, kaimynai pasiūlo savo kainą, o atsiskaitote su padėjėju tiesiogiai.',
    summary: 'TV pakabinimas, lentynų, užuolaidų karnizų, paveikslų ir veidrodžių montavimas.',
    included: [
      'TV pakabinimas ant sieninio laikiklio',
      'Lentynų ir pakabinamų spintelių montavimas',
      'Užuolaidų karnizų ir roletų montavimas',
      'Paveikslų, veidrodžių ir laikrodžių pakabinimas',
      'Kabliukų, laikiklių ir kitų smulkių daiktų tvirtinimas',
    ],
    price: {
      range: PRICE,
      basis: 'Daiktų kiekis, sienos tipas',
      dependsOn: 'daiktų kiekio, jų svorio ir sienos tipo',
      factors: [
        'Daiktų kiekis',
        'Sienos tipas: betonas, mūras ar gipso kartonas',
        'Daikto svoris ir dydis, pavyzdžiui, didelis televizorius',
        'Ar laikiklis ir tvirtinimo detalės jau nupirkti',
        'Ar reikia paslėpti laidus',
      ],
    },
    faq: [
      {
        q: 'Ar reikia pačiam nusipirkti TV laikiklį?',
        a: 'Galite nusipirkti patys arba paprašyti, kad laikiklį parūpintų padėjėjas. Laikiklis turi tikti jūsų televizoriaus dydžiui ir svoriui, todėl skelbime nurodykite modelį ar įstrižainę.',
      },
      {
        q: 'Ar galima kabinti ant gipso kartono sienos?',
        a: 'Galima, tačiau tam reikia tinkamų tvirtinimo elementų, o sunkius daiktus geriau tvirtinti prie karkaso. Skelbime nurodykite sienos tipą ir daikto svorį, kad padėjėjas atsineštų tinkamas detales.',
      },
      {
        q: 'Ar padėjėjas atsineš grąžtą ir kitus įrankius?',
        a: 'Skelbime parašykite, kokių įrankių namuose turite ir ko trūksta. Padėjėjas pasiūlyme gali nurodyti, ką atsineš, o detales aptarsite pokalbyje.',
      },
      {
        q: 'Ar galima užsisakyti kelis darbus vienu kartu?',
        a: 'Taip. Viename skelbime galite surašyti viską: televizorių, kelias lentynas ir karnizus. Taip padėjėjas iš karto įvertins visą darbą ir pasiūlys bendrą kainą.',
      },
    ],
    related: ['baldu-surinkimas', 'pagalba-kraustantis', 'langu-valymas'],
  },
  {
    key: 'pagalba-kraustantis',
    category: 'nesimas',
    name: 'Pagalba kraustantis',
    acc: 'pagalbą kraustantis',
    terms: ['pagalba kraustantis', 'krovikai', 'perkraustymas'],
    serviceType: 'Pagalba kraustantis ir krovikų paslaugos',
    title: 'Pagalba kraustantis {mieste}: krovikai | Verko',
    description:
      'Pagalba kraustantis {mieste}: krovikai, daiktų nešimas ir perkraustymas. Paskelbkite darbą nemokamai, gaukite pasiūlymus ir mokėkite tiesiogiai.',
    h1: 'Pagalba kraustantis {mieste}: krovikai iš jūsų rajono',
    answer:
      'Pagalba kraustantis {mieste} – tai daiktų pakavimas, nešimas, krovimas į automobilį ir iškrovimas naujoje vietoje, kai keičiate butą ar perstatote baldus. Krovikų pagalba ar perkraustymas paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo daiktų kiekio, aukšto ir atstumo. Per Verko darbą paskelbiate nemokamai, gaunate pasiūlymus su kaina ir atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Krovikai, daiktų ir baldų nešimas, krovimas ir pagalba perkraustant butą.',
    included: [
      'Daiktų nešimas laiptais ir į liftą',
      'Baldų ir dėžių krovimas į automobilį',
      'Iškrovimas ir užnešimas naujoje vietoje',
      'Daiktų pakavimas į dėžes',
      'Baldų išardymas ir surinkimas, jei sutarta',
      'Sunkių baldų perstatymas bute',
    ],
    includedNote:
      'Skelbime parašykite, ar jums reikia tik nešimo pagalbos, ar ir transporto, kad padėjėjai pasiūlytų tinkamą kainą.',
    price: {
      range: PRICE,
      basis: 'Daiktų kiekis, aukštas, atstumas',
      dependsOn: 'daiktų kiekio, aukšto, atstumo ir to, ar reikia transporto',
      factors: [
        'Daiktų ir baldų kiekis',
        'Aukštas ir ar yra liftas',
        'Atstumas tarp senų ir naujų namų',
        'Ar reikia transporto',
        'Kiek žmonių reikia',
        'Ar reikia pakuoti ar ardyti baldus',
      ],
    },
    faq: [
      {
        q: 'Ar padėjėjai atvyks su automobiliu?',
        a: 'Tai priklauso nuo konkretaus padėjėjo. Skelbime parašykite, ar jums reikia transporto, o padėjėjai, kurie gali jį pasiūlyti, tai nurodys pasiūlyme. Taip galėsite palyginti pasiūlymus su transportu ir be jo.',
      },
      {
        q: 'Kiek krovikų man reikia?',
        a: 'Tai priklauso nuo daiktų kiekio ir sunkumo. Skelbime aprašykite, ką reikia pernešti, nurodykite aukštą, ar yra liftas, ir pridėkite nuotraukų. Padėjėjai pasiūlyme parašys, kaip galėtų padėti.',
      },
      {
        q: 'Ar galima užsisakyti tik vieno sunkaus baldo pernešimą?',
        a: 'Taip. Verko tinka ir mažiems darbams, pavyzdžiui, užnešti sofą į aukštą ar perstatyti spintą kitame kambaryje. Tiesiog aprašykite, ką reikia pernešti ir kur.',
      },
      {
        q: 'Ar saugu įsileisti krovikus į namus?',
        a: 'Kiekvieną darbą prieš jam pasirodant kitiems peržiūri Verko komanda. Jūsų adresas ir įėjimo detalės saugomi užšifruoti ir parodomi tik priėmus pasiūlymą. Atvykimas patvirtinamas QR kodu, todėl abu žinote, kad darbas prasidėjo.',
      },
    ],
    related: ['daiktu-isvezimas', 'baldu-surinkimas', 'pakabinimas-ir-montavimas'],
    photo: 'moving',
    photoAlt: 'Krovikai neša lentyną į sunkvežimį',
  },
  {
    key: 'daiktu-isvezimas',
    category: 'nesimas',
    name: 'Daiktų išvežimas',
    acc: 'daiktų išvežimą',
    terms: ['daiktų išvežimas', 'senų baldų išvežimas', 'šiukšlių išvežimas'],
    serviceType: 'Daiktų, senų baldų ir šiukšlių išvežimas',
    title: 'Daiktų išvežimas {mieste}: seni baldai, šiukšlės | Verko',
    description:
      'Daiktų išvežimas {mieste}: seni baldai, buitinė technika ir šiukšlės po remonto. Paskelbkite darbą nemokamai ir gaukite kaimynų pasiūlymus.',
    h1: 'Daiktų išvežimas {mieste}: seni baldai, technika ir balkono turinys',
    answer:
      'Daiktų išvežimas {mieste} – tai senų baldų, buitinės technikos ar didelių gabaritų šiukšlių išnešimas ir nuvežimas į atliekų priėmimo aikštelę ar kitą sutartą vietą. Senų baldų ar šiukšlių išvežimas paprastai kainuoja ' +
      PRICE +
      ', priklausomai nuo kiekio, aukšto ir atstumo. Per Verko darbą paskelbiate nemokamai, kaimynai pasiūlo savo kainą, o atsiskaitote su padėjėju tiesiogiai.',
    summary: 'Senų baldų, buitinės technikos ir šiukšlių išnešimas ir išvežimas.',
    included: [
      'Senų baldų išnešimas ir išvežimas',
      'Buitinės technikos išvežimas',
      'Didelių gabaritų ir remonto atliekų išvežimas',
      'Rūsio, sandėliuko ar balkono iškraustymas',
      'Tinkamų daiktų nuvežimas tiems, kam jų reikia, jei sutarta',
    ],
    price: {
      range: PRICE,
      basis: 'Kiekis, aukštas, atstumas',
      dependsOn: 'daiktų kiekio, aukšto ir to, kur juos reikia nuvežti',
      factors: [
        'Daiktų kiekis ir dydis',
        'Aukštas ir ar yra liftas',
        'Ar baldus reikia išardyti prieš išnešant',
        'Atliekų rūšis, pavyzdžiui, statybinės atliekos',
        'Kur daiktus reikia nuvežti',
      ],
    },
    faq: [
      {
        q: 'Kur nuvežami seni baldai?',
        a: 'Tai sutariate su padėjėju. Didelių gabaritų atliekas galima nuvežti į tam skirtas atliekų priėmimo aikšteles, o dar tinkamus naudoti daiktus atiduoti tiems, kam jų reikia. Skelbime parašykite, ko tikitės, kad padėjėjas tai įvertintų.',
      },
      {
        q: 'Ar galima išvežti statybines atliekas po remonto?',
        a: 'Taip, tik skelbime aiškiai nurodykite, kokios tai atliekos ir kiek jų yra, ir pridėkite nuotrauką. Statybinėms atliekoms priimti gali galioti atskiros taisyklės, todėl padėjėjui svarbu tai žinoti iš anksto.',
      },
      {
        q: 'Ar padėjėjas atvyks su automobiliu?',
        a: 'Tai priklauso nuo konkretaus padėjėjo. Skelbime parašykite, kiek daiktų reikia išvežti, o padėjėjai pasiūlyme nurodys, ar atvyks su transportu. Taip galėsite palyginti pasiūlymus.',
      },
      {
        q: 'Ar reikia išardyti baldus prieš išvežimą?',
        a: 'Nebūtinai. Jei baldas nepraeina pro duris ar netelpa į liftą, padėjėjas gali jį išardyti, jei taip sutarsite. Parašykite tai skelbime, kad būtų įskaičiuota į kainą.',
      },
    ],
    related: ['pagalba-kraustantis', 'baldu-surinkimas', 'buto-valymas'],
  },
];

/* ------------------------------------------------------------------ helpers */

export const fill = (s: string, c: City) =>
  s.replaceAll('{mieste}', c.loc).replaceAll('{miesto}', c.gen).replaceAll('{miestas}', c.nom);

export const serviceSlug = (s: Service, c: City) => `${s.key}-${c.slug}`;
export const servicePath = (s: Service, c: City) => `/paslaugos/${serviceSlug(s, c)}`;

/** Matching page on the live app. Daiktų išvežimas has no own page, so it opens the post form. */
const APP_SERVICE_PAGE: Record<string, string> = {
  'buto-valymas': 'https://home.verko.lt/paslaugos/namu-valymas-vilniuje',
  'langu-valymas': 'https://home.verko.lt/paslaugos/langu-valymas-vilniuje',
  'lapu-grebimas': 'https://home.verko.lt/paslaugos/lapu-grebimas-vilniuje',
  'sniego-valymas': 'https://home.verko.lt/paslaugos/sniego-valymas-vilniuje',
  'zoles-pjovimas': 'https://home.verko.lt/paslaugos/zoles-pjovimas-vilniuje',
  'baldu-surinkimas': 'https://home.verko.lt/paslaugos/baldu-surinkimas-vilniuje',
  'pakabinimas-ir-montavimas': 'https://home.verko.lt/paslaugos/pakabinimas-vilniuje',
  'pagalba-kraustantis': 'https://home.verko.lt/paslaugos/kraustymas-ir-nesimas-vilniuje',
};
export const appServiceUrl = (key: string) => APP_SERVICE_PAGE[key] ?? APP.post;
export const getService = (key: string) => {
  const s = SERVICES.find((x) => x.key === key);
  if (!s) throw new Error(`Unknown service "${key}" in services.ts`);
  return s;
};

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** Keep "TV", "IKEA" etc. upper case when lower-casing the first letter. */
const lowerName = (s: Service) => (/^[A-ZĄČĘĖĮŠŲŪŽ]{2}/.test(s.name) ? s.name : lower(s.name));

/** Full FAQ for a service page: price question first, payment question last. */
export function serviceFaq(s: Service, c: City): Faq[] {
  const price: Faq = {
    q: `Kiek kainuoja ${lowerName(s)} ${c.loc}?`,
    a: `${s.name} ${c.loc} paprastai kainuoja ${s.price.range}. Galutinė kaina priklauso nuo ${s.price.dependsOn}. Verko kainą pasiūlo pats padėjėjas, todėl galite palyginti kelis pasiūlymus ir pasirinkti tinkamiausią.`,
  };
  const pay: Faq = {
    q: `Kaip atsiskaitoma už ${s.acc}?`,
    a: 'Su padėjėju atsiskaitote tiesiogiai, tokiu būdu, kokiu susitarsite. Verko jūsų pinigų nelaiko, o skelbti darbą, gauti pasiūlymus ir susirašinėti nemokama.',
  };
  return [price, ...s.faq, pay].map((f) => ({ q: fill(f.q, c), a: fill(f.a, c) }));
}

/** Every (service, city) pair that gets a page. */
export const SERVICE_PAGES = CITIES.flatMap((city) => SERVICES.map((service) => ({ service, city })));
