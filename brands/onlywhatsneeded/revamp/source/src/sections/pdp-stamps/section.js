// Shopify port: sections/batch-report.liquid (7 test blocks; the stamp is snippets/stamp.liquid). Platform port:
// TEST_RESULTS + MEDIA_WITH_FOOTER_SLIDER "7 Level Batch Testing", merged (P-7).
// SIGNATURE 7, Seven Stamps (DESIGN-DIRECTION §4.7, §5 product row 4; V2-PLAN root cause 5 and §5 Product).
// A full-width whey-blue world. The pack's top band "7 Critical Lab Tests PASSED" (printed on every pouch; footnote)
// is rebuilt as live HTML and grows into a 7-row ruled batch report: the 7 tests in live order
// (content/product__whey-protein-2.md) with their explanations verbatim (content/pages__testing-proof.md, lib/brand.js).
// A reading line passes down the report; each row it crosses is stamped PASSED once (the shared stamp component,
// 96 x 40 on desktop, 64 x 28 on phones; 280 ms, --ease-stamp) and the counter steps 0/7 → 7/7 (lib/stamps.js
// sevenStamps). V2: rows print at full contrast (ink on paper) from the start; only the stamp is the state change.
// No pin on any device (V2: no empty spacer): the line is CSS-sticky at 62 % of the viewport and the rows press as
// they scroll under it (the line lives inside the rows list, so it never runs past row 07 into the foot); on phones it
// carries its own n/7 readout, so the count is always in view. Desktop adds the band's flight: it holds on the pack's
// printed strip for the first ~240 px of scroll, then lifts off and grows into the report (lib/stamps.js).
// Server HTML = end state: all 7 stamped, counter 7/7.
// The stamp says only PASSED (the brand's own word); no result values (not in source/). Every row links to the
// published results (/habit/honest-report). The heading is real text; the counters are aria-hidden.
import { escapeHtml } from '../../lib/data.js';
import { brand, tests, faqs, reportsHref } from '../../lib/brand.js';
import { titles } from '../../lib/pdp.js';
import { stamp } from '../../lib/components/stamp.js';
import { sevenStamps } from '../../lib/stamps.js';
import { afterLCP, isPhone } from '../../lib/motion.js';

const out = '<span class="visually-hidden"> (opens the live site)</span>';

export function render() {
  const fail = faqs.find((f) => f.q.startsWith('What if a batch fails'));
  const n = tests.length;
  return `
<section class="stamps" id="stamps" data-stamps data-pack="whey" aria-labelledby="stamps-band stamps-h" tabindex="-1">
  <div class="container stamps__in">
    <header class="stamps__head">
      <p class="t-eyebrow stamps__eye"><span class="t-num">${escapeHtml(titles.testing)}</span></p>
      <h2 class="stamps__h t-display" id="stamps-h" data-reveal="widen"><span class="line">Every batch</span><span class="line">tested.</span><span class="line">Every result</span><span class="line">public</span></h2>
      <p class="stamps__count t-num" aria-hidden="true"><span data-stamp-counter>${n}/${n}</span><span class="stamps__countl">tests</span></p>
    </header>
    <div class="sreport" data-stamp-band>
      <h3 class="sreport__band t-mono" id="stamps-band" data-stamp-head><span class="sreport__seven t-num">7</span> <span>${escapeHtml(brand.lines.sevenPassed.text.replace(/^7\s*/, ''))}<sup class="fn fn--dag" aria-hidden="true">†</sup></span><span class="sreport__tick" aria-hidden="true">✓</span></h3>
      <ol class="sreport__rows" role="list" aria-label="The ${n} tests every batch passes">
        <li class="sreport__line" data-reading-line aria-hidden="true" role="presentation"><span class="sreport__tag sreport__tag--d t-mono">Reading</span><span class="sreport__tag sreport__tag--m t-mono"><b data-line-n>${n}</b>/${n}</span></li>
        ${tests.map((t, i) => `<li class="srow" data-stamp-row>
          <details class="srow__d">
            <summary class="srow__s">
              <span class="srow__n t-num">${String(i + 1).padStart(2, '0')}</span>
              <span class="srow__name">${escapeHtml(t.name)}</span>
              <span class="srow__res"><span class="visually-hidden">Result: passed.</span>${stamp({ press: false, attrs: 'data-stamp' })}</span>
              <span class="srow__plus" aria-hidden="true"></span>
            </summary>
            <div class="srow__body">
              <p class="srow__text">${escapeHtml(t.text)}</p>
              <a class="srow__link t-mono" href="${reportsHref}" target="_blank" rel="noopener">View results<span class="visually-hidden"> for ${escapeHtml(t.name)}</span> <span aria-hidden="true">↗</span>${out}</a>
            </div>
          </details>
        </li>`).join('')}
      </ol>
      <div class="sreport__foot">
        <a class="btn btn--solid sreport__all" href="${reportsHref}" target="_blank" rel="noopener">${escapeHtml(titles.viewResults)}${out}</a>
        <p class="sreport__nabl">${escapeHtml(brand.lines.nabl.text)}</p>
      </div>
      <p class="sreport__note t-mono"><span aria-hidden="true">† </span>“${escapeHtml(brand.lines.sevenPassed.text)}” is printed on the front of every pouch (pack photo: Whey Concentrate Cocoa 1 kg).</p>
    </div>
    ${fail ? `<p class="stamps__fail t-mono"><span>${escapeHtml(fail.q)}</span> <b>${escapeHtml(fail.a.split('. ')[0])}.</b></p>` : ''}
  </div>
</section>`;
}

export function mount(el) {
  // Desktop: explanations open (the pinned report shows them); phones keep them tap-to-open so the report stays short.
  if (!isPhone()) el.querySelectorAll('.srow__d').forEach((d) => { d.open = true; });
  const lineN = el.querySelector('[data-line-n]');
  // Desktop: the report's band lifts off the PASSED band printed on the hero cut-out (FLIP from gallery tile 1's image).
  afterLCP(() => {
    if (lineN) lineN.textContent = '0';
    sevenStamps(el, { lineAt: 'top 62%', entryAt: 1, entryEnd: 'top 40%', hold: 0.45, from: document.querySelector('[data-gal] .gal__img--cut'),
      onPress: (pressed) => { if (lineN) lineN.textContent = pressed; } });
    if (!el.classList.contains('is-armed') && lineN) lineN.textContent = el.querySelectorAll('[data-stamp-row]').length; // static: end state
  });
}
