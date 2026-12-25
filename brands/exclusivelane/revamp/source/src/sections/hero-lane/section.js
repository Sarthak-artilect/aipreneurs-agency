// Shopify port: sections/hero-lane.liquid (+ assets/lane.js; settings: hero product, six "Pick a lane" collections,
// four board blocks with their street products) and snippets/sticky-bar.liquid for the phone bar.
// Home #2–#4 (DESIGN-DIRECTION §5, §4.1, §4.2; CRO-SPEC H1, H2, H3, S7): "Into the Lane", the page's signature.
//   Frame 0 (CRO-SPEC §5): eyebrow, H1, sub, primary CTA, secondary, trust strip (phones: the return rule and payment as
//   one run-in line; free shipping and COD ride in the announcement), proof line ("67 reviews on this spice box · first
//   in our Best-Sellers · from 1342 reviews"; not on phones ≤ 700 px tall, where the tag's count is the proof beside
//   the ask), then the best-seller photo with its stall tag (name, ₹999, 67 reviews,
//   + Add). Nothing here has an entrance except the opening below. Phone: the scrub waits until the tag has fully cleared
//   the fold (lib/lane.js clearFold), so its + Add is tappable before the photo tilts on every phone height. Wide: the
//   runway sits under the header and the scrub starts at scroll 0, so the whole photo is on the first screen.
//   Opening (§4.2, CSS only, ≤ 1 s, once per session): the dashed cyan lane line draws from under the header to the
//   photo's corner (phone: straight down the left gutter; desktop: an L, across then down) while the 8 H1 words rise.
//   Scroll (§4.1, lib/lane.js): the photo lies back into a street of stalls, four boards stand up and pass, and the
//   street flattens into the real "Pick a lane" grid (six category links with in-stock counts).
//   Phone bar (S7): [WhatsApp] "Shop spice boxes · from ₹999" [bag], shown by the lane at p ≥ .06.
// Reduced motion / no JS: frame 0, then "Pick a lane" in normal flow (styles/lane.css); the street is never requested.
import { escapeHtml, linkAttrs, formatPrice, picture, getProduct, getCollection, cardItem, productsIn, imageAt, inStockCount, collectionTitle, productImages, collectionPath, productPath, fmtCount } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { HERO, LANE_STREET, PICK_A_LANE } from '../../lib/curation.js';
import { addPayload } from '../../lib/components/stall-card.js';
import { trustStrip } from '../../lib/components/trust.js';
import { stickyBar, barShop, barWhatsApp, barBag } from '../../lib/components/sticky-bar.js';
import { laneScene, mountLane } from '../../lib/lane.js';
import { prefersReduced, smoothScrollTo } from '../../lib/motion.js';
import { mountBar } from '../../lib/sticky-bar.js';

const H1 = "We bring India's craft lanes to your home."; // owner decision 2a (2026-11-23): our line on the brand's own "lanes of culture and tradition" (home.md)
const SUB = 'Spice boxes, lamps, Warli pots and dinner sets, handcrafted and hand-painted with artisans across India.'; // concept copy on "uniquely handcrafted and hand-painted products" (home.md) and "across India" (pages__about-us.md)
// The photo is drawn as a square (object-fit: cover) of side max(box width, box height): on wide screens the box is
// min(64 % of the lane, 825 px) × min(100vh − 120 px, 825 px) (styles/lane.css), so this asks for the right file.
export const HERO_SIZES = '(min-width: 768px) min(825px, max(704px, calc(100vh - 120px))), 100vw';
// The largest file is the source itself (1100 px; the store's CDN master is the same 1100 px file, checked 2026-11-23),
// as AVIF and WebP: `full` adds it to the srcset beside 360/480/960.
export const HERO_FULL = true;
// Each street board is a jump to its chapter heading on this page.
const JUMP = { Kitchen: 'kl-h', Karigars: 'lanes', 'Art forms': 'af-h', Gifts: 'gf-h' };

const fileOf = ([handle, index]) => imageAt(getProduct(handle), index)?.file;
const fromPrice = (handle) => Math.min(...productsIn(handle).map((p) => p.price_min));

export function render() {
  const [handle, index] = HERO;
  const p = getProduct(handle);
  const c = cardItem(p);
  const photo = imageAt(p, index);
  const shop = linkAttrs(collectionPath('spice-boxes'));
  const from = formatPrice(fromPrice('spice-boxes'));
  const words = H1.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${escapeHtml(w)}</span>`).join(' ');
  // Proof: the product's own count, its place in the store's Best-Sellers collection (said only while it is first there),
  // and the store-wide count (collections__spice-boxes.md, collections.json best-sellers, pages__reviews.md).
  const first = getCollection('best-sellers')?.product_handles?.[0] === handle;
  const proof = [`${fmtCount(c.reviews)} reviews on this spice box`, first ? 'first in our Best-Sellers' : '', brand.storeReviews].filter(Boolean).map(escapeHtml).join(' · ');

  const copy = `<div class="hl-lane" aria-hidden="true"><span class="hl-lane__x"></span><span class="hl-lane__y"></span></div>
  <div class="hl-copy">
    <p class="t-eyebrow hl-eyebrow">${escapeHtml(brand.tagline)}&nbsp;· Founded in 2012</p>
    <h1 class="hl-h1">${words}</h1>
    <p class="hl-sub">${escapeHtml(SUB)}</p>
    <div class="hl-ctas">
      <a class="btn btn--solid hl-cta" ${shop} data-track="home_hero_shop" data-hero-cta>Shop spice boxes · from ${from}</a>
      <a class="hl-second" href="#lanes" data-track="home_hero_lanes" data-jump>Shop by karigar or art form</a>
    </div>
    ${trustStrip({ cls: 'hl-trust' })}
    <p class="hl-proof">${proof}</p>
  </div>`;

  const hero = `${picture({ file: photo.file, width: photo.width, height: photo.height, alt: `${c.name}, shown filled with spices, glass lid open` }, { eager: true, priority: true, avif: true, full: HERO_FULL, sizes: HERO_SIZES, cls: 'hl-photo' })}
    <div class="hl-tag">
      <a class="hl-tag__name" ${linkAttrs(productPath(c.handle))}>${escapeHtml(c.name)}</a>
      <p class="hl-tag__row"><b class="hl-tag__price">${formatPrice(c.price)}</b> · ${fmtCount(c.reviews)} reviews</p>
      <button class="card__add hl-tag__add" type="button" data-add="${addPayload(c)}" data-track="home_card_add" aria-label="Add to bag: ${escapeHtml(c.name)}, ${formatPrice(c.price)}"><span aria-hidden="true">+</span> Add</button>
    </div>`;

  const tiles = PICK_A_LANE.map(([coll, h, i = 1]) => {
    const prod = (h && getProduct(h)) || productsIn(coll)[0];
    const m = prod && (imageAt(prod, i) || productImages(prod)[0]);
    const pic = m ? picture({ file: m.file, width: m.width, height: m.height, alt: '' }, { sizes: '(min-width: 768px) 22vw, 44vw', widths: [360, 480, 720] }) : '';
    return `<li><a class="lane-cross__tile" ${linkAttrs(collectionPath(coll))} data-track="home_lane_pick" data-track-value="${escapeHtml(coll)}">${pic}<span class="lane-cross__label hl-stall live-mark">${escapeHtml(collectionTitle(coll))} <span class="hl-stall__n">${fmtCount(inStockCount(coll))}</span></span></a></li>`;
  }).join('');
  const cross = `<h2 class="hl-cross__h lane-cross__label" id="pick-a-lane">Pick a lane</h2>
    <ul class="hl-cross__g" role="list">${tiles}</ul>`;

  const street = { near: LANE_STREET.near.map(fileOf), rows: LANE_STREET.rows.map((r) => ({ word: r.word, tint: r.tint, jump: JUMP[r.word] || '', photos: r.photos.map(fileOf) })) };

  return `${laneScene({ copy, hero, cross, street, cls: 'hero-lane' })}
${stickyBar({ label: 'Shop', showAfter: '[data-hero-cta]', before: barWhatsApp({ track: 'home_bar_whatsapp', msg: 'Hi ExclusiveLane, I have a question' }), main: barShop({ label: `Shop spice boxes · from ${from}`, live: collectionPath('spice-boxes'), track: 'home_bar_shop' }), after: barBag() })}`;
}

export function mount(runway) {
  const bar = runway.parentElement.querySelector('[data-sbar]');
  let update = () => {};
  // The lane tells the bar when the hero CTA has gone (it fades inside the sticky stage, so its box never scrolls out),
  // and the stall tag stops taking taps once the photo has become a stall.
  // (onProgress(p) fires when p crosses .06 either way, the first time from inside mountLane itself.)
  const lane = mountLane(runway, { onProgress: (p) => { runway.classList.toggle('is-walking', p >= 0.06); update(); }, clearFold: runway.querySelector('.hl-tag') });
  update = mountBar(bar, runway.querySelector('[data-hero-cta]'), prefersReduced() ? {} : {
    isPast: () => lane.progress() >= 0.06 || runway.getBoundingClientRect().bottom < 0,
  });

  // Opening: once per session (the inline head script adds html.seen on a repeat view; src/pages/home.js).
  const last = runway.querySelector('.hl-h1 .w:last-child');
  const seen = () => { try { sessionStorage.setItem('el_open', '1'); } catch {} };
  if (last && !prefersReduced()) last.addEventListener('animationend', seen, { once: true }); else seen();

  // "Shop by karigar or art form": a walk to the karigars lane (art forms follow it), honouring Lenis and reduced motion.
  runway.querySelector('[data-jump]')?.addEventListener('click', (e) => {
    const to = document.getElementById('lanes');
    if (!to) return;
    e.preventDefault();
    smoothScrollTo(to, { offset: -16 });
    history.replaceState(null, '', '#lanes');
    to.focus?.({ preventScroll: true });
  });
}
