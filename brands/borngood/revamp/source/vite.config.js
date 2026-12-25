// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Sections are prerendered into each page's HTML at build (and dev) time (scripts/prerender-plugin.mjs), so the hero
// photo, the H1 and the CTA are in the served HTML (DESIGN-DIRECTION §4 LCP row); JS only adds behaviour.
// trimSource: the browser bundle gets slim source JSON; the prerender keeps the full files (JS budget, §4).
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import prerenderSections from './scripts/prerender-plugin.mjs';
import trimSource from './scripts/trim-source-plugin.mjs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
// Pages whose src/pages/<key>.js lists at least one section. Links to the others are marked "not in this preview"
// (lib/data.js linkAttrs) until their builder adds sections; then the mark turns off by itself on the next build.
const builtPages = Object.keys(client.pages).filter((key) => {
  try { return !/export\s+const\s+sections\s*=\s*\[\s*\]/.test(readFileSync(here(`src/pages/${key}.js`), 'utf8')); } catch { return false; }
});
export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  define: { __BUILT_PAGES__: JSON.stringify(builtPages), __PREVIEW_ORIGIN__: JSON.stringify(process.env.PREVIEW_ORIGIN || '') },
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  plugins: [trimSource({ publicImg: here('public/img') }), prerenderSections({ preload: ['young-serif-latin.woff2', 'bricolage-grotesque-text-latin.woff2'] })],
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
