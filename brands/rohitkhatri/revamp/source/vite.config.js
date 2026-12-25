// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Brand addition: `<!--prerender:<section>-->` in a page's HTML is replaced at dev and build time with that section's
// render() output, so LCP markup (hero H1, credential line, hero SVG) is in the static HTML and never waits for JS.
// main.js then hydrates the existing node (mount()) instead of rendering it again (DESIGN-DIRECTION §4.12).
import { defineConfig, createServer } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

function prerenderSections() {
  let dev = null, ssr = null;
  const load = async (id) => {
    if (dev) return dev.ssrLoadModule(id);
    ssr ??= await createServer({
      configFile: false, root: import.meta.dirname, logLevel: 'silent', appType: 'custom',
      resolve: { alias }, ssr: { noExternal: ['gsap', 'lenis'] }, server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] },
    });
    return ssr.ssrLoadModule(id);
  };
  return {
    name: 'prerender-sections',
    configureServer(server) { dev = server; },
    async transformIndexHtml(html, ctx) {
      const page = /<body[^>]*data-page="([^"]+)"/.exec(html)?.[1];
      const re = /<!--\s*prerender:([\w-]+)\s*-->/g;
      let out = html;
      for (const [tag, name] of html.matchAll(re)) {
        const mod = await load(`/src/sections/${name}/section.js`);
        const markup = mod.render({ page, prerendered: true }).trim()
          .replace(/^<(\w+)/, `<$1 data-prerendered="${name}"`);
        out = out.replace(tag, markup);
      }
      return out;
    },
    async closeBundle() { await ssr?.close(); ssr = null; },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [prerenderSections()],
  resolve: { alias },
  ssr: { noExternal: ['gsap', 'lenis'] }, // dev prerender loads sections in Node; gsap's CJS default export breaks otherwise
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
