// Vite plugin: the BROWSER bundle never carries the catalogue (DESIGN-DIRECTION §4.12: products.json is 481 KB raw).
// Every section is prerendered at build time through the SSR graph (scripts/prerender-plugin.mjs), and that path keeps
// the full files. For the browser:
//   products.json, stay-prices.json, collections.json, manifest.json → empty shells (lib/catalog.js is build-time only;
//                    the collection and the search fetch the compact index emitted by src/prerender.js files())
//   lib/lqip.json  → {} (placeholders are inlined in the prerendered HTML)
//   sections/*/section.js → render() is SSR-only: `export function render(` becomes a local function exported as
//                    `import.meta.env.SSR ? __render : null`, so the browser build tree-shakes the templates and the
//                    copy only they use. main.js hydrates the prerendered markup.
//   pages/*.js     → head() is SSR-only for the same reason.
// Ported from the ExclusiveLane preview (generic, no brand knowledge), with bnbme's data shapes.
export default function trimSource() {
  return {
    name: 'trim-source',
    enforce: 'pre', // before vite:json turns the JSON into a module
    transform(code, id, opts) {
      if (opts?.ssr) return null; // the prerender keeps everything
      const file = id.split('?')[0];
      if (file.endsWith('/source/products.json') || file.endsWith('/source/collections.json') || file.endsWith('/source/pages.json')) return { code: '[]', map: null };
      if (file.endsWith('/source/stay-prices.json')) return { code: '{"homes":{}}', map: null };
      if (file.endsWith('/source/assets/manifest.json')) return { code: '{"products":[]}', map: null };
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
