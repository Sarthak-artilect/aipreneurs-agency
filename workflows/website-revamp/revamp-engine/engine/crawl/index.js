#!/usr/bin/env node
// revamp-engine crawler: URL -> clients/<slug>/source/ (pages, content, products, collections, tokens, assets, gaps).
// Usage: node engine/crawl/index.js https://brand.com [--slug name] [--max-pages 200] [--delay 500] [--no-images]
//        [--gallery-max 300] [--gallery handle,handle] [--resume [--add-pages url,url]]
// Large catalogues (more than --gallery-max products, ExclusiveLane had 1,460): full image galleries only for products
// linked from the home page plus --gallery handles; the rest get their first image at 1200 px. --resume reuses the
// pages, products and collections already written in source/ and runs only tokens, assets, gaps and summary, e.g. to add
// the chosen product's gallery after stage 2: --resume --gallery <product-handle>.
import fs from 'node:fs/promises';
import path from 'node:path';
import { Http } from './http.js';
import { walkSitemaps } from './sitemap.js';
import { extractPage, classify, templateProductHandles } from './page.js';
import { isShopify, crawlShopify } from './shopify.js';
import { nextData, productFromNext, collectionFromNext, navFromNext, widgetMedia, widgetOutline } from './nextdata.js';
import { productFromJsonLd, collectionFromJsonLd } from './jsonld.js';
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
const out = path.resolve(flag('out', `clients/${slug}/source`));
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

// 1-3 run on a fresh crawl; --resume reads their output back from source/ (see the usage note at the top).
const resume = args.includes('--resume');
const readJson = async (f, d) => { try { return JSON.parse(await fs.readFile(path.join(out, f), 'utf8')); } catch { return d; } };
const PAGE_COLS = ['url', 'type', 'status', 'title', 'meta_description', 'h1', 'word_count', 'image_count', 'images_missing_alt', 'structured_data', 'canonical', 'og_image'];
const saveText = async (url, p) => {
  const textFile = `content/${(new URL(url).pathname.replace(/^\/|\/$/g, '') || 'home').replace(/[^\w-]+/g, '__')}.md`;
  await write(textFile, `<!-- source: ${url} | fetched: ${new Date().toISOString()} -->\n# ${p.title || ''}\n\n${p.headings.map((h) => `${'#'.repeat(Number(h.level[1]) + 1)} ${h.text}`).join('\n')}\n\n---\n\n${p.text}\n`);
  return textFile;
};
let urls = [], pages = [], products = [], collections = [], discovered = null;
if (resume) {
  pages = await readJson('pages.json', []);
  products = await readJson('products.json', []);
  collections = await readJson('collections.json', []);
  discovered = (await readJson('crawl-summary.json', {})).pages?.discovered ?? null;
  log(`resume: ${pages.length} pages, ${products.length} products, ${collections.length} collections read from source/`);
  // --add-pages url,url: fetch pages the first crawl missed (a 5xx mid-crawl, policies, the product chosen at stage 2)
  // and merge them into pages.json, replacing an earlier record of the same URL.
  const add = String(flag('add-pages', '')).split(',').map((u) => u.trim()).filter(Boolean).map((u) => new URL(u, origin).href);
  for (const url of add) {
    const r = await http.get(url);
    let rec = { url, type: classify(url), status: r.status, error: r.error || null };
    if (r.ok && !(r.type && !/html/i.test(r.type))) {
      const { text, ...rest } = extractPage(r.body, url);
      rec = { ...rest, status: r.status, lastmod: null, content_file: await saveText(url, { ...rest, text }) };
    }
    const at = pages.findIndex((p) => p.url.replace(/\/$/, '') === url.replace(/\/$/, ''));
    if (at >= 0) pages[at] = rec; else pages.push(rec);
    log(`  added ${url} (${r.status})`);
  }
  if (add.length) { await write('pages.json', pages); await write('pages.csv', csv(pages, PAGE_COLS)); }
} else {
  // 1. Discover pages
  const smRoots = robots.sitemaps?.length ? robots.sitemaps : [`${origin}/sitemap.xml`];
  urls = await walkSitemaps(http, smRoots);
  log(`sitemap: ${urls.length} URLs`);
  const homeLinks = extractPage(home.body, `${origin}/`).internal_links;
  const known = new Set(urls.map((u) => u.url.replace(/\/$/, '')));
  for (const l of homeLinks) if (!known.has(l.replace(/\/$/, ''))) { urls.push({ url: l, lastmod: null, sitemap: 'home-links' }); known.add(l.replace(/\/$/, '')); }
  if (!urls.some((u) => new URL(u.url).pathname === '/')) urls.unshift({ url: `${origin}/`, lastmod: null, sitemap: 'root' });
  urls = urls.filter((u) => new URL(u.url).origin === origin && http.allowed(u.url));
  discovered = urls.length;
  // Products are captured fully via JSON on Shopify, so cap product HTML fetches to keep the crawl polite.
  // Blog articles are voice samples, not structure: cap them and fetch them last, so a big blog never crowds out products.
  const byType = urls.reduce((m, u) => ((m[classify(u.url)] ||= []).push(u), m), {});
  // On Shopify the policies and the 12 product pages are few but carry facts the feeds lack (materials, care, returns),
  // so they go before the long tail (ExclusiveLane: 118 pages + 547 collections filled all 200 slots; 0 products fetched).
  const order = shopify ? ['home', 'policy', 'product', 'page', 'collection-index', 'collection', 'blog', 'other', 'article']
    : ['home', 'page', 'collection-index', 'collection', 'policy', 'product', 'blog', 'other', 'article'];
  const cap = { product: shopify ? 12 : 1000, article: 20 };
  const plan = order.flatMap((t) => (byType[t] || []).slice(0, cap[t] ?? 1000)).slice(0, maxPages);
  log(`fetching ${plan.length} pages: ${Object.entries(byType).map(([k, v]) => `${k} ${v.length}`).join(', ')}`);

  // 2. Fetch + extract
  const nextProducts = [], nextCollections = [];
  const pageProducts = {}; // collection handle -> product handles linked from its page
  for (const [i, u] of plan.entries()) {
    const r = u.url.replace(/\/$/, '') === origin ? home : await http.get(u.url);
    if (!r.ok) { pages.push({ url: u.url, type: classify(u.url), status: r.status, error: r.error || null }); continue; }
    if (r.type && !/html/i.test(r.type)) continue; // e.g. /agents.md, feeds
    const p = extractPage(r.body, u.url);
    if (shopify && p.type === 'collection') pageProducts[new URL(u.url).pathname.replace(/\/$/, '').split('/').pop()] = templateProductHandles(r.body);
    const textFile = await saveText(u.url, p);
    const { text, ...rest } = p;
    const nd = homeNext ? nextData(r.body) : null;
    if (nd) {
      const prod = productFromNext(nd, u.url);
      if (prod && !nextProducts.some((x) => x.handle === prod.handle)) nextProducts.push(prod);
      const col = !prod && collectionFromNext(nd, u.url, p.h1[0] || p.title);
      if (col) nextCollections.push(col);
      rest.sections = widgetOutline(nd);
      if (rest.type === 'other' && prod) rest.type = 'product';
    } else if (!shopify) {
      // No feed and no page data: the page's own JSON-LD (Product, or a stay: VacationRental, Accommodation…).
      const prod = productFromJsonLd(r.body, u.url);
      if (prod && !nextProducts.some((x) => x.handle === prod.handle)) nextProducts.push(prod);
      const col = !prod && collectionFromJsonLd(r.body, u.url, p.h1[0] || p.title);
      if (col && !nextCollections.some((x) => x.handle === col.handle)) nextCollections.push(col);
      if (rest.type === 'other' && prod) rest.type = 'product';
      if (rest.type === 'other' && col) rest.type = 'collection';
    }
    pages.push({ ...rest, status: r.status, lastmod: u.lastmod, content_file: textFile });
    if ((i + 1) % 10 === 0) log(`  pages: ${i + 1}/${plan.length}`);
  }
  await write('pages.json', pages);
  await write('pages.csv', csv(pages, PAGE_COLS));
  const homePage = pages.find((p) => p.type === 'home');
  const header = homePage?.header_nav?.length ? homePage.header_nav : navFromNext(homeNext);
  await write('navigation.json', { source: `${origin}/`, header, footer: homePage?.footer_nav || [] });

  // 3. Catalogue
  if (shopify) {
    ({ products, collections } = await crawlShopify(http, origin, log));
    // An empty JSON feed is not always an empty page (see templateProductHandles): take the products the page itself shows.
    for (const c of collections.filter((x) => !x.products_count)) {
      const shown = (pageProducts[c.handle] || []).filter((h) => products.some((p) => p.handle === h));
      if (!shown.length) continue;
      Object.assign(c, { product_handles: shown, products_count: shown.length, products_source: 'page' });
      for (const h of shown) products.find((p) => p.handle === h).collections.push(c.handle);
    }
    await write('products.json', products);
    await write('collections.json', collections);
  } else if (nextProducts.length) {
    products = nextProducts;
    collections = nextCollections;
    for (const c of collections) for (const h of c.product_handles) products.find((x) => x.handle === h)?.collections.push(c.handle);
    log(`page data (${homeNext ? 'Next.js' : 'JSON-LD'}): ${products.length} products${products.some((x) => x.stay) ? ' (stays)' : ''}, ${collections.length} product grids`);
    await write('products.json', products);
    await write('collections.json', collections);
  }
}

// 4. Design tokens
if (!(resume && await readJson('current-tokens.json', null))) {
  log('design tokens');
  const tokens = await extractTokens(http, `${origin}/`, home.body);
  await write('current-tokens.json', tokens);
}

// 5. Assets
let manifest = { products: [], brand: [], failed: [] };
let full = null;
if (!args.includes('--no-images')) {
  log('assets');
  const brand = brandMedia(home.body, `${origin}/`);
  // Next.js stores render most home media client-side: add every widget image and video from the page data.
  for (const m of widgetMedia(homeNext)) if (!brand.some((b) => b.src === m.src)) brand.push({ kind: m.type === 'video' ? 'home-video' : 'home-image', src: m.src });
  // Large catalogue: full galleries only where the pages are likely to be built from (home page products + --gallery).
  if (products.length > Number(flag('gallery-max', 300))) {
    const fromHome = (pages.find((p) => p.type === 'home')?.internal_links || []).map((l) => l.match(/\/products\/([^/?#]+)/)?.[1]).filter(Boolean);
    const extra = String(flag('gallery', '')).split(',').map((h) => h.trim()).filter(Boolean);
    full = new Set([...fromHome, ...extra].filter((h) => products.some((p) => p.handle === h)));
    log(`  large catalogue (${products.length} products): full galleries for ${full.size}, first image at 1200 px for the rest`);
  }
  manifest = await downloadAssets(http, { products, brand, full }, path.join(out, 'assets'), log);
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
const stays = products.length > 0 && products.every((p) => p.stay);
if (!stays && !has(/shipping/i)) g('Medium', 'Policies', 'No shipping policy page found.');
if (!has(stays ? /refund|return|cancel/i : /refund|return/i)) g('Medium', 'Policies', stays ? 'No cancellation or refund policy page found.' : 'No refund or returns policy page found.');
const noDesc = products.filter((p) => p.description_text.length < 40);
if (noDesc.length) g('High', 'Product copy', `${noDesc.length} of ${products.length} products have little or no description.`, noDesc.map((p) => p.source_url));
// Materials and specs often live only in the product page HTML (accordions, spec tables), not in the feed, so read the
// fetched page text too (Silwer: every shoe listed mesh, EVA and TPR on its page while the feed said nothing).
const pageText = {};
for (const pg of pages.filter((x) => x.type === 'product' && x.content_file)) {
  pageText[new URL(pg.url).pathname.replace(/\/$/, '')] = await fs.readFile(path.join(out, pg.content_file), 'utf8').catch(() => '');
}
const productText = (p) => `${p.description_text} ${p.tags.join(' ')} ${pageText[new URL(p.source_url, origin).pathname.replace(/\/$/, '')] || ''}`;
const MATERIAL = /(brass|silver|gold|plat|steel|copper|alloy|zircon|pearl|stone|enamel|925|18k|14k|cotton|linen|silk|wool|leather|suede|polyester|nylon|spandex|elastane|lycra|modal|viscose|bamboo|mesh|knit|rubber|eva\b|tpr|tpu|foam|glass|ceramic|wood|plastic|silicone|ingredients?)/i;
const noMat = stays ? [] : products.filter((p) => !MATERIAL.test(productText(p)));
if (products.length && noMat.length) g('High', 'Product facts', `${noMat.length} products state no material. Do not invent materials; ask the client.`, noMat.map((p) => p.source_url));
// Page text always says "size" (the picker), so on the page only a number with a unit counts.
const noDims = products.filter((p) => !/(\d+(\.\d+)?\s?(mm|cm|inch|in\b|")|length|size)/i.test(p.description_text) && !/\d+(\.\d+)?\s?(mm|cm|inch|ml|gms?|kg)\b/i.test(productText(p)));
if (!stays && products.length && noDims.length) g('Medium', 'Product facts', `${noDims.length} products state no dimensions or size.`, noDims.map((p) => p.source_url));
const noAlt = manifest.products.filter((m) => !m.alt).length;
if (noAlt) g('Low', 'Accessibility', `${noAlt} product images have no alt text.`);
const fails = pages.filter((p) => p.status !== 200);
if (fails.length) g('Medium', 'Crawl', `${fails.length} pages failed to load.`, fails.map((p) => `${p.url} (${p.status})`));
if (full) g('Info', 'Assets', `Large catalogue (${products.length} products): full image galleries for ${full.size} products (home page links${flag('gallery') ? ' + --gallery' : ''}); first image only, 1200 px wide, for the rest. Add a product's gallery with: node engine/crawl/index.js ${origin} --slug ${slug} --resume --gallery <handle>[,<handle>]`, [...full]);
if (manifest.failed.length) g('Low', 'Assets', `${manifest.failed.length} assets failed to download.`, manifest.failed.map((f) => f.src));
if (stays) {
  const noPrice = products.filter((p) => p.price_min == null);
  if (noPrice.length) g('High', 'Prices', `${noPrice.length} of ${products.length} stays show no price in their page data (the live cards may say "Price on request"). Never invent a rate.`, noPrice.map((p) => p.source_url));
  const unrated = products.filter((p) => !p.rating);
  if (unrated.length) g('Info', 'Ratings', `${unrated.length} of ${products.length} stays carry no rating in their page data. Card ratings and review counts on listing pages are in collections.json → cards (quote verbatim).`);
}
if (!pages.some((p) => (p.structured_data || []).flat().some((t) => /Product|VacationRental|Accommodation/.test(t)))) g('Low', 'SEO', 'No Product structured data seen on fetched pages.');
g('Info', 'Not collected', 'Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.');
await write('missing.md', `# What the crawl could not establish — ${origin}\n\nEverything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.\n\n${gaps.map((x) => `- **${x.sev} · ${x.area}** — ${x.msg}${x.refs.length ? `\n  <details><summary>${x.refs.length} refs</summary>\n\n  ${x.refs.slice(0, 60).map((r) => `- ${r}`).join('\n  ')}\n  </details>` : ''}`).join('\n')}\n`);

// 7. Summary
const prices = products.map((p) => p.price_min).filter((n) => n != null);
const summary = {
  origin, slug, platform, started, finished: new Date().toISOString(), requests: http.requests,
  pages: { discovered, fetched: pages.length, failed: fails.length, by_type: pages.reduce((m, p) => ((m[p.type] = (m[p.type] || 0) + 1), m), {}) },
  catalogue: { products: products.length, collections: collections.map((c) => `${c.title} (${c.products_count})`), price_range: prices.length ? [Math.min(...prices), Math.max(...prices)] : null, categories: [...new Set(products.map((p) => p.category).filter(Boolean))] },
  assets: { product_images: manifest.products.length, brand_media: manifest.brand.length, failed: manifest.failed.length },
  gaps: gaps.map((x) => `${x.sev}: ${x.msg}`),
};
await write('crawl-summary.json', summary);
log('\n' + JSON.stringify(summary, null, 2));
