// Port: src/components/BeyondUninking.astro + <script> importing mount().
// Home 05 BEYOND · Un-inking (DESIGN-DIRECTION §4.4, §5 home row 9, STORYBOARD home 10). Mist tint. The reverse
// grammar, slowed: colour drains back right → left, ink fades, the pencil draws back in and the graph paper fades,
// round a calm Rohit (eyes closed, slow breathe), while one centred line inks in. Desktop stickyScene 1.0 screen,
// phone 0.8 screen (r2 cut) (same beats, host above the line). Facts: The Dharma Code is a name from BRIEF.md; tagline,
// URL, handle (missing.md #5) and the personal details (#12) are placeholders.
import { worlds } from '../../lib/brand.js';

const dharma = worlds.find((w) => w.key === 'dharma'); // draft line from BRIEF.md, shown with [confirm]
import { needsInput } from '../../lib/data.js';
import { rigSVG, rigLayers, PIVOTS } from '../../lib/rig.js';
import { gsap, stickyScene, prepareStrokes, STROKE_HIDDEN, prefersReduced } from '../../lib/motion.js';
import './section.css';

export const id = 'beyond-uninking';

export function render() {
  const line = 'The Dharma Code.';
  return `<section class="beyond scene" id="beyond" data-tint="--t-beyond" data-chapter="05" style="--scene-desktop:1;--scene-phone:0.8" aria-labelledby="beyond-title">
  <div class="scene__stage beyond__stage">
    <div class="beyond__grid graph" aria-hidden="true"></div>
    <p class="spec beyond__kicker"><span>05</span> Beyond</p>
    <div class="beyond__host">${rigSVG({ id: 'rk-calm', view: 'half', mouth: 'closed', title: 'Illustrated Rohit, eyes closed, calm' })}</div>
    <div class="beyond__copy">
      <h2 id="beyond-title" class="beyond__line inkable"><span class="inkable__pencil">${line}</span><span class="inkable__ink" aria-hidden="true">${line}</span></h2>
      <p class="beyond__draft"><span class="hand">${dharma.draft}</span> <span class="beyond__confirm">[confirm]</span></p>
      <p class="beyond__sub">${needsInput('Tagline, URL, handle and personal details')}</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const svg = el.querySelector('svg.rk');
  const L = rigLayers(svg);
  gsap.set(L.lids, { '--lid': 1 }); // eyes closed here, no blink
  const grid = el.querySelector('.beyond__grid');
  const line = el.querySelector('.beyond__line');
  // Breathe loop while in view (paused off-screen and on hidden tabs).
  const breathe = gsap.to(L.torso, { scaleY: 1.012, svgOrigin: PIVOTS.torso, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });
  if (prefersReduced()) { breathe.kill(); return; }
  let inView = false;
  const sync = () => (inView && !document.hidden ? breathe.play() : breathe.pause());
  const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); });
  io.observe(el);
  document.addEventListener('visibilitychange', sync); // pause on hidden tabs, resume when visible and in view
  prepareStrokes(L.pencil, { hidden: true });
  const pencil = svg.querySelector(`#${L.id}-pencil-layer`);

  // Drive the clip rect and the ink groups directly (not --rk-fill / --ink-o inherited by the whole SVG); the CSS
  // vars stay the reduced-motion / no-JS state.
  const wipe = svg.querySelector('.rk-wipe');
  const inks = svg.querySelectorAll('.i, .i-m, .i-lash, .brow');
  stickyScene(el, { length: { desktop: 1, phone: 0.8 } }, (tl) => {
    tl.fromTo(wipe, { attr: { x: -30 } }, { attr: { x: -500 }, duration: 0.4 }, 0) // colour drains right → left
      .fromTo(inks, { opacity: 1 }, { opacity: 0.2, duration: 0.4 }, 0.25)
      .fromTo(pencil, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.25)
      .to(L.pencil, { strokeDashoffset: 0, duration: 0.3, stagger: { amount: 0.1 } }, 0.25)
      .fromTo(grid, { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0.2)
      .fromTo(line.querySelector('.inkable__ink') || line, { '--ink-p': 0 }, { '--ink-p': 1, duration: 0.25 }, 0.5)
      .fromTo(el.querySelector('.beyond__draft'), { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% 0% -20% 0)', duration: 0.15 }, 0.75)
      .fromTo(el.querySelector('.beyond__sub'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.85);
  });
}
