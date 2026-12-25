// Manifesto line: one sentence from the Founder's Note, verbatim. Shopify port: sections/manifesto.liquid.
// Pinned to Luna (the eclipse ends in night) and pulled up over the end of the hero runway.
import { brand, escapeHtml } from '../../lib/data.js';
import { wordRise } from '../../lib/motion.js';

export function render() {
  const f = brand.founder;
  return `
<section class="manifesto section" data-sky="luna" aria-label="From the Founder's Note">
  <div class="container manifesto__inner">
    <span class="manifesto__mark" aria-hidden="true"></span>
    <blockquote class="manifesto__quote">
      <p class="manifesto__text" data-words>“${escapeHtml(f.manifesto)}”</p>
      <footer class="manifesto__by mono" data-reveal>— ${f.name}, ${escapeHtml(f.role)}</footer>
    </blockquote>
  </div>
</section>`;
}

export function mount(el) {
  wordRise(el.querySelector('[data-words]'), { stagger: 0.03, start: 'top 80%' });
}
