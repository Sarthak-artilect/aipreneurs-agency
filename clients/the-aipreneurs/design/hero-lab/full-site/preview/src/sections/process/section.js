// Shopify port: none (Port: static). Would be sections/process-spine.liquid (blocks: stage name + line; CTA setting).
// Spine (DESIGN-DIRECTION §4.7). The owner's process: Brand audit -> Scope of work -> Demo build -> Book a demo.
// Called stages, never steps. A centre rail fills with scroll (scrub, top 50% -> bottom 50%), a 72 px chevron rides
// the tip with a 64 px wide ember tail 30svh long (transform only), each node lights when its centre crosses 60 %
// and switches off again on the way back; a ghost number 01-04 (22vw, 8 % white) rises behind each card as it lights.
// Cards reveal x +-6vw -> 0, .7 s. Node 4 carries the CTA.
// Phone (same pass, gsap.matchMedia): left rail at 24 px, cards padded 72 px, reveal y 24 -> 0, tip 48 px with a
// 48 px wide, 30svh ember tail, same fill and reversal, ghost number 40vw rising y 20svh -> 0 as its node lights. Reduced motion: rail full, nodes on, cards shown.
import './section.css';
import { process } from '../../lib/content.js';
import { cta, bookAttrs } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, ScrollTrigger, scrubValue, prefersReduced, EASE_OUT, lineRise } from '../../lib/motion.js';

const pad = (n) => String(n).padStart(2, '0');

export function render() {
  return `
<section class="process" id="process" data-section="process" data-scheme="night" data-chapter="2" aria-labelledby="process-title">
  <header class="process__head">
    <p class="t-label">How it works</p>
    <h2 class="process__title t-h2" id="process-title">${escapeHtml(process.title)}</h2>
  </header>
  <div class="process__spine">
    <div class="process__rail" aria-hidden="true">
      <span class="process__fill"></span>
      <span class="process__tip"><span class="process__tail"></span><span class="process__chev"></span></span>
    </div>
    <ol class="process__list" role="list">
      ${process.stages.map((s, i) => `
      <li class="stage" data-i="${i}">
        <span class="stage__node" aria-hidden="true"></span>
        <span class="stage__ghost" aria-hidden="true">${pad(i + 1)}</span>
        <div class="stage__card">
          <p class="stage__num t-label">Stage ${pad(i + 1)}</p>
          <h3 class="stage__name">${escapeHtml(s.name)}</h3>
          <p class="stage__line">${escapeHtml(s.line)}</p>
          ${i === process.stages.length - 1 ? `<a class="btn btn--ember stage__cta" data-cta-primary ${bookAttrs('process')}>${cta.label}</a>` : ''}
        </div>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

export function mount(el) {
  const spine = el.querySelector('.process__spine');
  const fill = el.querySelector('.process__fill');
  const tip = el.querySelector('.process__tip');
  const stages = [...el.querySelectorAll('.stage')];
  lineRise(el.querySelector('.process__title'));
  if (prefersReduced()) { stages.forEach((s) => s.classList.add('is-on')); return; }

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    // Rail fill + tip, scrubbed.
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: spine, start: 'top 50%', end: 'bottom 50%', scrub: phone ? 0.25 : scrubValue() } });
    tl.fromTo(fill, { scaleY: 0 }, { scaleY: 1 }, 0)
      .fromTo(tip, { y: 0 }, { y: () => spine.offsetHeight, }, 0);
    // Nodes: on at 60 %, off on the way back. Card + ghost number reveal with the node.
    const triggers = stages.map((s, i) => {
      const cardEl = s.querySelector('.stage__card');
      const ghost = s.querySelector('.stage__ghost');
      const from = phone ? { y: 24, x: 0 } : { x: (i % 2 ? 1 : -1) * innerWidth * 0.06, y: 0 };
      gsap.set(cardEl, { ...from, autoAlpha: 0 });
      const ghostFrom = phone ? { y: () => innerHeight * 0.2, yPercent: 0 } : { y: 0, yPercent: 30 };
      gsap.set(ghost, { ...ghostFrom, autoAlpha: 0 });
      return ScrollTrigger.create({
        trigger: s.querySelector('.stage__node'), start: 'center 60%',
        onToggle: (self) => {
          const on = self.isActive;
          s.classList.toggle('is-on', on);
          gsap.to(cardEl, on ? { x: 0, y: 0, autoAlpha: 1, duration: 0.7, ease: EASE_OUT, overwrite: true } : { ...from, autoAlpha: 0, duration: 0.35, ease: 'power2.in', overwrite: true });
          gsap.to(ghost, on ? { y: 0, yPercent: 0, autoAlpha: 1, duration: 1.1, ease: EASE_OUT, overwrite: true } : { ...ghostFrom, autoAlpha: 0, duration: 0.35, overwrite: true });
        },
        end: () => `+=${document.documentElement.scrollHeight}`,
      });
    });
    return () => { triggers.forEach((t) => t.kill()); stages.forEach((s) => { s.classList.remove('is-on'); gsap.set(s.querySelectorAll('.stage__card, .stage__ghost'), { clearProps: 'all' }); }); };
  });
}
