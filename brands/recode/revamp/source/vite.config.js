// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, readdirSync, statSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

/**
 * Slim source data (DESIGN-DIRECTION §4.10: ≤ 30 KB JS on collection and product). The crawl files are 3.8 MB;
 * every page bundled them whole. Values stay verbatim; only fields no section reads are dropped.
 * Long copy lives in `virtual:descriptions`, limited to the product pages this preview builds (client.json).
 */
function slimSource() {
  const src = here('../source');
  const productPages = Object.values(client.pages).map((p) => p.live.match(/\/products\/([^/]+)/)?.[1]).filter(Boolean);
  const keepP = ['handle', 'title', 'category', 'vendor', 'price_min', 'price_max', 'compare_at_max', 'on_sale', 'available', 'options', 'variants'];
  const builtCols = Object.values(client.pages).map((p) => p.live.match(/\/collections\/([^/]+)/)?.[1]).filter(Boolean);
  /**
   * Home JS budget (§4.10 ≤ 85 KB gz): the shared bundle carries only the products this preview can render, not all
   * 322. Kept: products with a photo in public/img, products named literally anywhere in src/, and every product of a
   * collection built as a page. Search reads the full catalogue from `virtual:search-index` (lazy chunk) instead.
   */
  let used = null;
  const usedHandles = () => {
    if (used) return used;
    const all = readJson(`${src}/products.json`);
    const files = new Set(readdirSync(here('public/img')));
    const m = readJson(`${src}/assets/manifest.json`);
    used = new Set((m.products || []).filter((x) => x.web && files.has(x.web.split('/').pop())).map((x) => x.product));
    const walk = (d) => readdirSync(d).flatMap((f) => { const q = `${d}/${f}`; return statSync(q).isDirectory() ? walk(q) : /\.js$/.test(f) ? [readFileSync(q, 'utf8')] : []; });
    const code = walk(here('src')).join('\n');
    for (const p of all) if (code.includes(p.handle)) used.add(p.handle);
    for (const c of readJson(`${src}/collections.json`)) if (builtCols.includes(c.handle)) c.product_handles.forEach((h) => used.add(h));
    usedCode = code;
    return used;
  };
  let usedCode = '';
  return {
    name: 'slim-source',
    resolveId(id) {
      if (id === 'virtual:descriptions') return '\0virtual:descriptions';
      if (id === 'virtual:search-index') return '\0virtual:search-index';
      return null;
    },
    load(id) {
      const file = id.split('?')[0];
      if (id === '\0virtual:search-index') {
        // Full catalogue for predictive search (CRO S4), only the fields a result row reads. Lazy: header/search.js.
        const out = readJson(`${src}/products.json`).map((p) => [p.handle, p.title, p.category || '', p.price_min, p.price_max, p.compare_at_max || 0, p.available ? 1 : 0, (p.variants || []).map((v) => v.title)]);
        return `export default ${JSON.stringify(out)};`;
      }
      if (id === '\0virtual:descriptions') {
        const all = readJson(`${src}/products.json`);
        const out = Object.fromEntries(all.filter((p) => productPages.includes(p.handle))
          .map((p) => [p.handle, { text: p.description_text, html: p.description_html }]));
        return `export default ${JSON.stringify(out)};`;
      }
      if (file === `${src}/products.json`) {
        const keep = usedHandles();
        return JSON.stringify(readJson(file).filter((p) => keep.has(p.handle)).map((p) => {
          const o = Object.fromEntries(keepP.map((k) => [k, p[k]]));
          o.variants = (p.variants || []).map(({ id: vid, title, price, compare_at_price, available }) => ({ id: vid, title, price, compare_at_price, available }));
          return o;
        }));
      }
      if (file === `${src}/collections.json`) {
        // product_handles only for collections built as pages (counts stay live for every door and link).
        return JSON.stringify(readJson(file).map(({ handle, title, products_count, product_handles }) =>
          (builtCols.includes(handle) ? { handle, title, products_count, product_handles } : { handle, title, products_count, product_handles: [] })));
      }
      if (file === here('src/lib/lqip.json')) {
        // Placeholders are painted only by client-rendered media (lib/lqip.js): keep files named in src/ and each used
        // product's first photo (productImages(p)[0]). Prerendered pages carry their own inline placeholders.
        const keep = usedHandles();
        const first = new Map();
        for (const x of readJson(`${src}/assets/manifest.json`).products || []) {
          if (!x.web || !keep.has(x.product)) continue;
          const cur = first.get(x.product);
          if (!cur || x.index < cur.index) first.set(x.product, { index: x.index, file: x.web.split('/').pop() });
        }
        const files = new Set([...first.values()].map((f) => f.file));
        const all = readJson(file);
        return JSON.stringify(Object.fromEntries(Object.entries(all).filter(([f]) => files.has(f) || usedCode.includes(f))));
      }
      if (file === `${src}/assets/manifest.json`) {
        // Compact: { compact: 1, products: { handle: [[index, width, height], ...] } }; web file = `${handle}-${index}.webp`.
        const m = readJson(file);
        const products = {};
        const keep = usedHandles();
        for (const x of m.products || []) {
          if (!x.web || !keep.has(x.product)) continue;
          const name = x.web.split('/').pop();
          (products[x.product] ||= []).push(name === `${x.product}-${x.index}.webp` ? [x.index, x.web_width, x.web_height] : [x.index, x.web_width, x.web_height, name]);
        }
        return JSON.stringify({ compact: 1, products });
      }
      return null;
    },
  };
}

const alias = { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') };

/**
 * Prerender (DESIGN-DIRECTION §3 "Load order", §4.10 "LCP element"): `<!--ssr:<section>-->` in a page's HTML is replaced
 * with that section's markup.js render() output at dev and build time, so the first frame is static HTML with no JS
 * dependency. main.js then adopts the element (data-ssr) and runs the section's mount().
 */
function ssrSections() {
  let dev = null;
  return {
    name: 'ssr-sections',
    configureServer(server) { dev = server; },
    async transformIndexHtml(html) {
      const marks = [...html.matchAll(/<!--ssr:([\w-]+)-->/g)];
      if (!marks.length) return html;
      let server = dev, own = false;
      if (!server) {
        const { createServer } = await import('vite');
        server = await createServer({
          configFile: false, root: here('.'), logLevel: 'error', appType: 'custom', plugins: [slimSource()], resolve: { alias },
          server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
        });
        own = true;
      }
      try {
        for (const [m, name] of marks) {
          const mod = await server.ssrLoadModule(here(`src/sections/${name}/markup.js`));
          html = html.replace(m, mod.render({}).trim());
        }
      } finally { if (own) await server.close(); }
      return html;
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  plugins: [slimSource(), ssrSections()],
  resolve: { alias },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
