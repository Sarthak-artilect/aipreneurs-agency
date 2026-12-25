// Shopify port: sections/founder-note.liquid (settings: label, richtext body, signature). DESIGN-DIRECTION §5 home #8,
// §4.7 "The Identity": THE IDENTITY text verbatim from content/pages__know-sarkar.md (via lib/brand.js), words only
// (no photo: his photos live in the hero), signed "- BHUVAN BAM". Provenance: the footer's global note.
// Motion: wordRise line by line (stagger .035, start top 82%), then the signature fades in. Reduced motion: static.
import './section.css';
import { brand } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { gsap, prefersReduced, wordRise } from '../../lib/motion.js';

export function render() {
  const id = brand.identity;
  const [intro, ...lines] = id.paragraphs;
  return `<section class="ident" id="identity" data-square="dark" aria-labelledby="ident-title">
  <div class="ident__inner container">
    <div class="ident__side">
      <h2 class="t-label ident__label" id="ident-title">${escapeHtml(id.title)}</h2>
    </div>
    <blockquote class="ident__quote">
      <p class="ident__intro t-lead" data-rise>${escapeHtml(intro)}</p>
      ${lines.map((l) => `<p class="ident__line t-quote" data-rise>${escapeHtml(l)}</p>`).join('')}
      <footer class="ident__sig"><cite>${escapeHtml(id.signature)}</cite></footer>
    </blockquote>
    <a class="ident__more link-underline" ${linkAttrs('/pages/know-sarkar')}>Know Sarkar <span aria-hidden="true">→</span></a>
  </div>
</section>`;
}

export function mount(el) {
  const sig = el.querySelector('.ident__sig');
  if (prefersReduced()) return;
  el.querySelectorAll('[data-rise]').forEach((p) => wordRise(p, { stagger: 0.035, start: 'top 82%', duration: 1.1 }));
  gsap.from(sig, { opacity: 0, duration: 0.56, ease: 'none', delay: 0.3,
    scrollTrigger: { trigger: sig, start: 'top 90%', once: true } });
}
