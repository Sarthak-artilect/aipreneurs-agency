// Shopify port: sections/test-readouts.liquid (blocks: readout value + label; richtext limits; links). Home 8
// "Measured, not promised" (CRO-SPEC H5, H6, add-on "test beside the claim"). Every number and line is verbatim from
// content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md, with its limits in the same card,
// placed above the readouts (the article's own "The results below…" sentence).
// Motion: countUp once on enter (percentages from 0; cm² from the 0.64 baseline, never from zero). Screen readers get the
// final values at once. Reduced motion: final values.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { liveLink } from '../../lib/shell.js';
import { countUp } from '../../lib/motion.js';

const ARTICLE = '/blogs/news/we-tested-our-nasal-strips-on-36-people-here-s-what-we-found';
const READOUTS = [
  { to: 28.4, d: 1, pre: '+', suf: '%', label: 'Average increase in minimum nasal cross-sectional area', extra: { from: 0.64, to: 0.82, d: 2, suf: ' cm²', lead: '0.64 cm² → ' } },
  { to: 27.8, d: 1, pre: '−', suf: '%', label: 'Average reduction in measured nasal resistance' },
  { to: 38.5, d: 1, pre: '+', suf: '%', label: 'Average increase in peak nasal inspiratory flow' },
  { to: 97.2, d: 1, pre: '', suf: '%', label: 'Functionally attached after 8 hours' },
  { to: 0, d: 0, pre: '', suf: '', label: 'Moderate/severe skin reactions observed' },
];

export function render() {
  return `
<section class="msr section" data-section="measured" aria-labelledby="msr-h">
  <div class="container">
    <div class="msr__card">
      <div class="msr__head">
        <p class="t-eyebrow">PureFlow Pro · 36 adults · internal testing</p>
        <h2 class="t-h2" id="msr-h">Measured, not promised</h2>
        <p class="msr__lead">“We Tested Our Nasal Strips on 36 People. Here’s What We Found.” Each participant acted as their own control.</p>
      </div>
      <div class="msr__limits">
        <p>The results below come from our own internal product-development testing. This was not a clinical trial, was not independently conducted, and has not been peer reviewed.</p>
        <p>These numbers are averages from our internal testing and should not be interpreted as results every user will experience.</p>
      </div>
      <ul class="msr__list" role="list">
        ${READOUTS.map((r, i) => `<li class="msr__i readout">
          <p class="msr__v" data-count-i="${i}">${r.pre}${r.to.toFixed(r.d)}${r.suf}</p>
          <p class="msr__l">${escapeHtml(r.label)}</p>
          ${r.extra ? `<p class="msr__x t-readout">${r.extra.lead}<span data-count-x>${r.extra.to.toFixed(2)}${r.extra.suf}</span></p>` : ''}
        </li>`).join('')}
      </ul>
      <p class="msr__links">
        <a class="link-arrow" ${linkAttrs('/products/pureflow-nasal-strips')} data-track="home_measured_pdp">See how we measured it</a>
        ${liveLink(ARTICLE, 'Read the full test', 'link-arrow').replace('<a ', '<a data-track="home_measured_article" ')}
      </p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelectorAll('[data-count-i]').forEach((v) => {
    const r = READOUTS[Number(v.dataset.countI)];
    countUp(v, { to: r.to, decimals: r.d, prefix: r.pre, suffix: r.suf });
  });
  const x = el.querySelector('[data-count-x]');
  const e = READOUTS[0].extra;
  countUp(x, { from: e.from, to: e.to, decimals: e.d, suffix: e.suf });
  // The link goes to the product page's proof card ("The narrowest point", §4.4).
  const a = el.querySelector('[data-track="home_measured_pdp"]');
  if (a && a.getAttribute('href') && a.getAttribute('href') !== '#') a.setAttribute('href', `${a.getAttribute('href')}#narrowest-point`);
}
