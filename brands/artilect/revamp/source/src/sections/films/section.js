// Next port: site/src/components/home/HomeFilms.tsx. Shopify port: n/a (Next.js site).
// §5.9 Project films, on Cream: four walkthrough cards in a snap rail. One plays at a time (loopSolo): the most visible card
// once the rail is in view (on the phone, the snapped card); hover hands play to another on desktop; each chip toggles.
// Reduced motion / Save-Data: posters with native controls, chips hidden.
import './section.css';
import { films as F } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { loopMedia } from '../../lib/ui.js';
import { loopSolo, prefersReduced, saveData } from '../../lib/motion.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

const card = (c) => `
      <li class="frame frame--film">
        <figure class="frame__img loop">${loopMedia({ file: c.file, alt: c.alt, label: `${c.title} walkthrough film`, dims: { d: [640, 800], p: [448, 560] } })}
          <button class="chip frame__chip" type="button" aria-pressed="false" aria-label="Play ${escapeHtml(c.title)} film">Play</button>
        </figure>
        <span class="frame__title">${escapeHtml(c.title)} <span class="frame__label">${escapeHtml(c.label)}</span></span>
      </li>`;

export function render() {
  return `
<section class="films" id="films" data-world="cream" data-section="films">
  <div class="wrap films__head">
    <h2 class="t-h2" data-reveal>${escapeHtml(F.title)}</h2>
    <p class="films__lead" data-reveal>${escapeHtml(F.leadIn)}</p>
  </div>
  <ul class="rail" id="films-rail" role="list" tabindex="0" aria-label="Project films">${F.cards.map(card).join('')}
  </ul>
  <div class="wrap films__ctrl">${railArrows('project films', 'films-rail')}</div>
</section>`;
}

export function mount(el) {
  const rail = el.querySelector('.rail');
  mountRailArrows(el, () => rail);
  const cards = [...rail.querySelectorAll('.frame--film')];
  const chips = cards.map((c) => c.querySelector('.frame__chip'));
  const names = cards.map((c) => c.querySelector('.frame__title').firstChild.textContent.trim());
  const ctrls = cards.map((c, i) => loopSolo(c.querySelector('video'), { observe: false, onState: (on) => {
    chips[i].setAttribute('aria-pressed', String(on)); chips[i].textContent = on ? 'Pause' : 'Play';
    chips[i].setAttribute('aria-label', `${on ? 'Pause' : 'Play'} ${names[i]} film`);
  } }));
  if (prefersReduced() || saveData()) { chips.forEach((c) => { c.hidden = true; }); return; }
  const ratio = cards.map(() => 0);
  let gate = false, hovered = -1, stopped = -1, current = -1;
  const pick = () => {
    if (!gate) { if (current > -1) ctrls[current].pause(); current = -1; return; }
    let best = hovered;
    if (best < 0) { let m = 0; ratio.forEach((r, i) => { if (r >= 0.6 && r > m + 0.01) { m = r; best = i; } }); }
    if (best === stopped) best = -1;
    if (best === current) return;
    if (current > -1) ctrls[current].pause();
    current = best;
    if (best > -1) ctrls[best].play();
  };
  const cio = new IntersectionObserver((es) => { es.forEach((e) => { ratio[cards.indexOf(e.target)] = e.intersectionRatio; }); pick(); }, { root: rail, threshold: [0, 0.6, 0.8, 1] });
  cards.forEach((c) => cio.observe(c));
  new IntersectionObserver(([e]) => { gate = e.intersectionRatio >= 0.6; pick(); }, { threshold: [0, 0.6] }).observe(rail);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) cards.forEach((c, i) => {
    c.addEventListener('pointerenter', () => { hovered = i; if (stopped === i) stopped = -1; pick(); });
    c.addEventListener('pointerleave', () => { hovered = -1; });
  });
  chips.forEach((b, i) => b.addEventListener('click', () => {
    if (current === i) { ctrls[i].pause(); current = -1; stopped = i; }
    else { stopped = -1; if (current > -1) ctrls[current].pause(); current = i; ctrls[i].play(); }
  }));
}
