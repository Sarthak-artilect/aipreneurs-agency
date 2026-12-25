// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// prerender(): renders the page's sections into index.html, so the page is complete with no JS (DESIGN-DIRECTION §4.6).
import { createServer, defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

function prerender() {
  return {
    name: 'prerender',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const server = ctx.server || await createServer({
          configFile: false, root: import.meta.dirname, appType: 'custom', logLevel: 'silent',
          resolve: { alias }, ssr: { noExternal: ['gsap'] }, server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        });
        const { renderPage } = await server.ssrLoadModule('/src/prerender.js');
        const out = renderPage();
        if (!ctx.server) await server.close();
        return html.replace('<!--prerender:header-->', out.header).replace('<!--prerender:main-->', out.main).replace('<!--prerender:footer-->', out.footer);
      },
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [prerender()],
  resolve: { alias },
  ssr: { noExternal: ['gsap'] },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
