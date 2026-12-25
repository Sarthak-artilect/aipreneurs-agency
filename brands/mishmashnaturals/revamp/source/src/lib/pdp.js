// The product page model (DESIGN-DIRECTION §5 "Product", §7 "No dead ends"): ONE function, pdp(handle), gives every
// section of the one product template what it shows for that product, from that product's own source only:
//   - products.json (title, prices, availability, description_html → lib/product-content.js parseDescription);
//   - content/products__<handle>.md where it exists (19 of 31; parsePage: tiles or bullets, the review under the button,
//     the FAQ, the age chip);
//   - the card rating, verbatim (data.js RATINGS, from the collection content files); never a store-wide figure;
//   - curation.js (CONTENTS, the pieces and their cut-outs; NR_PIECES for Natural Radiance's own words);
//   - gallery.js (the frames checked by eye, and the ones held back).
// Build-time only: imported by the sections' render() (prerendered; the browser bundle strips render(), so the raw
// .md files and the full products.json never reach the browser). Memoised per handle.
// Shopify port: the product object + metafields (contents, pieces, gallery order) + the reviews app.
import { info, getProduct, img, srcset, cardBase, CARD_FRAMES, NR, POUCH, POUCH_SET, NAMED, categoryOf, curated, ratingOf } from './data.js';
import { CONTENTS, NR_PIECES, NR_INSIDE_LINE, NR_TIP, PIECES, POUCH_PIECE, PIECE_TYPES } from './curation.js';
import { parseDescription, parsePage, isBanned, isPromise } from './product-content.js';
import { GALLERY, KINDS } from './gallery.js';
import manifest from '@source/assets/manifest.json';

const MD = import.meta.glob('../../../source/content/products__*.md', { query: '?raw', import: 'default', eager: true });
const mdOf = (h) => Object.entries(MD).find(([k]) => k.endsWith(`/products__${h}.md`))?.[1] || '';
let dimsMap = null; // built on first use (keeps this module side-effect free, so the browser build drops it)
const dims = () => (dimsMap ??= new Map((manifest.products || []).map((m) => [`${m.product}-${m.index}`, [m.web_width, m.web_height]])));

/** A "with pouch" version of a kit that exists in the curated catalogue (Into the Pouch's switch, §4.7). Natural
 *  Radiance → the Kids Makeup Set with Personalised Pouch (direction §5 Product 4: the same five pieces by name, client
 *  question 10); Sunshine Glow → Sunshine Glow Makeup with Pouch (its own page: "Includes a personalized pouch"). */
const POUCH_TWIN = { [NR]: POUCH_SET, 'sunshine-glow-makeup-combo': 'sunshine-glow-makeup-with-pouch' };
/** Breadcrumb short names (direction §5 Product 1: "Home / Makeup kits / Natural Radiance"). */
const SHORT = { [NR]: 'Natural Radiance' };

const typeOf = (s) => (/gloss/i.test(s) ? 'gloss' : /blush/i.test(s) ? 'blush' : /eye ?shadow/i.test(s) ? 'eyeshadow' : /balm/i.test(s) ? 'balm' : /pouch/i.test(s) ? 'pouch' : '');
const CUT = [[/vanilla/i, 'piece-vanilla-gloss'], [/strawberry/i, 'piece-strawberry-gloss'], [/beetroot/i, 'piece-beetroot-balm'], [/coral/i, 'piece-balm']];
/** The cut-out of a named piece (cutouts/README.md): by its name first, then by its type. A piece with no cut-out of
 *  its own (the Rose Lip Balm) gets none: the card shows its type block instead, never another piece's photo. */
function cutoutOf(name, type) {
  for (const [re, c] of CUT) if (re.test(name)) return c;
  if (type === 'blush') return 'piece-blush';
  if (type === 'eyeshadow') return 'piece-eyeshadow';
  if (type === 'gloss' && /^lip ?gloss$/i.test(name.trim())) return 'piece-strawberry-gloss'; // NR's unnamed "Lipgloss": the staged photo labels it Strawberry (A8, client to confirm)
  return null;
}
const DISTINCT = /vanilla|strawberry|rose|coral|beetroot|golden|gold|rosy/gi;
/** Pick the labelled item for a piece: the only one of its type, or the one that shares a distinctive word. */
function pick(list, name, type) {
  const same = list.filter((x) => typeOf(x.label) === type);
  if (!same.length) {
    // a line printed under another type's label that names this piece (Sunshine Glow with Pouch: "Vanilla Lip Balm:" for
    // its vanilla gloss, fix round 1, F14): the card says "(as listed for “Vanilla Lip Balm”)"
    const words = (name.match(DISTINCT) || []).map((w) => w.toLowerCase()).filter((w) => !/gold|rosy/.test(w));
    return words.length ? list.find((x) => (x.label.match(DISTINCT) || []).some((w) => words.includes(w.toLowerCase()))) || null : null;
  }
  if (same.length <= 1) return same[0] || null;
  const words = (name.match(DISTINCT) || []).map((w) => w.toLowerCase());
  return same.find((x) => (x.label.match(DISTINCT) || []).some((w) => words.includes(w.toLowerCase()))) || null;
}
/** Merge "<p>Name</p><p>text.</p>" pairs into labelled items (the pouch set's accordion prints names on their own line). */
const NAMEISH = /^[A-Z][\w’'&-]*( [A-Z][\w’'&-]*){0,4}$/;
function pairUp(items) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const a = items[i], b = items[i + 1];
    if (!a.label && b && !b.label && NAMEISH.test(a.text) && (/[.,]/.test(b.text))) { out.push({ ...a, label: a.text, text: b.text }); i++; }
    else out.push(a);
  }
  return out;
}

/** A card frame as a gallery tile: a photo crop is shown at its own aspect (gallery/<handle>-c<i>, scripts/gallery.mjs:
 *  the card's crop box without the card's square band); a cut-out composite as the square card file itself. */
function cardTile(handle, i, x) {
  const f0 = CARD_FRAMES[handle][i];
  const f = i === 0 && GALLERY[handle]?.leadCrop ? { ...f0, crop: GALLERY[handle].leadCrop } : f0;
  const alt = f.alt || (i ? `${x.name}, another view` : x.name);
  if (f.n === 'kit') {
    const base = cardBase(handle, i);
    return { src: img(`${base}-720.webp`), srcset: srcset(base, [400, 720]), w: 720, h: 720, zoom: img(`${base}-720.webp`), alt };
  }
  const [sw, sh] = dims().get(`${handle}-${f.n}`) || [1080, 1080];
  const [x0, y0, x1, y1] = f.crop;
  const base = `gallery/${handle}-c${i}`;
  return { src: img(`${base}-600.webp`), srcset: srcset(base, [600, 1000]), w: Math.round((x1 - x0) * sw), h: Math.round((y1 - y0) * sh), zoom: img(`${base}-1000.webp`), alt };
}

/** "2 lip glosses · blush · eyeshadow · lip balm" from a kit's own pieces (curation.js CONTENTS, quoted from its Net
 *  Quantity / Combo Includes), as Natural Radiance's line reads (fix round 1, C3: kits said only "4 pieces"). */
const WORD = { gloss: ['lip gloss', 'lip glosses'], blush: ['blush', 'blushes'], eyeshadow: ['eyeshadow', 'eyeshadows'], balm: ['lip balm', 'lip balms'], pouch: ['name pouch', 'name pouches'] };
function insideLine(pieces) {
  const order = ['gloss', 'blush', 'eyeshadow', 'balm', 'pouch'];
  return order.filter((t) => pieces.includes(t)).map((t) => { const n = pieces.filter((x) => x === t).length; return n > 1 ? `${n} ${WORD[t][1]}` : WORD[t][0]; }).join(' · ');
}

/** The two care sets name their bottles (close-out, 9), from their own pages: 3-in-1 "2-in-1 Body Lotion & Cream – 200ml
 *  Scalp Protection Mild Shampoo – 200ml Oil-Based Shower Gel – 200ml"; Travel Kit "Net Quantity: 1 Kit (3 Products):
 *  Body Wash – 30 ml, Body Lotion – 30 ml, Shampoo – 30 ml". The cards keep their count line ("3 pieces · 200 ml each"). */
const INSIDE_BOTTLES = {
  '3-in-1-cuddle-care-combo': 'body lotion · shampoo · shower gel · 200 ml each',
  'personalized-pouch-copy': 'body wash · body lotion · shampoo · 30 ml each',
};

const cache = new Map();
export function pdp(handle) {
  if (cache.has(handle)) return cache.get(handle);
  const x = info(handle);
  const p = getProduct(handle);
  if (!x || !p) throw new Error(`[pdp] unknown product ${handle}`);
  const c = CONTENTS[handle] || { line: 'makeup', pieces: [], inside: '' };
  const uvOk = /sunscreen/.test(handle);
  const ok = (it) => !isBanned(`${it.label} ${it.text}`, { uvOk });
  const d = parseDescription(p.description_html || '');
  // An ingredient's NAME is a fact; only a claim beside it can be cut. In ingredient lists a cut item keeps its name
  // ("Mint Oil") and loses its text ("Cooling, plumping, and healing properties."), so the list stays complete.
  d.sections.forEach((s) => {
    s.items = pairUp(s.items).map((it) => (ok(it) ? it : s.kind === 'ingredients' && it.label && !isBanned(it.label, { uvOk }) ? { ...it, text: '', cut: true } : null)).filter(Boolean);
  });
  d.intro.items = d.intro.items.filter(ok);
  const md = mdOf(handle);
  const page = md ? parsePage(md) : null;
  const sec = (kind) => d.sections.filter((s) => s.kind === kind);
  const itemsOf = (kind) => sec(kind).flatMap((s) => s.items);

  const isPouch = handle === POUCH;
  const isKit = c.line === 'makeup' && c.pieces.filter((t) => t !== 'pouch').length >= 2;
  const isSingle = c.line === 'makeup' && !isKit && !isPouch;
  const all = JSON.stringify(d);
  // Age (§5 Age rule; missing.md note 4): "Made for Kids 3–12 yrs" only where the product's OWN description says 3–12
  // and never another range (fix round 1, F7: the chip every live page prints is a shared template line, so it is not
  // evidence: the sunscreen's own text says "Age Group: 3 Years & Above", the body care "aged 3–14 years", the singles
  // say nothing). Never on the pouch.
  const age = !isPouch && /3\s?[–-]\s?12/.test(all) && !/3\s?[–-]\s?14|3\s*years?\s*(&|and)\s*above|ages? 3\+/i.test(all);

  /* gallery */
  const g = GALLERY[handle] || { lead: 'card', frames: [] };
  const gallery = [];
  if (g.lead === 'nr') {
    gallery.push({ src: img('gallery/nr-staged-4x3-700.webp'), srcset: `${img('gallery/nr-staged-4x3-700.webp')} 700w, ${img('cutouts/nr-staged-4x3.webp')} 900w`, w: 900, h: 675, zoom: img('cutouts/nr-staged-4x3.webp'),
      // fix round 1 (F5): named in the page's own words (its "Combo Includes"), not the photo's printed labels
      alt: 'Natural Radiance Makeup Combo on pastel blocks: Vanilla Lip Gloss, a second lip gloss (“Lipgloss”), Coral Red Lip Balm, Rosy Cheeks Blush and Golden Glow Eyeshadow' });
  } else gallery.push(cardTile(handle, 0, x));
  if (g.hover && CARD_FRAMES[handle]?.[1]) gallery.push({ ...cardTile(handle, 1, x), ...(g.hoverAlt ? { alt: g.hoverAlt } : {}) });
  for (const [n, alt] of g.frames) {
    const [w, h] = dims().get(`${handle}-${n}`) || [1080, 1080];
    const base = `gallery/${handle}-${n}`;
    gallery.push({ src: img(`${base}-600.webp`), srcset: srcset(base, [600, 1000]), w, h, zoom: img(`${base}-1000.webp`), alt: KINDS[alt] ? KINDS[alt](x.name) : alt });
  }

  /* what's inside: piece cards (§4.5 Turn It Over) */
  let cards = [];
  if (handle === NR) {
    // Natural Radiance's own words (curation.js NR_PIECES, quoted from its page): the two glosses share the page's one
    // "Lip Gloss" ingredient line, so each gloss card says which line it quotes.
    const gloss = NR_PIECES[0];
    cards = [
      { name: 'Vanilla Lip Gloss', note: 'Safe shimmer', cutout: 'piece-vanilla-gloss', type: 'gloss', ingLabel: gloss.label, ingredients: gloss.ingredients, benefit: gloss.benefit, use: [gloss.use], tip: NR_TIP },
      { name: 'Rosy Cheeks Blush', note: 'Natural pink flush', cutout: 'piece-blush', type: 'blush', ingLabel: 'Blush', ingredients: NR_PIECES[1].ingredients, benefit: NR_PIECES[1].benefit, use: [NR_PIECES[1].use], tip: NR_TIP },
      { name: 'Lipgloss', note: 'hydrates + Shine', cutout: 'piece-strawberry-gloss', type: 'gloss', ingLabel: gloss.label, ingredients: gloss.ingredients, benefit: gloss.benefit, use: [gloss.use], tip: NR_TIP },
      { name: 'Coral Red Lip Balm', note: 'Nourishes + tint', cutout: 'piece-balm', type: 'balm', ingLabel: 'Lip Balm', ingredients: NR_PIECES[3].ingredients, benefit: NR_PIECES[3].benefit, use: [NR_PIECES[3].use], tip: NR_TIP },
      { name: 'Golden Glow Eyeshadow', note: 'Safe shimmer', cutout: 'piece-eyeshadow', type: 'eyeshadow', ingLabel: NR_PIECES[2].label, ingredients: NR_PIECES[2].ingredients, benefit: NR_PIECES[2].benefit, use: [NR_PIECES[2].use], tip: NR_TIP },
    ];
  } else if (isKit) {
    const ing = itemsOf('ingredients').filter((it) => it.label && typeOf(it.label));
    const ben = itemsOf('benefits').filter((it) => it.label && typeOf(it.label));
    const how = itemsOf('how');
    const tip = how.find((it) => /^tip$/i.test(it.label));
    // the pieces as the page names them: the set's names (curation.js PIECES, its own page), else "Combo Includes"
    const named = handle === POUCH_SET
      ? [...PIECES.map((pc) => ({ name: pc.name, note: pc.job })), { name: POUCH_PIECE.name, note: POUCH_PIECE.job }]
      : (itemsOf('inside').map((it) => {
        if (it.label && typeOf(it.label) && it.text) return { name: it.label, note: it.text };
        const m = it.text.match(/^(.+?)\s+(?:\([^)]*\)\s*)?[–-]\s+(.+)$/);
        return m && typeOf(m[1]) ? { name: m[1].replace(/\s*\([^)]*\)$/, ''), note: m[2] } : null;
      }).filter(Boolean));
    cards = named.map(({ name, note }) => {
      const type = typeOf(name);
      const i = type === 'pouch' ? null : pick(ing, name, type);
      const b = pick(ben, name, type);
      const u = pick(how.filter((it) => it.label), name, type);
      return { name, note, type, cutout: type === 'pouch' ? 'pouch' : cutoutOf(name, type), ingLabel: i?.label || '', ingredients: i?.text || '', benefit: b?.text || '', use: u ? [u.text] : [], tip: tip ? `Tip: ${tip.text}` : '' };
    });
  } else {
    // a single product (makeup or body care) or a multi-bottle care set: one card per product as its page lists them
    const ingSec = sec('ingredients')[0];
    const howItems = itemsOf('how');
    const others = sec('other');
    if (others.length) {
      // the Travel Kit's accordion: one section per bottle ("1. Body Wash – Gentle & Refreshing")
      // headings are copy too (fix round 1, F2): "Body Lotion – Hydration & Healing" → "Body Lotion"
      cards = others.map((s) => ({ name: isBanned(s.h, { uvOk }) || isPromise(s.h) ? s.h.split(/\s+[–-]\s+/)[0] : s.h, note: '', type: 'body', cutout: null, list: s.items.filter((it) => !isPromise(`${it.label} ${it.text}`)), use: [], tip: '' }));
    } else if (handle === '3-in-1-cuddle-care-combo') {
      cards = (ingSec?.items || []).filter((it) => it.label).map((it) => ({ name: it.label, note: '', type: 'body', cutout: null, ingLabel: '', ingredients: it.text, use: [], tip: '' }));
    } else if (!isPouch) {
      const list = ingSec ? ingSec.items.filter((it) => it.label || it.text) : [];
      const plainList = list.length === 1 && !list[0].label;
      // a different clean frame from the gallery's photo 1 (fix round 1, D7), or none
      cards = [{ single: true, name: x.name, note: c.inside, type: isSingle ? (typeOf(x.name) || 'gloss') : 'body', photo: gallery[1] || null,
        ingLabel: '', ingredients: plainList ? list[0].text : '', list: plainList ? null : list, use: howItems.filter((it) => !/^tip$/i.test(it.label)).map((it) => (it.label ? `${it.label}: ${it.text}` : it.text)), tip: '' }];
    }
  }
  /* the swatch photo (beauty add-on "shade picker with real swatches": a fixed-shade kit, names: client, A8) */
  const swatchN = (g.frames.find(([, k]) => k === 'swatch') || [])[0];
  const shades = swatchN ? { src: img(`gallery/${handle}-${swatchN}-600.webp`), srcset: srcset(`gallery/${handle}-${swatchN}`, [600, 1000]), alt: KINDS.swatch(x.name) } : null;

  /* details */
  const infoItems = itemsOf('info');
  const caution = infoItems.find((it) => /^caution/i.test(it.label));
  const returns = infoItems.find((it) => /^return/i.test(it.label));
  const facts = infoItems.filter((it) => it !== caution && it !== returns);
  const how = itemsOf('how');
  // "About": the intro, then the why / benefits lines that are not a piece's own (those sit on the cards)
  const about = [
    ...d.intro.items.filter((it) => !(isPouch && /^(marketer|manufacturer)$/i.test(it.label))),
    ...itemsOf('why'),
    ...itemsOf('benefits').filter((it) => !(isKit && it.label && typeOf(it.label))),
    ...itemsOf('ingredients').filter((it) => !it.label && /^✅/.test(it.text)),
  ].filter((it) => !isPromise(`${it.label} ${it.text}`)); // no-reaction / "100%" promises (fix round 1, F9)
  const pouchFacts = isPouch ? d.intro.items.filter((it) => /^(marketer|manufacturer)$/i.test(it.label)) : [];

  /* the name / Into the Pouch section (§4.7): 'into' on makeup kits without a pouch; 'name' on the pouch products */
  const twin = POUCH_TWIN[handle] || null;
  const pouchMode = NAMED.has(handle) ? 'name' : isKit && !c.pieces.includes('pouch') ? 'into' : null;
  // the scene's pieces in two rows (fix round 1, D4): the tall ones (glosses, balms) at the back, the compacts in front;
  // a kit with one kind only splits in half. The front row drops first.
  const drops = pouchMode === 'into' ? cards.filter((k) => k.cutout && k.cutout !== 'pouch').slice(0, 6) : [];
  let front = drops.filter((k) => k.type === 'blush' || k.type === 'eyeshadow');
  let back = drops.filter((k) => !front.includes(k));
  if (!front.length || !back.length) { front = drops.slice(0, Math.floor(drops.length / 2)); back = drops.slice(front.length); }
  const dropPieces = { back, front };

  /* cross-sell (§5 Product 10; P17): never itself, never sold out (card() drops those) */
  const cat = isPouch ? categoryOf('pouch') : c.line === 'body' ? categoryOf('body') : isKit ? categoryOf('kits') : categoryOf(c.pieces.includes('eyeshadow') ? 'eyes' : c.pieces.includes('blush') ? 'cheeks' : 'lips');
  const body = categoryOf('body').handles;
  let pairs;
  if (handle === NR || (isKit && !c.pieces.includes('pouch'))) pairs = [POUCH, 'mishmash-naturals-daily-use-rose-lip-balm', 'mishmash-naturals-kids-face-wash'];
  else if (isKit) pairs = ['mishmash-naturals-daily-use-rose-lip-balm', 'mishmash-naturals-kids-face-wash', 'mishmash-naturals-daily-use-sunscreen-spf-30'];
  else if (isPouch) pairs = [NR, 'sunshine-glow-makeup-combo', 'natural-beauty-trio'];
  else if (isSingle) pairs = [POUCH, 'strawberry-lip-gloss', 'natural-blush-highlighter-kids', 'golden-glow-natural-eye-shadow', 'coral-red-natural-lip-balm'].filter((h) => h !== handle).slice(0, 3);
  else pairs = body.filter((h) => h !== handle).slice(0, 3);
  const single = isSingle ? (c.pieces.find((t) => t !== 'pouch') || '') : '';
  const rail = (c.line === 'body' ? body : categoryOf('kits').handles)
    .filter((h) => h !== handle && !pairs.includes(h) && (!single || (CONTENTS[h]?.pieces || []).includes(single)));

  const model = {
    handle, x, p, c, d, page, isNR: handle === NR, isKit, isSingle, isPouch, isBody: c.line === 'body',
    title: x.name, short: SHORT[handle] || x.name, cat, age, rating: ratingOf(handle),
    inside: handle === NR ? NR_INSIDE_LINE : isKit ? insideLine(c.pieces) : INSIDE_BOTTLES[handle] || c.inside, tag: isKit ? c.inside : '', // the photo tag on kits only ("5 pieces")
    gallery, cards, shades, facts, caution, returns, how, about, pouchFacts,
    tiles: page?.tiles || [], bullets: page?.bullets || [], review: page?.review || null,
    reviewedLine: !!page?.reviewedLine && !isPouch, // the pouch page carries the makeup template's line
    faq: isPouch ? [] : (page?.faq || []),
    pouchMode, twin, dropPieces,
    pairs, rail, railLabel: c.line === 'body' ? 'More body care' : isKit ? 'Other kits' : isPouch ? 'Makeup kits' : 'Kits with this piece',
  };
  cache.set(handle, model);
  return model;
}

/** Every curated product that gets a page (client.json is written from this list by scripts/product-pages.mjs). */
export const PAGE_HANDLES = () => curated();
export { PIECE_TYPES };
