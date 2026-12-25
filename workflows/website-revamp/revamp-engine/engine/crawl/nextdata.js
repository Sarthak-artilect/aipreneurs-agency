// Next.js storefront adapter (non-Shopify stores that ship their page data in <script id="__NEXT_DATA__">, e.g. the
// Mosaic Wellness platform behind onlywhatsneeded.in). Reads only pages the crawler already fetched: no extra requests.
// Platform templates carry leftover fields from other brands (pdp_desc, concern, diagnosis*, tags), so the product row
// keeps only what the storefront actually shows: name, price, rating, review count, units sold, highlights, gallery.

export function nextData(html) {
  const m = html?.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

const pageDataOf = (nd) => nd?.props?.pageProps?.pageData?.data || null;
const plain = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
// Image CDNs on these platforms resize with a query (ImageKit ?tr=w-600); drop it to get the original.
const original = (u) => { try { const x = new URL(u); x.searchParams.delete('tr'); return x.href; } catch { return u; } };

// Every media item in widget order: [{ type: 'image'|'video', src, alt, widget, title }]
export function widgetMedia(nd) {
  const data = pageDataOf(nd);
  if (!data) return [];
  const out = [];
  const walk = (o, widget, title) => {
    if (!o || typeof o !== 'object') return;
    if (o.mediaType && typeof o.source === 'string' && /^https?:/.test(o.source)) out.push({ type: o.mediaType === 'video' ? 'video' : 'image', src: original(o.source), alt: o.altText || null, widget, title });
    for (const v of Object.values(o)) walk(v, widget, title);
  };
  for (const key of ['topLeftWidgets', 'topRightWidgets', 'widgets']) for (const w of Array.isArray(data[key]) ? data[key] : []) walk(w.widgetData, w.type, plain(w.header?.title));
  return out.filter((m, i, a) => a.findIndex((x) => x.src === m.src) === i);
}

// Section outline of a page: widget type + visible heading, for the builders and the auditor.
export const widgetOutline = (nd) => {
  const data = pageDataOf(nd);
  return ['topLeftWidgets', 'topRightWidgets', 'widgets'].flatMap((k) => (Array.isArray(data?.[k]) ? data[k] : []).map((w) => ({ zone: k, type: w.type, title: plain(w.header?.title) || null })));
};

export function productFromNext(nd, url) {
  const data = pageDataOf(nd);
  const pi = data?.productInfo;
  if (!pi?.name) return null;
  const gallery = (data.topLeftWidgets || []).flatMap((w) => (w.widgetData?.items || []).map((it) => it.media)).filter((m) => m?.source && m.mediaType === 'image');
  const price = Number(pi.discounted_price) > 0 ? Number(pi.discounted_price) : Number(pi.price ?? pi.actualPrice);
  const highlights = (pi.highlights || []).map((h) => plain(h.text)).filter(Boolean);
  return {
    handle: pi.url_key || pi.urlKey || new URL(url).pathname.split('/').pop(),
    title: plain(pi.name),
    generic_name: pi.generic_name || null,
    source_url: url,
    collections: [],
    category: pi.category || null,
    vendor: null,
    sku: pi.sku || null,
    price_min: Number.isFinite(price) ? price : null,
    price_max: Number.isFinite(price) ? price : null,
    compare_at_max: Number(pi.actualPrice) > price ? Number(pi.actualPrice) : null,
    on_sale: Number(pi.actualPrice) > price,
    available: !(pi.outOfStock ?? pi.out_of_stock),
    // Shown on the live product page ("4.5", "1.4K Reviewed", "99K units sold"): quote verbatim, never round up.
    rating: pi.rating || null,
    review_count: pi.users_reviewed ? Number(pi.users_reviewed) : null,
    review_label: pi.reviewCount || pi.reviews || null,
    units_sold: pi.units_sold ?? null,
    units_sold_label: pi.unitsSold || null,
    for_with: pi.card_for_with || null,
    options: [],
    variants: [],
    highlights,
    description_text: [highlights.join('. '), plain(data.description)].filter(Boolean).join(' '),
    description_html: typeof data.description === 'string' ? data.description : '',
    tags: [],
    sections: widgetOutline(nd).map((w) => w.title).filter(Boolean),
    images: gallery.map((m) => ({ src: original(m.source), width: null, height: null, alt: m.altText || null })),
  };
}

// Product card grids (home "Our Products", /shop/all) become collections keyed by the page path.
export function collectionFromNext(nd, url, title) {
  const data = pageDataOf(nd);
  if (!data) return null;
  const cards = [];
  const walk = (o) => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk); if (o.urlKey && o.name && (o.price != null || o.priceLabel)) cards.push(o); else Object.values(o).forEach(walk); };
  walk(data.widgets); walk(data.productsData);
  const handles = [...new Set(cards.map((c) => c.urlKey))];
  if (!handles.length) return null;
  const path = new URL(url).pathname.replace(/^\/|\/$/g, '');
  // Card data is the only source for products without a fetched page (combos, size packs). Rating 0 means "no rating".
  const card = (c) => ({ handle: c.urlKey, title: plain(c.name), price: Number(c.price) || null, price_label: c.priceLabel || null,
    rating: Number(c.rating) > 0 ? String(c.rating) : null, review_count_label: c.reviewCount || null, for: c.forText || c.For || null,
    image: original(c.media?.source || c.image || '') || null, category: c.category || null, out_of_stock: !!c.outOfStock });
  const cardRows = handles.map((h) => card(cards.find((c) => c.urlKey === h)));
  return { handle: path.replace(/[^\w-]+/g, '-') || 'home-grid', title: title || path || 'Home products', source_url: url, description_text: '', image: null, products_count: handles.length, product_handles: handles, cards: cardRows };
}

// Header menu from navBarData (the storefront renders it client-side, so the HTML has no <header> links).
export function navFromNext(nd) {
  const nav = nd?.props?.pageProps?.pageData?.headerAndFooterData?.navBarData;
  const href = (l) => (!l ? null : /^https?:|^\//.test(l) ? l : `/${l}`);
  return (nav?.headerMenuOptionsV2 || []).filter((o) => o.label).map((o) => ({
    label: plain(o.label), href: href(o.link),
    children: (o.dropdown || []).filter((d) => d.label && !/my-profile/.test(d.link || '')).map((d) => ({ label: plain(d.label), href: href(d.link) })),
  }));
}
