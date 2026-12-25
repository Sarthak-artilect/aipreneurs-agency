// Catalogue from a page's own JSON-LD, for stores that are neither Shopify nor a Next.js pages-router site: Product
// nodes (any store) and lodging nodes (holiday homes, hotels: VacationRental, Accommodation, Apartment, Room…).
// bnbme (Next.js app router, 2026-11-28) printed every stay as VacationRental with price, rooms, guests, amenities and
// photos, and every city page as an ItemList. The rows match the Shopify and Next.js shapes, so nothing downstream changes.
import { parse } from 'node-html-parser';

const LODGING = /^(VacationRental|Accommodation|Apartment|House|SingleFamilyResidence|Room|HotelRoom|Suite|Campground|Resort)$/;
const plain = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const types = (n) => [].concat(n?.['@type'] || []);
const num = (v) => (v == null || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));
const handleOf = (url) => new URL(url).pathname.replace(/\/$/, '').split('/').pop();

export function ldNodes(html) {
  const out = [];
  const walk = (x) => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(walk); out.push(x); if (x['@graph']) walk(x['@graph']); };
  for (const s of parse(html).querySelectorAll('script[type="application/ld+json"]')) { try { walk(JSON.parse(s.text)); } catch {} }
  return out;
}

export function productFromJsonLd(html, url) {
  const nodes = ldNodes(html);
  const node = nodes.find((n) => types(n).some((t) => LODGING.test(t))) || nodes.find((n) => types(n).includes('Product'));
  if (!node?.name) return null;
  const lodging = types(node).some((t) => LODGING.test(t));
  const offer = [].concat(node.offers || [])[0] || null;
  const spec = [].concat(offer?.priceSpecification || [])[0] || null;
  const price = num(offer?.price ?? offer?.lowPrice ?? spec?.price);
  const high = num(offer?.highPrice) ?? price;
  const rating = node.aggregateRating || null;
  const imgs = [].concat(node.image || []).map((i) => (typeof i === 'string' ? i : i?.url || i?.contentUrl)).filter(Boolean);
  const amenities = [].concat(node.amenityFeature || []).filter((a) => a?.value !== false).map((a) => plain(a.name)).filter(Boolean);
  const addr = node.address || {};
  return {
    handle: handleOf(url),
    title: plain(node.name),
    source_url: url,
    collections: [],
    category: lodging ? types(node).join(' / ') : plain(node.category) || null,
    vendor: plain(node.brand?.name) || null,
    sku: node.sku || null,
    currency: offer?.priceCurrency || spec?.priceCurrency || null,
    price_min: price,
    price_max: high,
    // Lodging prices move with the dates: the unit ("night") and the crawl date travel with the number.
    price_unit: plain(spec?.unitText) || null,
    price_note: lodging && price != null ? `live price on ${new Date().toISOString().slice(0, 10)}; changes with dates` : null,
    compare_at_max: null,
    on_sale: false,
    available: offer ? !/OutOfStock|SoldOut|Discontinued/i.test(String(offer.availability || '')) : null,
    // Quote verbatim, never round up.
    rating: rating?.ratingValue != null ? String(rating.ratingValue) : null,
    review_count: num(rating?.reviewCount ?? rating?.ratingCount),
    review_label: null,
    options: [],
    variants: [],
    highlights: [],
    description_text: plain(node.description),
    description_html: '',
    tags: [],
    sections: [],
    images: imgs.map((src) => ({ src, width: null, height: null, alt: plain(node.name) || null })),
    stay: lodging ? {
      bedrooms: num(node.numberOfBedrooms ?? node.numberOfRooms),
      bathrooms: num(node.numberOfBathroomsTotal),
      sleeps: num(node.occupancy?.maxValue ?? node.occupancy?.value),
      pets_allowed: node.petsAllowed ?? null,
      amenities,
      area: plain(addr.addressRegion) || null,
      city: plain(addr.addressLocality) || null,
      country: plain(addr.addressCountry) || null,
      place: plain(node.containedInPlace?.name) || null,
      geo: node.geo ? { lat: num(node.geo.latitude), lng: num(node.geo.longitude) } : null,
    } : null,
  };
}

// A listing page (city, area, "all homes"): its ItemList, plus what each card on the page says (badge, rating, review
// count, the price label) verbatim. Cards rendered client-side are not in the HTML; the ItemList still names them.
const MONEY = /(₹|Rs\.?|INR|AED|SAR|QAR|USD|EUR|GBP|\$|€|£)\s?\d[\d,]*(\.\d+)?/;
export function collectionFromJsonLd(html, url, title) {
  const list = ldNodes(html).find((n) => types(n).includes('ItemList') && [].concat(n.itemListElement || []).some((i) => i?.url || i?.item));
  if (!list) return null;
  const items = [].concat(list.itemListElement).map((i) => i.url || (typeof i.item === 'string' ? i.item : i.item?.url || i.item?.['@id'])).filter(Boolean);
  const handles = [...new Set(items.map((u) => { try { return handleOf(new URL(u, url).href); } catch { return null; } }).filter(Boolean))];
  if (!handles.length) return null;
  const root = parse(html);
  const cards = [];
  for (const h of handles) {
    const a = root.querySelectorAll('a[href]').find((x) => (x.getAttribute('href') || '').replace(/\/$/, '').endsWith(`/${h}`) && x.querySelector('img'));
    if (!a) { cards.push({ handle: h, on_page: false }); continue; }
    const lines = a.structuredText.split('\n').map((l) => l.trim()).filter(Boolean);
    const priceLine = lines.find((l) => MONEY.test(l)) || lines.find((l) => /price on request|ask us/i.test(l)) || null;
    const reviews = lines.join(' ').match(/(\d[\d,]*)\s+reviews?\b/i);
    const first = lines[0] || '';
    const rating = first.match(/\s([1-5](?:\.\d{1,2})?)$/);
    cards.push({ handle: h, on_page: true, title: plain(a.getAttribute('aria-label')) || null, badge: rating ? first.slice(0, rating.index).trim() || null : null,
      rating: rating ? rating[1] : null, review_count_label: reviews ? reviews[0] : null, price_label: priceLine, text: lines.join(' | '),
      image: a.querySelector('img')?.getAttribute('src') || null });
  }
  const p = new URL(url).pathname.replace(/^\/|\/$/g, '');
  return { handle: p.replace(/[^\w-]+/g, '-') || 'home', title: title || p, source_url: url, description_text: '', image: null,
    products_count: handles.length, product_handles: handles, cards };
}
