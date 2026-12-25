// Shopify port: sections/home-hero.liquid. Plan row `hero` (0.6 screen, the signature): H1 in live text, the window (Curtains Open, DESIGN-DIRECTION §4.1),
// the search card on the sill, the proof line and the WhatsApp link on one row, and the area chips with counts computed from products.json.
// The view is a static <picture> in the served HTML (the LCP element, preloaded in the page's head()): no Ken Burns, never transformed. The sheers, the word
// and the rod live inside the window; they move with CSS transitions driven by classes and one variable (--pull), no animation library.
import { escapeHtml, linkAttrs, img, lqipStyle, route, isBuilt, LIVE_ORIGIN, priceHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { prefersReduced, pullOpen, heroReady, preloadNear, parallax } from '../../lib/motion-core.js';
import { FIT_WORD } from '../../lib/views.js';
import { searchCard, mountSearch } from './search.js';
import { mountBar } from '../../lib/sticky-bar.js';

const KEY = 'bnbme:window';
const DRAWN = 'bnbme:drawn';

/** The view as a picture: phone band crop (c, 15:7) at 480 / 960, desktop file at 720 / 960 / 1280; AVIF and WebP twins. */
export function viewPicture(v, { eager = false, priority = false, alt } = {}) {
  const f = `${v.file}.webp`;
  const c = (ext) => [480, 960].map((w) => `${img(`${v.file}-c${w}.${ext}`)} ${w}w`).join(', ');
  const d = (ext) => [720, 960, 1280].map((w) => `${img(f, w, ext)} ${w}w`).join(', ');
  return `<picture class="window__view"${v.k === 'default' ? ' data-wm' : ''}${lqipStyle(f)}>
    <source type="image/avif" media="(max-width: 1023px)" srcset="${c('avif')}" sizes="100vw">
    <source type="image/webp" media="(max-width: 1023px)" srcset="${c('webp')}" sizes="100vw">
    <source type="image/avif" srcset="${d('avif')}" sizes="58vw">
    <img src="${img(`${v.file}-c960.webp`)}" srcset="${d('webp')}" sizes="58vw" width="960" height="448" alt="${escapeHtml(alt ?? '')}" ${eager ? `${priority ? 'fetchpriority="high" ' : ''}loading="eager"` : 'loading="lazy"'} decoding="async">
  </picture>`;
}
/** The depth cut (DESIGN-DIRECTION §4.1): the SAME picture sources again, clipped to the Burj Khalifa's outline (polygon in section.css) and laid above the word, so the tower
 *  stands in front of DUBAI. The browser already holds these bytes. Default view only. */
export function frontPicture(v) {
  const f = `${v.file}.webp`;
  const c = (ext) => [480, 960].map((w) => `${img(`${v.file}-c${w}.${ext}`)} ${w}w`).join(', ');
  const d = (ext) => [720, 960, 1280].map((w) => `${img(f, w, ext)} ${w}w`).join(', ');
  return `<div class="window__front" data-front aria-hidden="true"><picture>
    <source type="image/avif" media="(max-width: 1023px)" srcset="${c('avif')}" sizes="100vw">
    <source type="image/webp" media="(max-width: 1023px)" srcset="${c('webp')}" sizes="100vw">
    <source type="image/avif" srcset="${d('avif')}" sizes="58vw">
    <img src="${img(`${v.file}-c960.webp`)}" srcset="${d('webp')}" sizes="58vw" width="960" height="448" alt="" loading="eager" decoding="async">
  </picture></div>`;
}
const fitStyle = (word) => `--fit:${FIT_WORD[word] ?? 0.1}`;

export function render({ home: h }) {
  const v = h.views[0];
  const attr = (o) => escapeHtml(JSON.stringify(o));
  const views = h.views.map((x) => ({ k: x.k, handle: x.handle, file: x.file, word: x.word, ink: x.ink, cap: x.cap, head: x.head, price: x.price, alt: x.title, fit: FIT_WORD[x.word] ?? 0.1, href: isBuilt(`/properties/${x.handle}`) ? route(`/properties/${x.handle}`) : `${LIVE_ORIGIN}/properties/${x.handle}`, unbuilt: !isBuilt(`/properties/${x.handle}`) }));
  return `<section class="hero" data-section="hero" aria-labelledby="home-h1">
  <h1 class="hero__h1" id="home-h1"><span class="hero__l">Holiday homes in Dubai,</span> <span class="hero__l">looked after by <em>hoteliers</em></span></h1>
  <div class="hero-window" data-window data-views="${attr(views)}">
    <div class="window__rod" aria-hidden="true"></div>
    <div class="window" data-ink="${v.ink}">
      <div class="window__pic" data-pic>${viewPicture(v, { eager: true, priority: true, alt: v.title })}</div>
      <span class="window__word" data-word aria-hidden="true" style="${fitStyle(v.word)}">${v.word}</span>
      ${frontPicture(v)}
      <span class="window__sheer window__sheer--l" aria-hidden="true"></span>
      <span class="window__sheer window__sheer--r" aria-hidden="true"></span>
      <a class="window__caption" data-caption ${linkAttrs(`/properties/${v.handle}`)} data-track="home_window_open" data-track-value="${v.handle}"><span data-caption-t>${escapeHtml(v.head)}</span> · <span class="window__cp" data-caption-p>${priceHtml(v.price)}</span> <span aria-hidden="true">→</span></a>
    </div>
  </div>
  ${searchCard(h, { track: 'home_hero_search' })}
  <div class="hero__proof">
    <p class="hero__rate"><span class="hero__star" aria-hidden="true">★</span> ${escapeHtml(brand.rating.line).replace(' guest reviews', '<br>guest reviews')}</p>
    <a class="hero__wa" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="home_hero_whatsapp">A person on WhatsApp,<br>any hour</a>
    <p class="hero__cancel">${escapeHtml(brand.trust[2].text)} <span class="hero__cancel-n">${escapeHtml(brand.trust[2].note)}</span></p>
  </div>
  <nav class="hero__chips" aria-label="Homes by area"><ul class="chips" role="list">${h.areas.map((a) => `<li><a class="achip" ${linkAttrs(`/stays/dubai?area=${a.slug}`)} data-track="home_chip_area" data-track-value="${a.slug}">${escapeHtml(a.name)} <span class="achip__n">${a.count}</span></a></li>`).join('')}</ul></nav>
  <div class="dates-pill home-pill" data-section="dates-pill" data-sbar aria-hidden="true" inert>
    <div class="home-pill__in">
      <button class="home-pill__btn" type="button" data-pill-dates data-track="home_pill_dates"><span class="home-pill__t" data-pill-text>All Dubai · Add dates · 2 guests</span></button>
      <a class="home-pill__go" ${linkAttrs('/stays/dubai')} data-pill-go data-track="home_pill_search">Search</a>
    </div>
  </div>
</section>`;
}

export function mount(el, { home: h } = {}) {
  const win = el.querySelector('[data-window]');
  const box = win.querySelector('.window');
  const pic = win.querySelector('[data-pic]');
  const word = win.querySelector('[data-word]');
  const cap = win.querySelector('[data-caption]');
  const capT = win.querySelector('[data-caption-t]');
  const capP = win.querySelector('[data-caption-p]');
  const front = win.querySelector('[data-front]');
  const views = JSON.parse(win.dataset.views);
  const wide = matchMedia('(min-width: 1024px)').matches;
  const reduce = prefersReduced();
  const ctl = pullOpen(win, { distance: wide ? 72 : 48, key: KEY });
  parallax(word, { k: .14, max: wide ? 56 : 36 }); // motion +4: the sky word sinks behind the tower as the page scrolls (decoration only; the H1 never moves)

  // Beat 1, the first draw: once the view has painted, the sheers glide from 30 % to 24 % by themselves; once per session.
  const first = pic.querySelector('img');
  let drawn = false;
  try { drawn = sessionStorage.getItem(DRAWN) === '1'; } catch {}
  if (win.classList.contains('is-open')) drawn = true;
  if (drawn) win.classList.add('is-drawn');
  else if (!reduce) {
    heroReady(first).then(() => setTimeout(() => {
      if (win.classList.contains('is-open') || scrollY > 0) { win.classList.add('is-drawn'); return; }
      win.classList.add('is-gliding', 'is-drawn');
      try { sessionStorage.setItem(DRAWN, '1'); } catch {}
      setTimeout(() => win.classList.remove('is-gliding'), 960);
      // Beat 3 chained onto beat 1: 400 ms after the draw, a visitor who has not moved yet gets the glide to the open frame by itself (once per session: pullOpen latches it).
      setTimeout(() => { if (!win.classList.contains('is-open') && scrollY < (wide ? 72 : 48)) ctl.open(); }, 900 + 400);
    }, 150));
  }

  // Area picks (Where): a view of its own for Palm Jumeirah, Dubai Marina and Business Bay; every other area keeps the opening view.
  const bySlug = new Map(views.filter((x) => x.k !== 'default').map((x) => [x.k, x]));
  let current = 'default', busy = 0;
  const warm = () => {
    if (warm.done) return; warm.done = true;
    for (const v of views.slice(1)) { const i = new Image(); i.decoding = 'async'; i.src = img(`${v.file}-c480.avif`); }
  };
  const pick = async (slug) => {
    const v = bySlug.get(slug) || views[0];
    if (v.k === current) return;
    current = v.k;
    front.hidden = v.k !== 'default'; // the depth cut is traced on the opening view only
    const mine = ++busy;
    if (!win.classList.contains('is-open')) ctl.open(); // not open yet: the pick starts beat 3
    const t = document.createElement('div');
    t.innerHTML = viewPicture(v, { eager: true, alt: v.alt });
    const next = t.firstElementChild;
    next.classList.add('window__view--next');
    pic.append(next);
    const im = next.querySelector('img');
    try { await (im.decode ? im.decode() : Promise.resolve()); } catch {}
    if (mine !== busy) { next.remove(); return; }
    requestAnimationFrame(() => next.classList.add('is-in'));
    // the word: out 160 ms, swap, in 240 ms; the caption swaps with the view
    word.classList.add('is-out');
    setTimeout(() => {
      if (mine !== busy) return;
      word.textContent = v.word; word.style.setProperty('--fit', v.fit); box.dataset.ink = v.ink;
      capT.textContent = v.head; capP.innerHTML = priceHtml(v.price); cap.setAttribute('href', v.href); cap.dataset.trackValue = v.handle;
      if (v.unbuilt) cap.setAttribute('data-unbuilt', `/properties/${v.handle}`); else cap.removeAttribute('data-unbuilt');
      word.classList.remove('is-out'); word.classList.add('is-in');
      setTimeout(() => word.classList.remove('is-in'), 260);
    }, reduce ? 0 : 160);
    setTimeout(() => { pic.querySelectorAll('.window__view:not(.window__view--next)').forEach((o) => o.remove()); next.classList.remove('window__view--next', 'is-in'); }, reduce ? 0 : 460);
  };
  el.closest('main')?.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-where]')) warm(); }, { passive: true });
  el.closest('main')?.addEventListener('focusin', (e) => { if (e.target.closest?.('[data-where]')) warm(); });
  mountSearch(document.getElementById('app') || document, { onArea: pick });
  // the dates pill drops in once the hero's Search button has left the top of the screen (§4.3); it is a search, not a buy bar
  const pill = el.querySelector('.home-pill'), go = el.querySelector('.hsearch__go');
  mountBar(pill, go);
  new MutationObserver(() => { const on = pill.classList.contains('is-on'); pill.toggleAttribute('inert', !on); }).observe(pill, { attributes: true, attributeFilter: ['class'] });
  preloadNear(el, '400px 0px');
}
