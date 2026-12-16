/** JSON-LD builders. Every page outputs ONE <script type="application/ld+json"> with an @graph. */
import {
  SITE_URL, SITE_NAME, SITE_SHORT, EMAIL, FOUNDING_DATE, FOUNDERS, SOCIAL, APP, isPlaceholder,
} from '../config';
import type { Faq } from '../content/services';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '/' : path}`);

export interface Crumb {
  name: string;
  path: string;
}

export function organization() {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: SITE_SHORT,
    legalName: 'MB VERKO',
    identifier: '308201862',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/logo-512.png`,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: { '@id': `${SITE_URL}/#logo` },
    email: EMAIL.hello,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Žalgirio g. 137-52',
      postalCode: 'LT-08217',
      addressLocality: 'Vilnius',
      addressCountry: 'LT',
    },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer support', email: EMAIL.hello, availableLanguage: ['lt'], areaServed: 'LT' },
      { '@type': 'ContactPoint', contactType: 'legal', email: EMAIL.legal, availableLanguage: ['lt'] },
    ],
    foundingDate: FOUNDING_DATE,
    foundingLocation: { '@type': 'Place', name: 'Vilnius, Lietuva' },
    founder: FOUNDERS.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.jobTitle })),
    areaServed: { '@type': 'City', name: 'Vilnius' },
    // Placeholders ("[...]") are left out until real URLs are set in src/config.ts
    sameAs: [APP.play, ...Object.values(SOCIAL)].filter((u) => !isPlaceholder(u)),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: SITE_SHORT,
    inLanguage: 'lt-LT',
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbList(url: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqEntities(faq: Faq[]) {
  return faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  }));
}

export function mobileApp() {
  return {
    '@type': 'MobileApplication',
    '@id': `${SITE_URL}/#app`,
    name: SITE_NAME,
    operatingSystem: 'Android',
    applicationCategory: 'LifestyleApplication',
    inLanguage: 'lt',
    url: APP.web,
    downloadUrl: APP.play,
    installUrl: APP.play,
    publisher: { '@id': ORG_ID },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  };
}
