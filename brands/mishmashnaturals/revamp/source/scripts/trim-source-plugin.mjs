// Vite plugin: slims the source JSON that the BROWSER bundle pulls in (DESIGN-DIRECTION §4 budget: home ≤ 90 KB gz JS,
// collection and product ≤ 85 KB). Every section is prerendered at build time (scripts/prerender-plugin.mjs, SSR
// graph), and that path still gets the full files. The browser only needs data for mount() behaviour (search, cards
// rendered client-side, the bag), so here:
//   products.json    → card/buy fields only (no images list, description text/html, tags, source URLs)
//   manifest.json    → product images actually exported into public/img (gallery files), with the fields data.js reads
//   collections.json → handles, titles and product handles only (no description text)
//   pages.json       → [] (meta is written into the page HTML)
//   lqip.json        → {} (the placeholders are inline in the prerendered HTML)
//   sections/*/section.js → render() is SSR-only: `export function render(` becomes a local function exported as
//                    `import.meta.env.SSR ? __render : null`, so the browser build tree-shakes the templates and the
//                    copy only they use. main.js mounts onto the prerendered markup. BUILD ONLY: in dev the browser
//                    keeps render(), so main.js can still render client-side if the dev prerender fails.
// Generic (no brand knowledge). Ported from the Silwer preview (originally Only What's Needed).
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const KEEP_PRODUCT = ['handle', 'title', 'collections', 'price_min', 'price_max', 'compare_at_max', 'on_sale', 'available', 'options', 'variants'];
const KEEP_VARIANT = ['id', 'title', 'price', 'compare_at_price', 'available'];

/** An image counts as exported when public/img holds it as <name>.webp, or as width-suffixed files (any folder below
 *  img/products/ or img/gallery/), e.g. products/<name>-780.webp. */
const exported = (dir, web) => {
  const base = web.split('/').pop().replace(/\.webp$/, '');
  return [`${base}.webp`, `${base}-780.webp`, `${base}-480.webp`, `products/${base}-780.webp`, `gallery/${base}-780.webp`]
    .some((f) => existsSync(resolve(dir, f)));
};

export default function trimSource({ publicImg }) {
  let isBuild = false;
  return {
    name: 'trim-source',
    enforce: 'pre', // before vite:json turns the JSON into a module
    configResolved(c) { isBuild = c.command === 'build'; },
    transform(code, id, opts) {
      if (opts?.ssr) return null; // the prerender keeps everything
      const file = id.split('?')[0];
      if (file.endsWith('/source/products.json')) {
        const list = JSON.parse(code).map((p) => {
          const o = Object.fromEntries(KEEP_PRODUCT.filter((k) => k in p).map((k) => [k, p[k]]));
          o.variants = (p.variants || []).map((v) => Object.fromEntries(KEEP_VARIANT.filter((k) => k in v).map((k) => [k, v[k]])));
          return o;
        });
        return { code: JSON.stringify(list), map: null };
      }
      if (file.endsWith('/source/collections.json')) {
        const list = JSON.parse(code).map(({ handle, title, products_count, product_handles }) => ({ handle, title, products_count, product_handles }));
        return { code: JSON.stringify(list), map: null };
      }
      if (file.endsWith('/source/pages.json')) return { code: '[]', map: null };
      // client.json: the browser only needs the live → page map (data.js route()), the origin and the money format.
      // 33 pages since the generic product pages (scripts/product-pages.mjs): drop each page's "route" (the gate tools
      // read it from the file, not the bundle).
      if (file.endsWith('/client.json') && !file.includes('/source/')) {
        const c = JSON.parse(code);
        const pages = Object.fromEntries(Object.entries(c.pages || {}).map(([k, p]) => [k, { html: p.html, live: p.live }]));
        return { code: JSON.stringify({ liveOrigin: c.liveOrigin, currency: c.currency, locale: c.locale, pages }), map: null };
      }
      if (file.endsWith('/source/assets/manifest.json')) {
        const m = JSON.parse(code);
        const products = (m.products || [])
          .filter((x) => x.web && exported(publicImg, x.web))
          .map(({ product, index, web, web_width, web_height }) => ({ product, index, web, web_width, web_height }));
        return { code: JSON.stringify({ products }), map: null };
      }
      if (file.endsWith('/src/lib/lqip.json')) return { code: '{}', map: null };
      if (isBuild && /\/src\/sections\/[^/]+\/section\.js$/.test(file) && /^export function render\(/m.test(code)) {
        return { code: `${code.replace(/^export function render\(/m, 'function __render(')}\nexport const render = import.meta.env.SSR ? __render : null;\n`, map: null };
      }
      return null;
    },
  };
}
