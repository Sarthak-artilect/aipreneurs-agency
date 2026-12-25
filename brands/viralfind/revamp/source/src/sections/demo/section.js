// Demo: the product working, in a navy window (design §4.1 The Re-sort, §4.2 The Rise, §4.5 In place). The owner's seven
// screens over the 18 real Reels. It opens on ALL NICHES in view order; once, on the visitor's first scroll, the feed re-sorts
// into outlier order (the two orders are computed from facts/samples.json, never typed). Phones: a list-first window with the
// seven screens as a dock; desktop (900 px and up): a sidebar and the phone frame. Pure WAAPI + CSS, no GSAP.
// Shopify port: sections/demo.liquid (a static landing page; no Liquid objects).
import './section.css';
import { videos, coverSet } from '../../lib/samples.js';
import { prefersReduced, smoothScrollTo, flipReflow, playOnce, onScrollProgress } from '../../lib/motion.js';
import { spark } from '../header/section.js';
import { screens, SCREENS, orders, ready } from './screens.js';

export const name = 'demo';
const START = orders('all');
const WATCHED = ['thevarunmayya', 'rourke', 'hormozi', 'rajshamani', 'ankurwarikoo', 'humphreytalks', 'chrisheria', 'jeffnippard', 'hudabeauty', 'mrunu', 'komalpandeyofficial', 'masoomminawala'];

export const render = () => `
<section class="demo" id="demo" tabindex="-1" data-ground="light" aria-label="Viralfind, working on real Reels">
  <div class="container demo__in">
    <div class="demo__win window" role="group" aria-label="Viralfind">
      <span class="lean demo__chip">01 · Discover</span>
      <div class="window__bar" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="window__app demo__app">
        <nav class="side" aria-label="Viralfind screens"><span class="side__brand">${spark('side__spark')}<span class="side__name">viralfind</span></span>
          ${SCREENS.map(([k, icon, t, short]) => `<button class="side__item" type="button" data-screen="${k}" data-track="home_demo_screen" data-track-value="${k}" aria-pressed="${k === 'explore'}"><i aria-hidden="true">${icon}</i><span class="side__t">${t}</span><span class="side__s" aria-hidden="true">${short}</span></button>`).join('')}
        </nav>
        <div class="demo__pane" data-pane data-auto>${screens.explore({ key: 'all', mode: 'views' })}</div>
      </div>
    </div>
    <div class="phone demo__phone" role="group" aria-label="Reel Intelligence">
      <span class="lean demo__chip">02 · Understand</span>
      <div class="phone__screen" data-sheet aria-live="polite"></div>
    </div>
  </div>
</section>`;

export function mount(el) {
  const win = el.querySelector('.demo__win');
  const pane = el.querySelector('[data-pane]');
  const sheet = el.querySelector('[data-sheet]');
  const isDesk = () => matchMedia('(min-width: 900px)').matches;
  const st = { key: 'all', screen: 'explore', mode: 'views', current: START.views[0], watched: new Set(WATCHED), tab: 0 };
  let timers = [], anims = [], pending = [], sig = null, playing = false;

  const feed = () => pane.querySelector('[data-feed]');
  const live = (t) => { const n = pane.querySelector('[data-live]'); if (n) n.textContent = t; };
  const rise = (el_, from = 0.3) => !prefersReduced() && el_.animate([{ opacity: from, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.16,1,.3,1)' });
  const tabs = () => el.querySelectorAll('[data-screen]');
  const paintTabs = () => tabs().forEach((b) => b.setAttribute('aria-pressed', b.dataset.screen === st.screen));
  const paintSheet = () => { if (!isDesk()) return; if (!screens.reel) { ready().then(paintSheet); return; } sheet.innerHTML = screens.reel({ current: st.current, tab: 0 }); };
  const paint = (focusSel) => {
    if (!screens[st.screen]) { ready().then(() => paint(focusSel)); return; } // the other six screens load on first use
    pane.removeAttribute('data-auto');
    pane.innerHTML = screens[st.screen](st);
    paintTabs();
    rise(pane, 0.7);
    if (focusSel) pane.querySelector(focusSel)?.focus({ preventScroll: true });
  };
  const interact = () => { sig?.cancel(); sig = null; };

  /* ---------- The Re-sort (moment 4.1): one function for the opening and for the switch ---------- */
  const settle = () => { pending.splice(0).forEach((fn) => fn()); timers.forEach(clearTimeout); timers = []; anims.forEach((a) => { try { a.finish(); } catch {} }); anims = []; playing = false; };
  const resort = (to, { signature = false } = {}) => {
    const f = feed();
    if (!f || st.mode === to) return;
    settle();
    const from = st.mode, sw = pane.querySelector('[data-sw]');
    const rk = (r, m) => +r.dataset[m === 'views' ? 'rv' : 'ro'];
    const rows = [...f.querySelectorAll('.reel')];
    const stay = rows.filter((r) => rk(r, from) && rk(r, to));
    const leaving = rows.filter((r) => rk(r, from) && !rk(r, to));
    const entering = rows.filter((r) => !rk(r, from) && rk(r, to));
    const climber = [...stay].sort((a, b) => (rk(b, from) - rk(b, to)) - (rk(a, from) - rk(a, to)))[0];
    const phone = !isDesk();
    st.mode = to; playing = true;
    const at = (ms, fn) => { pending.push(fn); timers.push(setTimeout(() => { const i = pending.indexOf(fn); if (i > -1) { pending.splice(i, 1); fn(); } }, ms)); };
    const setSwitch = () => { sw.dataset.on = to; sw.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.rank === to)); };
    const light = (on) => { f.toggleAttribute('data-lit', on); };
    const wrap = f.parentElement, wrapH = wrap.offsetHeight;
    const dur = signature ? 520 : 380, gap = signature ? 60 : 30;
    const commit = () => {
      wrap.style.height = `${wrapH}px`;
      leaving.forEach((r) => r.getAnimations().forEach((a) => a.cancel()));
      const anim = flipReflow(stay, () => {
        // the leaving rows stay on screen: pinned at their old slot, they slide out past the bottom edge of the clipped list
        const pins = leaving.map((r) => [r, r.offsetTop, r.offsetLeft, r.offsetWidth, r.offsetHeight]);
        pins.forEach(([r, t, l, w, h]) => { r.classList.add('is-leaving'); Object.assign(r.style, { top: `${t}px`, left: `${l}px`, width: `${w}px`, height: `${h}px` }); });
        f.dataset.mode = to;
      }, {
        duration: signature ? 0.7 : 0.55,
        path: (r, dx, dy) => {
          if (!signature) return null;
          if (r === climber) return { frames: [
            { transform: `translate(${dx}px, ${dy}px) scale(1)`, offset: 0 },
            { transform: `translate(${phone ? 10 : dx * 0.55}px, ${phone ? dy * 0.62 : dy * 0.55 - 28}px) scale(1.04)`, offset: 0.35 }, // §4.1 arc: 28 px above the straight line at 35 %, over cards 2 to 4
            { transform: `translate(${phone ? 4 : dx * 0.06}px, ${dy * 0.12}px) scale(1.03)`, offset: 0.75 },
            { transform: 'none', offset: 1 }], options: { easing: 'cubic-bezier(.65,0,.35,1)' } };
          return { frames: [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], options: { duration: 520, delay: 60 + 60 * Math.max(0, Math.min(2, rk(r, to) - 1)), easing: 'cubic-bezier(.16,1,.3,1)' } };
        },
      });
      anims.push(...anim);
      if (!prefersReduced()) {
        leaving.forEach((r, i) => anims.push(r.animate([{ transform: signature ? 'translate(14px, 0) scale(.98)' : 'none' }, { transform: `translateY(${wrapH - r.offsetTop + 4}px)` }], { duration: dur, delay: signature ? Math.max(0, rk(climber, from) - rk(r, from)) * 110 : gap * i, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' })));
        entering.forEach((r, i) => anims.push(r.animate([{ transform: signature ? 'translateY(28px)' : `translateY(${wrapH - r.offsetTop + 4}px)`, opacity: signature ? 0 : 1 }, { transform: 'none', opacity: 1 }], { duration: signature ? 420 : dur + 80, delay: signature ? 650 + 60 * i : gap * (i + 1), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })));
      }
      if (signature) { climber.classList.add('is-climb'); at(950, () => climber.classList.remove('is-climb')); }
      if (to === 'views') light(false);
    };
    const flare = () => { const i = pane.querySelector('.flare i'); if (i && !prefersReduced()) anims.push(i.animate([{ transform: 'translateX(-260px) skewX(-17.7deg)' }, { transform: `translateX(${f.offsetWidth + 40}px) skewX(-17.7deg)` }], { duration: 600, easing: 'cubic-bezier(.65,0,.35,1)' })); };
    const done = () => {
      leaving.forEach((r) => { r.classList.remove('is-leaving'); r.style.top = r.style.left = r.style.width = r.style.height = ''; r.getAnimations().forEach((a) => a.cancel()); }); // only now do rows with no rank leave the page
      wrap.style.height = '';
      const order = (m) => [...f.querySelectorAll('.reel')].filter((r) => rk(r, m)).sort((a, b) => rk(a, m) - rk(b, m));
      f.append(...order(to));                                   // DOM order equals visual order from here on
      const first = order(to)[0];
      live(`Sorted by ${to === 'outlier' ? 'outlier' : 'views'}: 1, ${first.querySelector('.reel__t').textContent}, ${first.querySelector('.reel__h').textContent}, ${first.querySelector('.x').textContent}`);
      if (isDesk() && signature) { st.current = videos.find((v) => v.id === first.dataset.reel); sheet.animate && rise(sheet, 0.5); paintSheet(); }
      playing = false;
    };
    setSwitch();
    if (!signature) {
      commit();
      if (to === 'outlier') at(200, () => light(true));
      at(600, done);
      return;
    }
    const ghost = sw.querySelector(`[data-rank="${to}"]`);
    if (!prefersReduced()) {
      anims.push(ghost.animate([{ transform: 'scale(.97)' }, { transform: 'none' }], { duration: 100, easing: 'cubic-bezier(.16,1,.3,1)' }));
      // leaving rows step aside by transform only; covers and faces stay at full strength (design §3), a paper tint settles on the text
      leaving.forEach((r) => {
        anims.push(r.animate([{ transform: 'none' }, { transform: 'translateX(14px) scale(.98)' }], { duration: 230, easing: 'ease-in', fill: 'forwards' }));
        const m = r.querySelector('.reel__meta');
        if (m) anims.push(m.animate([{ backgroundColor: 'rgb(243 246 252 / 0)' }, { backgroundColor: 'rgb(243 246 252 / .4)' }], { duration: 230, easing: 'ease-in', fill: 'forwards' }));
      });
    }
    at(200, commit); at(600, flare); at(900, () => light(true)); at(1250, done);
  };

  /* ---------- Reduced motion: the finished frame is already painted by CSS; commit the DOM to it without movement ---------- */
  if (prefersReduced()) {
    const f = feed();
    pane.removeAttribute('data-auto');
    f.dataset.mode = 'outlier'; f.setAttribute('data-lit', ''); st.mode = 'outlier';
    const sw = pane.querySelector('[data-sw]'); sw.dataset.on = 'outlier'; sw.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.rank === 'outlier'));
    const rk = (r) => +r.dataset.ro;
    f.append(...[...f.querySelectorAll('.reel')].filter(rk).sort((a, b) => rk(a) - rk(b)));
    st.current = videos.find((v) => v.id === f.querySelector('.reel[data-ro="1"]').dataset.reel);
  }
  if (isDesk()) (window.requestIdleCallback ? requestIdleCallback(paintSheet, { timeout: 2500 }) : setTimeout(paintSheet, 1200));
  addEventListener('resize', () => { if (isDesk() && !sheet.innerHTML) paintSheet(); }, { passive: true });

  /* ---------- Opening: armed at 1.5 s, plays once on the first scroll as the window comes face-on ---------- */
  const rangePx = () => innerHeight * (matchMedia('(min-width: 1024px)').matches ? 0.4 : 0.45);
  if (!prefersReduced()) {
    sig = playOnce(win, () => { sig = null; resort('outlier', { signature: true }); }, {
      armMs: 1500, threshold: 0.4, idle: 140, // the visitor watches it at rest, never mid-scroll
      when: () => {
        if (scrollY / rangePx() < 0.7) return false;
        const r = feed()?.getBoundingClientRect();
        return !!r && Math.min(r.bottom, innerHeight) - Math.max(r.top, 60) >= 0.6 * r.height; // most of the list on screen
      },
    });
    // The Rise: scroll-driven in CSS where supported; the same mapping through --rise elsewhere
    if (!CSS.supports('animation-timeline: scroll()')) { el.classList.add('rise-js'); onScrollProgress(win, { from: 0.66, to: 0.22 }, (p) => win.style.setProperty('--rise', p.toFixed(3))); }
    // Warm the other covers when the browser is idle, so a niche change never shows an empty cover
    const warm = () => videos.forEach((v) => { const i = new Image(); i.sizes = '40px'; i.srcset = coverSet(v); });
    const later = () => (window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 1500));
    if (!navigator.connection?.saveData) { if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true }); }
  }

  /* ---------- In place: every control is the same one-line change (moment 4.5) ---------- */
  const open = (id, fromRow) => {
    const v = videos.find((x) => x.id === id);
    if (!v) return;
    st.current = v;
    if (isDesk()) { paintSheet(); rise(sheet, 0.35); } else { st.screen = 'reel'; st.tab = 0; paint(); smoothScrollTo(win, { offset: -(document.querySelector('.hd')?.offsetHeight + 8 || 80) }); }
    if (fromRow) pane.querySelectorAll('.reel').forEach((b) => b.setAttribute('aria-pressed', b.dataset.reel === id));
  };
  el.addEventListener('click', (e) => {
    const t = e.target;
    const row = t.closest('[data-reel]'), chip = t.closest('[data-niche]'), tab = t.closest('[data-screen]'), rank = t.closest('[data-rank]'), watch = t.closest('[data-watch]'), ri = t.closest('[data-ri-tab]');
    if (!(row || chip || tab || rank || watch || ri)) return;
    interact();
    if (row) { if (playing) settle(); open(row.dataset.reel, true); return; }
    if (rank) { if (rank.dataset.rank !== st.mode) resort(rank.dataset.rank); return; }
    if (chip && chip.dataset.niche !== st.key) {
      settle(); st.key = chip.dataset.niche; st.mode = 'views';
      if (st.screen === 'explore') { st.current = orders(st.key).views[0]; if (isDesk()) paintSheet(); }
      paint(`[data-niche="${st.key}"]`);
    }
    if (tab && tab.dataset.screen !== st.screen) { settle(); st.screen = tab.dataset.screen; if (st.screen === 'explore') st.mode = 'views'; paint(); }
    if (watch) { const h = watch.dataset.watch; st.watched.has(h) ? st.watched.delete(h) : st.watched.add(h); watch.setAttribute('aria-pressed', st.watched.has(h)); watch.textContent = st.watched.has(h) ? 'Watching' : 'Watch'; }
    if (ri) { const k = +ri.dataset.riTab; const box = ri.closest('.demo__phone') ? sheet : pane; const wrap = ri.closest('[data-ri]'); st.tab = k; const html = screens.reel({ current: st.current, tab: k, cta: true }); const tmp = document.createElement('div'); tmp.innerHTML = html; wrap.querySelector('[data-ri-panel]').innerHTML = tmp.querySelector('[data-ri-panel]').innerHTML; wrap.querySelectorAll('[data-ri-tab]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.riTab === k)); }
  });

  /* Feature cards and "See it in action" open the demo, on a screen where they name one */
  document.addEventListener('demo:open', (e) => {
    interact(); settle();
    const s = e.detail?.screen;
    if (s && s !== st.screen) { st.screen = s; if (s === 'explore') st.mode = 'views'; if (['reel', 'creator'].includes(s) && st.key === 'all') st.current = st.current || START.views[0]; paint(); }
    smoothScrollTo(win, { offset: -(document.querySelector('.hd')?.offsetHeight + 8 || 80) });
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href="#demo"]');
    if (!a) return;
    e.preventDefault();
    smoothScrollTo(el, { offset: -(document.querySelector('.hd')?.offsetHeight + 8 || 80) });
    el.focus({ preventScroll: true });
  });
}
