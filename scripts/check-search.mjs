// The hero search finds what people type: node scripts/check-search.mjs
import assert from 'node:assert/strict';
import { JOBS, jobUrl, otherUrl, rank, suggested } from '../src/lib/search.mjs';

const first = { langai: 'langu_valymas', 'Išplauti langus': 'langu_valymas', sniegas: 'sniego_valymas', 'pakabinti televizorių': 'pakabinimas_montavimas', TV: 'pakabinimas_montavimas',
  'ikea spinta': 'baldu_surinkimas', kraustymas: 'pagalba_kraustantis', 'išvežti šiukšles': 'isvezimas', čiaupas: 'smulkus_taisymai', 'nupjauti žolę': 'zoles_pjovimas', snigeas: 'sniego_valymas' };
for (const [q, key] of Object.entries(first)) assert.equal(rank(q)[0], key, `"${q}" found ${rank(q)}`);
assert.deepEqual(rank('dviratis'), []);
assert.deepEqual(rank('  '), []);
assert.equal(suggested(12)[0], 'sniego_valymas');
assert.ok(!suggested(12).includes('zoles_pjovimas') && !suggested(7).includes('sniego_valymas'));
assert.equal(new Set(JOBS.map((j) => j.key)).size, JOBS.length);
assert.equal(jobUrl('https://a/', 'langu_valymas', false), 'https://a/helpers/langu_valymas');
assert.equal(jobUrl('https://a/', 'langu_valymas', true), 'https://a/post?category=valymas&job=langu_valymas&from=site');
assert.equal(new URL(otherUrl('https://a/', 'a&b=č ')).searchParams.get('title'), 'a&b=č');
console.log('Search checks passed.');
