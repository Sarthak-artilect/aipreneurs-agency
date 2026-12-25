// Shopify port: none (Port: static). Would be sections/pillars-swap.liquid (blocks: word, line, services, also, art).
// Five ways in (owner review 2026-10-31, rebuilt on Leo9's method, research/reverse/leo9/TEARDOWN.md). A paper section,
// chapter »» Next. Each service is a tall block whose word sticks at the top left, with its own colour dot in a turning
// dotted ring. Right: one sticky stage with a thin frame that morphs per service, a turning dotted ring, and five
// line drawings (lib/illustrations.js) stacked in it. Triggered, not scrubbed: when a block's top crosses 45 %, its
// drawing draws itself line by line, solids fade in, dots grow; leaving back reverses at 3x. No bounce (§3).
// Phone (same pass, gsap.matchMedia): five sticky stacked cards, each with its own copy of the drawing, played when
// half in view; the card beneath scales to .94 under a shade. Under 680 px tall the cards drop sticky.
// Reduced motion: five stacked blocks, drawings finished.
// Facts: content/offer.md via lib/content.js. "Price on request." (policies.md). No prices, no claims.
import './section.css';
import { pillars, pillarsIntro } from '../../lib/content.js';
import { escapeHtml } from '../../lib/data.js';
import { illustration } from '../../lib/illustrations.js';
import { chapterTag } from '../../lib/logo.js';
import { gsap, mm, DESK_Q, PHONE_Q, ScrollTrigger, playInView, prefersReduced, EASE_OUT } from '../../lib/motion.js';

const pad = (n) => String(n).padStart(2, '0');
const ACCENT = ['#ff4a12', '#e01a0f', '#007049', '#ff9a4d', '#6e0416']; // Ember family plus kit green, one per service
const FRAME = [[64, 84, 0], [52, 70, -5], [72, 60, 4], [60, 86, -3], [76, 72, 3]]; // width %, height %, rotation

const ring = (cls) => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.5" fill="none" stroke="currentColor" pathLength="100" stroke-width=".9" stroke-linecap="round" stroke-dasharray=".01 1.6"/></svg>`;

function card(p, i) {
  return `
      <li class="pillar" data-i="${i}" style="--i:${i};--ill:${ACCENT[i]}">
        <article class="pillar__card" aria-labelledby="pillar-${p.id}">
          <div class="pillar__text">
            <p class="pillar__num t-label">${pad(i + 1)} / ${pad(pillars.length)}</p>
            <h3 class="pillar__word" id="pillar-${p.id}"><span class="pillar__dot" aria-hidden="true">${ring('pillar__ring')}<i></i></span>${escapeHtml(p.word)}</h3>
            <div class="pillar__media"></div>
            <p class="pillar__line">${escapeHtml(p.line)}</p>
            <ul class="pillar__services" role="list">${p.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            ${p.also ? `<p class="pillar__also">Also: ${escapeHtml(p.also)}</p>` : ''}
            <p class="pillar__price t-label">${escapeHtml(pillarsIntro.price)}</p>
          </div>
          <span class="pillar__shade" aria-hidden="true"></span>
        </article>
      </li>`;
}

export function render() {
  return `
<section class="pillars" id="services" data-section="pillars" data-scheme="paper" data-chapter="2" aria-labelledby="pillars-title">
  <div class="pillars__lid" aria-hidden="true"></div>
  <header class="pillars__head">
    ${chapterTag(2, 'Next')}
    <h2 class="pillars__title t-h2" id="pillars-title">${escapeHtml(pillarsIntro.title)}</h2>
    <p class="pillars__sub t-lede">${escapeHtml(pillarsIntro.sub)}</p>
  </header>
  <div class="pillars__body">
    <div class="pillars__stage-col">
      <div class="pillars__stage">
        ${ring('pillars__orbit')}
        <span class="pillars__frame" aria-hidden="true"></span>
        ${pillars.map((p, i) => `<div class="pillars__shot" data-i="${i}" style="--ill:${ACCENT[i]}">${illustration(p.art, escapeHtml(p.alt))}</div>`).join('')}
      </div>
    </div>
    <ol class="pillars__list" role="list">${pillars.map(card).join('')}
    </ol>
  </div>
</section>`;
}

/* ---------------------------------------------------------------------------------------------------------- */

/** A paused timeline that draws one illustration. */
function drawing(svg) {
  const lines = svg.querySelectorAll('.l');
  const solids = svg.querySelectorAll('.s, .dots');
  const dots = svg.querySelectorAll('.d');
  gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(solids, { opacity: 0 });
  gsap.set(dots, { scale: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' });
  return gsap.timeline({ paused: true })
    .to(lines, { strokeDashoffset: 0, duration: 0.8, stagger: { amount: 1.1 }, ease: 'power1.inOut' }, 0)
    .to(solids, { opacity: 1, duration: 0.5, stagger: { amount: 0.8 }, ease: 'none' }, 0.5)
    .to(dots, { scale: 1, duration: 0.5, stagger: { amount: 0.7 }, ease: EASE_OUT }, 0.9);
}

export function mount(el) {
  const items = [...el.querySelectorAll('.pillar')];
  const shots = [...el.querySelectorAll('.pillars__shot')];

  // The phone and reduced-motion layouts show a copy of the drawing inside each card.
  const fillCards = () => items.forEach((it, i) => {
    const slot = it.querySelector('.pillar__media');
    if (!slot.firstChild) slot.append(shots[i].firstElementChild.cloneNode(true));
  });

  if (prefersReduced()) { fillCards(); items.forEach((it) => it.classList.add('is-active')); return; }

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    if (c.conditions.desk) return desktop(el, items, shots);
    fillCards();
    return phone(items);
  });
}

/** Desktop: one sticky stage, triggered swaps. */
function desktop(el, items, shots) {
  const frame = el.querySelector('.pillars__frame');
  const tls = shots.map((s) => drawing(s.firstElementChild));
  const lists = items.map((it) => it.querySelectorAll('.pillar__services li, .pillar__also'));
  const setFrame = (i, dur) => gsap.to(frame, { width: `${FRAME[i][0]}%`, height: `${FRAME[i][1]}%`, rotation: FRAME[i][2], duration: dur, ease: 'power4.inOut', overwrite: true });
  let cur = -1;
  const activate = (n, dir) => {
    if (n === cur) return;
    const prev = cur; cur = n;
    items.forEach((it, i) => it.classList.toggle('is-active', i === n));
    shots.forEach((s, i) => gsap.to(s, { autoAlpha: i === n ? 1 : 0, duration: 0.25, overwrite: true }));
    setFrame(Math.max(n, 0), 1);
    if (prev >= 0) tls[prev].timeScale(3).reverse();
    if (n < 0) return;
    tls[n].timeScale(dir > 0 ? 1 : 1.6).play(dir > 0 ? 0 : undefined);
    if (dir > 0) gsap.fromTo(lists[n], { x: -40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: EASE_OUT, delay: 0.15, overwrite: true });
    else gsap.set(lists[n], { x: 0, autoAlpha: 1 });
  };
  gsap.set(shots, { autoAlpha: 0 });
  setFrame(0, 0);
  const triggers = items.map((it, i) => ScrollTrigger.create({
    trigger: it, start: 'top 45%',
    onEnter: () => activate(i, 1),
    onLeaveBack: () => activate(i - 1, -1),
  }));
  return () => {
    triggers.forEach((t) => t.kill());
    tls.forEach((t) => t.progress(1).kill());
    gsap.set([frame, ...shots], { clearProps: 'all' });
    lists.forEach((l) => gsap.set(l, { clearProps: 'all' }));
  };
}

/** Phone: sticky stacked cards, each plays its own drawing in view; the card beneath shrinks under a shade. */
function phone(items) {
  const cleanups = items.map((it, i) => {
    const list = it.querySelectorAll('.pillar__services li, .pillar__also');
    const draw = drawing(it.querySelector('.pillar__media svg'));
    const done = playInView(it, () => gsap.timeline({ onStart: () => it.classList.add('is-active') })
      .add(draw.play(), 0)
      .fromTo(list, { x: -40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: EASE_OUT }, 0.2), { threshold: 0.5, tapToReplay: false });
    const next = items[i + 1];
    const under = next ? gsap.timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${66 + 10 * (i + 1)}px`, scrub: 0.25 } })
      .to(it.querySelector('.pillar__card'), { scale: 0.94, ease: 'none' }, 0)
      .to(it.querySelector('.pillar__shade'), { opacity: 0.16, ease: 'none' }, 0) : null;
    return () => { done(); under?.scrollTrigger?.kill(); under?.kill(); draw.progress(1).kill(); };
  });
  return () => cleanups.forEach((f) => f());
}
