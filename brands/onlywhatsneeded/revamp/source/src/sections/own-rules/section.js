// Platform port: CALL_TO_ACTION → custom rich-text list. Shopify-style: sections/own-rules.liquid (text blocks).
// OWN Rules (DESIGN-DIRECTION §5 home row 10, §4.3). The 7 rules verbatim from content/pages__our-story.md, numbered as
// label fine print. Rule 4 (the label is larger than FSSAI's minimum font size) is set largest in the chapter grotesque (Archivo
// 800 at wdth 100, like the chapter heads) and widens on entry like them. A hidden copy at the final width holds its height, so widening never shifts the page.
import { brand } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { lines } from '../../lib/chapter.js';

export function render() {
  return `
<section class="rules section" aria-labelledby="rules-h">
  <div class="container">
    <p class="t-eyebrow">From our story</p>
    <h2 class="rules__h t-display" id="rules-h" data-reveal="widen">${lines(['OWN Rules'])}</h2>
    <ol class="rules__list" role="list" data-reveal-group="90">
      ${brand.rules.map((r, i) => `<li class="rule${i === 3 ? ' rule--big' : ''}" data-reveal>
        <span class="rule__n t-num">Rule ${i + 1}</span>
        ${i === 3
          ? `<p class="rule__t rule__t--big"><span class="rule__ghost" aria-hidden="true" style="visibility:hidden">${escapeHtml(r)}</span><span class="rule__live" data-reveal="widen">${escapeHtml(r)}</span></p>`
          : `<p class="rule__t">${escapeHtml(r)}</p>`}
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}
