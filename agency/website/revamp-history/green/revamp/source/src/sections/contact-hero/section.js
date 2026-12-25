// Shopify port: none (Port: static). Would be sections/contact-hero.liquid (image picker x2, heading, eyebrow, sub).
// Contact hero (DESIGN-DIRECTION §5 contact row 2, §4.13 Arrival). H1 "Contact us" at 17vw (22vw, two lines, on phones),
// low left over the F3 ember-sunset still, which is this page's LCP (preloaded in contact/index.html, eager here).
// Arrival: the matrix click on home lands through the chevron View Transition in base.css (::view-transition-new).
// Motion, both variants in one gsap.matchMedia pass:
//   load:   title lines rise (lineRise grammar), the frame settles from scale 1.08, an ember blade crosses once
//           along the mark's chevron edge (lib/chevron.js), the same on phones.
//   scroll: the frame sinks and the title lifts away as the form arrives (scrub true desktop / .25 phone, phone at
//           ~50 % of the travel). Reduced motion: the finished frame, nothing moves.
import './section.css';
import { contact } from '../../lib/content.js';
import { cta } from '../../lib/brand.js';
import { media, lqip, escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, lineRise, prefersReduced, scrubValue, EASE_OUT } from '../../lib/motion.js';
import { wipeSetter } from '../../lib/chevron.js';

const ALT = 'Three chevron-shaped glass towers on a rocky headland under an emerald dusk sky';
const chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

export function render() {
  return `
<section class="chero" data-section="contact-hero" data-scheme="night" aria-labelledby="chero-h1">
  <div class="chero__media" style="--lqip:${lqip('media/hero-f3-phone-828.webp')};--lqip-desk:${lqip('media/hero-f3-828.webp')}">
    <picture>
      <source media="(max-width: 767px)" srcset="${media('hero-f3-phone-828.webp')}" width="828" height="1484">
      <img class="chero__img" src="${media('hero-f3-1600.webp')}" srcset="${media('hero-f3-828.webp')} 828w, ${media('hero-f3-1600.webp')} 1600w, ${media('hero-f3-2400.webp')} 2400w"
        sizes="100vw" width="2400" height="1340" alt="${ALT}" fetchpriority="high" decoding="async">
    </picture>
    <span class="chero__scrim" aria-hidden="true"></span>
  </div>
  <span class="chero__blade" aria-hidden="true"></span>
  <div class="chero__body">
    <p class="chero__eyebrow t-label">${escapeHtml(contact.eyebrow)}</p>
    <h1 id="chero-h1" class="chero__title">${escapeHtml(contact.title)}</h1>
    <div class="chero__foot">
      <p class="chero__sub t-lede">${escapeHtml(contact.sub)} ${escapeHtml(contact.outcome)}</p>
      <a class="btn btn--ember chero__cta" href="#three-to-send" data-track="cta_primary_click" data-section="contact-hero">${escapeHtml(cta.label)}${chev}</a>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const title = el.querySelector('.chero__title');
  const img = el.querySelector('.chero__img');
  const media = el.querySelector('.chero__media');
  const body = el.querySelector('.chero__body');
  const bladeEl = el.querySelector('.chero__blade');
  if (prefersReduced()) return;

  // Load: title lines rise, frame settles. Runs once on both devices (the arrival beat).
  // Triggered on 'top bottom' (already true on load): autoSplit builds the tween after fonts load, so a manual
  // play() could miss it.
  lineRise(title, { start: 'top bottom', delay: 0.15 });
  gsap.fromTo(el.querySelectorAll('.chero__eyebrow, .chero__foot'), { opacity: 0, y: 18 },
    { opacity: 1, y: 0, duration: 1.1, delay: 0.45, stagger: 0.1, ease: EASE_OUT, clearProps: 'transform,opacity' });

  // One ember blade crosses the frame on the mark's chevron edge (a band, not a fill: the photo stays whole).
  const ghost = document.createElement('span');
  ghost.className = 'chero__bladebox';
  el.prepend(ghost);
  const { set } = wipeSetter(ghost, { bladeEl, bladePx: (w) => (w < 768 ? 0.095 : 0.06) * w });
  const s = { p: 0 };
  gsap.to(s, { p: 1, duration: 1.3, delay: 0.1, ease: 'power3.inOut', onUpdate: () => set(s.p),
    onComplete: () => { bladeEl.style.visibility = 'hidden'; } });

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const k = c.conditions.phone ? 0.5 : 1; // phone: same beat, ~50 % of the travel
    gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.8, ease: EASE_OUT });
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: scrubValue() } });
    tl.to(media, { yPercent: 22 * k, ease: 'none' }, 0)
      .to(body, { yPercent: -18 * k, opacity: 0.15, ease: 'none' }, 0)
      .to(el.querySelector('.chero__scrim'), { opacity: 1, ease: 'none' }, 0);
  });
}
