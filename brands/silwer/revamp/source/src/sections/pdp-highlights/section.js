// Shopify port: sections/product-highlights.liquid (heading, line, four icon + text blocks; a story heading + richtext;
// the "how to put it on" block: heading, closure line, feature heading + text, image).
// Product 3 · HIGHLIGHTS (CRO P13; footwear "how to put on"). Verbatim from the product's own page: "The Active
// Essential" (Ease: "The All-Day Essential") with its line and four highlights, each with one of the brand's own line
// icons (brand/home-image-5…8; the collar has none, so a line icon is drawn in the same 1.6 px stroke style); then the
// series' story heading and paragraph; then how to put it on: "Lacing: Set once, step in" with the Quick-Entry Collar
// card (-11) for Active, "Strap: Hook and loop" with the strap photo (-5) for Ease, each with the closure line from
// the Specifications and the collar text from "The Silwer Anatomy".
// Phones (fix round 1, page length): the how-to photo sits in a 40 % column beside its heading; the Active collar card
// is cropped 4:3 from the bottom, which drops its baked-in header (8–9 px copy repeating the HTML beside it); the story
// paragraph clamps to 3 lines with "Read more" (html.js, from the first paint; without JS the paragraph is in full).
// Motion: in-view reveals (initReveals), the same on phones.
import { escapeHtml, img, srcset } from '../../lib/data.js';
import { info } from '../../lib/catalogue.js';
import { content } from '../../lib/product-content.js';
import grounds from '../../lib/grounds.json';

// The collar: an opening seen from above with an arrow in, drawn like the brand's icons (1.6 px round strokes)
const COLLAR = '<svg class="hl__svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 33c3-9 9-14 17-14h7c4 0 6 3 6 6v4c0 3-2 5-5 5H12c-2 0-3-1-3-1z"/><path d="M26 19c0-3 2-5 5-5h3c3 0 5 2 5 5"/><path d="M33 4v9M29 9l4 4 4-4"/></svg>';
const iconHtml = (i) => (i === 'collar' ? COLLAR : `<img src="${img(`icon-${i}-128.webp`)}" width="64" height="64" alt="" loading="lazy" decoding="async">`);

export function render({ handle }) {
  const x = info(handle);
  const c = content(handle);
  const e = c.essential, p = c.putOn;
  const photo = `${x.handle}-${p.img}`;
  return `<section class="hl section" id="highlights" data-series="${x.series.key}" aria-labelledby="hl-h">
  <div class="container">
    <div class="hl__top">
      <h2 class="t-h3 hl__h" id="hl-h">${escapeHtml(e.h)}</h2>
      <p class="hl__line">${escapeHtml(e.line)}</p>
    </div>
    <ul class="hl__list" role="list" data-reveal-group="80">
      ${e.points.map((pt) => `<li class="hl__i" data-reveal><span class="hl__ic">${iconHtml(pt.icon)}</span><span class="hl__t">${escapeHtml(pt.text)}</span></li>`).join('\n      ')}
    </ul>
    <div class="hl__story" data-reveal>
      <h3 class="t-h4 hl__sh">${escapeHtml(c.story.h)}</h3>
      <p class="hl__sp" id="hl-sp" data-hl-clamp>${escapeHtml(c.story.p)}</p>
      <button class="hl__more" type="button" aria-expanded="false" aria-controls="hl-sp" data-hl-more data-track="product_story_read">Read more</button>
    </div>
    <div class="hl__on" data-reveal>
      <div class="hl__onmedia" style="--g:${grounds[photo] || 'var(--paper)'}">
        <img src="${img(`${photo}-780.webp`)}" srcset="${srcset(photo, [780, 1200])}" sizes="(min-width: 1024px) 40vw, 100vw" width="1200" height="1500" alt="${escapeHtml(p.alt)}" loading="lazy" decoding="async">
      </div>
      <div class="hl__onhead">
        <p class="t-eyebrow">How to put it on</p>
        <h3 class="t-h3 hl__onh">${escapeHtml(p.h)}</h3>
      </div>
      <div class="hl__oncopy">
        <p class="hl__closure">${escapeHtml(p.closure)}</p>
        ${p.opening ? `<p class="hl__closure">${escapeHtml(p.opening)}</p>` : ''}
        ${p.slip ? `<p class="hl__op">${escapeHtml(p.slip)}</p>` : ''}
        <p class="hl__feat"><strong>${escapeHtml(p.feature.h)}</strong> ${escapeHtml(p.feature.p)}</p>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // Read more (phones): the clamp and the button are CSS from the first paint (html.js), so mounting moves nothing
  // (Measured's scroll positions below are measured before this runs); the story is always over 3 lines at ≤ 1023 px.
  const sp = el.querySelector('[data-hl-clamp]');
  const more = el.querySelector('[data-hl-more]');
  more.addEventListener('click', () => {
    const open = !sp.classList.contains('is-open');
    sp.classList.toggle('is-open', open);
    more.setAttribute('aria-expanded', String(open));
    more.textContent = open ? 'Read less' : 'Read more';
  });
}
