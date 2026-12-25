/**
 * Site-wide settings. Everything that is a URL, a date or a contact lives here,
 * so it can be changed in one place.
 *
 * Values in [SQUARE BRACKETS] are placeholders still to be filled in. They are
 * listed by `npm run check` after every build.
 */

export const SITE_URL = 'https://verko.lt';
export const SITE_NAME = 'Home by Verko';
export const SITE_SHORT = 'Verko';

/** The web app and the stores. */
export const APP = {
  web: 'https://home.verko.lt/',
  post: 'https://home.verko.lt/post',
  helpers: 'https://home.verko.lt/helpers',
  support: 'https://home.verko.lt/support',
  play: 'https://play.google.com/store/apps/details?id=lt.verko.home',
  /**
   * App Store URL. Leave empty until the iOS app is published: every iPhone
   * link then falls back to the web app (APP.web).
   */
  appStore: '',
} as const;

/** iPhone links: the App Store once it exists, the web app until then. */
export const IOS_URL = APP.appStore || APP.web;

/**
 * Attributes of an "Atidaryti programėlę" button: the web app on a computer,
 * Google Play on Android, IOS_URL on iPhone and iPad (switched in Base.astro).
 */
export const OPEN_APP = { href: APP.web, 'data-install': true, 'data-android': APP.play, 'data-ios': IOS_URL } as const;

export const LEGAL = {
  privacy: 'https://home.verko.lt/legal/privacy',
  terms: '/terms.html',
  childSafety: 'https://home.verko.lt/child-safety',
  deleteAccount: 'https://home.verko.lt/delete-account',
} as const;

export const EMAIL = {
  hello: 'hello@verko.lt',
  legal: 'legal@verko.lt',
} as const;

/** Founding date for Organization JSON-LD (ISO 8601). */
export const FOUNDING_DATE = '2026-04';

/**
 * Social profiles. Placeholders are skipped in JSON-LD `sameAs` and rendered
 * as plain (non-link) chips until a real URL is filled in.
 */
export const SOCIAL = {
  instagram: 'https://www.instagram.com/homebyverko',
  tiktok: '[TIKTOK_URL]',
  facebook: '[FACEBOOK_URL]',
  linkedin: '[LINKEDIN_URL]',
} as const;

export const FOUNDERS = [
  {
    name: 'Adas Verikas',
    role: 'Įkūrėjas',
    jobTitle: 'Įkūrėjas',
    initial: 'A',
    photoAlt: 'Ado Veriko nuotrauka',
    bio: 'Sugalvojo Verko ir rūpinasi, kad juo būtų paprasta naudotis: produktas, dizainas ir ryšys su kaimynais, kurie skelbia ir atlieka darbus.',
    links: [
      { label: 'Instagram', icon: 'instagram', url: '[ADAS_INSTAGRAM_URL]' },
      { label: 'LinkedIn', icon: 'linkedin', url: '[ADAS_LINKEDIN_URL]' },
      { label: 'TikTok', icon: 'tiktok', url: '[ADAS_TIKTOK_URL]' },
    ],
  },
  {
    name: 'Vakaris Stanevičius',
    role: 'Bendraįkūrėjas · Technologijos',
    jobTitle: 'Bendraįkūrėjas, technologijos',
    initial: 'V',
    photoAlt: 'Vakario Stanevičiaus nuotrauka',
    bio: 'Atsako už techninę Verko pusę: programėlę, serverius ir saugumą, kad jūsų duomenys ir adresai būtų apsaugoti.',
    links: [
      { label: 'Instagram', icon: 'instagram', url: '[VAKARIS_INSTAGRAM_URL]' },
      { label: 'LinkedIn', icon: 'linkedin', url: '[VAKARIS_LINKEDIN_URL]' },
      { label: 'GitHub', icon: 'github', url: '[VAKARIS_GITHUB_URL]' },
    ],
  },
] as const;

/**
 * Date the content was last changed, used for <lastmod> in the sitemap.
 * Bump it when you edit a page (or set `updated` on a service in services.ts).
 */
export const CONTENT_UPDATED = '2026-12-25';

/** "Atnaujinta: …" line on /kainos. */
export const PRICES_UPDATED = '[MĖNUO METAI, pvz. 2026 m. gruodis]';

/** Google AdSense account id (kept from the previous site for account verification). */
export const ADSENSE_ACCOUNT = 'ca-pub-9142954017884206';

export const isPlaceholder = (v: string) => !v || v.startsWith('[');

export const PHOTO_CREDITS =
  'Nuotraukos: Shixart1985 (CC BY 2.0), W.carter (CC BY-SA 4.0), nenadstojkovicart (CC BY 2.0), Nabin Pradhan (CC0).';
export const DISCLAIMER =
  'Verko tik sujungia žmones: darbo sąlygas ir kainą padėjėjas su užsakovu sutaria patys.';
