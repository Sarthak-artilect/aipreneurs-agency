// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Prerender (DESIGN-DIRECTION §5 "Head and schema", §7 "Prerender rule"): at build (and in dev) every page's
// sections, header, footer, preloader, SEO head and JSON-LD are rendered by the same render() functions the
// browser uses and written into the HTML itself. main.js then mounts motion onto that markup instead of re-rendering.
import { defineConfig, createServer } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

function prerender() {
  let devServer = null, ssr = null, queue = Promise.resolve();
  const loader = async () => devServer || (ssr ??= await createServer({
    configFile: false, root: import.meta.dirname, logLevel: 'error', appType: 'custom',
    resolve: { alias }, ssr: { noExternal: ['gsap', 'lenis', 'three'] },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
  }));
  return {
    name: 'aip-prerender',
    configureServer(s) { devServer = s; },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        if (!html.includes('<!--ssr:')) return html;
        const page = /data-page="([^"]+)"/.exec(html)?.[1];
        const root = /data-root="([^"]+)"/.exec(html)?.[1] || './';
        // One page at a time: pages build in parallel, and __PRERENDER__ / the module graph are shared, so without
        // this queue a page could render with another page's PAGE / ROOT (e.g. the footer matrix link).
        const run = queue.then(async () => {
          const s = await loader();
          s.moduleGraph.invalidateAll(); // ROOT / PAGE are read at module load: fresh modules per page
          globalThis.__PRERENDER__ = { page, root };
          try {
            const { renderPage } = await s.ssrLoadModule('/src/prerender.js');
            const out = await renderPage(page);
            return html.replace(/<!--ssr:(\w+)-->/g, (m, k) => out[k] ?? '');
          } finally { delete globalThis.__PRERENDER__; }
        });
        queue = run.catch(() => {});
        return run;
      },
    },
    async closeBundle() { await ssr?.close(); ssr = null; },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [prerender()],
  resolve: { alias },
  // The dev server is the prerender loader in dev (configureServer above), so it needs the same inlining as the build's
  // own SSR server: gsap's package entry is CommonJS and its default import breaks when Node loads it itself.
  ssr: { noExternal: ['gsap', 'lenis', 'three'] },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
