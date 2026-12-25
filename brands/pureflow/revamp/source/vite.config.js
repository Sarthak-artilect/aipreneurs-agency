// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

/** Build only: prerender the home hero into index.html (DESIGN-DIRECTION §4 budget, "LCP element in server HTML"), so
 *  the H1 paints with the CSS and fonts instead of after the JS. main.js mounts motion on the prerendered element
 *  (data-pre) instead of rendering it again. The render is the section's own render(), loaded through Vite's SSR. */
// The leading sections of each page that are prerendered, in page order (the first phone screen of CRO-SPEC §5).
// Collection: the head (H1, count line, word channel) and the grid (chips, trust line, cards), so the first row of
// cards paints from the HTML.
const PRERENDER = {
  home: ['/src/sections/hero-wide-open/section.js'],
  collection: ['/src/sections/collection-head/section.js', '/src/sections/collection-grid/section.js'],
  // Product: breadcrumb, gallery (tile 1 is the LCP image) and the whole buy block (CRO-SPEC §5 first phone screen).
  product: ['/src/sections/pdp-main/section.js'],
};
// The header is prerendered into #header-root on these pages too, so the first paint is the whole first screen and never
// waits for the JS (main.js keeps the element and mounts behaviour on it).
const PRERENDER_HEADER = new Set(['home', 'collection', 'product']);
// Pages whose render-critical CSS (the entry CSS: tokens, base, type, cards, header; and the prerendered sections' CSS)
// is inlined into the HTML, so no stylesheet request blocks the first paint (Lighthouse: LCP render delay). The rest
// (the page chunk's sections below the fold) is loaded by the page module, non-blocking.
const INLINE_CSS = new Set(['collection', 'product']);
const prerenderHero = () => ({
  name: 'prerender-hero',
  apply: 'build',
  async transformIndexHtml(html) {
    const page = (html.match(/<body data-page="([\w-]+)"/) || [])[1];
    const list = PRERENDER[page];
    if (!list) return html;
    const { createServer } = await import('vite');
    const noop = () => {};
    globalThis.matchMedia ??= () => ({ matches: false, media: '', addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop });
    // Image and link paths are relative to the page (data.js ROOT): use the page's own data-root.
    globalThis.__PREVIEW_ROOT__ = (html.match(/data-root="([^"]*)"/) || [])[1] || './';
    const srv = await createServer({ root: import.meta.dirname, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, resolve: { alias },
      optimizeDeps: { noDiscovery: true, include: [] }, ssr: { noExternal: ['gsap'] } });
    try {
      let out = '';
      for (const file of list) {
        const m = await srv.ssrLoadModule(file);
        out += m.render({ page }).trim().replace(/^<(section|div)\b/, '<$1 data-pre');
      }
      let res = html.replace('<main id="app" tabindex="-1"></main>', `<main id="app" tabindex="-1">${out}</main>`);
      if (PRERENDER_HEADER.has(page)) {
        const h = await srv.ssrLoadModule('/src/sections/header/section.js');
        const head = h.render({ page }).trim().replace(/^<(header)\b/, '<$1 data-pre');
        res = res.replace('<div id="header-root"></div>', `<div id="header-root" class="header-root">${head}</div>`);
      }
      return res;
    } finally { await srv.close(); delete globalThis.__PREVIEW_ROOT__; }
  },
});

/** Build only, after Vite has written its asset links: replace the page's stylesheet links with the CSS itself. */
const inlineCss = () => ({
  name: 'inline-critical-css',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      const page = (html.match(/<body data-page="([\w-]+)"/) || [])[1];
      if (!INLINE_CSS.has(page) || !ctx.bundle) return html;
      return html.replace(/<link rel="stylesheet"[^>]*href="[^"]*?assets\/([^"]+\.css)"[^>]*>/g, (tag, file) => {
        const asset = Object.values(ctx.bundle).find((a) => a.type === 'asset' && a.fileName === `assets/${file}`);
        if (!asset) return tag;
        // url(../fonts/…) in the CSS is relative to assets/: make it relative to the page (its data-root).
        const rootRel = (html.match(/data-root="([^"]*)"/) || [])[1] || './';
        const css = String(asset.source).replace(/url\((['"]?)\.\.\//g, `url($1${rootRel}`);
        // The disabled link is never fetched; it only tells Vite's preload helper that this file is already on the page,
        // so main.js does not load it again (a second copy would reorder the cascade and shift the grid for a frame).
        return `<style data-inline="${file}">${css}</style><link rel="stylesheet" href="${tag.match(/href="([^"]+)"/)[1]}" disabled>`;
      });
    },
  },
});

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [prerenderHero(), inlineCss()],
  resolve: { alias },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
