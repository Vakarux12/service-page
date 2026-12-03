// Root-absolute URLs (/assets, /apie-mus) 404 on the GitHub Pages project URL
// (…/service-page/…) and work on verko.lt. Relative URLs work on both.
// Canonical, Open Graph and JSON-LD stay absolute (https://verko.lt/…).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

let n = 0;
for (const f of walk(dist).filter((p) => p.endsWith('.html'))) {
  const next = readFileSync(f, 'utf8')
    .replaceAll('href="/#', 'href="./#')
    .replaceAll('href="/"', 'href="./"')
    .replaceAll('href="/', 'href="')
    .replaceAll('src="/', 'src="')
    .replaceAll('url(/', 'url(');
  if (next !== readFileSync(f, 'utf8')) {
    writeFileSync(f, next);
    n++;
  }
}
console.log(`Relativized same-site URLs in ${n} HTML file(s).`);
