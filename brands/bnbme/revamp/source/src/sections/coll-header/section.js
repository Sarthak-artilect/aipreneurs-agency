// Shopify port: sections/collection-header.liquid. Plan row `header`: the window is the heading (DESIGN-DIRECTION §4.4 B).
// A gold rod carries two linen sheers, tied back with gold bands, and between them is the area's real view. Phones: the H1 sits in the window's sky
// ("Holiday homes in" and the area word under it); from 768 px the H1 sits on linen in the left half and the window fills the right.
// The count and the dates line live in `filters` (the results line). The sticky pill's 1 px marker follows this section (dates-bar reads it).
// Motion (plan `reveal`): beat 1 arrival once per session (inline script in the page head adds `coll-draw`; mount plays it), beat 2 on every area pick.
import { img, lqipStyle, lqipOf } from '../../lib/data.js';
import { parallax } from '../../lib/motion-core.js';
import { wordOf, viewOf, veilOf, DUBAI_VIEW, VIEWS } from '../../lib/views.js';

const SIZES = '(max-width:767px) 100vw, 52vw';
const PHONE = (f, e) => `${img(`${f}-v780.${e}`)} 780w, ${img(`${f}-v1170.${e}`)} 1170w`;
/** The view as a <picture>: AVIF then WebP; -w1280 from 1024 px, -v780 / -v1170 below. Never scaled, faded or masked. */
export const viewInner = (file, { eager = true } = {}) => `<source media="(min-width:1024px)" type="image/avif" srcset="${img(`${file}-w1280.avif`)}"><source media="(min-width:1024px)" type="image/webp" srcset="${img(`${file}-w1280.webp`)}"><source type="image/avif" srcset="${PHONE(file, 'avif')}" sizes="${SIZES}"><source type="image/webp" srcset="${PHONE(file, 'webp')}" sizes="${SIZES}"><img src="${img(`${file}-v780.webp`)}" width="780" height="300" alt="" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="eager"'} decoding="async">`;
const viewPic = (file) => `<picture class="coll-window__pic"${lqipStyle(`${file}.webp`)}>${viewInner(file)}</picture>`;

export function render() {
  const [st, em] = wordOf('Dubai');
  const lqips = Object.fromEntries([DUBAI_VIEW, ...Object.values(VIEWS)].map((f) => [f, lqipOf(`${f}.webp`)])); // the browser bundle has no lqip.json (trim-source-plugin), so the picks read their placeholders from the HTML
  return `<section class="coll-head" data-section="coll-header" aria-labelledby="coll-h1">
  <div class="coll-head__txt"><h1 class="coll-h1" id="coll-h1" data-h1 style="--st:${st}%;--em:${em}"><span class="coll-h1__pre">Holiday homes in</span> <span class="coll-h1__word" data-h1-word>Dubai</span></h1></div>
  <div class="coll-window" data-window data-lqips='${JSON.stringify(lqips)}' style="--veil:${veilOf('')}" aria-hidden="true">
    <span class="coll-window__view" data-view>${viewPic(DUBAI_VIEW)}</span>
    <span class="coll-window__panel coll-window__panel--l"></span><span class="coll-window__panel coll-window__panel--r"></span>
    <span class="coll-window__drape coll-window__drape--l"></span><span class="coll-window__drape coll-window__drape--r"></span>
    <span class="coll-window__rod"></span>
  </div>
</section>
<span class="coll-pill__mark" data-pill-mark aria-hidden="true"></span>`;
}

const EASE_OUT = 'cubic-bezier(.22,.9,.24,1)', EASE_INOUT = 'cubic-bezier(.6,0,.3,1)';
const scaleOf = (el) => { const m = getComputedStyle(el).transform; return m && m !== 'none' ? Number(m.match(/matrix\(([^,]+)/)?.[1] ?? 0) : 0; };

export function mount(el, { col } = {}) {
  const html = document.documentElement;
  const h1 = el.querySelector('[data-h1]'), word = el.querySelector('[data-h1-word]');
  const win = el.querySelector('[data-window]'), viewBox = el.querySelector('[data-view]');
  const panels = [...win.querySelectorAll('.coll-window__panel')];
  const [drL, drR] = win.querySelectorAll('.coll-window__drape'); // motion +4: the drawn-aside drapes ease 10 px further open over the first 200 px of scroll
  parallax(drL, { k: .05, max: 10, axis: 'x', sign: -1 }); parallax(drR, { k: .05, max: 10, axis: 'x', sign: 1 });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 'Dubai', shownName = 'Dubai';

  /* ---- views: warm on pointerdown / focusin, off-screen, eager, the same sources ---- */
  const lqips = JSON.parse(win.dataset.lqips || '{}');
  const cache = new Map(); // view file -> <picture>
  let holder;
  const pictureFor = (file) => {
    if (cache.has(file)) return cache.get(file);
    const pic = document.createElement('picture');
    pic.className = 'coll-window__pic'; pic.style.setProperty('--lqip', lqips[file] || 'none'); pic.innerHTML = viewInner(file);
    holder ||= document.createElement('div');
    if (!holder.parentNode) { holder.setAttribute('aria-hidden', 'true'); holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none'; document.body.append(holder); }
    holder.append(pic);
    cache.set(file, pic);
    return pic;
  };
  const loaded = (pic) => new Promise((done) => { const im = pic.querySelector('img'); if (im.complete && im.naturalWidth) done(); else { im.addEventListener('load', done, { once: true }); im.addEventListener('error', done, { once: true }); } });
  const firstPic = viewBox.querySelector('picture');
  let shownFile = DUBAI_VIEW; cache.set(DUBAI_VIEW, firstPic);
  const warm = (e) => { const a = e.target.closest?.('a[data-area], [data-area-link]'); const n = a && (a.dataset.area || a.dataset.areaLink); if (!n || !col) return; const nm = col.areas.find((x) => x.slug === n)?.name; if (nm) pictureFor(viewOf(nm)); };
  addEventListener('pointerdown', warm, { passive: true }); addEventListener('focusin', warm);

  const paintWord = (name) => {
    const [st, em] = wordOf(name);
    h1.style.setProperty('--st', `${st}%`); h1.style.setProperty('--em', String(em));
    word.textContent = name; shownName = name;
  };
  const setView = (name) => {
    const file = viewOf(name);
    win.style.setProperty('--veil', String(veilOf(name === 'Dubai' ? '' : name)));
    if (file === shownFile) return;
    const pic = pictureFor(file), old = viewBox.querySelector('picture');
    viewBox.append(pic); if (old && old !== pic) holder?.append(old);
    shownFile = file;
  };

  /* ---- beat 1: arrival (once per session; the start frame is set by the inline script in the page head) ---- */
  if (html.classList.contains('coll-draw')) {
    const im = firstPic.querySelector('img');
    const ready = (im.complete && im.naturalWidth) ? Promise.resolve() : new Promise((d) => { im.addEventListener('load', d, { once: true }); im.addEventListener('error', d, { once: true }); setTimeout(d, 1200); });
    ready.then(() => setTimeout(() => {
      try { sessionStorage.setItem('bnbme:coll-drawn', '1'); } catch {}
      html.classList.add('coll-drawing'); void win.offsetWidth; html.classList.remove('coll-draw');
      setTimeout(() => html.classList.remove('coll-drawing'), 950);
    }, 150));
  }

  /* ---- beat 2: an area pick (also when the area is cleared). The newest pick wins; a pick during the close keeps that close and changes its target. ---- */
  let runId = 0, phase = 'idle', target = 'Dubai', anims = [];
  const stop = () => { anims.forEach((a) => a.cancel()); anims = []; };
  async function pick(name, animate) {
    target = name;
    if (reduce || !animate) { stop(); phase = 'idle'; runId++; setView(name); paintWord(name); word.style.opacity = ''; return; }
    if (phase === 'closing') return; // the running close picks up the new target
    const my = ++runId; phase = 'closing';
    const from = panels.map(scaleOf);
    stop();
    const t0 = performance.now();
    const closeA = panels.map((p, i) => p.animate([{ transform: `scaleX(${from[i]})` }, { transform: 'scaleX(1)' }], { duration: 200, easing: EASE_INOUT, fill: 'forwards' }));
    const wordOut = word.animate([{ opacity: getComputedStyle(word).opacity }, { opacity: 0 }], { duration: 120, easing: EASE_OUT, fill: 'forwards' });
    anims = [...closeA, wordOut];
    await Promise.all(closeA.map((a) => a.finished.catch(() => {})));
    if (my !== runId) return;
    // swap once the new view has loaded, or 400 ms after the tap, whichever comes first
    const pic = pictureFor(viewOf(target));
    await Promise.race([loaded(pic), new Promise((d) => setTimeout(d, Math.max(0, 400 - (performance.now() - t0))))]);
    if (my !== runId) return;
    const name2 = target;
    setView(name2); paintWord(name2);
    phase = 'opening';
    const [st] = wordOf(name2);
    const openA = panels.map((p) => p.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 520, easing: EASE_OUT, fill: 'forwards' }));
    const wIn = word.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: EASE_OUT, fill: 'forwards' });
    const wW = word.animate([{ fontStretch: '62%' }, { fontStretch: `${st}%` }], { duration: 520, easing: EASE_OUT });
    const old = anims; anims = [...openA, wIn, wW];
    old.forEach((a) => a.cancel());
    await Promise.all(anims.map((a) => a.finished.catch(() => {})));
    if (my !== runId) return;
    stop(); phase = 'idle'; word.style.opacity = '';
  }
  addEventListener('coll:head', (e) => {
    const { area, animate } = e.detail;
    const name = area || 'Dubai';
    if (name === current) return;
    current = name;
    pick(name, animate);
  });
}
