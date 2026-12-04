import type { Faq } from './services';

export interface BusinessTile {
  tone: 'tone-lime' | 'tone-green' | 'tone-amber' | 'tone-blue';
  icon: string;
  title: string;
  sub: string;
  items: string[];
}

export const BUSINESS_TILES: BusinessTile[] = [
  {
    tone: 'tone-lime',
    icon: 'snowflake',
    title: 'Žiema ir kiemas',
    sub: 'Prie įėjimų, takelių ir laiptų',
    items: [
      'Sniego nukasimas prie laiptinių',
      'Takų barstymas smėliu',
      'Lapų ir šakų sugrėbimas',
      'Žolės pjovimas aplink namą',
    ],
  },
  {
    tone: 'tone-green',
    icon: 'broom',
    title: 'Laiptinės ir stiklai',
    sub: 'Bendros erdvės ir įėjimai',
    items: [
      'Įėjimo durų stiklų plovimas',
      'Pirmo aukšto ir lifto valymas',
      'Laiptinės tvarkymas po remonto',
      'Prieš patikras ar susirinkimus',
    ],
  },
  {
    tone: 'tone-amber',
    icon: 'wrench',
    title: 'Smulkūs ūkio darbai',
    sub: 'Kai nereikia visos brigados',
    items: [
      'Durų pritraukėjo reguliavimas',
      'Pašto dėžučių spynelės',
      'Suoliuko ar turėklų dažymas',
      'Šviestuvo gaubto keitimas',
    ],
  },
  {
    tone: 'tone-blue',
    icon: 'truck',
    title: 'Išvežimas ir tvarka',
    sub: 'Šalia konteinerių ir rūsyje',
    items: [
      'Paliktų baldų išvežimas',
      'Rūsio ir bendrų patalpų valymas',
      'Stambių pakuočių išnešimas',
      'Kiemų išvalymas po darbų',
    ],
  },
];

export const PILOT_COUNTS = ['1–5 namai', '6–20 namų', '20+ namų'] as const;

export const PILOT_TASKS = [
  'Sniego valymas',
  'Laiptinių valymas',
  'Smulkus ūkio remontas',
  'Daiktų išvežimas',
] as const;

export const PILOT_AREAS = ['Žirmūnai', 'Šnipiškės', 'Antakalnis', 'Visas Vilnius'] as const;

export const BUSINESS_FAQ: Faq[] = [
  {
    q: 'Kuo „Verslui“ skiriasi nuo įprasto skelbimo?',
    a: 'Namų administratoriai ir DNSB gali kelti užduotis keliems prižiūrimiems daugiabučiams vienoje vietoje, matyti vietinių padėjėjų pasiūlymus ir gauti QR atvykimo žymą bei nuotrauką po darbo.',
  },
  {
    q: 'Ar pilotiniam išbandymui taikomas mėnesinis mokestis?',
    a: 'Ne. Pirmojo bandomojo laikotarpio metu su pasirinktais namais mėnesinio mokesčio nėra, o atsiskaitymo sąlygos derinamos individualiai.',
  },
  {
    q: 'Ar laiptinės durų kodai matomi visiems?',
    a: 'Ne. Skelbime padėjėjai mato tik rajoną ar gatvės atkarpą. Tikslus adresas ir įėjimo kodai saugomi užšifruoti ir parodomi tik patvirtinus konkretų pasiūlymą.',
  },
  {
    q: 'Kokius darbus galima deleguoti administratoriams?',
    a: 'Sniego ir lapų valymą prie įėjimų, laiptinių stiklų bei pirmų aukštų valymą, smulkius ūkio darbus ir prie konteinerių paliktų daiktų išvežimą. Licencijuojamų elektros, dujų ar stogo darbų skelbti negalima.',
  },
];
