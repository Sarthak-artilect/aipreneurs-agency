// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Prerender (LEARNINGS open work #1, DESIGN-DIRECTION §4.1 LCP risk): at build, the header and every page entry marked
// `ssr: true` (and the footer) are rendered with Vite SSR into the HTML, so the H1 is in the first response. main.js hydrates them
// (runs mount() on the existing markup) instead of rendering again.
import { defineConfig, createServer } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

const mark = (html) => html.trim().replace(/^<([a-z][\w-]*)/i, '<$1 data-ssr');
function prerender() {
  return {
    name: 'preview-prerender',
    apply: 'build',
    async transformIndexHtml(html) {
      const page = html.match(/<body[^>]*data-page="([^"]+)"/)?.[1];
      if (!page || !existsSync(here(`src/pages/${page}.js`))) return html;
      const vs = await createServer({
        configFile: false, root: import.meta.dirname, logLevel: 'error', appType: 'custom',
        resolve: { alias }, ssr: { noExternal: ['gsap'] }, server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const ctx = { page, ssr: true };
        const out = { header: '', app: '', footer: '' };
        if (existsSync(here('src/sections/header/section.js'))) {
          const h = await vs.ssrLoadModule('/src/sections/header/section.js');
          out.header = mark(h.render(ctx));
        }
        if (existsSync(here('src/sections/footer/section.js'))) {
          const f = await vs.ssrLoadModule('/src/sections/footer/section.js');
          out.footer = mark(f.render(ctx));
        }
        const mod = await vs.ssrLoadModule(`/src/pages/${page}.js`);
        for (const entry of mod.sections || []) {
          if (!entry.ssr) break; // only the leading run of ssr entries, so hydration order is trivial
          const sec = entry.section || entry;
          out.app += mark(sec.render({ ...ctx, ...(entry.data || {}) }));
        }
        return html
          .replace('<div id="header-root"></div>', `<div id="header-root">${out.header}</div>`)
          .replace('<main id="app" tabindex="-1"></main>', `<main id="app" tabindex="-1">${out.app}</main>`)
          .replace('<div id="footer-root"></div>', `<div id="footer-root">${out.footer}</div>`);
      } catch (err) {
        console.warn('[prerender] skipped:', err.message);
        return html;
      } finally {
        await vs.close();
      }
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [prerender()],
  resolve: { alias },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
