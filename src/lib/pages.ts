/** Every indexable page, used by sitemap.xml and llms.txt. */
import { CONTENT_UPDATED } from '../config';

export interface PageEntry {
  path: string;
  title: string;
  summary: string;
  lastmod: string;
  priority: number;
  changefreq: 'weekly' | 'monthly' | 'yearly';
}

export function allPages(): PageEntry[] {
  // Only URLs this build actually emits. Service guides live on the app
  // (home.verko.lt/paslaugos/…); listing them here would publish 404s.
  return [
    { path: '/', title: 'Home by Verko: saugi pagalba namuose Vilniuje', summary: 'Pagrindinis puslapis: saugumas, palyginimas su „Facebook“ grupe, kaip veikia Verko, pagalbininkams, klausimai.', lastmod: CONTENT_UPDATED, priority: 1.0, changefreq: 'weekly' },
    { path: '/verslui', title: 'Verko verslui: pagalba namų administratoriams ir DNSB', summary: 'Smulkūs daugiabučių priežiūros darbai Vilniuje su QR atvykimu ir bandomuoju pilotu.', lastmod: CONTENT_UPDATED, priority: 0.8, changefreq: 'monthly' },
    { path: '/apie-mus', title: 'Apie mus', summary: 'Komanda, istorija ir principai.', lastmod: CONTENT_UPDATED, priority: 0.5, changefreq: 'yearly' },
    { path: '/terms.html', title: 'Paslaugų teikimo sąlygos', summary: 'Naudojimo sąlygos: platforma sujungia žmones ir nėra susitarimo šalis.', lastmod: '2026-08-25', priority: 0.3, changefreq: 'yearly' },
  ];
}
