// Vite plugin: slims the source JSON that the BROWSER bundle pulls in (DESIGN-DIRECTION §3.5, JS ≤ 75 KB gz per page).
// Every section is prerendered at build time (scripts/prerender-plugin.mjs, SSR graph), and that path still gets the
// full files. The browser only needs data for mount() behaviour and the client-side render fallback, so here:
//   products.json  → card/buy fields only (no images, description text, PDP section dumps, source URLs)
//   manifest.json  → product images that are actually copied into public/img, with the 5 fields data.js reads
//   collections.json → without the live card dumps (`cards`)
//   lqip.json      → {} (the blurred placeholders are inline in the prerendered HTML already)
//   sections/*/section.js → render() is SSR-only: `export function render(` becomes a local function exported as
//                    `import.meta.env.SSR ? __render : null`, so the browser build tree-shakes the templates and the
//                    copy only they use. main.js mounts onto the prerendered markup and skips sections without HTML.
// Generic: no brand knowledge, so it can move into engine/starter unchanged.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const KEEP_PRODUCT = ['handle', 'title', 'generic_name', 'collections', 'category', 'price_min', 'price_max',
  'compare_at_max', 'on_sale', 'available', 'rating', 'review_count', 'review_label', 'units_sold_label',
  'options', 'variants', 'highlights'];

export default function trimSource({ publicImg }) {
  return {
    name: 'trim-source',
    enforce: 'pre', // before vite:json turns the JSON into a module
    transform(code, id, opts) {
      if (opts?.ssr) return null; // prerender keeps everything
      const file = id.split('?')[0];
      if (file.endsWith('/source/products.json')) {
        const list = JSON.parse(code).map((p) => Object.fromEntries(KEEP_PRODUCT.filter((k) => k in p).map((k) => [k, p[k]])));
        return { code: JSON.stringify(list), map: null };
      }
      if (file.endsWith('/source/collections.json')) { // card dumps are prerender-only (lib/catalogue.js)
        const list = JSON.parse(code).map(({ cards, cards_fetched, ...c }) => c);
        return { code: JSON.stringify(list), map: null };
      }
      if (file.endsWith('/source/assets/manifest.json')) {
        const m = JSON.parse(code);
        const products = (m.products || [])
          .filter((x) => x.web && existsSync(resolve(publicImg, x.web.split('/').pop())))
          .map(({ product, index, web, web_width, web_height }) => ({ product, index, web, web_width, web_height }));
        return { code: JSON.stringify({ products }), map: null };
      }
      if (file.endsWith('/src/lib/lqip.json')) return { code: '{}', map: null };
      if (/\/src\/sections\/[^/]+\/section\.js$/.test(file) && /^export function render\(/m.test(code)) {
        return { code: `${code.replace(/^export function render\(/m, 'function __render(')}\nexport const render = import.meta.env.SSR ? __render : null;\n`, map: null };
      }
      return null;
    },
  };
}
