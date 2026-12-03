import type { APIRoute } from 'astro';
import { SITE_URL } from '../config';

// Everything is allowed for everyone; the search and AI crawlers are listed
// explicitly so the intent is unambiguous.
const BOTS = [
  'Googlebot', 'Google-Extended', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Applebot', 'Applebot-Extended',
  'Mediapartners-Google', 'AdsBot-Google',
];

export const GET: APIRoute = () => {
  const body = [
    `# ${SITE_URL}/robots.txt`,
    '',
    ...BOTS.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
