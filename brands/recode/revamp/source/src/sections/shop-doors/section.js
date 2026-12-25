// Shopify port: sections/shop-doors.liquid (blocks: collection + image + swipe colour; Aflairza as its own block
// with "separate" styling). Home §5 row 4 (pattern: KK "Category portals"). Five Recode doors, each a packshot on
// white with a swipe in its hero product's colour behind the label; Aflairza Professional is a sixth, visually
// separate door with its own artwork and no week colours (§2). Counts are live (collections.json products_count).
// Motion (§4.8): each label's swipe draws once when ≥ 50 % in view, phone and desktop alike (data-reveal="draw" →
// drawStroke in lib/motion-lite.js). Reduced motion: drawn.
import './section.css';
import { getProduct, productImages, countOf, linkAttrs, escapeHtml, img } from '../../lib/data.js';
import { lqipStyle } from '../../lib/lqip.js';
import { swipeSvg } from '../../lib/swipe.js';
import { chapter } from '../../lib/chapter.js';

const DOORS = [
  { label: 'Lips', col: 'best-lipsticks', product: 'recode-velvet-vibes-lip-crayon-1-5-g', color: 'var(--m05-red-flag)' },
  { label: 'Eyes', col: 'eye-makeup-products', product: 'recode-matte-black-eyeliner-3-5-ml', color: 'var(--ink)' },
  { label: 'Face & Body', col: 'face-products', product: 'recode-rose-gold-strobe-cream-19-ml-with-hyaluronic-acid-extract', color: 'var(--sun)' }, // collection "Recode Face & Body Care"; Rose Gold Strobe Cream is in it (the primer photo carries a QR sticker)
  { label: 'Face Washes & Scrubs', col: 'recode-face-wash-scrub', product: 'recode-glow-face-wash-50-g', color: 'var(--m04-pink-era)' },
  { label: 'Combos', col: 'recode-combos', product: 'recode-velvet-vibes-lip-crayon-set-of-8-1-5-g-x-8', color: 'var(--m02-cherry-chaos)' },
];

const door = (d) => {
  const p = getProduct(d.product);
  const im = productImages(p)[0];
  return `<li><a class="door" ${linkAttrs(`/collections/${d.col}`)} data-track="home_door" data-track-value="${escapeHtml(d.label)}">
    <span class="door__media"><img src="${im.src}" width="${im.width}" height="${im.height}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async"></span>
    <span class="door__label">
      <span class="door__swipe" data-reveal="draw" data-draw-ms="600">${swipeSvg({ color: d.color, width: 120 })}</span>
      <span class="door__name">${escapeHtml(d.label)}</span>
    </span>
    <span class="door__count">${countOf(d.col)} products</span>
  </a></li>`;
};

export function render() {
  return `<section class="doors section" aria-labelledby="doors-h">
  ${chapter('04', 'Shop by category')}
  <div class="container">
    <h2 class="doors__h t-h2" id="doors-h">Shop by category</h2>
    <ul class="doors__grid" role="list">
      ${DOORS.map(door).join('')}
      <li class="doors__pro"><a class="door door--pro" ${linkAttrs('/collections/aflairza-professional')} data-track="home_door" data-track-value="Aflairza Professional">
        <span class="door__media door__media--pro"${lqipStyle('home-image-7.webp')}><img src="${img('home-image-7.webp')}" width="360" height="360" alt="Aflairza Professional" loading="lazy" decoding="async"></span>
        <span class="door__label door__label--pro"><span class="door__name door__name--pro">Aflairza Professional</span></span>
        <span class="door__count">${countOf('aflairza-professional')} products</span>
      </a></li>
    </ul>
  </div>
</section>`;
}
