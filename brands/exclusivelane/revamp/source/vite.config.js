// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Sections are prerendered into each page's HTML at build (and dev) time (scripts/prerender-plugin.mjs), so the hero
// photo, the H1, the price and the buy button are in the served HTML (DESIGN-DIRECTION §4.12 "LCP element in
// server-rendered HTML"); main.js only mounts behaviour. The entry also emits search-index.json (fetched on the first
// search tap). trimSource: the browser bundle never carries the catalogue (render() is SSR-only); dataBudget fails the
// build if a page's first-load data goes over 15 KB gz. pageImages: every photo a page names is generated from
// source/assets/web into public/img (and dist/img) at build, so sections never copy files by hand.
// Fonts: two files preloaded (§4.12 font plan): Anek static 600 Latin (the H1) + Mukta 400 Latin (body). Mukta 600,
// the Anek wdth kinetic file and Courier Prime 400 load with swap from styles/tokens.css (no Devanagari file: see there).
// warmChunks (scripts/warm-chunks-plugin.mjs) is NOT wired: head modulepreloads of the lazy chunks pushed Lighthouse's
// simulated LCP from 2.27 s to 2.57 s (it counts every byte before first paint). lib/lane.js's follower covers early scroll.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import prerenderSections from './scripts/prerender-plugin.mjs';
import trimSource from './scripts/trim-source-plugin.mjs';
import pageImages from './scripts/images-plugin.mjs';
import dataBudget from './scripts/data-budget-plugin.mjs';

const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
// Pages whose src/pages/<key>.js lists at least one section. Links to the others are marked "not in this preview"
// (lib/data.js linkAttrs) until their builder adds sections; then the mark turns off by itself on the next build.
const builtPages = Object.keys(client.pages).filter((key) => {
  try { return !/export\s+const\s+sections\s*=\s*\[\s*\]/.test(readFileSync(here(`src/pages/${key}.js`), 'utf8')); } catch { return false; }
});
const PRELOAD_FONTS = ['anek-600-latin.woff2', 'mukta-400-latin.woff2'];

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  define: { __BUILT_PAGES__: JSON.stringify(builtPages), __PREVIEW_ORIGIN__: JSON.stringify(process.env.PREVIEW_ORIGIN || '') },
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  plugins: [
    trimSource({ publicImg: here('public/img') }),
    prerenderSections({ preload: PRELOAD_FONTS }),
    pageImages({ sourceWeb: here('../source/assets/web'), publicImg: here('public/img'), libDir: here('src/lib') }),
    dataBudget({ pages: Object.keys(client.pages), limitKB: 15 }),
  ],
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
