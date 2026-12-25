// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
// Sections are prerendered into each page's HTML at build (and dev) time (scripts/prerender-plugin.mjs), so the H1, the
// prices, the hero view and the buy button are in the served HTML (DESIGN-DIRECTION §4.12 "LCP element in server-rendered
// HTML"); main.js only hydrates behaviour. The entry also emits homes-index.json + search-index.json (fetched on the
// first search / load-more tap, so products.json (481 KB) never enters a page's JS). trimSource keeps the catalogue out
// of the browser bundle; dataBudget fails the build if a page's data goes over 15 KB gz; pageImages makes every photo a
// page names (srcset widths) from source/assets/web at build.
// No GSAP, no Lenis (DESIGN-DIRECTION §3 "Stack"): nothing imports a motion library.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import prerenderSections from './scripts/prerender-plugin.mjs';
import trimSource from './scripts/trim-source-plugin.mjs';
import pageImages from './scripts/images-plugin.mjs';
import dataBudget from './scripts/data-budget-plugin.mjs';

const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));
// Pages whose src/pages/<key>.js lists at least one section. Links to the others are marked "not in this preview"
// (lib/data.js linkAttrs) until their builder adds sections; then the mark turns off by itself on the next build.
const builtPages = Object.keys(client.pages).filter((key) => {
  try { return !/export\s+const\s+sections\s*=\s*\[\s*\]/.test(readFileSync(here(`src/pages/${key}.js`), 'utf8')); } catch { return false; }
});
// Extra home pages: the product page's template with its own <body data-handle> (lib/built-homes.json). The HTML files are written here so
// the list is the only thing to edit; the page's title and description are the home's own (source/products.json), set at write time.
const builtHomes = JSON.parse(readFileSync(here('src/lib/built-homes.json'), 'utf8'));
const productPages = readFileSync(here(client.pages.product.html), 'utf8');
const catalogue = JSON.parse(readFileSync(here('../source/products.json'), 'utf8'));
const mainHandle = client.pages.product.live.split('/').pop();
const stayPrices = JSON.parse(readFileSync(here('../source/stay-prices.json'), 'utf8'));
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
/** One meta description per stay page, only this home's own facts: title, area or city, the price line (stay-prices.json), bedrooms, sleeps. At most 160 characters; the least needed part goes first. */
function metaDescription(p) {
  const st = p.stay || {};
  let type = '';
  try { // the page's own type line when it words the rooms ("3 bedrooms + maid's room", "Studio"), else products.json
    const head = (readFileSync(here(`../source/content/properties__${p.handle}.md`), 'utf8').split('\n---\n')[1] || '').slice(0, 400);
    type = (head.match(/(\d+ bedrooms? \+ [^·]+?) ·/) || [])[1]?.trim() || (/HomeStays\S*Studio ·/.test(head) ? 'Studio' : '');
  } catch {}
  type ||= st.bedrooms === 0 ? 'Studio' : st.bedrooms ? `${st.bedrooms} bedroom${st.bedrooms > 1 ? 's' : ''}` : '';
  const pr = stayPrices.homes[p.handle];
  const price = !pr ? '' : pr.kind === 'nightly' ? `from ${pr.label}` : pr.label;
  const place = st.area && st.area !== st.city ? `${st.area}, ${st.city}` : st.city || '';
  const name = p.title;
  const parts = { place: place && !p.title.toLowerCase().includes((st.area || st.city || '').toLowerCase()) ? place : '', price, rooms: [type, st.sleeps ? `sleeps ${st.sleeps}` : ''].filter(Boolean).join(', ') };
  const make = () => [`${name}${parts.place ? ` in ${parts.place}` : ''}`, parts.price, parts.rooms.replace(/^./, (c) => c.toUpperCase())].filter(Boolean).join('. ') + '.';
  let d = make();
  for (const k of ['place', 'rooms']) { if (d.length > 160) { parts[k] = ''; d = make(); } }
  return d.length > 160 ? `${d.slice(0, 157).replace(/\s+\S*$/, '')}…` : d;
}
const homeInputs = {};
for (const h of builtHomes) {
  const rel = `properties/${h}/index.html`;
  homeInputs[`home-${h}`] = here(rel);
  if (h === mainHandle) { homeInputs[`home-${h}`] = here(client.pages.product.html); continue; }
  const p = catalogue.find((x) => x.handle === h);
  const title = `${p.title} · bnbme`.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const html = productPages.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`).replace(/<meta name="description"[^>]*>\n?/, `<meta name="description" content="${esc(metaDescription(p))}">\n`).replace(/<meta property="og:title"[^>]*>\n?/, '').replace(/<meta property="og:description"[^>]*>\n?/, '').replace('<body data-page="product">', `<body data-page="product" data-handle="${h}">`);
  mkdirSync(here(`properties/${h}`), { recursive: true });
  if (!existsSync(here(rel)) || readFileSync(here(rel), 'utf8') !== html) writeFileSync(here(rel), html);
}
delete homeInputs[`home-${mainHandle}`];
// Guest limits per city come from `stay.sleeps` in products.json (A7): never typed in.
const GUEST_LIMITS = {};
for (const p of catalogue) if (p.stay?.city) GUEST_LIMITS[p.stay.city] = Math.max(GUEST_LIMITS[p.stay.city] || 0, p.stay.sleeps || 0);
const PRELOAD_FONTS = ['playfair-latin.woff2', 'montserrat-latin.woff2', 'archivo-latin.woff2']; // the site's own pair, and Archivo for the area words (type.css)

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  define: { __BUILT_PAGES__: JSON.stringify(builtPages), __GUEST_LIMITS__: JSON.stringify(GUEST_LIMITS), __CRAWLED__: JSON.stringify(JSON.parse(readFileSync(here('../source/stay-prices.json'), 'utf8')).crawled) },
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  plugins: [
    trimSource(),
    prerenderSections({ preload: PRELOAD_FONTS }),
    pageImages({ sourceWeb: here('../source/assets/web'), publicImg: here('public/img'), libDir: here('src/lib') }),
    dataBudget({ pages: Object.keys(client.pages), limitKB: 15 }),
  ],
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: { ...Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])), ...homeInputs } },
  },
});
