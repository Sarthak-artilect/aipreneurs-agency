// Shopify port: sections/hero-seven-swipes.liquid (+ assets/hero-seven-swipes.js). Markup lives in ./markup.js and is
// prerendered into index.html; this file only adds the motion (DESIGN-DIRECTION §4.1 "Seven Swipes").
//
// PM pass 2026-11-26: the hero no longer pins or scrubs. The resting frame is the finished frame (CSS: seven strokes
// stacked, the seven dots and "Add Sunday · ₹299" live from first paint). The Seven Swipes is a timed play, once on
// load, the same on phone and desktop: Sunday redraws in 700 ms with the crayon riding its head, then Monday to
// Saturday draw in turn (170 ms each), all done by about 2.0 s. Tapping a dot redraws that day's stroke (crayon
// rides it) and switches the shade, label and Add button. Nothing moves at rest.
// Reduced motion / no JS: html.hero-play is never set, so the finished frame shows and taps switch instantly.
// Save-Data: the six extra crayon cut-outs are never fetched; Sunday's crayon stays and the stroke carries the day.
import { render as markup, weekVariants, addPayload, VB, HANDLE } from './markup.js';
import { gsap, prefersReduced, saveData } from '../../lib/motion.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { formatPrice, img, route } from '../../lib/data.js';

export const render = markup;
export const ssr = 'hero-swipes'; // main.js adopts the prerendered <section data-ssr="hero-swipes"> instead of rendering

const SAMPLES = 72;       // points sampled once along the swipe path (no MotionPathPlugin)
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function mount(el) {
  const week = weekVariants();
  const price = formatPrice(week[0].price);
  const $ = (s) => el.querySelector(s);
  const ribbon = $('.hero__ribbon');
  const svgs = [...el.querySelectorAll('.hero__stroke')];
  const paths = svgs.map((s) => s.querySelector('path'));
  const crayon = $('.hero__crayon');
  const nameEls = [...el.querySelectorAll('[data-dayname]')];
  const labelEl = $('[data-label]');
  const pick = $('[data-pick]');
  const dots = [...el.querySelectorAll('.hero__dot')];
  const bars = [...el.querySelectorAll('.hero__bar')];
  const addBtn = $('.hero__add');
  const addLabel = $('[data-addlabel]');
  const motion = document.documentElement.classList.contains('hero-play') && !prefersReduced();

  /* ---------- Sticky phone bar (after the hero): the live shade, one tap to add ---------- */
  const pdp = route(`/products/${HANDLE}`);
  const bar = document.createElement('aside');
  bar.className = 'sbar hero-sbar';
  bar.setAttribute('aria-label', 'Velvet Vibes Lip Crayon');
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = `<div class="sbar__in">
    <a class="sbar__label" href="${pdp}" data-track="home_bar_shop"><span class="btn__dot" aria-hidden="true"></span><span data-bar-name>Velvet Vibes · ${week[0].n} ${week[0].day}</span></a>
    <button class="btn btn--solid" type="button" data-track="home_bar_add" data-add="">Add ${week[0].day} · ${price}</button>
  </div>`;
  const barBtn = bar.querySelector('button');
  const barName = bar.querySelector('[data-bar-name]');
  barBtn.dataset.add = addPayload(week[0]);
  bar.style.setProperty('--shade', week[0].color);
  document.body.append(bar);
  mountBar(bar, el);

  /* ---------- Day state (scroll step or dot tap) ---------- */
  let day = 0;
  let pendingName = null, nameBusy = false;
  const fvs = (w) => ({ fontVariationSettings: `"wdth" ${w}` });
  let pendingLabel = null;
  function swapName(text, label) {
    if (label != null) pendingLabel = label;
    const set = (t) => { nameEls.forEach((n) => { n.textContent = t; }); if (pendingLabel != null) labelEl.textContent = pendingLabel; };
    if (!motion || !nameEls[0].animate) { set(text); return; }
    pendingName = text;
    if (nameBusy) return;
    nameBusy = true;
    // wdth 100 → 75 → 100 in 160 ms in all (phone and desktop name boxes)
    const out = nameEls.map((n) => n.animate([fvs(100), fvs(75)], { duration: 80, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }));
    out[0].onfinish = () => {
      set(pendingName);
      const back = nameEls.map((n) => n.animate([fvs(75), fvs(100)], { duration: 80, easing: 'cubic-bezier(.16,1,.3,1)' }));
      out.forEach((a) => a.cancel());
      back[0].onfinish = () => { nameBusy = false; if (nameEls[0].textContent !== pendingName) swapName(pendingName); };
    };
  }
  function setDay(i) {
    if (i === day) return;
    day = i;
    const d = week[i];
    el.style.setProperty('--shade', d.color);
    bar.style.setProperty('--shade', d.color);
    swapName(d.day, `${d.n} · ${d.short}`);
    crayon.querySelectorAll('img').forEach((im) => im.classList.toggle('is-on', im.dataset.crayon === d.key));
    if (!crayon.querySelector('img.is-on')) crayon.querySelector('img')?.classList.add('is-on'); // Save-Data: Sunday stays
    dots.forEach((b, j) => b.setAttribute('aria-checked', String(j === i)));
    const payload = addPayload(d);
    addBtn.dataset.add = payload;
    barBtn.dataset.add = payload;
    addLabel.textContent = `Add ${d.day} · ${formatPrice(d.price)}`;
    barBtn.textContent = `Add ${d.day} · ${formatPrice(d.price)}`;
    barName.textContent = `Velvet Vibes · ${d.n} ${d.day}`;
  }
  dots.forEach((b, i) => b.addEventListener('click', () => { loadCrayons(); setDay(i); replay(i); }));
  // Radio group keys: arrows move the choice.
  pick.addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir || !e.target.closest('.hero__dot')) return;
    e.preventDefault();
    const n = (day + dir + 7) % 7;
    setDay(n); dots[n].focus();
  });

  pick.classList.add('is-live');

  /* ---------- Lazy crayons: on first tap, first scroll or idle, never on load; skipped with Save-Data ---------- */
  let crayonsLoaded = false;
  function loadCrayons() {
    if (crayonsLoaded || saveData()) return;
    crayonsLoaded = true;
    for (const d of week.slice(1)) {
      const im = new Image(68, 640);
      im.alt = ''; im.decoding = 'async'; im.dataset.crayon = d.key;
      im.sizes = '(min-width: 768px) 64px, 24px';
      im.srcset = `${img(`crayons/${d.key}-640.webp`)} 68w, ${img(`crayons/${d.key}-1200.webp`)} 128w`;
      im.src = img(`crayons/${d.key}-640.webp`);
      if (d.key === week[day].key) { crayon.querySelector('img.is-on')?.classList.remove('is-on'); im.classList.add('is-on'); }
      crayon.append(im);
    }
  }
  addEventListener('scroll', loadCrayons, { once: true, passive: true });
  setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(loadCrayons, { timeout: 2000 }) : loadCrayons()), 2500);

  /* ---------- Geometry: path samples (viewBox units) → ribbon pixels (strokes sit --pitch px apart on screen) ---------- */
  const base = [];
  {
    const p = paths[0];
    const L = p.getTotalLength();
    for (let s = 0; s <= SAMPLES; s++) { const pt = p.getPointAtLength((L * s) / SAMPLES); base.push([pt.x, pt.y]); }
  }
  const pointAt = (i, t) => {
    const scale = ribbon.clientWidth / VB.w;
    const pitch = parseFloat(getComputedStyle(el).getPropertyValue('--pitch')) || 14;
    const f = clamp(t) * SAMPLES;
    const a = Math.floor(f), b = Math.min(SAMPLES, a + 1), k = f - a;
    const x = base[a][0] + (base[b][0] - base[a][0]) * k;
    const y = base[a][1] + (base[b][1] - base[a][1]) * k;
    const ang = Math.atan2(base[b][1] - base[a][1], base[b][0] - base[a][0] || 0.001) * 57.3;
    return [(x - VB.x) * scale, (y - VB.y) * scale + i * pitch, ang];
  };
  let lastT = '', placed = null;
  function placeCrayon(i, t) { placeXY(pointAt(i, t)); placed = [i, t]; }
  function placeXY([x, y, ang]) {
    const cw = crayon.offsetWidth || 16;
    // flatter as the tip drops, so the long crayon stays clear of the picker row (-35° at the top, -60° at the bottom)
    const k = clamp(y / (ribbon.clientHeight || 1));
    const tr = `translate3d(${(x - cw / 2).toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(-35 - 25 * k + clamp(ang * 0.1, -7, 7)).toFixed(2)}deg)`;
    if (tr !== lastT) { crayon.style.transform = tr; lastT = tr; }
  }
  crayon.style.left = '0'; crayon.style.top = '0';
  placeCrayon(0, 1); // the resting frame (also under reduced motion)
  addEventListener('resize', () => { if (placed) { lastT = ''; placeCrayon(...placed); } }, { passive: true });

  /* ---------- One stroke draws (crayon on its head) ---------- */
  const setOffset = (i, v) => { paths[i].style.strokeDashoffset = String(Math.round(v * 1000) / 1000); };
  const tweens = [];
  function draw(i, { duration, delay = 0, ride = true, ease = 'power2.out', settle = true }) {
    const o = { t: 0 };
    tweens[i]?.kill();
    setOffset(i, 1); paths[i].style.opacity = '0';
    tweens[i] = gsap.to(o, {
      t: 1, duration, delay, ease,
      onStart: () => { paths[i].style.opacity = '1'; },
      onUpdate: () => { setOffset(i, 1 - o.t); if (ride) placeCrayon(i, o.t); },
      onComplete: () => { setOffset(i, 0); if (ride && settle) placeCrayon(i, 1); },
    });
    return tweens[i];
  }
  function replay(i) {
    if (!motion) { placeCrayon(i, 1); return; }
    draw(i, { duration: 0.45, ease: 'power2.inOut' });
  }

  /* ---------- Opening: the week, once. The crayon rides all seven strokes (Sunday 500 ms, then 6 x 200 ms); the day name
     and the "09 · SUN" counter follow it; as each stroke lands its dot pops and its bar flashes in the stroke colour
     (the ribbon handing off to the picker); in the last 200 ms the name steps back to SUNDAY and the ring closes on SUN.
     "Add Sunday" never changes. Done by about 1.9 s. ---------- */
  function showDay(i) {
    const d = week[i];
    el.style.setProperty('--shade', d.color);
    swapName(d.day, `${d.n} · ${d.short}`);
  }
  function land(i) {
    dots[i].animate?.([{ transform: 'scale(.7)' }, { transform: 'none' }], { duration: 160, easing: 'cubic-bezier(.16,1,.3,1)' });
    bars[i].animate?.([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 380, easing: 'ease-out' });
  }
  function opener() {
    if (scrollY > 40) { document.documentElement.classList.remove('hero-play'); return; }
    const live = labelEl.parentElement;
    live.setAttribute('aria-live', 'off');
    pick.classList.add('is-opening');
    const tl = gsap.timeline();
    for (let i = 0; i < 7; i++) {
      const start = i === 0 ? 0 : 0.5 + (i - 1) * 0.2, dur = i === 0 ? 0.5 : 0.2;
      draw(i, { duration: dur, delay: start, ease: i === 0 ? 'power2.inOut' : 'power1.inOut', settle: false });
      if (i) tl.call(() => showDay(i), null, start);
      tl.call(() => land(i), null, start + dur);
    }
    tl.call(() => {
      showDay(0);
      pick.classList.remove('is-opening');
      live.setAttribute('aria-live', 'polite');
      // the crayon glides back up to Sunday's end as the ring closes: the resting frame (same as reduced motion)
      const from = pointAt(6, 1), to = pointAt(0, 1), o = { t: 0 };
      gsap.to(o, { t: 1, duration: 0.15, ease: 'power2.out', onUpdate: () => placeXY(from.map((v, n) => v + (to[n] - v) * o.t)), onComplete: () => placeCrayon(0, 1) });
    }, null, 1.7);
  }
  if (!motion) return;
  requestAnimationFrame(() => setTimeout(opener, 60));
  // (index.html's inline script drops html.hero-play at 2.6 s whatever happens: the finished frame always shows.)
}
