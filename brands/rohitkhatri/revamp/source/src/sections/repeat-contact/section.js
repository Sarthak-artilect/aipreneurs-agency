// Port: src/components/RepeatContact.astro + <script> importing mount().
// Home 06 REPEAT · Next chapter (DESIGN-DIRECTION §4.5, §5 home row 11, STORYBOARD home 12). Volt graph paper again.
// Rohit holds a pencil out to the visitor; four intent buttons ink in: Learn (✅ theaipreneurs.school, dominant ink tile) ·
// Build · Collaborate · Talk (pencil-state tiles, one contact chip each; missing.md #4, #10). Newsletter link with no reader count (#14).
// "Start over ↺": a same-document View Transition (400 ms wipe to the right), an instant jump to the top and the
// speech bubble back to "1 of 3"; the visitor inks the page again. Fallback / reduced motion: an instant jump.
// Motion: playInView on both breakpoints (arm extends 700 ms, button frames draw, fills wipe, stagger 0.12 s).
import { worlds, newsletter } from '../../lib/brand.js';
import { needsInput } from '../../lib/data.js';
import { rigSVG, rigLayers, PIVOTS } from '../../lib/rig.js';
import { gsap, playInView, prefersReduced, lenis, ScrollTrigger } from '../../lib/motion.js';
import './section.css';

export const id = 'repeat-contact';

const school = worlds.find((w) => w.key === 'school');
// r2: Learn is the one live route (dominant ink tile, 2x width); the rest are pencil-state tiles (dashed, unfilled).
const INTENTS = [
  { k: 'Learn', d: 'The AiPreneurs School', url: school.url },
  { k: 'Build', id: 'intent-build' },
  { k: 'Collaborate', id: 'intent-collaborate' },
  { k: 'Talk', id: 'intent-talk' },
];
const TODO = needsInput('contact'); // missing.md #4, #10

export function render() {
  const btns = INTENTS.map((b) => {
    if (b.url) {
      const inner = `<span class="intent__fill" aria-hidden="true"></span><span class="intent__frame" aria-hidden="true"></span><span class="intent__k">${b.k}</span><span class="intent__d">${b.d}</span>`;
      return `<li class="intents__learn"><a class="intent intent--live" href="${b.url}" target="_blank" rel="noopener">${inner}<span class="visually-hidden"> (opens in a new tab)</span><span class="intent__arrow" aria-hidden="true">↗</span></a></li>`;
    }
    return `<li><div class="intent intent--todo" id="${b.id}"><span class="intent__k">${b.k}</span><span class="intent__d">${TODO}</span></div></li>`;
  }).join('');
  return `<section class="repeat section graph" id="contact" data-tint="--t-repeat" data-chapter="06" aria-labelledby="repeat-title">
  <div class="container repeat__inner">
    <div class="repeat__host">${rigSVG({ id: 'rk-offer', view: 'half', mouth: 'smile', armL: 'offer', title: 'Illustrated Rohit holding a pencil out to you' })}</div>
    <div class="repeat__copy">
      <p class="spec repeat__kicker"><span>06</span> Repeat</p>
      <h2 id="repeat-title" class="repeat__title">Your turn. Pick up the pencil.</h2>
      <ul class="repeat__intents" role="list">${btns}</ul>
      <p class="repeat__extra"><a class="repeat__news" href="${newsletter.url}" target="_blank" rel="noopener">${newsletter.label}<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
      <button class="repeat__again" type="button">Start over <span aria-hidden="true">↺</span></button></p>
    </div>
  </div>
</section>`;
}

function startOver() {
  const hero = document.getElementById('think');
  const jump = () => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo({ top: 0, behavior: 'instant' });
    ScrollTrigger.update();
    hero?.dispatchEvent(new Event('rk:reset'));
    document.querySelector('#hero-title')?.closest('section')?.querySelector('.hero__bubble')?.focus({ preventScroll: true });
  };
  if (prefersReduced() || !document.startViewTransition) { jump(); return; }
  document.documentElement.classList.add('vt-start-over');
  const vt = document.startViewTransition(jump);
  vt.finished.finally(() => document.documentElement.classList.remove('vt-start-over'));
}

export function mount(el) {
  const svg = el.querySelector('svg.rk');
  const L = rigLayers(svg);
  const arm = svg.querySelector('[data-arm-l="offer"]');
  el.querySelector('.repeat__again').addEventListener('click', startOver);
  // Desktop easter egg: type "repeat" anywhere → Start over (dropped on phones, §4.9).
  let buf = '';
  addEventListener('keydown', (e) => {
    if (e.target.closest?.('input, textarea')) return;
    buf = (buf + (e.key || '')).slice(-6).toLowerCase();
    if (buf === 'repeat') startOver();
  });
  const intents = [...el.querySelectorAll('.intent')];
  playInView(el.querySelector('.repeat__inner'), () => {
    const tl = gsap.timeline();
    tl.fromTo(arm, { rotation: 55 }, { rotation: 0, svgOrigin: PIVOTS.armL, duration: 0.7, ease: 'power3.inOut' }, 0);
    intents.forEach((b, i) => {
      const t = 0.3 + i * 0.12;
      if (b.classList.contains('intent--todo')) { // pencil tiles: sketched in, never filled
        tl.fromTo(b, { opacity: 0.35, x: -16 }, { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' }, t + 0.2);
        return;
      }
      tl.fromTo(b.querySelector('.intent__frame'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.4, ease: 'power3.inOut' }, t)
        .fromTo(b.querySelector('.intent__fill'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'expo.out' }, t + 0.3);
      // The live (ink) button's text is volt/paper on ink: before its fill arrives it would vanish on the volt page,
      // so it starts in ink and turns light as the fill wipes in.
      if (b.classList.contains('intent--live')) {
        const ink = getComputedStyle(el).getPropertyValue('--ink').trim() || '#0D0D0D';
        b.querySelectorAll('.intent__k, .intent__d, .intent__arrow').forEach((n) => {
          const to = getComputedStyle(n).color;
          tl.fromTo(n, { color: ink }, { color: to, duration: 0.3, ease: 'power2.out', clearProps: 'color' }, t + 0.45);
        });
      }
    });
    tl.fromTo(el.querySelector('.repeat__extra'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.56, ease: 'expo.out' }, '-=0.2');
    return tl;
  }, { threshold: 0.4, tapToReplay: false });
}
