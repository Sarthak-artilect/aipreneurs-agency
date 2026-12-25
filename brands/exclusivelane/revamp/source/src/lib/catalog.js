// Data layer, part 2: the catalogue, RENDER-TIME ONLY. Every fact comes from clients/<slug>/source via @source.
// Called from section render() (which runs at build, in Node, with the full source files) and from src/prerender.js
// (the search index). Browser code must never call these: the browser build gets slim or empty copies of the source
// JSON (scripts/trim-source-plugin.mjs) and the data-budget gate fails the build if catalogue data reaches a page.
// Keep this module free of top-level work (everything is computed on first call), so the browser build drops it.
// Shopify port: collection / product objects in Liquid; in-stock counts via collection.products | where: "available".
import products from '@source/products.json';
import collections from '@source/collections.json';
import navigation from '@source/navigation.json';
import manifest from '@source/assets/manifest.json';
import lqipMap from './lqip.json';
import groundMap from './grounds.json';
import { REVIEWS, SPEC, CARD_IMAGE, GREY_GROUND, KARIGARS, MAKER_COLLECTIONS, ART_FORMS, ART_IN_TITLE, ART_NAMED, MATERIAL_WORDS, SECONDARY_PARTS, DECOR_PARTS, TAG, MATERIALS, MATERIAL_LABEL, MENU, COMPARTMENTS, CHOOSER } from './curation.js';
import { escapeHtml, img, collectionPath, productPath } from './data.js';

export { products, collections, navigation };

/* ---------- Lookups (memoised on first use) ---------- */
let _p, _c, _imgs;
const pmap = () => (_p ??= new Map(products.map((p) => [p.handle, p])));
const cmap = () => (_c ??= new Map(collections.map((c) => [c.handle, c])));
export const getProduct = (handle) => pmap().get(handle) || null;
export const getCollection = (handle) => cmap().get(handle) || null;
export const inStock = (p) => !!p?.available;
/** Products of a collection in the collection's own order. In-stock only unless { all: true } (DESIGN §5 data rules). */
export function productsIn(handle, { all = false } = {}) {
  const c = getCollection(handle);
  const list = c ? c.product_handles.map(getProduct).filter(Boolean) : [];
  return all ? list : list.filter(inStock);
}
/** In-stock product count of a collection: the one count rule everywhere (cards, menu, chips, Pick a lane). */
export const inStockCount = (handle) => productsIn(handle).length;
/** The store's own collection title ("Choose लोकल", "Spice Boxes"). */
export const collectionTitle = (handle) => getCollection(handle)?.title || '';
/** A material collection's label where it is listed as a material: the store menu's own label when the title does not
 *  name the material (all-terracotta "Choose लोकल" → "Terracotta", navigation.json), else the title ("Made in Wood"). */
export const materialLabel = (handle) => MATERIAL_LABEL[handle] || collectionTitle(handle);

/* ---------- Images (local web copies, from the asset manifest) ---------- */
function imageMap() {
  if (_imgs) return _imgs;
  _imgs = new Map();
  for (const m of manifest.products || []) {
    if (!m.web) continue;
    const list = _imgs.get(m.product) || [];
    list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height, cdn: m.src });
    _imgs.set(m.product, list);
  }
  for (const list of _imgs.values()) list.sort((a, b) => a.index - b.index);
  return _imgs;
}
const baseOf = (file) => String(file).replace(/\.(webp|avif)$/, '').replace(/-(160|360|480|720|960)$/, '');
/** Inline blurred placeholder (scripts/img-lib.mjs) as a style fragment: ` style="--lqip:url(…)"`, or ''. */
export const lqipStyle = (file) => (lqipMap[baseOf(file)] ? ` style="--lqip:url(${lqipMap[baseOf(file)]})"` : '');
/** True when the photo's border is near white (or a curated light-grey cut-out, lib/curation.js GREY_GROUND): cards
 *  multiply it onto the jute well so the box disappears. */
export const isWhiteGround = (file) => groundMap[baseOf(file)] === 'white' || GREY_GROUND.includes(baseOf(file));

/** [{ file, width, height, index, alt }] for a product, gallery order. */
export function productImages(p) {
  const list = imageMap().get(p.handle) || [];
  return list.map((m, i) => ({ ...m, alt: altFor(p, i, list.length) }));
}
/** Alt text from the product name (DESIGN rule: name + attributes the description states; the spec line adds those). */
export function altFor(p, i = 0, total = 1) {
  return total > 1 && i > 0 ? `${shortName(p)}, view ${i + 1} of ${total}` : shortName(p);
}
/** A product photo by manifest index (1-based, the -N of the file name). */
export const imageAt = (p, index) => productImages(p).find((m) => m.index === index) || null;
/** The two card photos [main, hover] (lib/curation.js CARD_IMAGE, else the first two; `pick` overrides both indices,
 *  so a rail can show another photo of a product that already appears above it). */
export function cardImages(p, pick = null) {
  const all = productImages(p);
  const [a, b] = pick || CARD_IMAGE[p.handle] || [1, 2];
  const main = all.find((m) => m.index === a) || all[0] || null;
  const alt = all.find((m) => m.index === b && m !== main) || null;
  return [main, alt];
}
/** Absolute URL for share cards (og:image): the preview's own origin when PREVIEW_ORIGIN is set, else the store CDN copy. */
// eslint-disable-next-line no-undef
const PREVIEW_ORIGIN = typeof __PREVIEW_ORIGIN__ !== 'undefined' ? __PREVIEW_ORIGIN__ : '';
export function absoluteImage(file) {
  if (PREVIEW_ORIGIN) return `${PREVIEW_ORIGIN.replace(/\/$/, '')}/img/${file}`;
  const m = (manifest.products || []).find((x) => x.web && x.web.endsWith(`/${file}`));
  return m?.src ? m.src.replace(/^\/\//, 'https://') : null;
}

/* ---------- Card words ---------- */
/** Title up to the first "(" without the leading brand name: "'Masala Blends' Handcrafted Spice Box With Spoon In Sheesham Wood". */
export const shortName = (p) => p.title.replace(/^ExclusiveLane\s+/i, '').replace(/\s*\(.*$/, '').trim();
/** The description's MATERIAL value (raw words), or ''. */
export function materialLine(p) {
  const d = (p.description_text || '').replace(/\s+/g, ' ');
  // Stop at the next spec label only ("CONTAINER: Acacia Wood, LID: Brass" stays whole).
  const m = d.match(/MATERIAL\s*:\s*(.+?)(?=\s*(?:DIMENSIONS|COLOU?R|PRODUCT WEIGHT|WEIGHT|CAPACITY|VOLUME|PACKAGE|NOTE|DESCRIPTION|ART TYPE|FINISH|SKU)\b|$)/);
  return m ? m[1].trim() : '';
}
const SPECIES = 'sheesham|mango|teak|acacia|beech';
/** The parts of the MATERIAL line: "TEA GLASSES: Glass, HOLDER: Iron & Mango Wood" →
 *  [{ label: "TEA GLASSES", value: "Glass" }, { label: "HOLDER", value: "Iron & Mango Wood" }]. A label names a part,
 *  never a material, so it is never matched. */
export function materialParts(p) {
  const line = materialLine(p)
    // a list of woods stays one value: "Mango, Teak & Sheesham Wood" (not "Mango" + "Teak & Sheesham Wood")
    .replace(new RegExp(`\\b(${SPECIES})\\s*,\\s*(?=(?:${SPECIES})\\b)`, 'gi'), '$1 & ');
  if (!line) return [];
  // parts end at "," or ";" ("BASE : Mango Wood ; SHADE : Cotton"), or at a new UPPER-CASE label with no comma before
  // it ("BASE: Mango Wood SHADE: Iron Mesh")
  const pieces = line.split(/\s*[,;]\s*/).flatMap((s) => s.split(/\s+(?=[A-Z]{2,}(?:\s+[A-Z]{2,})*\s*:)/));
  // a piece with no ":" was the first word of a two-word label ("NAPKIN" + "HOLDER: Sheesham Wood"): join it back
  const joined = [];
  for (let i = 0; i < pieces.length; i++) {
    if (!pieces[i].includes(':') && pieces[i + 1]?.includes(':') && /^[A-Z][A-Z ]*$/.test(pieces[i])) { pieces[i + 1] = `${pieces[i]} ${pieces[i + 1]}`; continue; }
    joined.push(pieces[i]);
  }
  return joined.map((s) => {
    const i = s.lastIndexOf(':');
    return { label: i >= 0 ? s.slice(0, i).trim() : '', value: s.slice(i + 1).trim() };
  }).filter((x) => x.value);
}
/** The VALUES of the MATERIAL line, one per part, without their part labels: "TEA GLASSES: Ceramic, HOLDER: Iron" →
 *  ["Ceramic", "Iron"]. */
export const materialValues = (p) => materialParts(p).map((x) => x.value);
/** The first known material word in a text (word boundaries; ties go to the earlier, more specific entry), or null.
 *  Two woods joined by "&" or "and" before "Wood" read as both ("Sheesham & Teak Wood" → "Sheesham & Teak wood"). */
const TWO_WOODS = new RegExp(`\\b((?:${SPECIES})(?:\\s*(?:&|and|,)\\s*(?:${SPECIES}))+)\\s+wood`, 'i');
const cap = (w) => w[0].toUpperCase() + w.slice(1).toLowerCase();
function firstMaterial(text) {
  let best = null;
  const two = text.match(TWO_WOODS);
  const woods = two ? [...new Set(two[1].split(/\s*(?:&|and|,)\s*/i).map(cap))] : [];
  if (woods.length > 1) {
    const title = new RegExp(`\\b(?:${woods.join('|')})\\b|\\bwood(?:en)?\\b`, 'i');
    const word = `${woods.slice(0, -1).join(', ')} & ${woods[woods.length - 1]} wood`; // "Mango, Teak & Sheesham wood"
    best = { i: two.index, word, re: TWO_WOODS, title, woods };
  }
  for (const [re, word, title] of MATERIAL_WORDS) {
    const i = text.search(re);
    if (i >= 0 && (!best || i < best.i)) best = { i, word, re, title: title || re };
  }
  return best;
}
/** A part is secondary when every piece of its label holds, carries or closes the product ("HOLDER", "LID & SPOON");
 *  "SPICE BOX & LID" is not. */
const isSecondary = (label) => !!label && label.split(/\s*(?:&|\/|\band\b)\s*/i).every((w) => SECONDARY_PARTS.test(w.trim()));
/** Where a title names a material (its title form: "Glasses" is Glass, "Wooden" names every wood), or Infinity. */
const titleAt = (title, m) => { const i = title.search(m.title); return i < 0 ? Infinity : i; };
/** The material word for tags and spec lines ("Sheesham", "Brass", "Mango wood", "Engineered wood"), or ''.
 *  From the MATERIAL line's values only, whole words only (a product with no MATERIAL line reads its title's own
 *  "In <material>" clause, then the title, never the quoted name: "'Brass, Wood & Colours' … Key Holder In Sheesham &
 *  Teak Wood" → "Sheesham & Teak wood"). Rules, in order:
 *    1. decoration parts (DHOKRA FIGURINE, MOTIF …) never name it ("HOLDER: Sheesham Wood, DHOKRA FIGURINE: Brass" →
 *       Sheesham; a painting whose only known material is its figurines → '');
 *    2. the material the title's own noun names (before " with " / " in ", without its quoted name), then the one its
 *       "In <material>" clause names ("Table Lamp In Mango Wood" → Mango wood);
 *    2b. else a labelled first part that names no known material (WAX, BORDER, Rakhi) gives '': the jar, frame or pouch
 *       around it never names the product ("WAX: Soy Blend…, JAR: Glass" → no material);
 *    3. else the main parts' materials: holders, trays, lids, stands, bases, frames … are skipped when another part
 *       names a material ("CONTAINER: Mango Wood, LID: Brass" → Mango wood);
 *    4. several left: the one the whole title names first; woods tied there read as both ("Pepper: Sheesham Wood,
 *       Salt: Mango Wood" → "Sheesham & Mango wood"). */
const stripQuoted = (title) => title.replace(/^[\'\u2018]?[^\'\u2019]{1,40}[\'\u2019]\s+/, '');
const inClause = (title) => (stripQuoted(title).match(/\s+in\s+(.+?)(?:\s*\(|$)/i) || [])[1] || '';
const WOOD_WORD = /^(?:Sheesham|Mango wood|Teak|Acacia|Beech)$/;
export function materialWord(p) {
  const parts = materialParts(p);
  if (!parts.length) return (firstMaterial(inClause(p.title)) || firstMaterial(stripQuoted(p.title)))?.word || '';
  const all = [];
  for (const part of parts) {
    const m = firstMaterial(part.value);
    if (m && !all.some((f) => f.word === m.word)) all.push({ ...m, secondary: isSecondary(part.label), decor: DECOR_PARTS.test(part.label) });
  }
  const found = all.filter((m) => !m.decor);
  if (!found.length) return '';
  const head = stripQuoted(p.title).split(/\s+(?:with|in)\s+/i)[0];
  const named = found.map((m) => ({ m, i: titleAt(head, m) })).filter((x) => x.i < Infinity).sort((a, b) => a.i - b.i);
  if (named.length && (named.length === 1 || named[0].i < named[1].i)) return named[0].m.word;
  const clause = inClause(p.title);
  const inHits = clause ? found.map((m) => ({ m, i: clause.search(m.re) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i) : [];
  const inMain = inHits.filter((x) => !x.m.secondary); // "Spice Box … In Brass & Acacia Wood", LID & SPOON: Brass → the acacia box
  if (inHits.length) return (inMain[0] || inHits[0]).m.word;
  if (parts[0].label && !isSecondary(parts[0].label) && !DECOR_PARTS.test(parts[0].label) && !firstMaterial(parts[0].value)) return '';
  if (found.length === 1) return found[0].word;
  const main = found.filter((m) => !m.secondary);
  const pool = main.length ? main : found;
  const ranked = pool.map((m) => ({ m, i: titleAt(p.title, m) })).sort((a, b) => a.i - b.i);
  const tied = ranked.filter((x) => x.i === ranked[0].i).map((x) => x.m);
  if (tied.length > 1 && tied.every((m) => WOOD_WORD.test(m.word))) return `${tied.map((m) => m.word.replace(/ wood$/, '')).join(' & ')} wood`;
  return ranked[0].m.word;
}
/** Units in spec lines read in lower case ("90 ML" → "90 ml"), as the type rules write them. */
const lowerUnits = (s) => s.replace(/(\d)\s*(ML|Ml|GM|Gm|CM|Cm|MM|KG|Kg)\b/g, (m, d, u) => `${d} ${u.toLowerCase()}`);
/** Card variant line: curated spec, else material + the title's own parenthetical, verbatim ("Ceramic · Set of 2 · 280 ml"). */
export function specLine(p) {
  if (SPEC[p.handle]) return lowerUnits(SPEC[p.handle]);
  const inside = (p.title.match(/\(([^)]*)\)/) || [])[1] || '';
  const parts = inside.split(/\s*,\s*/).filter(Boolean);
  const mat = materialWord(p);
  if (mat && !parts.some((x) => x.toLowerCase().includes(mat.toLowerCase().split(' ')[0]))) parts.unshift(mat);
  return lowerUnits(parts.slice(0, 3).join(' · '));
}
/** Stall tag: "Azaad Ji · Sheesham" (karigar collection), else "Hand-Etched · Brass" (art type), else the material.
 *  A product listed in two makers' collections (e.g. Suman Ji and Handmade by Geeta) names neither until the client
 *  answers question 16: it falls through to art type · material (source/missing.md, conflict table). */
export function stallTag(p) {
  if (TAG[p.handle]) return TAG[p.handle];
  const mat = materialWord(p);
  const makers = MAKER_COLLECTIONS.filter((h) => p.collections?.includes(h));
  const kar = makers.length === 1 ? KARIGARS.find((h) => h === makers[0]) : null;
  if (kar) return [collectionTitle(kar), mat].filter(Boolean).join(' · ');
  const art = ownArt(p);
  if (art) return [art, mat].filter(Boolean).join(' · ');
  return mat;
}
/** The description's ART TYPE value ("Wooden Hand Carving Depicting a Peacock"), or ''. */
export function artTypeLine(p) {
  const d = (p.description_text || '').replace(/\s+/g, ' ');
  const m = d.match(/ART TYPE\s*:\s*(.+?)(?=\s*(?:MATERIAL|DIMENSIONS|COLOU?R|PRODUCT WEIGHT|WEIGHT|CAPACITY|PACKAGE|NOTE|DESCRIPTION|FINISH|SKU)\b|$)/);
  return m ? m[1].trim() : '';
}
/** The art on the tag: the product's art-form collection ("Pyrography Art" → "Pyrography"), unless the product's own
 *  title and ART TYPE never name that art and do name another, which then wins ('The Napkin Jaali' Hand Carved Napkin
 *  Holder, filed only in pyrography-art, ART TYPE "Wooden Hand Carving…" → "Hand-Carved"); else an art named in the title. */
function ownArt(p) {
  const coll = ART_FORMS.find(([h]) => p.collections?.includes(h));
  const fromTitle = ART_IN_TITLE.find(([re]) => re.test(p.title))?.[1];
  if (!coll) return fromTitle;
  const own = `${p.title} ${p.description_text || ''}`; // title, ART TYPE and description: any of them can confirm the collection's art
  if (ART_NAMED[coll[0]]?.test(own)) return coll[1].replace(/ Art$/, '');
  const artType = artTypeLine(p);
  return fromTitle || ART_IN_TITLE.find(([re]) => re.test(artType))?.[1] || coll[1].replace(/ Art$/, '');
}
/* ---------- Filter facets (collection "Which box is mine?", DESIGN-DIRECTION §5 Coll #4). Same matchers as the tags ----------
   materialsOf: every material the MATERIAL line names for the piece itself, its containers or its lid (the direction's
   rule: "a box counts under every material its MATERIAL line names"), with three guards from the fact passes: a part
   that is only a spoon or a handle never makes the box a "Sheesham box" ('Twin Tones': SPOON: Sheesham Wood → Beech
   only); decoration parts never count; a value counts up to its " with " ("LID: Acrylic Sheet with Brass Handle" → no
   brass). Two woods in one value count as both ("Mango & Sheesham Wood"). Returns lower-case keys: sheesham, mango,
   teak, acacia, beech, brass, steel, … (the first word of materialWord's word). */
const ONLY_SPOON = /^(?:spoons?|handles?)(?:\s*(?:&|and)\s*(?:spoons?|handles?))*$/i;
const keyOf = (word) => word.toLowerCase().split(/[\s&,]+/)[0];
export function materialsOf(p) {
  // materialParts splits a label like "LID & SPOON" at the "&" ("LID &" + "SPOON: Brass"): join it back here, so the
  // lid counts ('Mughal Hand-Etched': LID & SPOON: Brass; 'Burnt Leaf': CONTAINERS & SPOON: Sheesham Wood).
  const parts = [];
  for (const x of materialParts(p)) {
    const prev = parts[parts.length - 1];
    if (prev && !prev.label && /^[A-Z][A-Z ]*&$/.test(prev.value) && x.label) { prev.label = `${prev.value} ${x.label}`; prev.value = x.value; }
    else parts.push({ ...x });
  }
  const list = parts.length ? parts : [{ label: '', value: inClause(p.title) || stripQuoted(p.title) }];
  const keys = new Set();
  for (const part of list) {
    if (part.label && (ONLY_SPOON.test(part.label.trim()) || DECOR_PARTS.test(part.label))) continue;
    const m = firstMaterial(part.value.split(/\s+with\s+/i)[0]);
    if (!m) continue;
    if (m.woods?.length > 1) m.woods.forEach((w) => keys.add(keyOf(w))); else keys.add(keyOf(m.word));
  }
  return [...keys];
}
/** Every art type the product's own words or its art-form collection name ("Hand-Etched", "Pyrography"): the tag's art
 *  (ownArt), plus each art the title or the ART TYPE line names ('Burnt Leaf': "Hand-Etched & Pyrographed"). */
export function artsOf(p) {
  const out = new Set();
  const own = ownArt(p);
  if (own) out.add(own);
  const words = `${p.title} ${artTypeLine(p)}`;
  for (const [re, label] of ART_IN_TITLE) if (re.test(words)) out.add(label);
  return [...out];
}

/** The chooser's facet values for a box (collection "Which box is mine?"): spices from COMPARTMENTS (none for the two
 *  EL-005-199 listings, client Q17), material keys (materialsOf), budget band (CHOOSER.budget), art slugs (artsOf).
 *  The coll-grid cells carry these as data attributes; box-chooser counts its chips from the same function. */
export const artSlug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
export function chooserFacets(p) {
  return {
    spices: COMPARTMENTS[p.handle] ? [String(COMPARTMENTS[p.handle])] : [],
    material: materialsOf(p),
    budget: CHOOSER.budget.filter(([, lo, hi]) => p.price_min >= lo && p.price_min <= hi).map(([k]) => k),
    art: artsOf(p).map(artSlug),
  };
}

/** Verbatim review count shown on the live site, or 0 (no count is ever made up). */
export const reviewsOf = (p) => REVIEWS[p.handle]?.[0] || 0;

/**
 * Card data for the stall card (lib/components/stall-card.js): the one shape every grid, rail, search row and
 * recently-viewed row uses. The search index (searchIndex) is this shape, compacted.
 */
export function cardItem(p, { pick = null } = {}) {
  if (!p) return null;
  const [a, b] = cardImages(p, pick);
  const pic = (m) => (m ? { file: m.file, w: m.width, h: m.height, white: isWhiteGround(m.file) } : null);
  return {
    handle: p.handle, title: p.title, name: shortName(p), spec: specLine(p), tag: stallTag(p),
    price: p.price_min, reviews: reviewsOf(p), available: inStock(p), category: p.category || '',
    img: pic(a), img2: pic(b), lqip: a ? lqipStyle(a.file) : '',
  };
}

/* ---------- Search index (src/prerender.js files() emits search-index.json + search-sold.json; fetched on first search) ----
   search-index.json: in-stock products in the store's best-selling order (collections.json `best-selling-collection`,
     which lists every product; store order after it), one array per row (≤ 40 KB gz, DESIGN-DIRECTION §4.12). The
     overlay breaks ties by row order, so equal matches come best-selling first (fix round 3: "spice box" puts EL-005-058,
     the store's first best seller, first instead of 15th).
     [handle, name, spec, tag, price, reviews, thumb, white, words]  thumb: "-1-w1200" = handle + suffix (+ "-160.webp"),
     or "=<base>" when the photo's name does not start with the handle; words: the category when the name lacks it.
   search-sold.json: sold-out products as [handle, name], fetched after the first, shown after every in-stock match. */
export function searchIndex() {
  const best = new Map((collections.find((c) => c.handle === CHOOSER.bestCollection)?.product_handles || []).map((h, i) => [h, i]));
  const rank = (p) => best.get(p.handle) ?? Infinity;
  const live = products.filter(inStock).map((p, i) => [p, i]).sort((a, b) => (rank(a[0]) - rank(b[0])) || (a[1] - b[1])).map(([p]) => p);
  return live.map((p) => {
    const c = cardItem(p);
    const base = c.img ? baseOf(c.img.file) : '';
    const thumb = !base ? '' : base.startsWith(p.handle) ? base.slice(p.handle.length) : `=${base}`;
    const words = p.category && !`${c.name} ${c.spec}`.toLowerCase().includes(p.category.toLowerCase().replace(/s$/, '')) ? p.category : '';
    return [c.handle, c.name, c.spec, c.tag, c.price, c.reviews || 0, thumb, c.img?.white ? 1 : 0, words];
  });
}
/** The thumbs the search overlay shows (for the build's image list). */
export const searchThumbs = () => products.filter(inStock).map((p) => cardImages(p)[0]).filter(Boolean).map((m) => `${baseOf(m.file)}-160.webp`);
export const searchSold = () => products.filter((p) => !inStock(p)).map((p) => [p.handle, shortName(p)]);

/* ---------- Menu (header mega menu + phone drawer) ---------- */
/** [{ label, href attrs live path, count, groups: [{ label, links: [{ label, live, count }] }] }] with in-stock counts. */
export function menu() {
  // The first label the menu gives a collection wins: each column's trailing "View all" link points at the same
  // collection as an earlier, named entry ("Decorative Vases"), and must not overwrite that name.
  const navLabel = new Map();
  for (const x of navigation.header || []) {
    const h = String(x.href).split('/collections/')[1];
    if (h && !/^view all$/i.test(String(x.label).trim()) && !navLabel.has(h)) navLabel.set(h, x.label);
  }
  const link = (h, label) => ({ label: label || navLabel.get(h) || collectionTitle(h), live: collectionPath(h), count: inStockCount(h) });
  return MENU.map((m) => {
    const top = { label: m.label, live: collectionPath(m.handle), count: m.list ? 0 : inStockCount(m.handle), groups: [] };
    if (m.groups) top.groups = m.groups.map(([label, hs]) => ({ label, links: hs.map((h) => link(h)).filter((l) => l.count > 0) }));
    if (m.pages) top.groups = [{ label: 'Gifts by occasion', links: m.pages.map(([label, live]) => ({ label, live, count: 0 })) }];
    if (m.list === 'karigars') top.groups = [{ label: 'Shop by karigar', links: KARIGARS.map((h) => link(h, collectionTitle(h))) }];
    if (m.list === 'art-forms') {
      top.groups = [
        { label: 'Indian art forms', links: ART_FORMS.map(([h, label]) => link(h, label)) },
        { label: 'Materials', links: MATERIALS.map((h) => link(h, materialLabel(h))) },
      ];
    }
    return top;
  });
}
/** A product's live path (route() / linkAttrs() decide whether it is a built page). */
export const productLive = (p) => productPath(typeof p === 'string' ? p : p.handle);
/** Escaped <img> for a brand file in public/img (logo, favicon) or a karigar photo. */
export const brandImg = (file, { w, h, alt = '', cls = '', eager = false } = {}) =>
  `<img src="${img(file)}" width="${w}" height="${h}" alt="${escapeHtml(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? '' : 'loading="lazy" '}decoding="async">`;
