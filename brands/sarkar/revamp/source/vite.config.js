// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Prerender (DESIGN-DIRECTION §3 "End state first", §7 "Hero in HTML"): a page HTML may hold
// <!--ssr:/src/sections/<name>/markup.js--> markers; at dev and build time the marker is replaced by that module's
// render() output, so the hero's finished state (H1, line, The Four with prices) is in the server HTML (LCP = H1 text).
// main.js adopts the prerendered element instead of rendering it again.
import { defineConfig, createServer } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

function prerender() {
  let dev = null;
  let ssr = null;
  let queue = Promise.resolve();
  const getServer = async () => dev || (ssr ??= createServer({
    configFile: false, root: import.meta.dirname, logLevel: 'error', appType: 'custom',
    resolve: { alias }, server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] },
  }));
  return {
    name: 'sarkar-prerender',
    configureServer(server) { dev = server; },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const marks = [...html.matchAll(/<!--ssr:([^>]+?)-->/g)];
        if (!marks.length) return html;
        // Modules freeze the page root at import (lib/data.js img(), lib/pieces.js cut-out paths), and pages sit at
        // different depths: render one page at a time, from a fresh module graph, with that page's root.
        const run = queue.then(async () => {
          const server = await getServer();
          const root = html.match(/<html[^>]*\sdata-root="([^"]*)"/)?.[1] || './';
          const page = html.match(/<body[^>]*\sdata-page="([^"]*)"/)?.[1];
          globalThis.__SSR_ROOT__ = root;
          server.moduleGraph.invalidateAll();
          let out = html;
          for (const [mark, file] of marks) {
            const mod = await server.ssrLoadModule(file.trim());
            out = out.replace(mark, mod.render({ ssr: true, page }).trim());
          }
          return out;
        });
        queue = run.catch(() => {});
        return run;
      },
    },
    async closeBundle() { if (ssr) { await (await ssr).close(); ssr = null; } },
  };
}

// Performance (Run C5): a stylesheet linked only from a page's HTML (the first-screen section.css of each page: hero,
// board-header, pdp-main) and not imported by any lazily loaded chunk is inlined in place of its <link>, so the first
// screen does not wait on a second CSS request. Same position in <head>, so the cascade order is unchanged. CSS that a
// page chunk also lists stays a <link>, otherwise Vite's chunk preloader would inject it a second time.
function inlineHtmlOnlyCss() {
  return {
    name: 'sarkar-inline-html-css',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        // CSS that a lazily loaded page chunk lists can be injected again at runtime by Vite's preloader: keep it a <link>.
        const chunkCss = new Set();
        for (const o of Object.values(ctx.bundle)) {
          if (o.type === 'chunk' && !o.isEntry) for (const f of o.viteMetadata?.importedCss || []) chunkCss.add(f);
        }
        return html.replace(/<link rel="stylesheet"(?: crossorigin)? href="([^"]+\.css)">/g, (tag, href) => {
          const file = Object.keys(ctx.bundle).find((f) => href.endsWith('/' + f) || href === f);
          const asset = file && ctx.bundle[file];
          if (!asset || asset.type !== 'asset' || chunkCss.has(file) || /url\((?!["']?(?:#|data:))/.test(asset.source)) return tag;
          return `<style>${String(asset.source).trim()}</style>`;
        });
      },
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [prerender(), inlineHtmlOnlyCss()],
  resolve: { alias },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
