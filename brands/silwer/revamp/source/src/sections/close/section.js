// Shopify port: sections/closing-cta.liquid (heading, subheading, two collection CTAs with their series price, proof
// richtext; an image picker with a separate mobile crop). Home 11 · Closing CTA (CRO H11): "Every mile deserves better
// feet." and its line (content/home.md), both priced CTAs, and the proof beside them: the promise line (lib/brand.js)
// and Ink Blue's verbatim rating. Ground: the brand's own balcony photo (source/assets/web/brand/home-image-2, a man in
// Silwer Ease reading the paper), ungraded and never captioned as a customer. Desktop: the full frame full-bleed, the
// copy in the photo's own white fade on the left (its edge dissolves into the cream page). Phones: a 390 × 300 crop that
// frames him, the copy under it. One filled button: "Shop Active · ₹5,499" (lime); Ease is the outline capsule, as in
// the hero and the bar; the pair is [data-cta-pair], so the sticky bar hides while it is on screen (CRO ★2). The
// promise half of the proof line opens "Our promises" (lib/shell.js promiseLink: pickup terms for serviceable pin codes).
// Motion (every device): the photo settles once as the band comes half into view (scale 1.04 → 1, 900 ms, power3.out);
// the copy and the buttons never move. Reduced motion: still.
import { escapeHtml, formatPrice, img, linkAttrs } from '../../lib/data.js';
import { SERIES, info, ratingHtml } from '../../lib/catalogue.js';
import { gsap, playInView } from '../../lib/motion.js';
import { CLOSE } from '../../lib/curation.js';
import { promiseLink } from '../../lib/shell.js';

const ALT = 'A grey-haired man reading the newspaper on a sunny balcony, wearing Silwer Ease shoes with the hook-and-loop strap';

export function render() {
  const ink = info('silwer-active-ink-blue');
  const a = SERIES.active, e = SERIES.ease;
  return `<section class="cl" id="close" aria-labelledby="cl-h">
  <div class="cl__band" data-cl-band>
    <picture class="cl__photo" data-cl-photo>
      <source media="(min-width: 600px)" srcset="${img('home-image-2-1440.webp')} 1440w, ${img('home-image-2-2000.webp')} 2000w" sizes="100vw" width="2000" height="900">
      <img src="${img('home-image-2-crop-390.webp')}" srcset="${img('home-image-2-crop-390.webp')} 390w, ${img('home-image-2-crop-780.webp')} 780w" sizes="100vw" width="390" height="300" alt="${escapeHtml(ALT)}" loading="lazy" decoding="async">
    </picture>
    <div class="container cl__wrap">
      <div class="cl__copy">
        <h2 class="t-h2 cl__h" id="cl-h">${escapeHtml(CLOSE.h2)}</h2>
        <p class="cl__sub">${escapeHtml(CLOSE.sub)}</p>
        <div class="cl__ctas" data-cta-pair>
          <a class="btn btn--solid btn--lg" ${linkAttrs('/collections/all?series=active')} data-track="home_close_shop" data-track-value="active">Shop ${a.name} · <span class="num">${formatPrice(a.price)}</span></a>
          <a class="btn btn--ghost btn--lg" ${linkAttrs('/collections/all?series=ease')} data-track="home_close_shop" data-track-value="ease">Shop ${e.name} · <span class="num">${formatPrice(e.price)}</span></a>
        </div>
        <p class="cl__proof">${promiseLink('cl__promise', 'home_close')}<span class="cl__dot" aria-hidden="true"> · </span><span class="cl__on">${ratingHtml(ink.rating)} on Ink Blue</span></p>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const photo = el.querySelector('[data-cl-photo] img');
  playInView(el.querySelector('[data-cl-band]'), () => gsap.timeline().fromTo(photo, { scale: 1.04 }, { scale: 1, duration: 0.9, ease: 'power3.out' }), { threshold: 0.5 });
}
