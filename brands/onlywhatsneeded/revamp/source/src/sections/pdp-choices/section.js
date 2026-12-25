// Platform port: MEDIA_SLIDER "The choices we made together" (snap rail). Shopify-style: sections/vote-cards.liquid.
// DESIGN-DIRECTION §5 product row 7. Title verbatim (pages.json). The live slides were not captured, so the rail holds
// the one co-creation fact about this product that is in source/ (the whey-or-plant poll, read from
// brand/home-image-20.webp: footnote) and one visible note for the other two cards. Votes are not live here: Vote now links out.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { votes, voteHref } from '../../lib/brand.js';
import { srcMark, liveLink } from '../../lib/chapter.js';
import { titles } from '../../lib/pdp.js';
import { pdpHead, titleLines } from '../../lib/pdp-ui.js';
import { meterFill, afterLCP } from '../../lib/motion.js';

export function render() {
  const { poll } = votes;
  return `
<section class="psec pcho" id="choices" data-pack="whey" aria-labelledby="cho-h">
  <div class="container">
    ${pdpHead('cho-h', 'Built by votes', titleLines(titles.choices))}
    <ul class="pcho__rail" role="list" aria-label="Vote cards">
      <li class="pcho__card">
        <figure class="poll pcho__poll">
          <figcaption class="poll__q t-mono">${escapeHtml(poll.q)}${srcMark(poll.source)}</figcaption>
          ${poll.options.map((o) => `<div class="poll__row cmeter" style="--v:${o.pct / 100}">
            <span class="poll__fill" aria-hidden="true"></span><span class="poll__label">${escapeHtml(o.label)}</span><span class="poll__pct t-num">${o.pct}%</span>
          </div>`).join('')}
          <p class="poll__note">${escapeHtml(poll.note)}</p>
        </figure>
      </li>
    </ul>
    <p class="pcho__more t-mono">${needsInput('the other 2 vote cards and the poll date')}</p>
    <div class="btn-row">${liveLink(voteHref, 'Vote now')}</div>
    <p class="pcho__live t-mono">Votes are counted on the live site; nothing here is a live vote.</p>
  </div>
</section>`;
}

export function mount(el) { afterLCP(() => meterFill(el)); }
