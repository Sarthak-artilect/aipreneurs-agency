// Shopify port: sections/hero-seven-swipes.liquid (product picker = Velvet Vibes; blocks = the seven weekday variants,
// each with its crayon cut-out image and a colour setting; text settings for the H1, credentials and CTAs).
// Markup only (no window, no GSAP): vite.config.js prerenders it into index.html at build time, so the LCP
// (H1 + Sunday crayon + Sunday's swipe, drawn) is static HTML with no JS dependency (DESIGN-DIRECTION §3, §4.10).
// section.js mounts the motion on the prerendered element.
import { policies } from '../../lib/brand.js';
import { getProduct, formatPrice, escapeHtml, route, img, linkAttrs } from '../../lib/data.js';
import { SWIPE_D, SWIPE_LINE_D, SWIPE_LINE_VIEWBOX, WEEK } from '../../lib/swipe.js';

export const HANDLE = 'recode-velvet-vibes-lip-crayon-1-5-g';
export const VB = { x: -10, y: 0, w: 1180, h: 780 }; // swipe path (viewBox 1160 x 500) + six stacked offsets

/** The seven weekday variants, verbatim from products.json (09 Sunday 1.5 G … 15 Saturday 1.5 G). */
export function weekVariants() {
  const p = getProduct(HANDLE);
  return WEEK.map((d) => {
    const v = p.variants.find((x) => x.title.startsWith(`${d.n} `));
    return { ...d, variant: v.title, price: v.price, mrp: v.compare_at_price, available: v.available, color: `var(--${d.key})` };
  });
}

export const addPayload = (d) => JSON.stringify({
  handle: HANDLE, title: 'Velvet Vibes Lip Crayon', price: d.price, size: d.variant, img: `crayons/${d.key}-640.webp`, shade: d.color,
});

export function render() {
  const p = getProduct(HANDLE);
  const week = weekVariants();
  const sun = week[0];
  const price = formatPrice(p.price_min);
  const mrp = formatPrice(p.compare_at_max);
  const pdp = route(`/products/${HANDLE}`);
  const lips = linkAttrs('/collections/best-lipsticks');
  const strokes = week.map((d, i) => `<svg class="hero__stroke" data-i="${i}" viewBox="${VB.x} ${VB.y} ${VB.w} ${VB.h}" aria-hidden="true" focusable="false" style="--i:${i};--c:${d.color}"><path d="${SWIPE_D}" pathLength="1"/></svg>`).join('');
  const dots = week.map((d, i) => `<button class="dot hero__dot" type="button" role="radio" aria-checked="${i === 0}" data-day="${i}" style="--dot:${d.color};--d:${i}" aria-label="${escapeHtml(d.variant.replace(/ 1\.5 G$/, ''))}"><span class="hero__bar" aria-hidden="true"></span><span class="hero__dot-l" aria-hidden="true">${d.short}</span></button>`).join('');
  // Reduced motion / no JS only: "09 · SUN" at the left end of each stacked stroke (§4.1 finished frame).
  const labels = week.map((d, i) => `<span class="hero__lbl" aria-hidden="true" style="--i:${i}">${d.n} · ${d.short}</span>`).join('');

  return `<section class="hero" data-ssr="hero-swipes" aria-labelledby="hero-h" style="--shade:${sun.color}">
  <div class="hero__stage">
    <div class="hero__copy">
      <h1 class="hero__h" id="hero-h">We make affordable luxury colour for every day of your week.</h1>
      <p class="hero__sub">Velvet Vibes Lip Crayon<span class="hero__shades"> · 15 shades</span> · <span class="price price--lg">${price}<s class="price__mrp"><span class="visually-hidden">MRP </span>${mrp}</s></span></p>
      <div class="hero__ctas">
        <a class="btn btn--solid hero__cta" href="${pdp}" data-track="home_hero_shop">Shop Velvet Vibes · ${price}<svg class="btn__swipe" viewBox="${SWIPE_LINE_VIEWBOX}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${SWIPE_LINE_D}" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg></a>
        <a class="btn btn--ghost hero__cta2" ${lips} data-track="home_hero_lips">Shop all lips</a>
        <p class="hero__day hero__day--ph" aria-hidden="true"><span data-dayname>${sun.day}</span></p>
        <p class="hero__policy">${escapeHtml(policies.returns.summary)}</p>
      </div>
    </div>
    <div class="hero__art">
      <p class="hero__count t-label" aria-live="polite"><span class="hero__count-dot" aria-hidden="true"></span><span data-label>${sun.n} · ${sun.short}</span><span class="visually-hidden"> of Velvet Vibes shades 09 to 15</span></p>
      <p class="hero__day" aria-hidden="true"><span data-dayname>${sun.day}</span></p>
      <div class="hero__ribbon">
        ${strokes}
        ${labels}
        <div class="hero__crayon" aria-hidden="true">
          <img class="is-on" data-crayon="sun" src="${img('crayons/sun-640.webp')}" srcset="${img('crayons/sun-640.webp')} 68w, ${img('crayons/sun-1200.webp')} 128w" sizes="(min-width: 768px) 64px, 24px" width="68" height="640" alt="" fetchpriority="high" decoding="async">
        </div>
        <div class="hero__pick" data-pick>
          <div class="hero__dots" role="radiogroup" aria-label="Velvet Vibes shades 09 to 15">${dots}</div>
          <button class="btn btn--ghost hero__add" type="button" data-add='${addPayload(sun).replace(/'/g, '&#39;')}' data-track="home_hero_add"><span class="btn__dot" aria-hidden="true"></span><span data-addlabel>Add ${sun.day} · ${price}</span></button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
