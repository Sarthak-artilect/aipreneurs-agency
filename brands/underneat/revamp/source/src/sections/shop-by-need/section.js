// Shopify port: sections/shop-by-need.liquid (blocks: collection + image; count = products in the collection that
// are not tagged 'hide-from-counts' (the colour-split duplicates) and cost more than ₹0, i.e. the same rule as
// curation.styleCount(); see DESIGN-DIRECTION §6 count rule, client question 9. If the owner merges the duplicates,
// this becomes plain collection.products_count.)
// Home §5 row 5, signature §4.2. Titles from source/collections.json, counts = styleCount() (via curation.NEEDS); heading and line
// verbatim from source/content/home.md ("Shop by Solution Area", "Looking for something specific? We're here for you").
// Each image is an on-body photo of a product that belongs to that collection (crop: full figure, never through the face).
// Motion: desktop, the hovered/focused card widens (flex-grow); phone, a scroll-snap rail (72vw cards so the next
// one peeks) with a "Swipe · 5 areas" label and a dot row.
import { NEEDS } from '../../lib/curation.js';
import { brand } from '../../lib/brand.js';
import { getProduct, linkAttrs, imgTag, lqipStyle, escapeHtml } from '../../lib/data.js';
import { productPhoto } from '../../lib/card.js';

// handle -> [product in that collection, photo index, alt, object-position]
const PHOTOS = {
  bust: ['wireless-shaping-bra', 14, 'Wireless Shaping Bra in Beige with matching briefs', '50% 12%'],
  tummy: ['high-waist-tummy-tucker-shorts', 6, 'High Waist Tummy Tucker Shorts in Black, worn with a black bra', '50% 15%'],
  waist: ['mid-thigh-bodysuit', 17, 'Mid Thigh Bodysuit in Beige, full length', '50% 20%'],
  hip: ['sculpt-fit-padded-shorts', 1, 'Sculpt Fit Padded Shorts in Beige, worn with a beige bra', '50% 18%'],
  butt: ['mid-waist-butt-lifting-shorts', 2, 'Mid Waist Butt Lifting Shorts in Black, worn with a black bra', '50% 15%'],
};

export function render() {
  return `
<section class="need section" id="shop-by-need" aria-labelledby="need-title">
  <div class="container">
    <header class="section-head section-head--row need__head">
      <div class="need__intro">
        <p class="t-eyebrow">Shop by need</p>
        <h2 class="t-h2" id="need-title">Shop by Solution Area</h2>
      </div>
      <p class="t-lead need__line">${escapeHtml(brand.needLine)}</p>
    </header>
    <ul class="need__list" role="list" data-reveal-group="80">
      ${NEEDS.map((n) => {
        const [handle, idx, alt, pos] = PHOTOS[n.handle];
        const photo = productPhoto(getProduct(handle), idx);
        return `
      <li class="need__item" data-reveal>
        <a class="need__card" ${linkAttrs(n.live)}${lqipStyle(photo.file)}>
          ${imgTag(photo, { alt, sizes: '(min-width: 900px) 24vw, 72vw', cls: 'need__img' }).replace('<img ', `<img style="object-position:${pos}" `)}
          <span class="need__label">
            <span class="need__name">${escapeHtml(n.label)}</span>
            <span class="t-count need__count">${n.count} styles</span>
          </span>
          <span class="need__arrow" aria-hidden="true">→</span>
        </a>
      </li>`;
      }).join('')}
    </ul>
    <div class="need__hint" aria-hidden="true">
      <span class="t-count">Swipe · ${NEEDS.length} areas</span>
      <span class="need__dots">${NEEDS.map((_, i) => `<span class="need__dot${i === 0 ? ' is-on' : ''}"></span>`).join('')}</span>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // Phone rail: the dot row follows the card snapped at the left edge.
  const list = el.querySelector('.need__list');
  const dots = [...el.querySelectorAll('.need__dot')];
  const sync = () => {
    const w = list.firstElementChild?.getBoundingClientRect().width || 1;
    const i = Math.min(dots.length - 1, Math.round(list.scrollLeft / w));
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
  };
  list.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });

  // Keyboard users get the same widening as hover: mark the focused card active.
  const items = [...el.querySelectorAll('.need__item')];
  items.forEach((li) => {
    li.addEventListener('focusin', () => items.forEach((x) => x.classList.toggle('is-active', x === li)));
    li.addEventListener('focusout', () => li.classList.remove('is-active'));
  });
}
