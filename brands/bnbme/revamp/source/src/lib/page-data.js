// BUILD-TIME page data (Node / SSR only, like lib/catalog.js). src/prerender.js calls pageData(page) and hands the result to
// every section of that page as render(data) (lib/sections.js renderPage). Browser code never imports this file, so the
// 481 KB catalogue stays out of every page's JS (DESIGN-DIRECTION §4.12). A page builder adds its own key below.
// Port: a server-side loader in Next.js (app/properties/[handle]/page.tsx).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import client from '@client';
import stayPrices from '@source/stay-prices.json';
import { startIso, addDays, shortDate } from './dates.js';
import { parseReviews } from './reviews.js';
import { getProduct, bedroomText, ownRating, priceOf, hasPrice, photosOf, homeRow, dubaiHandles, products, collectionRow, dubaiAreas, dubaiFacets, riyadhHandles } from './catalog.js';

const CONTENT = fileURLToPath(new URL('../../../source/content/', import.meta.url));
/** The home's own price line → the dates the price is for: "29 Nov" + 3 nights → { in, out, line: "29 Nov → 2 Dec" } (year of the crawl). */
function stayDates(price) {
  if (price.kind !== 'nights' || !price.from) return null;
  const inn = startIso(price.from, stayPrices.crawled), out = addDays(inn, price.nights); // one shared rule (lib/dates.js): a start before the crawl date is next year's
  return { in: inn, out, line: `${shortDate(inn)} → ${shortDate(out)}`, nights: price.nights };
}

/** Area-level map: OpenStreetMap tiles around the home's rounded coordinates, laid out around the box centre. A circle, never a pin. */
function mapTiles({ lat, lng }, z = 13) {
  const n = 2 ** z, la = (lat * Math.PI) / 180;
  const xf = ((lng + 180) / 360) * n;
  const yf = ((1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2) * n;
  const tiles = [];
  for (let ty = Math.floor(yf) - 1; ty <= Math.floor(yf) + 1; ty++) for (let tx = Math.floor(xf) - 2; tx <= Math.floor(xf) + 2; tx++) { // five columns: a frame up to 768 px wide is covered edge to edge
    const left = Math.round((tx - xf) * 256), top = Math.round((ty - yf) * 256);
    if (left > 390 || left + 256 < -390 || top > 130 || top + 256 < -130) continue; // outside the 780 x 260 area any box shows
    tiles.push({ url: `https://tile.openstreetmap.org/${z}/${tx}/${ty}.png`, left, top });
  }
  return tiles;
}

/** The description of the home's page without the "Call us / Email us" line (second contact, an open question), split into its paragraphs. */
function description(handle) {
  const t = readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8');
  const m = t.match(/About this home(?=[A-Z])([\s\S]*?)(?:Call us:|Show more)/);
  return (m ? m[1] : '').replace(/\s+/g, ' ').trim().split(/(?<=\.)(?=[A-Z][^.:]{3,60}: )/).filter(Boolean);
}

const MAIN_HOME = client.pages.product.live.split('/').pop();
/** The layout sheet ("bnbme layout", photo 5) exists only for these two homes; its notes are the words printed on that sheet. at = where the iris opens (the ENTRANCE arrow). */
const LAYOUTS = {
  [MAIN_HOME]: { notes: ['Ensuite bathroom with bathtub', 'Your Work Spot', 'Sofa bed - lounge by day, sleep by night.', 'Relax by the sea, beach, and pool – all in one place.'], plan: `${MAIN_HOME}-5-plan`, atPhone: '56% 10%', at: '56% 7%' },
  '2-bedroom-apartment-dubai-marina-12cc4': { notes: ['Spacious living made for comfort and connection', 'Breathtaking Marina views meet vibrant city life serenity with a pulse', 'Stylish dining space for meals and memories'], plan: null, atPhone: '65% 31%', at: '65% 31%' },
};

/** What this home's own page states, so shared sections print a fee or a sign-off only where that home's page has it
 *  (fact check 2026-11-29: the pet fee, the tourism fee and Laya's sign-off had been copied from c6fbb onto the other homes). */
function ownFacts(handle) {
  const t = readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8');
  return { petFee: /100 USD for cleaning/i.test(t), tourismFee: /Dubai Tourism Fee/i.test(t), laya: /guest whisperer,?\s*Laya/i.test(t) };
}

/** The home's own "Where you'll sleep" lines from its page: "Bedroom 11 king bed Own bathroom" -> "Bedroom 1 · 1 king bed · Own bathroom". */
function sleepLines(handle) {
  const t = readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8');
  const m = t.match(/Where you'll sleep(?=[A-Z])([\s\S]*?)Where it is/);
  if (!m) return [];
  const out = [];
  for (const x of m[1].matchAll(/(Bedroom \d|Bed Area|Living room|Maid's room)\s?(\d+ [a-z]+(?: [a-z]+)? beds?)(?:\s?(Own bathroom))?/g)) out.push([x[1], x[2], x[3]].filter(Boolean).join(' · '));
  return out;
}

function product(handle = MAIN_HOME) {
  const p = getProduct(handle);
  const price = priceOf(handle);
  const st = p.stay;
  const layout = LAYOUTS[handle] || null;
  const photos = handle === MAIN_HOME ? photosOf(handle) : photosOf(handle).slice(0, 6); // the other homes: the first six photos already crawled
  const row = homeRow(handle);
  const areaPage = dubaiAreas().find((a) => a.name === st.area);
  // more-palm: 6 priced homes of the same area, this home left out (most reviewed first); the count is every home of the area.
  const palmAll = dubaiHandles().filter((h) => st.area && getProduct(h).stay.area === st.area);
  const palm = palmAll.filter((h) => h !== handle && priceOf(h).kind === 'nights')
    .sort((a, b) => (getProduct(b).review_count || 0) - (getProduct(a).review_count || 0)).slice(0, 6).map(homeRow);
  // more-dubai: 6 priced homes of 1 bedroom or more from other areas, one per area first, none repeating more-palm.
  const pool = dubaiHandles().filter((h) => { const q = getProduct(h); return h !== handle && q.stay.area !== st.area && priceOf(h).kind === 'nights' && (q.stay.bedrooms || 0) >= 1; });
  const seen = new Set(), pick = [];
  for (const h of pool) { const a = getProduct(h).stay.area; if (!seen.has(a) && pick.length < 6) { seen.add(a); pick.push(h); } }
  for (const h of pool) if (pick.length < 6 && !pick.includes(h)) pick.push(h);
  return {
    pdp: {
      handle, main: handle === MAIN_HOME, layout, sleep: sleepLines(handle), ...ownFacts(handle), areaKnown: !!st.area, areaSlug: areaPage?.slug || '',
      title: p.title, area: st.area || st.city, city: st.city, place: st.area && st.area !== st.city ? `${st.area}, ${st.city}` : st.city,
      bedText: bedroomText(handle) || (st.bedrooms === 0 ? 'Studio' : `${st.bedrooms} bedroom apartment`), bedrooms: st.bedrooms, bathrooms: st.bathrooms, sleeps: st.sleeps, pets: !!st.pets_allowed,
      rating: ownRating(handle).r, reviews: ownRating(handle).n, fav: !!row.f, price, dates: stayDates(price), photos,
      reviewData: parseReviews(readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8')), // this home's own reviews, word for word (sections/stay-reviews)
      amenities: st.amenities, description: description(handle), map: mapTiles(st.geo),
      palm, palmCount: palmAll.length, palmSlug: areaPage?.slug || '',
      dubai: pick.map(homeRow), pricedCount: dubaiHandles().filter(hasPrice).length,
      liveUrl: p.source_url,
    },
  };
}

/** Collection (Dubai): the first 24 priced homes (grid-a 8 + grid-b 16) and everything else the sections print at build.
 *  Nothing here reaches the browser: the rest of the homes come from dubai-index.json on the first filter or "show more". */
function collection() {
  const rows = dubaiHandles().map(collectionRow);
  const priced = rows.filter((r) => r.k !== 'request');
  const ask = rows.filter((r) => r.k === 'request');
  const asc = (a) => a.sort((x, y) => (y.n || 0) - (x.n || 0));
  const best = asc([...ask]);
  const first = best.find((r) => r.h.endsWith('-46d40')); // the plan puts Downtown 46d40 first, then by review count
  const askFour = [first, ...best.filter((r) => r !== first)].filter(Boolean).slice(0, 4);
  return {
    col: {
      total: rows.length, pricedCount: priced.length, askCount: ask.length,
      first24: priced.slice(0, 24), askFour,
      areas: dubaiAreas(), facets: dubaiFacets(),
      riyadh: riyadhHandles().map(homeRow),
      munich: products.filter((p) => p.stay?.city === 'Munich').length,
    },
  };
}

/** Home: the rows every section prints, picked at build from products.json and stay-prices.json (nothing reaches the browser but markup).
 *  Rails never hold the two homes whose page prints only a nightly price (8f022, f937f), never repeat a favourite, and never repeat each other. */
// Held off every home rail until bnbme answers (fact-check: its 3-night price, AED 13,545 from 30 Dec, is far above the others; open question "why a home's 3-night price is above three nights at its nightly rate").
const HELD = ['2-bedroom-apartment-downtown-dubai-9e899'];
const NIGHTLY_ONLY = ['1-bedroom-apartment-dubai-marina-8f022', '3-bedroom-apartment-downtown-dubai-f937f'];
const FAVOURITES = ['1-bedroom-apartment-palm-jumeirah-dubai-c6fbb', '2-bedroom-apartment-business-bay-dubai-6b774', '2-bedroom-apartment-dubai-maritime-city-120d9',
  '2-bedroom-apartment-palm-jumeirah-dubai-54403', '2-bedroom-apartment-marina-dubai-236a1', '1-bedroom-apartment-al-barsha-south-dubai-d9ca3'];
const DOOR_PHOTOS = { Downtown: '3-bedroom-apartment-downtown-dubai-d95c1-2', 'Palm Jumeirah': '1-bedroom-apartment-palm-jumeirah-dubai-09e63-1',
  'Dubai Marina': '2-bedroom-apartment-marina-dubai-6b2c8-5', 'Business Bay': '2-bedroom-apartment-business-bay-dubai-0ea91-1', 'Jumeirah Village Circle': 'studio-jumeirah-village-circle-dubai-79890-2' };
const HERO = { // hero views by area (DESIGN-DIRECTION §4.1 "Area picks"); every other area keeps the default
  default: { area: '', handle: '4-bedroom-apartment-downtown-dubai-b999b', file: '4-bedroom-apartment-downtown-dubai-b999b-1', word: 'DUBAI', ink: 'navy', lead: 'View from ' },
  'palm-jumeirah': { handle: '1-bedroom-apartment-palm-jumeirah-dubai-c6fbb', file: '1-bedroom-apartment-palm-jumeirah-dubai-c6fbb-1', word: 'PALM JUMEIRAH', ink: 'linen', lead: '' },
  'dubai-marina': { handle: '2-bedroom-apartment-marina-dubai-6b2c8', file: '2-bedroom-apartment-marina-dubai-6b2c8-5', word: 'DUBAI MARINA', ink: 'navy', lead: '' },
  'business-bay': { handle: '2-bedroom-apartment-business-bay-dubai-0ea91', file: '2-bedroom-apartment-business-bay-dubai-0ea91-1', word: 'BUSINESS BAY', ink: 'navy', lead: '' },
};

function home() {
  const all = dubaiHandles();
  const P = (h) => getProduct(h);
  const used = new Set([...FAVOURITES, ...NIGHTLY_ONLY, ...HELD]);
  const pool = all.filter((h) => priceOf(h).kind === 'nights' && !NIGHTLY_ONLY.includes(h) && !HELD.includes(h));
  const byReviews = (a, b) => (P(b).review_count || 0) - (P(a).review_count || 0) || all.indexOf(a) - all.indexOf(b);
  const take = (list, n) => { const out = list.slice(0, n); out.forEach((h) => used.add(h)); return out.map(homeRow); };
  const inArea = (names) => pool.filter((h) => names.includes(P(h).stay.area) && !used.has(h)).sort(byReviews);
  const areaN = (name) => all.filter((h) => P(h).stay.area === name).length;
  const palm = take(inArea(['Palm Jumeirah']), 6);
  const downtown = take(inArea(['Downtown']), 6);
  const mb = [...inArea(['Dubai Marina']).slice(0, 3), ...inArea(['Business Bay']).slice(0, 3)].sort(byReviews);
  const marinaBay = take(mb, 6);
  const big = pool.filter((h) => (P(h).stay.sleeps || 0) >= 6).sort((a, b) => (P(b).stay.sleeps || 0) - (P(a).stay.sleeps || 0) || byReviews(a, b));
  const fresh = big.filter((h) => !used.has(h));
  const groups = take(fresh.length >= 6 ? fresh : [...fresh, ...big.filter((h) => used.has(h) && !fresh.includes(h) && !FAVOURITES.includes(h))], 6);
  const bigAll = all.filter((h) => (P(h).stay.sleeps || 0) >= 6).map((h) => P(h).stay);
  const rows = all.map(collectionRow);
  const own = (r) => ({ ...r, p: priceOf(r.h).label }); // each page's own line from stay-prices.json ("Ask us for dates"; "Price on request" stays on the Munich homes)
  const askRows = rows.filter((r) => r.k === 'request').map(own).sort((a, b) => (b.n || 0) - (a.n || 0));
  const lead = askRows.find((r) => r.h.endsWith('-46d40'));
  const areas = dubaiAreas();
  const count = (fn) => all.filter((h) => fn(P(h).stay)).length;
  const view = (k) => {
    const v = HERO[k], p = P(v.handle), pr = priceOf(v.handle), t0 = p.title.split(' | ')[0];
    return { k, handle: v.handle, file: v.file, word: v.word, ink: v.ink, title: p.title, head: `${v.lead}${t0}`, cap: `${v.lead}${t0} · ${pr.label}`, price: pr.label };
  };
  return {
    home: {
      total: all.length, pricedCount: all.filter(hasPrice).length, areas,
      views: Object.keys(HERO).map(view),
      favs: FAVOURITES.map(homeRow),
      palm: { rows: palm, count: areaN('Palm Jumeirah') },
      downtown: { rows: downtown, count: areaN('Downtown') },
      marinaBay: { rows: marinaBay, marina: areaN('Dubai Marina'), bay: areaN('Business Bay') },
      groups: { rows: groups, photo: { file: `${groups[0].h}-1`, alt: groups[0].t }, minSleeps: Math.min(...bigAll.map((s) => s.sleeps)), maxSleeps: Math.max(...bigAll.map((s) => s.sleeps)), maxBedrooms: Math.max(...bigAll.map((s) => s.bedrooms || 0)), n: bigAll.length },
      doors: areas.slice(0, 5).map((a) => ({ ...a, photo: DOOR_PHOTOS[a.name] })),
      groupDoors: [
        { label: 'Sleeps 4 or more', n: count((s) => (s.sleeps || 0) >= 4), q: 'guests=4' },
        { label: 'Sleeps 6 or more', n: count((s) => (s.sleeps || 0) >= 6), q: 'guests=6' },
        { label: '3 bedrooms or more', n: count((s) => (s.bedrooms || 0) >= 3), q: 'bedrooms=3,4' },
        { label: 'Pets allowed', n: count((s) => !!s.pets_allowed), q: 'feature=pets' },
      ],
      askCount: askRows.length, askFour: [lead, ...askRows.filter((r) => r !== lead)].filter(Boolean).slice(0, 4),
      riyadh: ['1-bedroom-apartment-al-olaya-riyadh-b2578', '3-bedroom-apartment-riyadh-0dde8', '2-bedroom-apartment-al-olaya-riyadh-10aa3'].map((h) => { return own(collectionRow(h)); }),
      riyadhCount: products.filter((p) => p.stay?.city === 'Riyadh').length,
    },
  };
}

const byPage = { product, collection, home };
/** @param {string} [handle] the home of a product page (the extra home pages in lib/built-homes.json); the default is client.json's product page */
export const pageData = (page, handle) => (byPage[page] ? byPage[page](handle) : {});
