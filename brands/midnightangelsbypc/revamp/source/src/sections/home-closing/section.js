// Shopify port: sections/closing-cta.liquid (settings: line, two links). Home §12 (CRO H11): the page ends on a next step.
// The brand's own line "from Sleep to Slay" (logo script, brand.tagline) on blush; the proof line under the CTAs. The kinetic word replays SLEEP → SLAY only when tapped / clicked (morphWord, 1.1 s,
// back again on the next tap); nothing moves at rest. Reduced motion: SLAY at its final axes, no morph.
import { linkAttrs, countOf, formatPrice, getProduct, escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { gsap, morphWord, prefersReduced } from '../../lib/motion.js';

export function render() {
  const n = countOf('all-sleepwear-women');
  const tee = getProduct('pretty-gangsta-tshirt-pjs-by-pc');
  return `
<section class="closing" data-section="closing" aria-labelledby="closing-h">
  <div class="container closing__in">
    <button class="closing__wordbtn" type="button" data-morph aria-label="Play: Sleep to Slay"><span class="kinetic closing__word" data-word aria-hidden="true">SLEEP</span></button>
    <h2 class="t-h2 closing__h" id="closing-h">${escapeHtml(brand.tagline)}</h2>
    <div class="closing__ctas">
      <a class="btn btn--solid" ${linkAttrs('/collections/all-sleepwear-women')} data-track="home_close_shop">Shop women's PJs · <span class="t-num">${n}</span></a>
      <a class="btn btn--outline" ${linkAttrs('/collections/tshirt-pjs-by-pc')} data-track="home_close_tshirt">Shop T-shirt PJs · <span class="t-num">${formatPrice(tee.price_min)}</span></a>
    </div>
    <p class="closing__proof t-small">${escapeHtml(brand.proof.line)}<br>${escapeHtml(brand.policyLine)}</p>
  </div>
</section>`;
}

export function mount(el) {
  const word = el.querySelector('[data-word]');
  const btn = el.querySelector('[data-morph]');
  const tl = morphWord(word, { from: 'SLEEP', to: 'SLAY', axes: [{ wdth: 50, wght: 200 }, { wdth: 150, wght: 900 }], duration: 1.1, stagger: 0.04 });
  if (prefersReduced()) { btn.disabled = true; return; }
  let fwd = true;
  btn.addEventListener('click', () => {
    gsap.to(tl, { progress: fwd ? 1 : 0, duration: 1.1, ease: 'power2.inOut', overwrite: true });
    fwd = !fwd;
  });
}
