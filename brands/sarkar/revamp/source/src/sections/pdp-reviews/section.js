// Shopify port: sections/product-reviews.liquid (Judge.me widget restyled: summary + distribution + review list).
// DESIGN-DIRECTION §5 Product #7 (audit P-14). "4.0 · 1,186 reviews": 4.0 is the live widget value of 26 Oct (audit/before/product-desktop.png; missing.md); the 26 Nov crawl prints no
// average (its counts give 4.01). Distribution verbatim from content/products__orion.md (crawl 26 Nov):
// 5★ 666 (56%) · 4★ 213 (18%) · 3★ 101 (9%) · 2★ 64 (5%) · 1★ 142 (12%); 1-star share shown, never hidden.
// Review texts verbatim with the reviewer name as printed, text-first (rating-only entries left out), critical ones kept.
// No per-review star values: the crawl does not tie a rating to each text, so none is shown.
// Motion: bars fill on enter (lib/motion meterFill). Reduced motion: filled at once.
import './section.css';
import { escapeHtml } from '../../lib/data.js';
import { PIECES } from '../../lib/pieces.js';
import { STAR_PCT, reviewTexts } from '../../lib/pdp.js';
import { meterFill } from '../../lib/motion.js';

const FIRST = 6;

export function render({ piece = 'orion' } = {}) {
  const p = PIECES[piece];
  const stars = p.reviews.stars;
  const total = p.reviews.count.toLocaleString('en-IN');
  const quote = (r, i) => `<li class="prv__q"${i >= FIRST ? ' data-more hidden' : ''}><figure>
      <blockquote><p>“${escapeHtml(r.text)}”</p></blockquote>
      <figcaption>${escapeHtml(r.name)}</figcaption>
    </figure></li>`;
  return `<section class="prv" id="reviews" data-square="light" data-piece="${piece}" aria-labelledby="prv-title">
  <div class="container prv__grid">
    <div class="prv__sum">
      <p class="t-label">Reviews on sarkar.store</p>
      <h2 class="prv__title" id="prv-title"><span class="prv__avg">${escapeHtml(p.reviews.average)}</span><span class="prv__of">out of 5 · ${total} reviews</span></h2>
      <dl class="prv__bars">
        ${stars.map((n, i) => `<div class="prv__row">
          <dt>${5 - i}<span aria-hidden="true">★</span><span class="visually-hidden"> star${5 - i === 1 ? '' : 's'}</span></dt>
          <dd><span class="cmeter prv__meter" style="--v:${STAR_PCT[i] / 100}" aria-hidden="true"><i></i></span><span class="prv__n">${n.toLocaleString('en-IN')} <span>(${STAR_PCT[i]}%)</span></span></dd>
        </div>`).join('')}
      </dl>
      <p class="prv__note">Star counts and shares as printed on the product page, one-star reviews included.</p>
    </div>
    <div class="prv__list">
      <p class="t-label prv__lt">Written reviews</p>
      <ul class="prv__qs" role="list" id="prv-qs">${reviewTexts.map(quote).join('')}</ul>
      ${reviewTexts.length > FIRST ? `<button class="btn btn--ghost prv__more" type="button" aria-controls="prv-qs" aria-expanded="false">Show more reviews</button>` : ''}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  meterFill(el);
  const more = el.querySelector('.prv__more');
  more?.addEventListener('click', () => {
    const hidden = [...el.querySelectorAll('[data-more]')];
    const open = more.getAttribute('aria-expanded') === 'true';
    hidden.forEach((li) => { li.hidden = open; });
    more.setAttribute('aria-expanded', String(!open));
    more.textContent = open ? 'Show more reviews' : 'Show fewer';
    if (!open) hidden[0]?.querySelector('blockquote')?.setAttribute('tabindex', '-1');
    if (!open) hidden[0]?.querySelector('blockquote')?.focus({ preventScroll: true });
  });
}
