// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
import { defineConfig, createServer } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));

// Ship only the fields the preview reads (performance budget, DESIGN-DIRECTION §4): products.json is 4.2 MB with
// description_html, tags and CDN image lists; the asset manifest carries crawl bookkeeping. Facts are not changed,
// only unused fields are dropped. Add a field here when a section needs it.
const KEEP = {
  'products.json': (list) => list.map((p) => ({
    handle: p.handle, title: p.title, collections: p.collections, category: p.category,
    price_min: p.price_min, price_max: p.price_max, compare_at_max: p.compare_at_max, on_sale: p.on_sale, available: p.available,
    options: p.options, published_at: p.published_at, description_text: p.description_text,
    variants: (p.variants || []).map((v) => ({ title: v.title, price: v.price, compare_at_price: v.compare_at_price, available: v.available })),
  })),
  'collections.json': (list) => list.filter((c) => c.products_count > 0)
    .map((c) => ({ handle: c.handle, title: c.title, products_count: c.products_count, product_handles: c.product_handles })),
  'manifest.json': (m) => ({
    products: (m.products || []).filter((x) => x.web).map((x) => ({ product: x.product, index: x.index, web: x.web.split('/').pop(), web_width: x.web_width, web_height: x.web_height })),
    brand: (m.brand || []).filter((x) => x.web).map((x) => ({ kind: x.kind, web: x.web, web_width: x.web_width, web_height: x.web_height })),
  }),
};
const slimSource = {
  name: 'slim-source-json', enforce: 'pre',
  load(id) {
    const file = id.split('?')[0];
    if (!file.startsWith(here('../source'))) return null;
    const fn = KEEP[file.split('/').pop()];
    return fn ? JSON.stringify(fn(JSON.parse(readFileSync(file, 'utf8')))) : null;
  },
};
// Catalogue split (CRO MED: the full catalogue was ~850 kB of main.js). lib/data.js imports one of two virtual modules:
// virtual:catalogue/home (only what the home renders, src/lib/home-scope.json), virtual:catalogue/collection
// (src/lib/collection-scope.json) or virtual:catalogue/full (every product).
// Each becomes its own chunk; search imports the full one on demand. Same slim fields as KEEP, facts unchanged.
const SRC = (f) => here(`../source/${f}`);
const readSlim = (name, file) => KEEP[name](JSON.parse(readFileSync(file, 'utf8')));
function catalogue(scope) {
  const products = readSlim('products.json', SRC('products.json'));
  const collections = readSlim('collections.json', SRC('collections.json'));
  const manifest = readSlim('manifest.json', SRC('assets/manifest.json'));
  if (scope === 'full') return { products, collections, manifest };
  const want = JSON.parse(readFileSync(here(`src/lib/${scope}-scope.json`), 'utf8')); // home-scope.json, collection-scope.json
  const keepCols = new Set(want.collections);
  const handles = new Set(want.products);
  for (const c of collections) if (keepCols.has(c.handle)) c.product_handles.forEach((h) => handles.add(h));
  const all = new Set(products.map((p) => p.handle));
  for (const h of [...handles]) {
    const twin = h.replace(/-tshirt-pjs-by-pc$/, '-kids-tshirt-pjs-by-pc');
    if (twin !== h && !/-kids-/.test(h) && all.has(twin)) handles.add(twin);
  }
  return {
    products: products.filter((p) => handles.has(p.handle)),
    collections: collections.map((c) => (keepCols.has(c.handle) ? c : { ...c, product_handles: [] })),
    manifest: { products: manifest.products.filter((m) => handles.has(m.product)), brand: manifest.brand },
  };
}
const catalogueModules = {
  name: 'catalogue-modules',
  resolveId(id) { return id.startsWith('virtual:catalogue/') ? `\0${id}` : null; },
  load(id) {
    if (!id.startsWith('\0virtual:catalogue/')) return null;
    const scope = id.split('/').pop();
    for (const f of ['products.json', 'collections.json', 'assets/manifest.json']) this.addWatchFile(SRC(f));
    if (scope !== 'full') this.addWatchFile(here(`src/lib/${scope}-scope.json`));
    return `export default ${JSON.stringify(catalogue(scope))};`;
  },
};
// Share cards (CRO shell S8): scrapers (WhatsApp, Instagram, Facebook) do not resolve relative OG URLs, so og:image and
// og:url are written absolute: the deploy origin (env PREVIEW_ORIGIN, else client.json previewOrigin) + the root path.
const ORIGIN = (process.env.PREVIEW_ORIGIN || client.previewOrigin || '').replace(/\/$/, '');
const absoluteOg = {
  name: 'absolute-og',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      if (!ORIGIN) return html;
      return html.replace(/(<meta property="og:(?:image|url)" content=")([^"]+)(")/g, (m, a, url, b) => {
        if (/^https?:/.test(url)) return m;
        return `${a}${ORIGIN}/${url.replace(/^(\.\.?\/)+/, '').replace(/^\//, '')}${b}`;
      });
    },
  },
};
// First-screen prerender (home fix round 3, LCP): the home was rendered by JavaScript only, so the hero flat-lay (the LCP
// image, loaded in ~10 ms) could not paint until main.js, the catalogue chunk and the page chunk had run (≈ 2.5 s render
// delay on a slowed phone). At build, the header and the page's first section are rendered into the HTML (the same
// render() the browser runs) and the page chunk's CSS is linked render-blocking, so the first phone screen paints from
// HTML + CSS. main.js mounts onto the prerendered elements ([data-pre]) instead of rendering them again.
// Shopify port: not needed (Liquid renders on the server).
const PRERENDER = {
  home: { 'header-root': 'src/sections/header/section.js', app: 'src/sections/home-getup/section.js' },
};
let ssr = null;
const firstScreen = {
  name: 'first-screen-prerender',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    async handler(html, ctx) {
      const page = html.match(/<body[^>]*data-page="([^"]+)"/)?.[1];
      const spec = PRERENDER[page];
      if (!spec || !ctx.bundle) return html;
      ssr ||= await createServer({
        configFile: here('vite.config.js'), logLevel: 'error', appType: 'custom',
        server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
        ssr: { noExternal: ['gsap', 'lenis'] }, // ESM builds (the CJS default export has no registerPlugin under SSR)
      });
      // Minimal stand-ins for the few browser globals the section modules touch at import time (render() itself is
      // DOM-free). No `window`, so GSAP and ui.js stay in their server mode. Removed again right after rendering.
      const noop = () => {};
      const el = () => ({ dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, style: {}, setAttribute: noop, addEventListener: noop, append: noop, appendChild: noop, querySelector: () => null, querySelectorAll: () => [] });
      const stubs = {
        matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }),
        addEventListener: noop, removeEventListener: noop,
        document: { ...el(), documentElement: el(), body: { ...el(), dataset: { page } }, head: el(), fonts: { ready: Promise.resolve(), load: () => Promise.resolve() }, createElement: el, readyState: 'loading' },
      };
      const had = Object.keys(stubs).filter((k) => k in globalThis);
      Object.assign(globalThis, stubs);
      const renders = [];
      try {
        for (const [slot, file] of Object.entries(spec)) renders.push([slot, (await ssr.ssrLoadModule(`/${file}`)).render({ page })]);
      } finally { for (const k of Object.keys(stubs)) if (!had.includes(k)) delete globalThis[k]; }
      for (const [slot, rendered] of renders) {
        const out = rendered.trim().replace(/^<([a-z]+)/, '<$1 data-pre');
        const re = new RegExp(`(<(?:div|main) id="${slot}"[^>]*>)(</(?:div|main)>)`);
        if (!re.test(html)) throw new Error(`[first-screen-prerender] slot #${slot} not found in ${page}`);
        html = html.replace(re, (m, open, close) => `${open}${out}${close}`);
      }
      // The page chunk's CSS (≈ 8 kB), inlined so the prerendered section paints styled with no extra round trip. Each
      // file is also linked with media="not all" (never applied, fetched at idle priority): Vite's preload helper skips a
      // stylesheet whose href is already linked, so it does not append the same rules again after the inline block (that
      // would reorder the cascade: chapter.css ships in a shared chunk).
      const entry = Object.values(ctx.bundle).find((c) => c.type === 'chunk' && c.facadeModuleId?.replace(/\\/g, '/').endsWith(`/src/pages/${page}.js`));
      const depth = (ctx.path || '/index.html').split('/').filter(Boolean).length - 1;
      const pre = '../'.repeat(depth) || './';
      const files = [...(entry?.viteMetadata?.importedCss || [])].filter((f) => !html.includes(f));
      const css = files.map((f) => String(ctx.bundle[f]?.source || '')).join('');
      if (/url\((?!data:)/.test(css)) throw new Error('[first-screen-prerender] page CSS has url() refs: link it instead of inlining');
      if (files.length) html = html.replace('</head>', `  <style data-first-screen>${css}</style>\n  ${files.map((f) => `<link rel="stylesheet" crossorigin href="${pre}${f}" media="not all" data-first-screen>`).join('\n  ')}\n</head>`);
      return html;
    },
  },
  async closeBundle() { await ssr?.close(); ssr = null; },
};
// Page chunk preload (collection fix round 2, LCP): main.js loads src/pages/<page>.js with a dynamic import, so the page
// chunk and its imports were only requested after main.js had run (a 2-hop chain before the first card could render).
// At build, each page's HTML gets <link rel="modulepreload"> for its page chunk, that chunk's static imports and the
// page's catalogue scope chunk (virtual:catalogue/<page>, when the page has one).
const pageModulepreload = {
  name: 'page-modulepreload',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      const page = html.match(/<body[^>]*data-page="([^"]+)"/)?.[1];
      if (!page || !ctx.bundle) return html;
      const chunks = Object.values(ctx.bundle).filter((c) => c.type === 'chunk');
      const entry = chunks.find((c) => c.facadeModuleId?.replace(/\\/g, '/').endsWith(`/src/pages/${page}.js`));
      if (!entry) return html;
      const files = new Set();
      const walk = (c) => { if (!c || files.has(c.fileName)) return; files.add(c.fileName); c.imports.forEach((f) => walk(ctx.bundle[f])); };
      walk(entry);
      // The page's own catalogue scope (data.js imports virtual:catalogue/<page> dynamically): preload it too.
      walk(chunks.find((c) => c.facadeModuleId === `\0virtual:catalogue/${page}`));
      const depth = (ctx.path || '/index.html').split('/').filter(Boolean).length - 1;
      const pre = '../'.repeat(depth) || './';
      const links = [...files].filter((f) => !html.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="${pre}${f}">`).join('\n  ');
      return links ? html.replace('</head>', `  ${links}\n</head>`) : html;
    },
  },
};
export default defineConfig({
  root: import.meta.dirname,
  base: './',
  plugins: [slimSource, catalogueModules, absoluteOg, pageModulepreload, firstScreen],
  publicDir: 'public',
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
