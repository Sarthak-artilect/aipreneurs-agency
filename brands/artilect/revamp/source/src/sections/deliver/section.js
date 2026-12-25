// Next port: site/src/components/home/Deliver.tsx. Shopify port: n/a (Next.js site).
// §5.7: How we deliver, on Sand. A vertical list (not five columns): the duration figure in Umber at display size on the
// left, the step's title and summary on the right, an Ochre 2 px rule between rows. Verbatim from process.ts. Quiet reveals.
import './section.css';
import { deliver as D } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';

export function render() {
  const steps = D.steps.map((s, i) => `
      <li class="step" data-reveal>
        <p class="step__dur">${escapeHtml(s.duration)}</p>
        <div class="step__body">
          <h3 class="step__title"><span class="step__n">${i + 1}</span>${escapeHtml(s.title)}</h3>
          <p class="step__sum">${escapeHtml(s.summary)}</p>
        </div>
      </li>`).join('');
  return `
<section class="deliver" id="deliver" data-section="deliver" data-world="sand">
  <div class="wrap">
    <div class="deliver__head">
      <h2 class="t-h2" data-reveal>${escapeHtml(D.title)}</h2>
      <p class="deliver__lead" data-reveal>${escapeHtml(D.leadIn)}</p>
    </div>
    <ol class="deliver__steps" role="list" data-reveal-group="90">${steps}
    </ol>
  </div>
</section>`;
}
