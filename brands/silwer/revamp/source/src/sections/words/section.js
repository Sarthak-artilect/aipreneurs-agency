// Shopify port: sections/proof.liquid (an image picker with a mobile crop; blocks: rating chips from each product's
// review metafields; review blocks: quote, name, product; expert blocks: name, role, credentials, quote, photo picker).
// Home 7 · Real walks · Real words (CRO H6). The eyebrow, the H2 and the ratings come first; then the brand's own
// badminton photo (source/assets/web/brand/home-image-3, a campaign banner), ungraded and uncaptioned, under the brand's
// sentence it illustrates, never next to a buyer's name: a ruled "Reviews and experts" head breaks it from the rail
// (fact check, fix round 2). Ratings per pair exactly as the live store shows them, with their count
// (lib/catalogue.js RATINGS); no store-wide average. Then one snap rail (page length): the three buyer reviews
// verbatim with the pair they are about, then the three experts verbatim with their credentials (initials until the
// client clears their photos: one placeholder line). Phones: the photo full bleed (390 × 234, cropped clear of the
// banner's white fade), the rail about 1.1 cards wide. Desktop: the header beside the photo, the six cards in a 3 × 2
// grid. Motion: in-view rise on every device (phones: the rail rises as one, data-reveal-rail; desktop: per card).
import { escapeHtml, img, needsInput } from '../../lib/data.js';
import { info, ratingHtml, ORDER } from '../../lib/catalogue.js';
import { REVIEWS, EXPERTS } from '../../lib/curation.js';

const ALT = 'A grey-bearded man lunging for a badminton shot on an outdoor court, in Silwer shoes';

export function render() {
  const chips = ORDER.map(info).map((x) => `<li class="wd__chip" data-series="${x.series.key}"><span class="wd__pair">${x.series.name} ${escapeHtml(x.colour)}</span> ${ratingHtml(x.rating)}</li>`).join('');
  const reviews = REVIEWS.map((r) => { const x = info(r.handle); return `<li class="wd__rev" data-reveal>
        <p class="wd__kind">Review</p>
        <blockquote class="wd__q"><p>“${escapeHtml(r.text)}”</p></blockquote>
        <p class="wd__who"><span class="wd__name">${escapeHtml(r.name)}</span> <span class="wd__on">Review of ${x.series.name} — ${escapeHtml(x.colour)}</span></p>
      </li>`; }).join('\n      ');
  const experts = EXPERTS.map((e) => `<li class="wd__ex" data-reveal>
        <div class="wd__exhead"><span class="wd__init" aria-hidden="true">${escapeHtml(e.initials)}</span><span><span class="wd__exname">${escapeHtml(e.name)}</span><span class="wd__exrole">${escapeHtml(e.cred)}</span></span></div>
        <blockquote class="wd__exq"><p>“${escapeHtml(e.text)}”</p></blockquote>
      </li>`).join('\n      ');
  return `<section class="wd section" id="words" aria-labelledby="wd-h">
  <div class="container wd__top">
    <div class="wd__head">
      <p class="t-eyebrow"><span class="num">04</span> · Real walks · Real words</p>
      <h2 class="t-h2 wd__h" id="wd-h">Shaped by science, design, and real-world feedback.</h2>
      <ul class="wd__chips" role="list" aria-label="Ratings on silwer.in, per pair">${chips}</ul>
    </div>
    <picture class="wd__photo">
      <source media="(min-width: 1024px)" srcset="${img('home-image-3-crop-1200.webp')} 1200w" sizes="56vw" width="1595" height="900">
      <img src="${img('home-image-3-crop-780.webp')}" srcset="${img('home-image-3-crop-390.webp')} 390w, ${img('home-image-3-crop-780.webp')} 780w" sizes="100vw" width="390" height="234" alt="${escapeHtml(ALT)}" loading="lazy" decoding="async">
    </picture>
  </div>
  <div class="container wd__rhead"><h3 class="wd__rh">Reviews and experts</h3></div>
  <ul class="wd__rail" role="list" aria-label="Buyer reviews, then three experts" data-reveal-group="90" data-reveal-rail>
      ${reviews}
      ${experts}
  </ul>
  <div class="container">
    <p class="wd__ph">${needsInput('Expert photos')}</p>
  </div>
</section>`;
}
