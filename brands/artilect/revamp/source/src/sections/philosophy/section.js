// Next port: site/src/components/home/Philosophy.tsx. Shopify port: n/a (Next.js site).
// §5.3 + §4.6: the studio's own philosophy line on Cream, rising over the film. Quiet: the words fill .2 → 1 as you read
// (opacity only, scrubbed top 80% → top 35%). Words are split in the server HTML, so italics survive and no-JS reads clean.
import './section.css';
import { philosophy as P, statement as S } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { gsap, isLive } from '../../lib/motion.js';

function words() {
  let html = escapeHtml(P.text);
  P.em.forEach((e) => { html = html.replace(escapeHtml(e), `\u0001${escapeHtml(e)}\u0002`); });
  let inEm = false;
  return html.split(' ').map((w) => {
    if (w.includes('\u0001')) inEm = true;
    const clean = w.replace(/[\u0001\u0002]/g, '');
    const out = `<span class="pw">${inEm ? `<em>${clean}</em>` : clean}</span>`;
    if (w.includes('\u0002')) inEm = false;
    return out;
  }).join(' ');
}

export function render() {
  return `
<section class="philosophy" id="philosophy" data-section="philosophy" data-world="cream">
  <div class="wrap philosophy__in">
    <figure class="philosophy__fig">
      <blockquote class="t-statement philosophy__text"><p><span class="visually-hidden">“${escapeHtml(P.text)}”</span><span aria-hidden="true">“${words()}”</span></p></blockquote>
      <figcaption class="t-cap philosophy__by">${escapeHtml(P.by)}</figcaption>
    </figure>
    <p class="philosophy__sub" data-reveal>${escapeHtml(S.text)}</p>
  </div>
</section>`;
}

export function mount(el) {
  if (!isLive()) return;
  const ws = [...el.querySelectorAll('.pw')];
  gsap.fromTo(ws, { opacity: 0.2 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el.querySelector('.philosophy__text'), start: 'top 80%', end: 'top 35%', scrub: true } });
}
