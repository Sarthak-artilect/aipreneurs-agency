// Shopify port: sections/closing-cta.liquid (settings: heading, primary product, two links, proof line).
// Home 12 · Closing CTA (DESIGN-DIRECTION §5 Home row 12) · CRO H11. A marigold band: the pouch, small, with its rainbow
// rising over it (an echo of §4.1: the same arch geometry, sprung from the print line), "Join 5,000+ Moms who chose
// gentle care for their kids" (content/home.md, once on the page), "Shop the set with their name · ₹2,499" (opens the
// name sheet, like the hero's), the text links "Or just the 5-piece kit · ₹1,998" and "Explore body care", and the proof
// beside it (card counts verbatim; the shipping policy's free shipping).
// The pair is a [data-cta-pair]: the sticky phone bar steps aside while it is on screen (one buy pair per screen).
// Motion: the rainbow draws once in view (4 × drawOn, 80 ms apart, 700 ms). Same on phones; drawn under reduced motion.
import { info, formatPrice, linkAttrs, categoryPath, escapeHtml, POUCH_SET, NR } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ratingHtml } from '../../lib/card.js';
import { pouchHtml, printName, TRACE } from '../../lib/pouch.js';
import { subscribe } from '../../lib/name.js';
import { ctaShop } from '../hero/section.js';
import { uniform, standing, COLORS } from '../hero/arch.js';
import { drawOn, whenNear } from '../../lib/motion.js';
import { icon } from '../../lib/icons.js';

// The arch in the cut-out's own px (900 × 589): centred on the print, springing from its line (sidesTo), legs behind
// the pouch.
// The legs stop at y 470 (the peach base starts about y 495 in the cut-out and its outline narrows below), so no band
// pokes out under the pouch.
const CY = TRACE.arch.sidesTo, TOP = 210, LEG_END = 470;
const BANDS = standing(uniform(TRACE.arch.cx, CY, 410, 46, LEG_END - CY));

export function render() {
  const set = info(POUCH_SET), kit = info(NR);
  const [, FH] = TRACE.frame;
  return `<section class="close" data-section="close" aria-labelledby="close-h">
  <div class="container close__in">
    <div class="close__art" aria-hidden="true">
      <svg class="close__arch" data-close-arch viewBox="0 ${-TOP} 900 ${FH + TOP}" style="top:${((-TOP / FH) * 100).toFixed(3)}%;height:${(((FH + TOP) / FH) * 100).toFixed(3)}%" focusable="false">
        ${BANDS.map((b, i) => `<path d="${b.d}" stroke="${COLORS[i]}" stroke-width="${b.sw}" fill="none"/>`).join('')}
      </svg>
      ${pouchHtml({ sizes: '(min-width: 1024px) 340px, 62vw', cls: 'close__pouch' })}
    </div>
    <div class="close__txt">
      <h2 class="t-h2 close__h" id="close-h">${escapeHtml(brand.moms)}</h2>
      <div class="close__pair" data-cta-pair>
        ${ctaShop('home_close_shop', 'btn btn--solid close__cta')}
        <p class="close__links">
          <a class="link link--block" ${linkAttrs(kit.path)} data-track="home_close_kit">Or just the 5-piece kit · <span class="num">${formatPrice(kit.price)}</span></a>
          <a class="link link--block" ${linkAttrs(categoryPath('body'))} data-track="home_close_body">Explore body care<span aria-hidden="true">${icon.chevron()}</span></a>
        </p>
      </div>
      <p class="close__proof"><span class="nw"><span class="t-rating">${ratingHtml(set.rating)}</span> the set ·</span> <span class="nw"><span class="t-rating">${ratingHtml(kit.rating)}</span> the kit ·</span> <span class="nw">Free shipping within India</span></p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // this pouch prints the session's name too (lib/name.js: every pouch on the page)
  const nameEl = el.querySelector('[data-pouch-name]');
  subscribe((n) => printName(nameEl, n));
  const svg = el.querySelector('[data-close-arch]');
  whenNear(el, () => [...svg.querySelectorAll('path')].forEach((p, i) => drawOn(p, { duration: 0.7, delay: i * 0.08, scrollTrigger: { trigger: svg, start: 'top 85%', once: true } })));
}
