// Port: static HTML partial; on Shopify, sections/work-slots.liquid (up to 4 blocks: pillar tag + case study link
// once approved). Default target: static HTML on Vercel (BRIEF A8 still open).
// Work: sealed slots (DD §5 row 7, M6; COPY.md Home row 7). Proof, honestly: four reserved slots, each a pillar tag
// (matching the LIVE candidates in proof.md) + a visible placeholder. No titles, no client names (missing H4, X5).
// A slow marigold light travels each card's edge once every 6 s while in view (= pending a person's approval).
// Phones (r2 critic): until the owner's proof pass, ONE pending card instead of a rail of four empty ones: the four
// pillar tags + the DD §5 row 7 rule, visible ("Reserved for client work, pending approval.", COPY Home row 7) + the
// placeholder. Once real slots exist, drop .slot--pending and the CSS snap rail + dot row (kept below) take over.
// Desktop: 2 × 2 grid. No CTA here: the sticky ask covers it.
import { needsInput } from '../../lib/data.js';
import { planLine } from '../../lib/plan-line.js';
import { prefersReduced } from '../../lib/motion.js';

const SLOTS = ['Automate', 'Build', 'Grow', 'Grow'];

export function render() {
  const cards = SLOTS.map((tag, i) => `<li class="slot" data-reveal data-slot="${i}">
        <div class="slot__inner">
          <p class="slot__tag t-lane">${tag}</p>
          <p class="slot__body">${needsInput()}</p>
          <span class="visually-hidden">Reserved for client work, pending approval.</span>
          <span class="slot__mark" aria-hidden="true"></span>
        </div>
      </li>`).join('\n      ');
  const pending = `<li class="slot slot--pending" data-reveal>
        <div class="slot__inner">
          <p class="slot__tags">${SLOTS.map((t) => `<span class="slot__tag t-lane">${t}</span>`).join('')}</p>
          <p class="slot__rule">Reserved for client work, pending approval.</p>
          <p class="slot__body">${needsInput()}</p>
          <span class="slot__mark" aria-hidden="true"></span>
        </div>
      </li>`;
  return `<section class="work" data-section="sealed-slots" aria-labelledby="work-title">
  ${planLine()}
  <div class="container">
    <header class="work__head" data-reveal>
      <h2 class="t-h2" id="work-title">Work</h2>
      <p class="t-lead work__sub">${needsInput('work intro, after the proof pass')}</p>
    </header>
    <ul class="work__rail" role="list" data-reveal-group="90">
      ${pending}
      ${cards}
    </ul>
    <div class="work__dots" aria-hidden="true">${SLOTS.map((_, i) => `<span class="work__dot${i === 0 ? ' is-on' : ''}"></span>`).join('')}</div>
  </div>
</section>`;
}

export function mount(el) {
  const slots = [...el.querySelectorAll('.slot')]; // includes the phone-only pending card
  const dots = [...el.querySelectorAll('.work__dot')];
  if (!('IntersectionObserver' in window)) { slots.forEach((s) => s.classList.add('is-live')); return; }
  const phone = matchMedia('(max-width: 767px)');
  // Edge light runs only while in view; on phones only on the snapped card (DD §4.7).
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const on = phone.matches ? e.intersectionRatio >= 0.75 : e.isIntersecting;
      e.target.classList.toggle('is-live', on && !prefersReduced());
      if (phone.matches && e.intersectionRatio >= 0.75) {
        const i = slots.indexOf(e.target);
        dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
      }
    }
  }, { threshold: [0, 0.75, 1] });
  slots.forEach((s) => io.observe(s));
}
