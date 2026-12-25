// Shopify port: sections/finder.liquid (blocks: answer text + product). Home 3 "Which one is yours?" (CRO-SPEC H3, C6 lite).
// Four quiz tiles: the quiz's own answers (content/pages__fix-your-breathing-quiz.md, Q1 answers A, B, D, and
// the age question's answer "Below 12"), each mapped to the quiz's own result, then "→ product · from price" and its review
// count. Each tile carries its product's packshot at the top (PM pass 2026-11-26: painted at once, no reveal, never lazy:
// the tiles sit in the first two screens) and, where the product has packs, its per-strip price (computed from the listed
// prices). The whole tile opens the product; the ringed "+" (bottom-right corner of the packshot) quick-adds it (or opens the pack sheet). 2 × 2 on phones.
// No symptom photos, no condition names, no "Fix Now".
// Calm until touched: a quiet reveal; on hover the chip fills with the passage cyan.
import { escapeHtml, linkAttrs, img } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { priceHtml, quickAdd } from '../../lib/card.js';
import { liveLink, LIVE_MARK } from '../../lib/shell.js';

const NEEDS = [
  { need: 'A blocked or tight-feeling nose', handle: 'pureflow-nasal-strips' },
  { need: 'Sleeping with my mouth open', handle: 'pureflow-mouth-tape' },
  { need: 'Both nasal airflow and mouth breathing', handle: 'diwali-sleep-bundle' },
  { need: 'Below 12', handle: 'pureflow-junior-nasal-strips', q: 'What is your age?' },
];

const chip = ({ need, handle, q }) => {
  const c = cardData(handle);
  const add = quickAdd(c, 'home_card_add', 'mcard__add').replace('class="srow__sold', 'class="fy__sold');
  const unit = c.multi && c.perUnit ? c.perUnit.short : '';
  const pic = c.img ? `<div class="fy__media fy__media--${c.surface} card--${c.surface}"><img src="${img(c.img.small)}" width="${c.img.width}" height="${c.img.height}" alt="${escapeHtml(c.img.alt)}" decoding="async">${add}</div>` : '';
  return `<li class="fy__chip" data-handle="${escapeHtml(handle)}">
    ${pic}
    ${q ? `<p class="fy__qq t-readout">${escapeHtml(q)}</p>` : ''}
    <p class="fy__need">“${escapeHtml(need)}”</p>
    <p class="fy__to"><span class="fy__arrow" aria-hidden="true">→</span><a class="fy__link" ${linkAttrs(c.live)} data-track="home_finder_pick">${escapeHtml(c.title)}${c.href ? '' : LIVE_MARK}</a></p>
    ${unit ? `<p class="fy__unit t-readout">${escapeHtml(unit)}</p>` : ''}
    <div class="fy__foot"><div class="fy__buy"><p class="fy__price">${priceHtml(c)}</p>${c.reviews ? `<p class="fy__rev t-readout">${c.reviews} reviews</p>` : ''}</div></div>
  </li>`;
};

export function render() {
  return `
<section class="fy section" data-section="finder" aria-labelledby="fy-h">
  <div class="container">
    <div class="fy__head">
      <p class="t-eyebrow">What would you most like to improve?</p>
      <h2 class="t-h2" id="fy-h">Which one is yours?</h2>
    </div>
    <ul class="fy__grid" role="list">
      ${NEEDS.map(chip).join('')}
    </ul>
    <p class="fy__more">${liveLink('/pages/fix-your-breathing-quiz', 'Take the 5-question quiz', 'link-arrow').replace('<a ', '<a data-track="home_finder_quiz" ')}</p>
  </div>
</section>`;
}
