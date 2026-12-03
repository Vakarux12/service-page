// Rasterises public/logo.svg into the favicon / touch icon / Organization logo PNGs.
// Usage: node scripts/make-icons.mjs
import sharp from 'sharp';
import { readFile, writeFile, copyFile } from 'node:fs/promises';

const svg = await readFile(new URL('../public/logo.svg', import.meta.url));
const out = (f) => new URL(`../public/${f}`, import.meta.url);
for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512], ['logo-512.png', 512]]) {
  await sharp(svg, { density: 512 }).resize(size, size).png({ compressionLevel: 9 }).toFile(out(file).pathname.replace(/^\/([A-Z]:)/, '$1'));
  console.log('wrote', file);
}
await copyFile(new URL('../public/logo.svg', import.meta.url), new URL('../public/favicon.svg', import.meta.url));
await writeFile(
  new URL('../public/site.webmanifest', import.meta.url),
  JSON.stringify(
    {
      name: 'Home by Verko',
      short_name: 'Verko',
      lang: 'lt',
      start_url: '/',
      display: 'browser',
      background_color: '#f4f5f1',
      theme_color: '#f4f5f1',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2
  ) + '\n'
);
console.log('wrote site.webmanifest');
