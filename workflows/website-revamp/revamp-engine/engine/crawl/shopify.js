// Shopify adapter: public storefront JSON endpoints (cleaner than HTML scraping).
import { parse } from 'node-html-parser';

export async function isShopify(http, origin, homeHtml) {
  if (/cdn\.shopify\.com|Shopify\.theme|shopify-section/i.test(homeHtml || '')) return true;
  const r = await http.get(`${origin}/products.json?limit=1`, { as: 'json' });
  return !!(r.ok && Array.isArray(r.body?.products));
}

const plain = (html) => (html ? parse(html).text.replace(/\s+/g, ' ').trim() : '');

async function pageAll(http, base, key) {
  const all = [];
  for (let page = 1; page < 40; page++) {
    const r = await http.get(`${base}${base.includes('?') ? '&' : '?'}limit=250&page=${page}`, { as: 'json' });
    const items = r.ok ? r.body?.[key] || [] : [];
    all.push(...items);
    if (items.length < 250) break;
  }
  return all;
}

export async function crawlShopify(http, origin, log) {
  log('Shopify: products.json');
  const raw = await pageAll(http, `${origin}/products.json`, 'products');
  log(`  ${raw.length} products`);
  log('Shopify: collections.json');
  const cols = await pageAll(http, `${origin}/collections.json`, 'collections');
  log(`  ${cols.length} collections`);
  const membership = {};
  for (const c of cols) {
    const items = await pageAll(http, `${origin}/collections/${c.handle}/products.json`, 'products');
    c.product_handles = items.map((p) => p.handle);
    c.source_url = `${origin}/collections/${c.handle}`;
    for (const h of c.product_handles) (membership[h] ||= []).push(c.handle);
  }
  const products = raw.map((p) => {
    const prices = p.variants.map((v) => Number(v.price)).filter((n) => !Number.isNaN(n));
    const cmp = p.variants.map((v) => Number(v.compare_at_price)).filter((n) => n > 0);
    return {
      handle: p.handle,
      title: p.title,
      source_url: `${origin}/products/${p.handle}`,
      collections: membership[p.handle] || [],
      category: p.product_type || null,
      vendor: p.vendor || null,
      price_min: prices.length ? Math.min(...prices) : null,
      price_max: prices.length ? Math.max(...prices) : null,
      compare_at_max: cmp.length ? Math.max(...cmp) : null,
      on_sale: cmp.some((c, i) => c > (prices[i] ?? 0)),
      available: p.variants.some((v) => v.available),
      options: (p.options || []).map((o) => ({ name: o.name, values: o.values })),
      variants: p.variants.map((v) => ({ id: v.id, title: v.title, price: Number(v.price), compare_at_price: v.compare_at_price ? Number(v.compare_at_price) : null, available: v.available, sku: v.sku || null })),
      description_text: plain(p.body_html),
      description_html: p.body_html || '',
      tags: p.tags || [],
      images: (p.images || []).map((im) => ({ src: im.src, width: im.width, height: im.height, alt: im.alt || null })),
      published_at: p.published_at,
      updated_at: p.updated_at,
    };
  });
  const collections = cols.map((c) => ({ handle: c.handle, title: c.title, source_url: c.source_url, description_text: plain(c.description), image: c.image?.src || null, products_count: c.product_handles.length, product_handles: c.product_handles }));
  return { products, collections };
}
