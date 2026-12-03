/** Every indexable page, used by sitemap.xml and llms.txt. */
import { CONTENT_UPDATED } from '../config';
import { SERVICE_PAGES, servicePath, fill } from '../content/services';

export interface PageEntry {
  path: string;
  title: string;
  summary: string;
  lastmod: string;
  priority: number;
  changefreq: 'weekly' | 'monthly' | 'yearly';
}

export function allPages(): PageEntry[] {
  const base: PageEntry[] = [
    { path: '/', title: 'Home by Verko – kaimynų pagalba namuose Vilniuje', summary: 'Pagrindinis puslapis: kaip veikia Verko, padėjėjams, saugumas, DUK.', lastmod: CONTENT_UPDATED, priority: 1.0, changefreq: 'weekly' },
    { path: '/paslaugos', title: 'Namų paslaugos Vilniuje', summary: 'Visų paslaugų sąrašas su aprašymais.', lastmod: CONTENT_UPDATED, priority: 0.9, changefreq: 'weekly' },
    { path: '/kainos', title: 'Kiek kainuoja namų paslaugos Vilniuje 2026', summary: 'Įprasti kainų intervalai pagal paslaugą ir kas lemia kainą.', lastmod: CONTENT_UPDATED, priority: 0.8, changefreq: 'monthly' },
    { path: '/padejejams', title: 'Papildomas uždarbis: darbas šalia namų Vilniuje', summary: 'Kaip tapti padėjėju, rinktis darbus žemėlapyje ir siūlyti savo kainą.', lastmod: CONTENT_UPDATED, priority: 0.8, changefreq: 'monthly' },
    { path: '/apie-mus', title: 'Apie mus', summary: 'Komanda, istorija ir principai.', lastmod: CONTENT_UPDATED, priority: 0.5, changefreq: 'yearly' },
    { path: '/pagalba', title: 'Pagalba ir dažni klausimai', summary: 'DUK, kontaktai ir teisinė informacija.', lastmod: CONTENT_UPDATED, priority: 0.6, changefreq: 'monthly' },
  ];
  const services: PageEntry[] = SERVICE_PAGES.map(({ service, city }) => ({
    path: servicePath(service, city),
    title: `${service.name} ${city.loc}`,
    summary: fill(service.summary, city),
    lastmod: service.updated ?? CONTENT_UPDATED,
    priority: 0.9,
    changefreq: 'monthly',
  }));
  return [...base.slice(0, 2), ...services, ...base.slice(2)];
}
