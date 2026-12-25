// Shopify port: sections/product-layers.liquid (image + blocks: layer name, brand words, band polygon; steps richtext).
// Product 5 "How it works" beside "Layer by layer" (DESIGN-DIRECTION §4.6, §5 Product row 5; CRO-SPEC add-ons "how it
// works in 3 steps", "how to apply").
// The brand's own exploded render (products/pureflow-nasal-strips-19.webp, cropped right of its labels, callout arrows
// and markers, so its "12 hr hold" label is out of frame: scripts/pdp-crops.mjs, -19-lyr) on --lab. Three live-text labels name the layers in the render's
// own words ("Non Woven Fabric, breathable", "Hypoallergenic support layer", "Hypoallergenic, sweatproof, strong glue",
// without its hold-time line; "Hypoallergnic" shown as "Hypoallergenic", on the client's sign-off list) with the product
// page's material line "Soft hypoallergenic non-woven fabric"; layer 02 carries the product page's own words beside the
// render, "PureFlow Pro uses multi-layer tension-release technology to gently lift and open your nasal passages" (cut
// before its "47% more oxygen" clause, which is not used; no spring count: single vs two is an open question in
// lib/brand.js); the adhesive carries the FAQ's "Will My Skin Peel Off?" answer (content/pages__faq.md).
// Motion. Desktop (≥ 768 px): the figure (46vw, at most 600 px, left-aligned with the H2) is sticky in the left column;
// as each label crosses 45 % of the screen height its band lights and the other two dim to .35 (no seam on desktop: a
// line across the render read as part of the drawing; phones keep the 3 px flow seam on the lit band's edges) (a --lab veil at .65; one SVG polygon per band, drawn in the
// crop's own pixels, so the bands follow object-fit; --t-base transitions).
// Phones: no sticky; at 50 % visibility the bands light in turn 1 → 2 → 3 (700 ms each, playInView) with the matching
// label underlined, ending with all three lit; tap a label to light its band. Reduced motion: all three lit.
import { escapeHtml, img } from '../../lib/data.js';
import { gsap, mm, ScrollTrigger, playInView, prefersReduced, PIN_MQ, PHONE_MQ } from '../../lib/motion.js';

// Each band: the layer's region in the 792 × 790 crop, as a polygon in its pixels (the layers lie on a diagonal).
const W = 792, H = 790;
const LAYERS = [
  { name: 'Non Woven Fabric, breathable', line: 'Soft hypoallergenic non-woven fabric', poly: '0,0 792,0 792,205 0,350' },
  { name: 'Hypoallergenic support layer', line: 'PureFlow Pro uses multi-layer tension-release technology to gently lift and open your nasal passages.', poly: '0,350 792,205 792,410 0,553' },
  { name: 'Hypoallergenic, sweatproof, strong glue', line: 'The adhesive is hypoallergenic and designed for sensitive skin, so it removes easily without causing irritation or peeling.', poly: '0,553 792,410 792,790 0,790' },
];
/* The lit band's seam: a 3 px flow line on each edge it shares with another band (the diagonals between the layers). */
const CUTS = ['0,350 792,205', '0,553 792,410'];
const seams = (i) => [i > 0 ? CUTS[i - 1] : null, i < CUTS.length ? CUTS[i] : null].filter(Boolean).map((c) => `<polyline class="lyr__seam" points="${c}"/>`).join('');
const STEPS = [
  'Make sure your nose is clean and dry to ensure optimal adhesion.',
  'Remove the backing from the strip.',
  'Position the strip across the bridge of your nose, ensuring it is centered and firmly in place.',
];

export function render() {
  return `
<section class="lyr" data-section="pdp-layers" aria-labelledby="lyr-h">
  <div class="container">
    <div class="lyr__head">
      <p class="t-eyebrow">Next-Gen Nasal Tech</p>
      <h2 class="t-h2" id="lyr-h">Layer by layer</h2>
    </div>
    <div class="lyr__grid">
      <figure class="lyr__fig" data-lit="all">
        <div class="lyr__img">
          <img src="${img('pureflow-nasal-strips-19-lyr-w640.webp')}" srcset="${img('pureflow-nasal-strips-19-lyr-w640.webp')} 640w, ${img('pureflow-nasal-strips-19-lyr.webp')} 792w" sizes="(min-width: 768px) 46vw, 100vw" width="${W}" height="${H}" alt="The PureFlow Pro strip drawn apart in three layers: a black non-woven top, the support layer with its spring, and the adhesive layer" loading="lazy" decoding="async">
          <svg class="lyr__bands" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            ${LAYERS.map((l, i) => `<g class="lyr__band" data-band="${i}"><polygon class="lyr__veil" points="${l.poly}"/></g>`).join('')}
            ${LAYERS.map((l, i) => `<g class="lyr__seams" data-seam="${i}">${seams(i)}</g>`).join('')}
          </svg>
        </div>
        <figcaption class="lyr__cap">The brand’s drawing of the strip, layers apart.</figcaption>
      </figure>
      <ol class="lyr__labels" role="list">
        ${LAYERS.map((l, i) => `<li class="lyr__label" data-label="${i}">
          <button class="lyr__btn" type="button" data-light="${i}" aria-pressed="false"><span class="lyr__n t-mono" aria-hidden="true">0${i + 1}</span><span class="lyr__name">${escapeHtml(l.name)}</span></button>
          ${l.line ? `<p class="lyr__line">${escapeHtml(l.line)}</p>` : ''}
        </li>`).join('')}
      </ol>
    </div>
    <div class="lyr__how">
      <h3 class="t-h4">How to use?</h3>
      <ol class="lyr__steps" role="list">
        ${STEPS.map((s, i) => `<li class="lyr__step"><span class="lyr__sn t-mono" aria-hidden="true">${i + 1}</span><p>${escapeHtml(s)}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const fig = el.querySelector('.lyr__fig');
  const btns = [...el.querySelectorAll('[data-light]')];
  const labels = [...el.querySelectorAll('[data-label]')];
  let lit = 'all';
  /** Light one band (0–2) or 'all'. Writes only on change. */
  const light = (v) => {
    const k = String(v);
    if (k === lit) return;
    lit = k;
    fig.dataset.lit = k;
    btns.forEach((b, i) => b.setAttribute('aria-pressed', String(k === 'all' || Number(k) === i)));
    labels.forEach((l, i) => l.classList.toggle('is-on', k !== 'all' && Number(k) === i));
  };
  btns.forEach((b, i) => b.addEventListener('click', () => light(lit === String(i) ? 'all' : i)));
  if (prefersReduced()) return light('all');

  mm.add({ desk: PIN_MQ, phone: PHONE_MQ }, (ctx) => {
    if (ctx.conditions.desk) {
      light(0);
      const sts = labels.map((l, i) => ScrollTrigger.create({
        trigger: l, start: 'top 45%', end: 'bottom 45%',
        onToggle: (self) => { if (self.isActive) light(i); },
      }));
      return () => { sts.forEach((s) => s.kill()); light('all'); };
    }
    // Phones: 1 → 2 → 3, 700 ms each, then all three lit.
    const stop = playInView(fig, () => gsap.timeline()
      .call(() => light(0), null, 0)
      .call(() => light(1), null, 0.7)
      .call(() => light(2), null, 1.4)
      .call(() => light('all'), null, 2.1), { threshold: 0.5, replay: false, tapToReplay: true });
    return () => { stop(); light('all'); };
  });
}
