// Shopify port: sections/product-reviews.liquid (the reviews app's summary + list widget).
// Product 7 · Reviews (DESIGN-DIRECTION §5 Product row 7; CRO P15, the P4 anchor). Only what exists, verbatim:
//   - the score and count the store prints on this product's card ("4.9 (310)", data.js RATINGS; the page also badges a
//     second count, e.g. Natural Radiance "193 reviews": "count: client to confirm", missing.md note 3);
//   - Natural Radiance only: the live widget's distribution, 5★ 271 · 4★ 34 · 3★ 5 · 2★ 0 · 1★ 0 (= 310; audit
//     audit/cro-probe/live-dom-check.json, CRO-SPEC §1). No other product's distribution was captured, so none is shown;
//   - the brand's own "<child>'s mother says –" quotes (content/home__testimonials.md, first names as on the live home
//     page, client question 6), under the caption "What parents say about Mishmash · as shown on our home page" (they
//     are not this product's reviews): makeup pages Naisha, Riya and Yamee (they speak of colours and makeup), body care
//     Saksham (the personal care range); none on the pouch;
//   - the stars fill to the score (4.5 → 90 % of five stars), never five solid stars for a 4.5;
//   - no dated reviews: none is in source/ (the two names the CRO spec quoted from a live screenshot are not in the
//     crawl; dropped, CRO-SPEC P15), so the list keeps the placeholder "[reviews export: needs client input]". The one
//     review each page prints under its button sits in Highlights (row 3), captioned as shown on the product pages.
// "Write a review" → toast (preview only). Desktop: the summary left, the quotes right. No motion beyond the reveal.
import { escapeHtml, needsInput, NR } from '../../lib/data.js';
import { pdp } from '../../lib/pdp.js';

const DIST = { [NR]: [271, 34, 5, 0, 0] };
const MOTHERS = {
  naisha: ['Naisha’s mother says –', 'These colours are so soft and playful. She loves mixing shades and creating her own little looks. It’s become our favourite playtime ritual!'],
  riya: ['Riya\'s mother says –', 'I was surprised at how smooth and gentle the makeup feels. The colours show beautifully and wash off easily. Perfect for kids.'],
  // Yamee, not Meher, on product pages (close-out, 3): Meher's "don't irritate the skin" is a no-irritation line, which the
  // product pages cut from the brand's own copy too
  yamee: ['Yamee\'s mother says –', 'The sparkles are just the right amount. Fun but not too much. She feels so happy dressing up and trying new looks on her own.'],
  saksham: ['Saksham\'s mother says –', 'The personal care range is so gentle and comforting. His skin feels soft and nourished, even with daily use.'],
};

export function render({ handle }) {
  const m = pdp(handle);
  const r = m.rating;
  const dist = DIST[handle];
  const quotes = m.isPouch ? [] : m.isBody ? [MOTHERS.saksham] : [MOTHERS.naisha, MOTHERS.riya, MOTHERS.yamee];
  return `<section class="prv section" id="reviews" data-section="reviews" aria-labelledby="prv-h">
  <div class="container prv__in">
    <div class="prv__left">
      <h2 class="t-h2 prv__h" id="prv-h">Reviews</h2>
      <div class="prv__card">
        ${r ? `<p class="prv__score"><span class="prv__big num">${r.value}</span><span class="prv__stars" aria-hidden="true" style="--fill:${((Number(r.value) / 5) * 100).toFixed(1)}%">★★★★★</span><span class="prv__n"><span class="num">${r.count}</span> reviews</span><span class="visually-hidden">Rated ${r.value} out of 5 from ${r.count} reviews</span></p>
        <p class="prv__src">Count: client to confirm.</p>` : `<p class="prv__src">The store prints no rating for this product.</p>`}
        ${dist ? `<ol class="prv__bars" role="list" aria-label="Reviews by stars" data-reveal>
          ${dist.map((n, i) => `<li class="prv__bar"><span class="prv__bl">${5 - i}★</span><span class="prv__track"><span class="prv__fill" style="--w:${((n / r.count) * 100).toFixed(1)}%"></span></span><span class="prv__bn num">${n}</span></li>`).join('\n          ')}
        </ol>` : ''}
        <p class="prv__ni">${needsInput('reviews export')}</p>
        <button class="btn btn--ghost btn--sm prv__write" type="button" data-toast="Writing a review is not part of this preview" data-track="pdp_review_write">Write a review</button>
      </div>
    </div>
    ${quotes.length ? `<div class="prv__qs">
    <p class="prv__qcap">What parents say about Mishmash · as shown on our home page</p>
    <ul class="prv__quotes" role="list" aria-label="What parents say about Mishmash" data-reveal-group="90">
      ${quotes.map(([who, q]) => `<li class="mq prv__q" data-reveal><p class="mq__who">${escapeHtml(who)}</p><blockquote><p>“${escapeHtml(q)}”</p></blockquote></li>`).join('\n      ')}
    </ul>
    </div>` : ''}
  </div>
</section>`;
}
