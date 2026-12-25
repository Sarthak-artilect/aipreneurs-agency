#!/usr/bin/env node
// Optional import of an EXISTING site or store: URL -> clients/<slug>/import/ (pages, content, products, collections, tokens, assets, gaps).
// Development Engine: intake.js merges what is useful into source/. Usage: node engine/import/index.js https://brand.com --slug <slug>
// Flags: [--max-pages 200] [--delay 500] [--no-images] [--out clients/<slug>/import]
import fs from 'node:fs/promises';
import path from 'node:path';
import { Http } from './http.js';
import { walkSitemaps } from './sitemap.js';
import { extractPage, classify } from './page.js';
import { isShopify, crawlShopify } from './shopify.js';
import { nextData, productFromNext, collectionFromNext, navFromNext, widgetMedia, widgetOutline } from './nextdata.js';
import { extractTokens } from './tokens.js';
import { brandMedia, downloadAssets } from './assets.js';
import { optimize } from './optimize.js';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const input = args.find((a) => !a.startsWith('--') && /^https?:|\./.test(a));
if (!input) { console.error('Usage: crawl <url> [--slug x] [--max-pages n] [--delay ms] [--no-images]'); process.exit(1); }
const origin = new URL(/^https?:/.test(input) ? input : `https://${input}`).origin;
const slug = flag('slug', new URL(origin).hostname.replace(/^www\./, '').split('.')[0]);
const maxPages = Number(flag('max-pages', 200));
const out = path.resolve(flag('out', `clients/${slug}/import`));
const log = (m) => console.log(m);
const write = async (f, data) => { await fs.mkdir(path.dirname(path.join(out, f)), { recursive: true }); await fs.writeFile(path.join(out, f), typeof data === 'string' ? data : JSON.stringify(data, null, 2)); };
const csv = (rows, cols) => [cols.join(','), ...rows.map((r) => cols.map((c) => { const v = Array.isArray(r[c]) ? r[c].join(' | ') : r[c] ?? ''; return `"${String(v).replace(/"/g, '""')}"`; }).join(','))].join('\n');

const http = new Http({ origin, delayMs: Number(flag('delay', 500)), log });
const started = new Date().toISOString();
log(`→ ${origin}  (slug: ${slug})`);

const robots = await http.loadRobots();
log(`robots.txt: ${robots.found ? `${robots.disallow} disallow rules` : 'not found'}`);

const home = await http.get(`${origin}/`);
if (!home.ok) { await write('BLOCKERS.md', `# Blocked\n\nHome page fetch failed: ${home.status} ${home.error || ''}\n`); console.error('Home page failed', home.status, home.error); process.exit(2); }
const shopify = await isShopify(http, origin, home.body);
const homeNext = shopify ? null : nextData(home.body);
const platform = shopify ? 'shopify' : homeNext ? 'nextjs' : 'generic';
log(`platform: ${platform}`);

// 1. Discover pages
const smRoots = robots.sitemaps?.length ? robots.sitemaps : [`${origin}/sitemap.xml`];
let urls = await walkSitemaps(http, smRoots);
log(`sitemap: ${urls.length} URLs`);
const homeLinks = extractPage(home.body, `${origin}/`).internal_links;
const known = new Set(urls.map((u) => u.url.replace(/\/$/, '')));
for (const l of homeLinks) if (!known.has(l.replace(/\/$/, ''))) { urls.push({ url: l, lastmod: null, sitemap: 'home-links' }); known.add(l.replace(/\/$/, '')); }
if (!urls.some((u) => new URL(u.url).pathname === '/')) urls.unshift({ url: `${origin}/`, lastmod: null, sitemap: 'root' });
urls = urls.filter((u) => new URL(u.url).origin === origin && http.allowed(u.url));
// Products are captured fully via JSON on Shopify, so cap product HTML fetches to keep the crawl polite.
// Blog articles are voice samples, not structure: cap them and fetch them last, so a big blog never crowds out products.
const byType = urls.reduce((m, u) => ((m[classify(u.url)] ||= []).push(u), m), {});
const order = ['home', 'page', 'collection-index', 'collection', 'policy', 'product', 'blog', 'other', 'article'];
const cap = { product: shopify ? 12 : 1000, article: 20 };
const plan = order.flatMap((t) => (byType[t] || []).slice(0, cap[t] ?? 1000)).slice(0, maxPages);
log(`fetching ${plan.length} pages: ${Object.entries(byType).map(([k, v]) => `${k} ${v.length}`).join(', ')}`);

// 2. Fetch + extract
const pages = [];
const nextProducts = [], nextCollections = [];
for (const [i, u] of plan.entries()) {
  const r = u.url.replace(/\/$/, '') === origin ? home : await http.get(u.url);
  if (!r.ok) { pages.push({ url: u.url, type: classify(u.url), status: r.status, error: r.error || null }); continue; }
  if (r.type && !/html/i.test(r.type)) continue; // e.g. /agents.md, feeds
  const p = extractPage(r.body, u.url);
  const textFile = `content/${(new URL(u.url).pathname.replace(/^\/|\/$/g, '') || 'home').replace(/[^\w-]+/g, '__')}.md`;
  await write(textFile, `<!-- source: ${u.url} | fetched: ${new Date().toISOString()} -->\n# ${p.title || ''}\n\n${p.headings.map((h) => `${'#'.repeat(Number(h.level[1]) + 1)} ${h.text}`).join('\n')}\n\n---\n\n${p.text}\n`);
  const { text, ...rest } = p;
  const nd = homeNext ? nextData(r.body) : null;
  if (nd) {
    const prod = productFromNext(nd, u.url);
    if (prod && !nextProducts.some((x) => x.handle === prod.handle)) nextProducts.push(prod);
    const col = !prod && collectionFromNext(nd, u.url, p.h1[0] || p.title);
    if (col) nextCollections.push(col);
    rest.sections = widgetOutline(nd);
    if (rest.type === 'other' && prod) rest.type = 'product';
  }
  pages.push({ ...rest, status: r.status, lastmod: u.lastmod, content_file: textFile });
  if ((i + 1) % 10 === 0) log(`  pages: ${i + 1}/${plan.length}`);
}
await write('pages.json', pages);
await write('pages.csv', csv(pages, ['url', 'type', 'status', 'title', 'meta_description', 'h1', 'word_count', 'image_count', 'images_missing_alt', 'structured_data', 'canonical', 'og_image']));
const homePage = pages.find((p) => p.type === 'home');
const header = homePage?.header_nav?.length ? homePage.header_nav : navFromNext(homeNext);
await write('navigation.json', { source: `${origin}/`, header, footer: homePage?.footer_nav || [] });

// 3. Catalogue
let products = [], collections = [];
if (shopify) {
  ({ products, collections } = await crawlShopify(http, origin, log));
  await write('products.json', products);
  await write('collections.json', collections);
} else if (nextProducts.length) {
  products = nextProducts;
  collections = nextCollections;
  for (const c of collections) for (const h of c.product_handles) products.find((x) => x.handle === h)?.collections.push(c.handle);
  log(`Next.js page data: ${products.length} products, ${collections.length} product grids`);
  await write('products.json', products);
  await write('collections.json', collections);
}

// 4. Design tokens
log('design tokens');
const tokens = await extractTokens(http, `${origin}/`, home.body);
await write('current-tokens.json', tokens);

// 5. Assets
let manifest = { products: [], brand: [], failed: [] };
if (!args.includes('--no-images')) {
  log('assets');
  const brand = brandMedia(home.body, `${origin}/`);
  // Next.js stores render most home media client-side: add every widget image and video from the page data.
  for (const m of widgetMedia(homeNext)) if (!brand.some((b) => b.src === m.src)) brand.push({ kind: m.type === 'video' ? 'home-video' : 'home-image', src: m.src });
  manifest = await downloadAssets(http, { products, brand }, path.join(out, 'assets'), log);
  log('optimizing images for web');
  await optimize(manifest, path.join(out, 'assets'), log);
  await write('assets/manifest.json', manifest);
}

// 6. Gaps: what we could not get, so nothing downstream invents it
const has = (re) => pages.some((p) => re.test(new URL(p.url).pathname) && p.status === 200);
const homeText = await fs.readFile(path.join(out, 'content/home.md'), 'utf8').catch(() => '');
const gaps = [];
const g = (sev, area, msg, refs = []) => gaps.push({ sev, area, msg, refs });
if (!has(/about|story|founder/i)) g(/founder|our story/i.test(homeText) ? 'Medium' : 'High', 'Brand story', /founder|our story/i.test(homeText) ? 'No dedicated About / Our Story page. The only brand story is the Founder\'s Note on the home page; a fuller story needs client input.' : 'No About / Our Story page found. Founder story must come from the client or Instagram, not be written from scratch.');
if (!has(/contact/i)) g('Medium', 'Contact', 'No contact page found.');
if (!has(/faq/i)) g('Medium', 'FAQ', 'No FAQ page found.');
if (!has(/shipping/i)) g('Medium', 'Policies', 'No shipping policy page found.');
if (!has(/refund|return/i)) g('Medium', 'Policies', 'No refund or returns policy page found.');
const noDesc = products.filter((p) => p.description_text.length < 40);
if (noDesc.length) g('High', 'Product copy', `${noDesc.length} of ${products.length} products have little or no description.`, noDesc.map((p) => p.source_url));
const noMat = products.filter((p) => !/(brass|silver|gold|plat|steel|copper|alloy|zircon|pearl|stone|enamel|925|18k|14k)/i.test(p.description_text + ' ' + p.tags.join(' ')));
if (products.length && noMat.length) g('High', 'Product facts', `${noMat.length} products state no material. Do not invent materials; ask the client.`, noMat.map((p) => p.source_url));
const noDims = products.filter((p) => !/(\d+(\.\d+)?\s?(mm|cm|inch|in\b|")|length|size)/i.test(p.description_text));
if (products.length && noDims.length) g('Medium', 'Product facts', `${noDims.length} products state no dimensions or size.`, noDims.map((p) => p.source_url));
const noAlt = manifest.products.filter((m) => !m.alt).length;
if (noAlt) g('Low', 'Accessibility', `${noAlt} product images have no alt text.`);
const fails = pages.filter((p) => p.status !== 200);
if (fails.length) g('Medium', 'Crawl', `${fails.length} pages failed to load.`, fails.map((p) => `${p.url} (${p.status})`));
if (manifest.failed.length) g('Low', 'Assets', `${manifest.failed.length} assets failed to download.`, manifest.failed.map((f) => f.src));
if (!pages.some((p) => (p.structured_data || []).some((t) => /Product/.test(t)))) g('Low', 'SEO', 'No Product structured data seen on fetched pages.');
g('Info', 'Not collected', 'Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.');
await write('missing.md', `# What the crawl could not establish — ${origin}\n\nEverything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.\n\n${gaps.map((x) => `- **${x.sev} · ${x.area}** — ${x.msg}${x.refs.length ? `\n  <details><summary>${x.refs.length} refs</summary>\n\n  ${x.refs.slice(0, 60).map((r) => `- ${r}`).join('\n  ')}\n  </details>` : ''}`).join('\n')}\n`);

// 7. Summary
const prices = products.map((p) => p.price_min).filter((n) => n != null);
const summary = {
  origin, slug, platform, started, finished: new Date().toISOString(), requests: http.requests,
  pages: { discovered: urls.length, fetched: pages.length, failed: fails.length, by_type: pages.reduce((m, p) => ((m[p.type] = (m[p.type] || 0) + 1), m), {}) },
  catalogue: { products: products.length, collections: collections.map((c) => `${c.title} (${c.products_count})`), price_range: prices.length ? [Math.min(...prices), Math.max(...prices)] : null, categories: [...new Set(products.map((p) => p.category).filter(Boolean))] },
  assets: { product_images: manifest.products.length, brand_media: manifest.brand.length, failed: manifest.failed.length },
  gaps: gaps.map((x) => `${x.sev}: ${x.msg}`),
};
await write('crawl-summary.json', summary);
log('\n' + JSON.stringify(summary, null, 2));
