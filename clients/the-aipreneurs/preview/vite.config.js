// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));

// Prerender (DD §3.1 law 1 + 13): the hero and the Three Lanes poster are written into the page HTML at build time
// from pure section modules, so the offer, the H1 (LCP) and the inline »» + lane tops paint before any JS.
// The client bundle then only mounts motion on them (sections with `prerendered` in src/pages/<page>.js).
// Port: on the delivery platform these blocks are plain server-rendered templates.
import { heroMarkup } from './src/sections/hero/markup.js';
import { threeLanesMarkup } from './src/sections/three-lanes/markup.js';
import { faqJsonLd } from './src/sections/faq/content.js';
// OG image (G7 base + real white wordmark, scripts/og.mjs). Crawlers need an absolute URL: set client.json
// "liveOrigin" at go-live; until then the path is root-relative. Alt describes what is visible (COPY.md alt rules).
const OG_ALT = 'The »» AiPreneurs wordmark beside lines of light meeting in a marigold point, over a black-to-green glow';
const ogMeta = () => {
  const url = `${client.liveOrigin || ''}/img/og.jpg`;
  return [`<meta property="og:image" content="${url}">`, '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">', '<meta property="og:image:type" content="image/jpeg">',
    `<meta property="og:image:alt" content="${OG_ALT}">`, `<meta name="twitter:image" content="${url}">`,
    `<meta name="twitter:image:alt" content="${OG_ALT}">`].join('\n');
};
const prerender = {
  home: () => ({
    body: heroMarkup({ whatsapp: client.whatsapp }) + '\n' + threeLanesMarkup({ whatsapp: client.whatsapp }),
    head: `${ogMeta()}\n<script type="application/ld+json">${faqJsonLd()}</script>`,
  }),
};
const prerenderPlugin = {
  name: 'prerender-sections',
  transformIndexHtml(html) {
    const page = html.match(/<body[^>]*data-page="([^"]+)"/)?.[1];
    const out = prerender[page]?.();
    if (!out) return html;
    return html.replace('<!--prerender:body-->', out.body).replace('<!--prerender:head-->', out.head);
  },
};

export default defineConfig({
  plugins: [prerenderPlugin],
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
