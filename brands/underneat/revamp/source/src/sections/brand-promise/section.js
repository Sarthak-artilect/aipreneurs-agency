// Shopify port: sections/brand-promise.liquid (settings: quote, small print, source link).
// Home §5 row 10. Verbatim from source/content/pages__about-us.md, set large in the display face.
// Motion: words rise once on entry (lib/motion wordRise); reduced motion shows the text as is.
import { brand } from '../../lib/brand.js';
import { linkAttrs, escapeHtml } from '../../lib/data.js';
import { wordRise } from '../../lib/motion.js';

export function render() {
  return `
<section class="promise section" aria-label="Our promise" data-scheme="evening">
  <div class="container promise__inner">
    <blockquote class="promise__quote">
      <p class="t-quote promise__text" data-words>${escapeHtml(brand.promise)}</p>
      <footer class="promise__foot" data-reveal>
        <p class="t-body">${escapeHtml(brand.why)}</p>
        <a class="link-underline t-small" ${linkAttrs('/pages/about-us')}>The UnderClub Story →</a>
      </footer>
    </blockquote>
  </div>
</section>`;
}

export function mount(el) {
  wordRise(el.querySelector('[data-words]'), { stagger: 0.04 });
}
