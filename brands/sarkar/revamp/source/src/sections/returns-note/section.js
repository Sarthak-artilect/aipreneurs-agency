// Shopify port: sections/collection-policy-note.liquid (richtext blocks: label + text; shop.policies.refund_policy link;
// email from settings). DESIGN-DIRECTION §5 Collection #8 (Underneat returns-note pattern): the refund policy and the
// 48-hour claim window, verbatim from content/pages__refund-policy.md via lib/brand.js policies.returns. The live
// policy offers no refunds (gift code instead): it is stated plainly, not hidden. Support number: needs client input
// (two numbers on the live site). Ebony square. Static.
import './section.css';
import { brand, policies } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';

const R = policies.returns.lines;

export function render() {
  const cells = [
    { lab: 'Refunds', text: `${R[0]} ${R[2]}` }, // + the no-returns sentence, verbatim (Run C fact-check)
    { lab: 'Damaged, defective or incorrect', big: '48', unit: 'hours', text: `${R[3]} ${R[1]}` },
  ];
  return `<section class="rnote" id="returns" data-square="dark" aria-labelledby="rnote-title">
  <div class="container">
    <header class="rnote__head">
      <p class="t-label">Before you buy</p>
      <h2 class="rnote__title" id="rnote-title">Refunds &amp; claims</h2>
    </header>
    <ul class="rnote__grid" role="list">
      ${cells.map((c, i) => `<li class="rnote__cell">
        <p class="rnote__lab"><span class="board-label">${['e', 'f'][i]}8</span><span class="t-label">${escapeHtml(c.lab)}</span></p>
        ${c.big ? `<p class="rnote__big" aria-hidden="true">${c.big}<span>${c.unit}</span></p>` : ''}
        <p class="rnote__text">${escapeHtml(c.text)}</p>
      </li>`).join('')}
    </ul>
    <details class="rnote__more">
      <summary><span class="board-label">g8</span><span class="t-label">What you need</span><span class="rnote__plus" aria-hidden="true">+</span></summary>
      <ul class="rnote__text rnote__list">${policies.returns.needs.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
      <div class="rnote__foot">
        <p class="rnote__res">${escapeHtml(R[5])}</p>
        <p class="rnote__links">
          <a class="link-underline" href="mailto:${brand.contact.email}">${brand.contact.email}</a>
          <a class="link-underline" ${linkAttrs('/pages/refund-policy')}>Refund Policy <span aria-hidden="true">→</span></a>
        </p>
      </div>
    </details>
  </div>
</section>`;
}
