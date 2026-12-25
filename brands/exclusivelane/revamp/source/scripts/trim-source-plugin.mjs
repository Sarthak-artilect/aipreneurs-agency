// Vite plugin: slims the source JSON that the BROWSER bundle pulls in (DESIGN-DIRECTION §4 budget: ≤ 95 KB gz JS per
// page). Every section is prerendered at build time (scripts/prerender-plugin.mjs, SSR graph), and that path still
// gets the full files. The browser only needs data for mount() behaviour, so here:
//   products.json    → card/buy fields only (no images list, description text/html, tags, source URLs)
//   manifest.json    → product images that are actually copied into public/img, with the 5 fields data.js reads
//   collections.json → handles, titles and product handles only (no description text)
//   pages.json       → [] (meta is written into the page HTML)
//   lqip.json / grounds.json → {} (the placeholders and grounds are inline in the prerendered HTML / the search index)
//   sections/*/section.js → render() is SSR-only: `export function render(` becomes a local function exported as
//                    `import.meta.env.SSR ? __render : null`, so the browser build tree-shakes the templates and the
//                    copy only they use. main.js mounts onto the prerendered markup.
//   pages/*.js       → head() is SSR-only too (ExclusiveLane, 2026-11-23): `export function head(` becomes a local function
//                    exported as `import.meta.env.SSR ? __head : null`. A page module is dynamically imported, so all its
//                    exports are kept; a head() that reads the catalogue would otherwise ship it to the browser.
// Ported from the Only What's Needed preview. Generic: no brand knowledge.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const KEEP_PRODUCT = ['handle', 'title', 'collections', 'price_min', 'price_max', 'compare_at_max', 'on_sale', 'available', 'options', 'variants'];
const KEEP_VARIANT = ['id', 'title', 'price', 'compare_at_price', 'available'];

export default function trimSource({ publicImg }) {
  return {
    name: 'trim-source',
    enforce: 'pre', // before vite:json turns the JSON into a module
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
      if (file.endsWith('/source/assets/manifest.json')) {
        const m = JSON.parse(code);
        const products = (m.products || [])
          .filter((x) => x.web && existsSync(resolve(publicImg, x.web.split('/').pop())))
          .map(({ product, index, web, web_width, web_height }) => ({ product, index, web, web_width, web_height }));
        return { code: JSON.stringify({ products }), map: null };
      }
      if (file.endsWith('/src/lib/lqip.json') || file.endsWith('/src/lib/grounds.json')) return { code: '{}', map: null };
      if (/\/src\/sections\/[^/]+\/section\.js$/.test(file) && /^export function render\(/m.test(code)) {
        return { code: `${code.replace(/^export function render\(/m, 'function __render(')}\nexport const render = import.meta.env.SSR ? __render : null;\n`, map: null };
      }
      if (/\/src\/pages\/[^/]+\.js$/.test(file) && /^export function head\(/m.test(code)) {
        return { code: `${code.replace(/^export function head\(/m, 'function __head(')}\nexport const head = import.meta.env.SSR ? __head : null;\n`, map: null };
      }
      return null;
    },
  };
}
