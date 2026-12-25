// Port: src/components/ProofRow.astro.
// Home · Proof row (DESIGN-DIRECTION §5 home row 10, STORYBOARD home 11). Four quiet text items, ✅ FACTS.md rows 1–4
// only. r2: titles only; one row-level chip covers talk/award links and years (missing.md #1, #3). Motion: fade-up (initReveals) on
// every breakpoint.
import { brand } from '../../lib/brand.js';
import { needsChip } from '../../lib/data.js';
import './section.css';

export const id = 'proof-row';

export function render() {
  const items = [
    { k: 'Stage', t: brand.proof.tedx.label },
    { k: 'Award', t: brand.proof.unesco.label },
    { k: 'Day job', t: brand.credentials[0] },
    { k: 'Founder', t: 'Three-time founder' },
  ].map((i) => `<li class="proof__item" data-reveal><p class="spec proof__k">${i.k}</p><p class="proof__t">${i.t}</p></li>`).join('');
  return `<section class="proof section" id="proof" aria-labelledby="proof-title">
  <div class="container">
    <h2 id="proof-title" class="spec proof__kicker">On the record</h2>
    <ul class="proof__list" role="list" data-reveal-group="110">${items}</ul>
    <p class="proof__chip" data-reveal>${needsChip('links and years')}</p>
  </div>
</section>`;
}
