// Platform port: custom component (founder band). Shopify-style: sections/founder-note.liquid (image, richtext, name, role).
// Founder (DESIGN-DIRECTION §5 home row 11). Photo products/yeast-cocoa-1kg-1.webp (the founder holding the yeast pack on
// white); quote, name and role verbatim from content/pages__our-story.md. Motion: words rise once (KK founder-note pattern).
// V2 (V2-PLAN §5 Home): the 7 OWN Rules (pages__our-story.md, verbatim) follow as the founder's fine print: mono 14 px
// ruled rows, Rule 4 (front-of-pack, larger than FSSAI's minimum) set at display size and widening on entry (§4.3; a
// hidden copy at the final width holds the height, so nothing shifts). Same on phones.
import { brand } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { frame } from '../../lib/chapter.js';
import { wordRise, afterLCP } from '../../lib/motion.js';

export function render() {
  const f = brand.founder;
  return `
<section class="founder section" aria-labelledby="founder-h">
  <div class="container founder__grid">
    ${frame('yeast-cocoa-1kg-1', [480, 828], { w: 828, h: 1238, alt: 'Revant Himatsingka (Food Pharmer), founder of Only What’s Needed, holding a pack of 24g Yeast Protein Powder | Cocoa', sizes: '(max-width: 767px) 92vw, 40vw', frameCls: 'founder__img', lqip: false })}
    <figure class="founder__body">
      <h2 class="t-eyebrow" id="founder-h">From the founder</h2>
      <blockquote class="founder__q"><p data-founder-q>${escapeHtml(f.quote)}</p></blockquote>
      <figcaption class="founder__by t-mono"><span class="founder__name">${escapeHtml(f.name)}</span><span>${escapeHtml(f.role)}</span></figcaption>
      <div class="btn-row"><a class="btn btn--ghost" ${linkAttrs('/pages/our-story')}>Our Story</a></div>
    </figure>
  </div>
  <div class="container founder__rules">
    <h3 class="founder__rh t-eyebrow" id="rules-h">Our OWN Rules</h3>
    <ol class="frules" role="list" aria-labelledby="rules-h" data-reveal-group="70">
      ${brand.rules.map((r, i) => `<li class="frule${i === 3 ? ' frule--big' : ''}" data-reveal><span class="frule__n t-num">Rule ${i + 1}</span><p class="frule__t">${i === 3 ? `<span class="frule__ghost" aria-hidden="true">${escapeHtml(r)}</span><span class="frule__live" data-reveal="widen">${escapeHtml(r)}</span>` : escapeHtml(r)}</p></li>`).join('')}
    </ol>
  </div>
</section>`;
}

export function mount(el) {
  afterLCP(() => wordRise(el.querySelector('[data-founder-q]'), { start: 'top 80%' }));
}
