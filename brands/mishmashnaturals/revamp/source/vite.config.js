// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Sections are prerendered into each page's HTML at build (and dev) time (scripts/prerender-plugin.mjs), so the LCP
// image, the H1 and the CTAs are in the served HTML (DESIGN-DIRECTION §4 "LCP element ... server-rendered HTML"); JS
// only adds behaviour. trimSource: the browser bundle gets slim source JSON; the prerender keeps the full files.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import prerenderSections from './scripts/prerender-plugin.mjs';
import trimSource from './scripts/trim-source-plugin.mjs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  plugins: [
    trimSource({ publicImg: here('public/img') }),
    // Both families are preloaded (§4 "Fonts": two families in two files, both preloaded, font-display: swap).
    prerenderSections({ preload: ['caprasimo-latin.woff2', 'nunito-var-latin-rupee.woff2'] }),
  ],
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
