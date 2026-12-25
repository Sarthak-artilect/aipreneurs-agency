// Shopify port: sections/founder.liquid (image picker, richtext origin, quote, name, role, source link).
// Home §5 row 9 (CRO-SPEC H8). Verbatim from "The Good Detergent" on The Good Blog
// (content/blogs__the-good-blog__the-good-detergent.md): the origin lines and Mohit Belani's signed quote. The client
// confirms it is current (open question 7); no photo exists in source/, so a 96 px round slot by the byline holds its
// place (one placeholder line). The quote runs across 8 of 12 columns.
// Motion: the quote's words rise once on entry (motion.js wordRise), the same on phones; reduced motion: plain text.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { wordRise } from '../../lib/motion.js';

const ORIGIN = 'As our founder & CEO, Mohit Belani, watched lakes and other water bodies around him foam-up with toxic effluents and eventually catch fire, he knew a systemic change had to be made at the very source of this toxic water pollution.';
const DECADES = 'Close to two decades in the textile processing industry put Mohit in a unique position to lead this change.';

export function render() {
  const s = brand.story;
  return `<section class="fdr section" aria-labelledby="fdr-h">
  <div class="container fdr__in">
    <div class="fdr__col">
      <h2 class="fdr__k" id="fdr-h">why Born Good began</h2>
      <p class="fdr__origin">${escapeHtml(ORIGIN)} ${escapeHtml(DECADES)}</p>
      <figure class="fdr__fig">
        <blockquote class="fdr__q"><p data-fdr-quote>“${escapeHtml(s.quote)}”</p></blockquote>
        <figcaption class="fdr__by">
          <span class="fdr__ph" data-ground="laundry" aria-hidden="true"><span class="fdr__ph-wave"></span></span>
          <span class="fdr__by-t">
            <span class="fdr__name">${escapeHtml(s.by)}</span>
            <a class="fdr__src link-underline" ${linkAttrs('/blogs/the-good-blog/the-good-detergent')}>The Good Blog: The Good Detergent</a>
            <span class="fdr__need">${s.photo}</span>
          </span>
        </figcaption>
      </figure>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  wordRise(el.querySelector('[data-fdr-quote]'), { stagger: 0.03, start: 'top 85%' });
}
