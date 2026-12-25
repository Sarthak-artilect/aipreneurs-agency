// Shopify port: sections/nine-pm-plan.liquid (setting "colour scheme: evening"; collection = nine_pm; image)
// + assets/scheme.js. Home §5 row 8, signature §4.1 "Nine to Nine".
// Occasion copy: one complete verbatim sentence from source/content/collections__shapewear.md, plain body copy.
// Band statement: brand.everyBody, verbatim from source/content/pages__about-us.md (not the "9 AM commute" clause,
// which is the hero H1). Occasion rail = curation.NINE_PM (source sentences there).
// Motion: when this section's top reaches the top third of the viewport, <html data-scheme> turns "evening"
// (cream -> night over --t-slow via CSS); scrolling back returns to day. A "9 PM" marker rises in.
// The section paints evening locally too, with a hard edge at its top; the 9 AM -> 9 PM rule is the divider.
// Sources sit in data-source attributes (not visible captions). Card photo override: the Skin Fit Bodycon Dress card
// uses photo 8 (evening, glass in hand) because photo 1 is the hero inset.
// Reduced motion: the scheme still switches, instantly (base.css); no marker motion.
import { brand } from '../../lib/brand.js';
import { NINE_PM, NINE_PM_PHOTO } from '../../lib/curation.js';
import { productCard, productPhoto } from '../../lib/card.js';
import { getProduct, linkAttrs, imgTag, lqipStyle, escapeHtml } from '../../lib/data.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { schemeTrigger, onScheme, getScheme } from '../../lib/scheme.js';

export function render() {
  const photo = productPhoto(getProduct('strapless-butt-lifting-bodysuit'), 13);
  // Photo 13 (Deep Red, COLOUR_GALLERY): flash-lit, dressing at the wardrobe for the evening. Photo 21 (Candy, the
  // pink-era night shoot) stays on the product page; home-image-8 is Kusha's portrait in the founder band; the hero
  // inset is skin-fit-bodycon-dress-1. No photo repeats on the home page.
  return `
<section class="night section" id="nine-pm" aria-labelledby="night-title" data-night data-scheme="evening">
  <div class="container">
    <div class="night__hinge">
      <p class="night__clock" aria-hidden="true"><span class="night__am">9 AM</span><span class="night__arrow">→</span><span class="night__pm">9 PM</span></p>
      <blockquote class="night__quote" data-source="source/content/pages__about-us.md (underneat.in/pages/about-us)">
        <p><span class="night__clause">${escapeHtml(brand.everyBody)}</span></p>
      </blockquote>
    </div>

    <div class="night__feature">
      <div class="night__media" data-reveal${lqipStyle(photo.file)}>
        ${imgTag(photo, { sizes: '(min-width: 900px) 34vw, 100vw', alt: 'Strapless Butt Lifting Bodysuit in Deep Red, worn with jeans in front of an open wardrobe' })}
      </div>
      <div class="night__copy" data-reveal>
        <p class="t-marker night__marker">9 PM</p>
        <h2 class="t-h2" id="night-title">Your 9&nbsp;PM plan</h2>
        <p class="t-lead night__lead2" data-source="source/content/collections__shapewear.md (underneat.in/collections/shapewear)">Saree shapewear keeps drapes polished, while the Front Zip Thong Bodysuit and Open Bust Butt Lifting Bodysuit handle low backs and deep necklines with ease, especially when you need dependable shapewear for the tummy and thighs that stays invisible.</p>
        <a class="btn btn--solid" ${linkAttrs('/collections/shapewear')}>Shop shapewear</a>
      </div>
    </div>

    <div class="rail night__rail" id="night-rail" data-reveal>${NINE_PM.map((h) => productCard(h, { reveal: false, photo: NINE_PM_PHOTO[h] || 1 })).join('')}</div>
    <div class="rail-foot night__foot">${railArrows('9 PM picks', 'night-rail')}</div>
  </div>
</section>`;
}

export function mount(el) {
  schemeTrigger(el, { start: 'top 33%' });
  mountRailArrows(el, () => el.querySelector('#night-rail'));
  // The section itself always paints evening (data-scheme="evening", so a static/full-page view reads 9 AM -> 9 PM);
  // the trigger flips the whole page. The clock and 9 PM marker latch on the first switch.
  const latch = (s) => { if (s === 'evening') el.classList.add('is-evening'); };
  latch(getScheme());
  onScheme(latch);
}
