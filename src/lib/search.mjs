// Job search for the hero bar. Same matching as the app (v4/src/lib/recommend.js
// rankCards); keys and words are the live catalog's (api.verko.lt/v3/jobs).
// `months`: when a seasonal job is worth suggesting before anything is typed.

export const JOBS = [
  { key: 'buto_valymas', cat: 'valymas', name: 'Buto ar namo valymas', words: 'tvarkymas svara dulkes grindys siurbimas namai butas cleaning clean home tidy vacuum' },
  { key: 'sniego_valymas', cat: 'lauko-darbai', name: 'Sniego valymas', months: [11, 12, 1, 2, 3], words: 'sniegas kasti kiemas takas ledas barstyti snow shovel ice' },
  { key: 'lapu_grebimas', cat: 'lauko-darbai', name: 'Lapų grėbimas', months: [9, 10], words: 'lapai kiemas sodas greblys leaves rake yard' },
  { key: 'zoles_pjovimas', cat: 'lauko-darbai', name: 'Žolės pjovimas', months: [4, 5, 6, 7, 8, 9], words: 'zole veja pjauti kiemas sodas grass lawn mow' },
  { key: 'pakabinimas_montavimas', cat: 'meistro-darbai', name: 'Pakabinimas ir montavimas', words: 'pakabinti lentyna paveikslas televizorius tv karnizas uzuolaidos veidrodis grezti sviestuvas hang shelf mount picture curtain drill lamp' },
  { key: 'baldu_surinkimas', cat: 'meistro-darbai', name: 'Baldų surinkimas', words: 'baldai spinta lova stalas ikea surinkti komoda furniture assemble wardrobe bed' },
  { key: 'pagalba_kraustantis', cat: 'nesimas-kraustymas', name: 'Pagalba kraustantis', words: 'kraustytis perkraustymas persikelti dezes furgonas moving move house van' },
  { key: 'langu_valymas', cat: 'valymas', name: 'Langų valymas', words: 'langai balkonas stiklai plovimas window glass wash' },
  { key: 'generalinis_valymas', cat: 'valymas', name: 'Generalinis valymas', words: 'orkaite saldytuvas po remonto virtuve vonia deep cleaning oven fridge' },
  { key: 'smulkus_taisymai', cat: 'meistro-darbai', name: 'Smulkūs taisymai', words: 'taisyti remontas sugedo durys spyna ciaupas kranas lempute rozete santechnika repair fix door lock tap leak bulb' },
  { key: 'daiktu_nesimas', cat: 'nesimas-kraustymas', name: 'Daiktų nešimas', words: 'nesti sofa saldytuvas skalbimo masina baldai laiptai pernesti carry lift heavy stairs' },
  { key: 'isvezimas', cat: 'nesimas-kraustymas', name: 'Daiktų ar atliekų išvežimas', words: 'isvezti siuksles atliekos seni baldai sofa padangos dispose rubbish junk waste take away' },
  { key: 'skalbimas_lyginimas', cat: 'valymas', name: 'Skalbimas ir lyginimas', words: 'skalbiniai marskiniai lyginti drabuziai laundry ironing iron clothes' },
  { key: 'gyvatvores_krumai', cat: 'lauko-darbai', name: 'Gyvatvorės ir krūmai', months: [5, 6, 7, 8], words: 'gyvatvore krumai karpyti geneti sodas hedge shrub trim' },
];

export const CAT_NAMES = { valymas: 'Valymas', 'lauko-darbai': 'Lauko darbai', 'meistro-darbai': 'Meistro darbai', 'nesimas-kraustymas': 'Nešimas ir kraustymas' };

const plain = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Lithuanian endings change, so a word matches on its first letters.
const stems = (q) => {
  const words = plain(q).split(/[^a-z0-9]+/).filter(Boolean);
  if (words.length === 1 && words[0].length <= 2) return words;
  return words.filter((w) => w.length > 2).map((w) => w.slice(0, Math.max(3, Math.min(5, w.length - 1))));
};

/** Same length, one letter different or two neighbours swapped. */
function oneOff(a, b) {
  const at = [...a].map((ch, i) => (ch === b[i] ? -1 : i)).filter((i) => i >= 0);
  return at.length === 1 || (at.length === 2 && at[1] === at[0] + 1 && a[at[0]] === b[at[1]] && a[at[1]] === b[at[0]]);
}
const fit = (stem, words) => {
  if (words.some((x) => x.startsWith(stem))) return 1;
  return stem.length > 4 && words.some((x) => x.length >= stem.length && oneOff(x.slice(0, stem.length), stem)) ? 0.6 : 0;
};

/** Keys of the jobs that fit what was typed, best first. */
export function rank(q) {
  const typed = stems(q);
  if (!typed.length) return [];
  return JOBS.map((j) => {
    const name = plain(j.name).split(/[^a-z0-9]+/);
    const all = [...name, ...j.words.split(' ')];
    // a word in the job's own name counts a little more than a synonym, a whole word more than a beginning
    return { key: j.key, score: typed.reduce((n, w) => n + fit(w, all) + 0.2 * fit(w, name) + (all.includes(w) ? 0.3 : 0), 0) };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.key);
}

/** What to suggest before anything is typed: this season's jobs, never out-of-season ones. */
export const suggested = (month) => {
  const now = JOBS.filter((j) => !j.months || j.months.includes(month));
  return [...now.filter((j) => j.months), ...now.filter((j) => !j.months)].map((j) => j.key);
};

/**
 * Where a search opens in the app: the job's page with the people who do it.
 * An installed Android app claims /helper* links but only opens its home for
 * /helpers/<job>, so Android gets the job form with the job filled in.
 */
export function jobUrl(web, key, isAndroid) {
  const job = JOBS.find((j) => j.key === key);
  return isAndroid ? `${web}post?category=${job.cat}&job=${key}&from=site` : `${web}helpers/${key}`;
}
export const otherUrl = (web, text) => `${web}post?category=kita&title=${encodeURIComponent(text.trim())}&from=site`;
