// @ts-check
import { defineConfig } from 'astro/config';

// Static output only: `npm run build` writes plain HTML/CSS/JS to dist/.
export default defineConfig({
  site: 'https://verko.lt',
  output: 'static',
  // /apie-mus is built as dist/apie-mus.html (nginx: try_files $uri $uri.html)
  trailingSlash: 'never',
  build: {
    format: 'file',
    // `assets/` not `_astro/`: GitHub Pages' legacy Jekyll publish skips `_` folders.
    assets: 'assets',
    // One small stylesheet per page, inlined: no render-blocking CSS request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Lightning CSS (the default CSS minifier) folds animation-timeline into
      // the animation shorthand, which browsers reject, and every scroll-driven
      // effect silently stops. The CSS is small and gzipped by the server anyway.
      cssMinify: false,
    },
  },
  image: {
    // Phone screenshots and photos are converted to AVIF/WebP at build time (sharp).
    responsiveStyles: false,
  },
});
