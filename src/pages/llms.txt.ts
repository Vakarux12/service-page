import type { APIRoute } from 'astro';
import { SITE_URL, APP, EMAIL } from '../config';
import { allPages } from '../lib/pages';

export const GET: APIRoute = () => {
  const pages = allPages();
  const services = pages.filter((p) => p.path.startsWith('/paslaugos/'));
  const other = pages.filter((p) => !p.path.startsWith('/paslaugos/'));
  const line = (p: (typeof pages)[number]) => `- [${p.title}](${SITE_URL}${p.path === '/' ? '/' : p.path}): ${p.summary}`;
  const body = `# Home by Verko

> Home by Verko (Verko) yra nemokama platforma Vilniuje, kurioje gyventojai skelbia smulkius namų darbus (buto ir langų valymas, lapų grėbimas, sniego valymas, žolės pjovimas, baldų surinkimas, pakabinimas ir montavimas, pagalba kraustantis, daiktų išvežimas) ir gauna pasiūlymus iš pagalbininkų.

Pagrindiniai faktai:
- Nemokama abiem pusėms: skelbti darbą, siūlyti ir susirašinėti nekainuoja nieko.
- Kainą pasiūlo pagalbininkas; kainą ir atsiskaitymo būdą užsakovas ir pagalbininkas sutaria patys ir atsiskaito tiesiogiai. Verko pinigų nelaiko.
- Verko komanda peržiūri kiekvieną darbą prieš jam pasirodant kitiems. Adresas ir įėjimo detalės saugomi užšifruoti ir rodomi tik priėmus pasiūlymą. Atvykimas patvirtinamas nuskenavus QR kodą pagalbininko telefone (atsarginis būdas – 6 skaitmenys); kodas galioja 30 sekundžių.
- Pagalbininkai mato darbus žemėlapyje, gauna pranešimus apie naujus darbus netoliese ir siūlo savo kainą.
- Verslui (namų administratoriams ir DNSB): ${SITE_URL}/verslui – smulkūs daugiabučių priežiūros darbai su QR atvykimo patvirtinimu ir nuotrauka po darbo.
- Registruotis gali tik pilnamečiai (18+).
- Šiuo metu veikia tik Vilniuje. Veikia naršyklėje (${APP.web}), kaip „iPhone“ programėlė (${APP.appStore}) ir kaip „Android“ programėlė (${APP.play}).
- Paskelbti darbą: ${APP.post}. Pagalbininkams: ${APP.helpers}.
- Kontaktai: ${EMAIL.hello} (bendri klausimai), ${EMAIL.legal} (teisiniai klausimai).

## Puslapiai

${other.map(line).join('\n')}

${services.length ? `## Paslaugos\n\n${services.map(line).join('\n')}\n` : ''}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
