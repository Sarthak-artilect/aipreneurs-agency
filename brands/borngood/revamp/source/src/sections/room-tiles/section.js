// Shopify port: sections/shop-by-room.liquid (blocks: collection, image, reason text, ground select).
// Home §5 row 4 (CRO-SPEC H3), DESIGN-DIRECTION §4.2. "everything else, by job": six rooms, led by the three the
// hero's room index does not show (Insect Repellents, Refills & 5 L, Bundles). Six rooms with in-stock counts (lib/curation.js ROOM_MENU:
// collections.json × products.json availability), "from ₹" = the lowest in-stock price in that room (products.json),
// and a one-line reason quoted from the brand's own copy where one exists (source noted per line).
// Motion: the label wave rises to 48 % and the bottle lifts. Desktop: CSS on :hover / :focus-visible (no JS).
// Phones (no hover): the same transition plays once when a tile is 60 % in view, 90 ms apart across a row.
// Reduced motion: every tile shows its end frame (wave up, bottle lifted).
import { escapeHtml, img, srcset, linkAttrs, formatPrice, groundOf } from '../../lib/data.js';
import { ROOM_MENU, roomProducts, packsOf, cardItem } from '../../lib/curation.js';
import { waveSvg } from '../../lib/wave.js';
import { prefersReduced } from '../../lib/motion.js';

// Photo per room (the room's own pack shot on its flat ground) and the brand's line for it.
const TILES = {
  laundry: { photo: 'fabric-conditioner-born-good', why: 'plant-based ingredients like coconut extracts, sugarcane extracts and RSPO certified palm oil' }, // collections__clothing-care-laundry-products.md
  floors: { photo: 'toilet-bowl-cleaner-born-good', why: 'plant-based ingredients like coconut extracts, sugarcane extracts and soybean oil' }, // collections__household-cleaning-products.md
  kitchen: { photo: 'born-good-all-in-one-kitchen-cleaner', why: 'as tough on grease as it is gentle and safe on your hands' }, // products.json dishwash-gel-born-good description
  pests: { photo: 'plant-based-ant-repellent-spray', why: 'natural ingredients that only repel insects and do not kill them' }, // collections__insect-repellents.md
  refills: { file: 'fragrance-detergents-22.webp', why: 'Our refill packs consume only 30% of plastic used in a traditional detergent bottle.' }, // pages__faqs.md
  bundles: { photo: 'fresh-home-collection', why: '' }, // no verbatim line for the combos: price only
};

// The hero's index already covers laundry, floors, kitchen and hands: lead with the three rooms it does not have.
const ORDER = ['pests', 'refills', 'bundles', 'laundry', 'floors', 'kitchen'];

function tile(r, i) {
  const t = TILES[r.key];
  const ph = t.file ? { file: t.file, w: 1125, h: 1300, ...groundOf(t.file) } : cardItem(t.photo).img; // the 2L refill pouch
  // "from ₹" (computed): the lowest in-stock pack price in the room. Refills & 5 L counts only packs whose title says
  // Refill or Can (that collection also lists plain 500 ml / 1 L bottles, which are not what the tile promises).
  const only = r.key === 'refills' ? (k) => /refill|can\b/i.test(k.title) : () => true;
  const from = Math.min(...roomProducts(r.handle).flatMap((p) => packsOf(p).filter(only).map((k) => k.price)));
  return `<li class="rtile" data-ground="${r.ground}" style="--ground:${ph.ground || 'var(--haze)'}" data-rtile>
  <span class="rtile__media">
    <img class="rtile__img${ph.badge ? ' rtile__img--badge' : ''}" src="${img(ph.file.replace(/\.webp$/, '-480.webp'))}" srcset="${srcset(ph.file, ph.w)}" sizes="(max-width: 767px) 46vw, 30vw" width="${ph.w}" height="${ph.h}" alt="" loading="lazy" decoding="async">
    <span class="rtile__wave" aria-hidden="true"><span class="rtile__wave-in">${waveSvg({ cls: 'rtile__wave-svg', fill: 'var(--metal)', band: 'var(--paper)', strokeWidth: 3 })}</span></span>
    <span class="rtile__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
  </span>
  <span class="rtile__txt">
    <a class="rtile__link" ${linkAttrs(r.live)} data-track="home_room_tile" data-track-value="${r.key}">${escapeHtml(r.label)}</a>
    <span class="rtile__count">${r.count} products · from ${formatPrice(from)} <span class="computed">computed</span></span>
    ${t.why ? `<span class="rtile__why">“${escapeHtml(t.why)}”</span>` : ''}
  </span>
</li>`;
}

export function render() {
  return `<section class="rooms section" aria-labelledby="rooms-h">
  <div class="container">
    <header class="rooms__head" data-reveal>
      <h2 class="t-h2" id="rooms-h">everything else, by job</h2>
      <p class="rooms__lede">Each room with its in-stock count and lowest price.</p>
    </header>
    <ul class="rooms__grid" role="list">${ORDER.map((k) => ROOM_MENU.find((r) => r.key === k)).filter(Boolean).map(tile).join('')}</ul>
  </div>
</section>`;
}

export function mount(el) {
  const tiles = [...el.querySelectorAll('[data-rtile]')];
  if (prefersReduced() || matchMedia('(hover: hover) and (pointer: fine)').matches || !('IntersectionObserver' in window)) {
    if (prefersReduced()) tiles.forEach((t) => t.classList.add('is-in'));
    return;
  }
  // Phones: the hover moment plays once in view (60 %), staggered 90 ms across a row of two.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const i = tiles.indexOf(e.target);
      e.target.style.setProperty('--rt-delay', `${(i % 2) * 90}ms`);
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { threshold: 0.6 });
  tiles.forEach((t) => io.observe(t));
}
