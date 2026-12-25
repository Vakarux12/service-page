// Post-build checks on dist/ (runs after `astro build`). No dependencies.
// Fails (exit 1) on SEO / structured-data errors; lists remaining placeholders.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const SITE = 'https://verko.lt';
const errors = [];
const warn = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist).filter((f) => f.endsWith('.html') && !f.includes('google0ab8b185850be83e'));

const decode = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const norm = (s) => s.replace(/\s+/g, ' ').trim();

const urlFor = (f) => {
  const rel = relative(dist, f).split(sep).join('/');
  if (rel === 'index.html') return `${SITE}/`;
  // Historical URL, kept as the canonical (file is served at /terms.html).
  if (rel === 'terms.html') return `${SITE}/terms.html`;
  return `${SITE}/${rel.replace(/\.html$/, '')}`;
};

const titles = new Map();
const descs = new Map();
const pages = [];
const placeholders = new Map();

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const url = urlFor(f);
  const page = url.replace(SITE, '') || '/';
  const is404 = page === '/404';

  if (!/<html lang="lt"/.test(html)) err(page, 'missing <html lang="lt">');
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) err(page, `expected exactly one <h1>, found ${h1s.length}`);
  for (const tag of ['<main', '<nav', '<footer']) if (!html.includes(tag)) err(page, `missing ${tag}>`);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) err(page, 'missing <title>');
  if (title.length > 60) err(page, `title too long (${title.length})`);
  if (!desc) err(page, 'missing meta description');
  if (desc.length > 155) err(page, `description too long (${desc.length})`);
  if (titles.has(title)) err(page, `duplicate title with ${titles.get(title)}`);
  if (descs.has(desc)) err(page, `duplicate description with ${descs.get(desc)}`);
  titles.set(title, page);
  descs.set(desc, page);

  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  if (is404 !== noindex) err(page, is404 ? '404 page should be noindex' : 'unexpected noindex');

  // images: alt + width + height on every <img>
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    // a bare `alt` is alt="" (a decorative image), the minifier writes it that way
    if (!/\salt(="|[\s>/])/.test(img)) err(page, `img without alt: ${img.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(img) || !/\sheight="\d+"/.test(img)) err(page, `img without width/height: ${img.slice(0, 80)}`);
  }

  const visible = text(html.replace(/<head>[\s\S]*?<\/head>/, ''));
  for (const m of visible.matchAll(/\[[A-ZĄČĘĖĮŠŲŪŽ][A-ZĄČĘĖĮŠŲŪŽ_ ]*(?:[:,][^\]]*)?\]/g)) {
    const k = m[0];
    if (!placeholders.has(k)) placeholders.set(k, new Set());
    placeholders.get(k).add(page);
  }

  if (is404) continue;
  pages.push(url);

  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (canonical !== url) err(page, `canonical is ${canonical}, expected ${url}`);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url', 'og:locale', 'twitter:card']) {
    if (!html.includes(`"${p}"`)) err(page, `missing ${p}`);
  }

  // JSON-LD
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];
  if (ld.length !== 1) { err(page, `expected one JSON-LD script, found ${ld.length}`); continue; }
  let data;
  try { data = JSON.parse(ld[0].replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '')); }
  catch (e) { err(page, `JSON-LD does not parse: ${e.message}`); continue; }
  const graph = data['@graph'] || [];
  const types = graph.flatMap((n) => [].concat(n['@type']));
  for (const t of ['Organization', 'WebSite', 'BreadcrumbList']) if (!types.includes(t)) err(page, `JSON-LD missing ${t}`);
  if (/AggregateRating|"Review"/.test(ld[0])) err(page, 'JSON-LD contains AggregateRating/Review');
  if (page === '/' && !types.includes('MobileApplication')) err(page, 'home JSON-LD missing MobileApplication');
  if (page.startsWith('/paslaugos/') && !types.includes('Service')) err(page, 'service JSON-LD missing Service');
  if ((page.startsWith('/paslaugos/') || page === '/pagalba') && !types.includes('FAQPage')) err(page, 'JSON-LD missing FAQPage');

  const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
  const detailsCount = (html.match(/<details class="faq"/g) || []).length;
  if (faqNode) {
    const qs = faqNode.mainEntity || [];
    if (qs.length !== detailsCount) err(page, `FAQPage has ${qs.length} questions, page shows ${detailsCount}`);
    for (const q of qs) {
      if (!visible.includes(norm(q.name))) err(page, `FAQ question not visible: ${q.name}`);
      if (!visible.includes(norm(q.acceptedAnswer.text))) err(page, `FAQ answer not visible: ${q.acceptedAnswer.text.slice(0, 60)}…`);
    }
  } else if (detailsCount) warn.push(`${page}: visible FAQ without FAQPage`);

  const bc = graph.find((n) => n['@type'] === 'BreadcrumbList');
  if (bc && bc.itemListElement.at(-1).item !== url) err(page, 'last breadcrumb is not the page URL');

  // service pages: primary term in title, H1, first paragraph and one H2
  if (page.startsWith('/paslaugos/')) {
    const h1 = text((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
    const answer = text((html.match(/<p class="[^"]*\banswer\b[^"]*">([\s\S]*?)<\/p>/) || [])[1] || '');
    const h2s = (html.match(/<h2[^>]*>[\s\S]*?<\/h2>/g) || []).map(text);
    const svc = graph.find((n) => n['@type'] === 'Service');
    const term = svc.name.split(' ').slice(0, -1).join(' ').toLowerCase(); // "buto valymas"
    const has = (s) => s.toLowerCase().includes(term);
    if (!has(h1)) err(page, `H1 lacks "${term}"`);
    if (!has(answer)) err(page, `first paragraph lacks "${term}"`);
    if (!h2s.some(has)) err(page, `no H2 contains "${term}"`);
    if (!has(title) && !page.includes('pakabinimas')) err(page, `title lacks "${term}"`);
    const sentences = answer.split(/(?<=[.!?])\s+/).filter(Boolean).length;
    if (sentences < 2 || sentences > 3) err(page, `direct answer has ${sentences} sentences (want 2–3)`);
    const faqN = detailsCount;
    if (faqN < 5 || faqN > 8) err(page, `FAQ has ${faqN} questions (want 5–8)`);
  }
}

// sitemap covers every indexable page and nothing else
const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const u of pages) if (!locs.includes(u)) err('sitemap.xml', `missing ${u}`);
for (const u of locs) if (!pages.includes(u)) err('sitemap.xml', `lists ${u}, which is not a page`);
if ((sm.match(/<lastmod>/g) || []).length !== locs.length) err('sitemap.xml', 'every <url> needs <lastmod>');

for (const f of ['robots.txt', 'llms.txt', '404.html', 'logo-512.png']) if (!existsSync(join(dist, f))) err('dist', `missing ${f}`);
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
for (const b of ['Googlebot', 'Google-Extended', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot']) {
  if (!robots.includes(`User-agent: ${b}`)) err('robots.txt', `missing ${b}`);
}
if (/Disallow:\s*\/\s*$/m.test(robots)) err('robots.txt', 'contains Disallow: /');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) err('robots.txt', 'missing Sitemap line');

console.log(`\nChecked ${files.length} HTML files, ${locs.length} sitemap URLs.`);
if (warn.length) console.log('\nWarnings:\n  ' + warn.join('\n  '));
if (placeholders.size) {
  console.log('\nPlaceholders still visible on the site (fill them in before going live):');
  for (const [k, v] of placeholders) console.log(`  ${k}  →  ${v.size} page(s): ${[...v].slice(0, 4).join(', ')}${v.size > 4 ? ', …' : ''}`);
}
if (errors.length) {
  console.error('\nErrors:\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log('\nAll checks passed.');
