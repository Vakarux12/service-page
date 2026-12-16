import type { APIRoute } from 'astro';
import { SITE_URL, APP, EMAIL } from '../config';
import { allPages } from '../lib/pages';

export const GET: APIRoute = () => {
  const pages = allPages();
  const services = pages.filter((p) => p.path.startsWith('/paslaugos/'));
  const other = pages.filter((p) => !p.path.startsWith('/paslaugos/'));
  const line = (p: (typeof pages)[number]) => `- [${p.title}](${SITE_URL}${p.path === '/' ? '/' : p.path}): ${p.summary}`;
  const body = `# Home by Verko

> Home by Verko (Verko) yra nemokama platforma Vilniuje, kurioje gyventojai skelbia smulkius namų darbus (buto ir langų valymas, lapų grėbimas, sniego valymas, žolės pjovimas, baldų surinkimas, pakabinimas ir montavimas, pagalba kraustantis, daiktų išvežimas) ir gauna pasiūlymus iš netoliese gyvenančių padėjėjų.

Pagrindiniai faktai:
- Nemokama abiem pusėms: skelbti darbą, siūlyti ir susirašinėti nekainuoja nieko.
- Kainą pasiūlo padėjėjas; kainą ir atsiskaitymo būdą užsakovas ir padėjėjas sutaria patys ir atsiskaito tiesiogiai. Verko pinigų nelaiko.
- Verko komanda peržiūri kiekvieną darbą prieš jam pasirodant kitiems. Adresas ir įėjimo detalės saugomi užšifruoti ir rodomi tik priėmus pasiūlymą. Atvykimas patvirtinamas QR kodu.
- Padėjėjai mato darbus žemėlapyje, gauna pranešimus apie naujus darbus netoliese ir siūlo savo kainą.
- Verslui (namų administratoriams ir DNSB): ${SITE_URL}/verslui – smulkūs daugiabučių priežiūros darbai su QR atvykimo patvirtinimu ir nuotrauka po darbo.
- Darbus skelbia pilnamečiai (18+); 14–17 m. paaugliai gali prisijungti tik per „Smart-ID“ su tėvų sutikimu.
- Šiuo metu veikia tik Vilniuje. Veikia naršyklėje (${APP.web}, taip pat „iPhone“) ir kaip „Android“ programėlė (${APP.play}).
- Paskelbti darbą: ${APP.post}. Padėjėjams: ${APP.helpers}.
- Kontaktai: ${EMAIL.hello} (bendri klausimai), ${EMAIL.legal} (teisiniai klausimai).

## Puslapiai

${other.map(line).join('\n')}

${services.length ? `## Paslaugos\n\n${services.map(line).join('\n')}\n` : ''}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
