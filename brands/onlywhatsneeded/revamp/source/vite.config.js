// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Sections are prerendered into each page's HTML at build time (scripts/prerender-plugin.mjs); JS only adds behaviour.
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
  // Preload only Archivo and Plex Mono 400 (§3.5); 600 and the ₹ files load on demand.
  // trimSource: the browser bundle gets slim source JSON; the SSR prerender keeps the full files (JS budget §3.5).
  plugins: [trimSource({ publicImg: here('public/img') }), prerenderSections({ preload: ['archivo-var-latin.woff2', 'ibm-plex-mono-400-latin.woff2'] })],
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
