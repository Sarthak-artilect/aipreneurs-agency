// Hero + demo in the owner's V13.5.1 register: centred copy over the radial glow and the ring arcs, then the product in a
// gradient frame. Desktop: the Viralfind window (sidebar with seven working screens: Explore, Inspiration, Watchlist,
// Swipe Files, Reel Intelligence, Creator Intelligence, Plan your week) beside the phone (Reel Intelligence for the
// picked Reel). Phones: one phone-app frame with the same screens as tabs; every screen stands at its full height, so
// nothing scrolls inside the page. The opening plays once by itself (the first cover flies in, the multiple counts up);
// then a tap on any card does the same. Under the product, the drafts' integration strip. All covers and numbers are public Reels (source/samples.json).
import './section.css';
import { videos, times, fmtX, coverSet, fromLine, esc, appmarks, CTA } from '../../lib/samples.js';
import { prefersReduced, smoothScrollTo, onceInView } from '../../lib/motion.js';
import { spark } from '../header/section.js';
import { screens, SCREENS, feedOf, SIZES } from './screens.js';

export const name = 'hero';
const START_KEY = 'ai';
const START = videos.find((v) => v.id === 'ai-0'); // Varun Mayya, 4.9×

export const render = () => `
<section class="hero" aria-labelledby="hero-title">
  <span class="rings" aria-hidden="true"></span>
  <div class="container">
    <div class="hero__copy">
      <p class="eyebrow">Content intelligence for short-form creators</p>
      <h1 class="h1" id="hero-title">Go viral. <b>Grow faster.</b></h1>
      <p class="lead hero__lead">Find viral Reels in your niche, uncover what makes them stand out, and turn creative patterns into original content ideas.</p>
      <div class="hero__cta">
        <button class="btn btn--solid" type="button" data-signup data-track="cta_hero">${CTA}</button>
        <a class="btn btn--ghost hero__demo" href="#demo" data-track="cta_demo">▷&nbsp; See it in action</a>
      </div>
      <p class="hero__note">${fromLine}</p>
    </div>
    <div class="stage" id="demo">
      <div class="window" role="group" aria-label="Viralfind">
        <span class="step stage__step">01 · Discover</span>
        <div class="window__bar" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="window__app">
          <nav class="side" aria-label="Viralfind screens"><span class="side__brand">${spark('side__spark')}<span class="side__name">viralfind</span></span>
            ${SCREENS.map(([k, icon, t]) => `<button class="side__item" type="button" data-screen="${k}" aria-pressed="${k === 'explore'}"><i>${icon}</i><span>${t}</span></button>`).join('')}
          </nav>
          <div class="main" data-main>${screens.explore({ key: START_KEY, current: START, watched: new Set() })}</div>
        </div>
      </div>
      <div class="phone" role="group" aria-label="Reel Intelligence">
        <span class="step stage__step">02 · Understand</span>
        <div class="phone__screen" data-sheet aria-live="polite"></div>
      </div>
    </div>
    <a class="card hero__mcp" href="#mcp" data-track="cta_mcp_strip">
      <span class="hero__mcp-marks" aria-hidden="true"><span class="appmark">${appmarks.openai}</span><span class="appmark appmark--claude">${appmarks.claude}</span></span>
      <span class="hero__mcp-t"><b>Your research, in ChatGPT and Claude.</b><span>Ask what’s going viral in your niche from inside your AI assistant · connection through MCP, planned</span></span>
      <span class="btn btn--ghost hero__mcp-btn">See integration →</span>
    </a>
  </div>
</section>`;

export function mount(el) {
  const main = el.querySelector('[data-main]');
  const sheet = el.querySelector('[data-sheet]');
  const isDesk = () => matchMedia('(min-width: 900px)').matches;
  const state = { key: START_KEY, current: START, screen: 'explore', watched: new Set(['thevarunmayya', 'rourke', 'hormozi', 'rajshamani', 'ankurwarikoo', 'humphreytalks', 'chrisheria', 'jeffnippard', 'hudabeauty', 'mrunu', 'komalpandeyofficial', 'masoomminawala']) };

  const fade = (node, from, to, ms) => (prefersReduced() ? null : node.animate([{ opacity: from, transform: `translateY(${from ? 0 : 6}px)` }, { opacity: to, transform: 'none' }], { duration: ms, easing: 'ease-out' }));
  const paintMain = () => { main.innerHTML = screens[state.screen](state); el.querySelectorAll('[data-screen]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.screen === state.screen)); document.dispatchEvent(new Event('demo:change')); };
  const paintSheet = () => { sheet.innerHTML = screens.reel(state); document.dispatchEvent(new Event('demo:change')); };
  // Phones: the app frame has no inner scroll, so after a screen change the page goes back to the top of the app.
  const topOfApp = () => { if (isDesk()) return; smoothScrollTo(el.querySelector('.window'), { offset: -(document.querySelector('.hd').offsetHeight + 6) }); };
  // The signature moment: the tapped cover flies into the intelligence screen (420 ms), then the multiple counts up.
  const fly = (img, target, done) => {
    if (!img || !target || prefersReduced()) return done();
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    if (b.width < 10) return done();
    const ghost = document.createElement('img');
    ghost.className = 'fly'; ghost.alt = ''; ghost.src = img.currentSrc || img.src;
    Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.append(ghost);
    const anim = ghost.animate([{ left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` }, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' });
    const end = () => { done(); ghost.remove(); };
    anim.finished.then(end, end);
  };
  const countUp = (root, v) => {
    const node = root.querySelector('.ri__x');
    if (!node || prefersReduced()) return;
    const x = times(v), t0 = performance.now();
    const step = (t) => { const q = Math.min(1, (t - t0) / 650); const e = 1 - (1 - q) ** 3; node.textContent = `${(1 + (x - 1) * e).toFixed(1)}× outlier`; if (q < 1) requestAnimationFrame(step); else node.textContent = `${fmtX(v)} outlier`; };
    requestAnimationFrame(step);
  };
  const readReel = (v, fromImg) => {
    state.current = v;
    if (isDesk()) {
      const out = sheet.animate([{ opacity: 1 }, { opacity: 0.35 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
      fly(fromImg, sheet.querySelector('.ri__cv'), () => { sheet.classList.remove('is-wait'); paintSheet(); out.cancel(); fade(sheet, 0.35, 1, 220); countUp(sheet, v); });
    } else {
      state.screen = 'reel';
      const out = main.animate([{ opacity: 1 }, { opacity: 0.35 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
      const after = () => { paintMain(); out.cancel(); fade(main, 0.35, 1, 220); countUp(main, v); topOfApp(); };
      if (prefersReduced()) after(); else setTimeout(after, 180);
    }
  };

  paintSheet();
  // The opening plays itself once. Desktop: the phone waits (no cover, 1.0×, empty bars) until the first card's cover
  // flies in; then the multiple counts up and the bars fill. Phones: the first card's badge counts up once its cover is
  // fully in view. Then nothing moves until touched.
  const first = main.querySelector('.reel[data-video]');
  if (first && !prefersReduced()) {
    if (isDesk()) {
      sheet.classList.add('is-wait'); const x0 = sheet.querySelector('.ri__x'); if (x0) x0.textContent = '1.0× outlier';
      onceInView(sheet.querySelector('.ri__cv'), () => { if (!sheet.classList.contains('is-wait')) return; setTimeout(() => { if (!sheet.classList.contains('is-wait')) return; fly(first.querySelector('img'), sheet.querySelector('.ri__cv'), () => { sheet.classList.remove('is-wait'); countUp(sheet, state.current); }); }, 350); }, 1);
    } else {
      const badge = first.querySelector('.reel__xo');
      if (badge) {
        badge.textContent = '1.0×';
        onceInView(el.querySelector('.window'), () => {
          if (!badge.isConnected) return;
          badge.classList.add('is-count');
          const x = times(state.current), t0 = performance.now() + 250;
          const step = (t) => { const q = Math.min(1, Math.max(0, (t - t0) / 700)); const e = 1 - (1 - q) ** 3; badge.textContent = `${(1 + (x - 1) * e).toFixed(1)}×`; if (q < 1) requestAnimationFrame(step); else { badge.textContent = fmtX(state.current); setTimeout(() => badge.classList.remove('is-count'), 250); } };
          requestAnimationFrame(step);
        }, 0.25);
      }
    }
  }
  el.addEventListener('click', (e) => {
    const cardEl = e.target.closest('[data-video]');
    const chip = e.target.closest('[data-niche]');
    const tab = e.target.closest('[data-screen]');
    const watch = e.target.closest('[data-watch]');
    if (cardEl) {
      const v = videos.find((x) => x.id === cardEl.dataset.video);
      main.querySelectorAll('.reel[data-video]').forEach((b) => b.setAttribute('aria-pressed', b === cardEl));
      if (v !== state.current || !isDesk() || sheet.classList.contains('is-wait')) readReel(v, cardEl.querySelector('img'));
    }
    if (chip && chip.dataset.niche !== state.key) {
      state.key = chip.dataset.niche;
      const list = feedOf(state.key);
      if (state.screen === 'explore') { state.current = list[0]; }
      const out = main.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'ease-in', fill: 'forwards' });
      const after = () => { paintMain(); out.cancel(); fade(main, 0, 1, 220); if (state.screen === 'explore' && isDesk()) { sheet.classList.remove('is-wait'); paintSheet(); countUp(sheet, state.current); } };
      if (prefersReduced()) after(); else out.finished.then(after, after);
    }
    if (tab && tab.dataset.screen !== state.screen) {
      state.screen = tab.dataset.screen;
      const out = main.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'ease-in', fill: 'forwards' });
      const after = () => { paintMain(); out.cancel(); fade(main, 0, 1, 220); };
      if (prefersReduced()) after(); else out.finished.then(after, after);
    }
    if (watch) {
      const h = watch.dataset.watch;
      if (state.watched.has(h)) state.watched.delete(h); else state.watched.add(h);
      watch.setAttribute('aria-pressed', state.watched.has(h)); watch.textContent = state.watched.has(h) ? 'Watching' : 'Watch';
    }
  });

  // Every link to #demo, anywhere on the page: the product under the header, then a moment's outline on the niches.
  let hint;
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a[href="#demo"]')) return;
    e.preventDefault();
    smoothScrollTo(el.querySelector('#demo'), { offset: -(document.querySelector('.hd').offsetHeight + 16) });
    const f = el.querySelector('.filters');
    if (f) { clearTimeout(hint); f.classList.add('is-hint'); hint = setTimeout(() => f.classList.remove('is-hint'), 2200); }
  });

  // Fetch the other covers when the browser is idle, in the size the feed will pick, so a niche change never waits.
  const warm = () => videos.forEach((v) => { const img = new Image(); img.sizes = SIZES; img.srcset = coverSet(v); });
  const later = () => (window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 1500));
  if (!navigator.connection?.saveData) { if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true }); }
}
