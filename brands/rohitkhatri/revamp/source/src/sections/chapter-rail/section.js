// Port: src/components/ChapterRail.astro + <script> importing mount().
// Build-log rail (DESIGN-DIRECTION §4.6, §5 home row 2). Desktop (>= 1024): fixed left rail of 7 chapter words;
// the active word inks (clip wipe 560 ms), visited words stay inked, unvisited stay pencil. Phone / tablet: a
// bottom-centre pill "02 / 06 · LEARN" whose RK ring fills with page progress; it opens a sheet with every chapter,
// "Skip to worlds" and "Contact" (focus trapped only while open; Esc, back and the scrim close it).
// One ScrollTrigger per chapter, onToggle only (no scrub). Chapter words: BRIEF.md philosophy line, extended.
import { gsap, ScrollTrigger, prefersReduced, crossfade } from '../../lib/motion.js';
import './section.css';

export const id = 'chapter-rail';
export const CHAPTERS = [
  ['think', 'THINK'], ['build', 'BUILD'], ['learn', 'LEARN'], ['share', 'SHARE'],
  ['open', 'OPEN'], ['beyond', 'BEYOND'], ['contact', 'REPEAT'],
];
const num = (i) => String(i).padStart(2, '0');

export function render() {
  const items = (cls) => CHAPTERS.map(([id, w], i) => `<li><a class="${cls}" href="#${id}" data-ch="${i}"><span class="crail__n">${num(i)}</span> <span class="crail__w"><span class="crail__pencil">${w}</span><span class="crail__ink" aria-hidden="true">${w}</span></span></a></li>`).join('');
  return `<nav class="crail" aria-label="Chapters">
  <ol class="crail__list" role="list">${items('crail__a')}</ol>
  <div class="crail__jump"><a class="crail__skip" href="#worlds">Skip to worlds</a></div>
  <button class="crail__pill" type="button" aria-expanded="false" aria-controls="crail-sheet">
    <span class="crail__ring" aria-hidden="true">RK</span>
    <span class="crail__label"><span class="crail__pn">00 / 06</span> · <span class="crail__pw">THINK</span></span>
    <span aria-hidden="true">▾</span><span class="visually-hidden">: open the chapter list</span>
  </button>
  <div class="crail__sheet" id="crail-sheet" hidden>
    <div class="crail__scrim" data-close></div>
    <div class="crail__panel" role="dialog" aria-modal="true" aria-label="Chapters">
      <p class="spec crail__title">Chapters</p>
      <ol class="crail__slist" role="list">${items('crail__sa')}</ol>
      <div class="crail__sjump"><a class="btn btn--solid" href="#worlds">Skip to worlds</a><a class="btn btn--ghost" href="#contact">Contact</a></div>
      <button class="btn btn--ghost crail__close" type="button" data-close>Close</button>
    </div>
  </div>
</nav>`;
}

export function mount(el) {
  const pill = el.querySelector('.crail__pill');
  const sheet = el.querySelector('.crail__sheet');
  const panel = el.querySelector('.crail__panel');
  const label = el.querySelector('.crail__label');
  const links = [...el.querySelectorAll('[data-ch]')];
  let active = -1;
  const visited = new Set();

  const setActive = (i) => {
    if (i === active) return;
    active = i; visited.add(i);
    links.forEach((a) => {
      const n = +a.dataset.ch;
      a.classList.toggle('is-on', visited.has(n));
      if (n === i) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    const swap = () => { el.querySelector('.crail__pn').textContent = `${num(i)} / 06`; el.querySelector('.crail__pw').textContent = CHAPTERS[i][1]; };
    if (matchMedia('(min-width: 1024px)').matches) swap(); else crossfade(label, swap, { duration: 0.3 });
  };

  const setup = () => {
    CHAPTERS.forEach(([id], i) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) });
    });
    // Progress ring: --p is written only on the ring (not the whole nav), only when it changes, and not at all while
    // the pill is hidden (>= 1024 px rail).
    const ring = el.querySelector('.crail__ring'), railMq = matchMedia('(min-width: 1024px)');
    let lastP = '';
    const setP = (p) => { if (railMq.matches) return; const v = p.toFixed(3); if (v !== lastP) { lastP = v; ring.style.setProperty('--p', v); } };
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => setP(s.progress) });
    railMq.addEventListener('change', () => setP(st.progress));
    setActive(0);
  };
  // Sections after the hero render in the same tick; wait one frame so every chapter id exists.
  requestAnimationFrame(setup);

  // Phone sheet.
  let lastFocus = null, pushed = false;
  const focusables = () => [...panel.querySelectorAll('a, button')];
  const open = () => {
    lastFocus = document.activeElement;
    sheet.hidden = false; pill.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-open');
    if (!prefersReduced()) gsap.fromTo(panel, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.4, ease: 'expo.out' });
    try { history.pushState({ crail: 1 }, ''); pushed = true; } catch {}
    focusables()[0]?.focus();
  };
  const close = (fromPop = false) => {
    if (sheet.hidden) return;
    sheet.hidden = true; pill.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    if (pushed && !fromPop) { pushed = false; history.back(); } else pushed = false;
    lastFocus?.focus?.({ preventScroll: true });
  };
  pill.addEventListener('click', () => (sheet.hidden ? open() : close()));
  addEventListener('popstate', () => close(true));
  sheet.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) { e.preventDefault(); close(); const t = document.querySelector(a.getAttribute('href')); setTimeout(() => t?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' }), 60); return; }
    if (e.target.closest('[data-close]')) close();
  });
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
