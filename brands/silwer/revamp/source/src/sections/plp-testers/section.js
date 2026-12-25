// Shopify port: sections/tester-notes.liquid (blocks: quote, name, city, tag).
// Collection 6 · Tester notes (DESIGN-DIRECTION §5; audit C-10: the live catalogue showed prototype testers as if they
// were buyers). Three notes verbatim from content/collections__all.md, each tagged as a tester's (lib/curation.js
// PLP_TESTERS), under Our Story's own line "We asked for complaints, not compliments, and we got them."
// (content/pages__our-story.md). No star rating attaches to a tester note. Each card opens on the tester's own photo
// (4:5), the one the live catalogue shows beside the same note (lib/curation.js; client to confirm use). Phones: a snap
// rail about 1.1 cards wide that rises as one group (data-reveal-rail); desktop: three across, a 90 ms stagger. No CTA
// (quiet chapter). Photos lazy, with width and height; phones load the 480 file (≈ 1.5× density) to keep the page
// inside its image budget (DESIGN-DIRECTION §4 performance), desktop the 720 file on 2× screens.
import { escapeHtml, img, srcset, lqipStyle } from '../../lib/data.js';
import { PLP_TESTERS, VERSION8 } from '../../lib/curation.js';

const photo = (t) => `<div class="plt__ph"${lqipStyle(`${t.photo}-480.webp`)}><img src="${img(`${t.photo}-480.webp`)}" srcset="${srcset(t.photo, [480, 720])}" sizes="(min-width: 1024px) 360px, 240px" width="480" height="600" alt="${escapeHtml(t.alt)}" loading="lazy" decoding="async"></div>`;

export function render() {
  const notes = PLP_TESTERS.map((t) => `<li class="plt__i" data-reveal>
        ${photo(t)}
        <div class="plt__b">
          <p class="plt__tag">${escapeHtml(t.tag)}</p>
          <blockquote class="plt__q"><p>“${escapeHtml(t.text)}”</p></blockquote>
          <p class="plt__who"><span class="plt__name">${escapeHtml(t.name)}</span> <span class="plt__city">${escapeHtml(t.city)}</span></p>
        </div>
      </li>`).join('\n      ');
  return `<section class="plt section" id="tester-notes" aria-labelledby="plt-h">
  <div class="container">
    <p class="t-eyebrow">Tester notes</p>
    <h2 class="t-h3 plt__h" id="plt-h">${escapeHtml(VERSION8.complaints)}</h2>
  </div>
  <ul class="plt__rail" role="list" data-reveal-group="90" data-reveal-rail>
      ${notes}
  </ul>
</section>`;
}
