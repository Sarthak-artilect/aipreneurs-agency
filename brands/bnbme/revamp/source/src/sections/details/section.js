// Port: components/product/Details.tsx. Plan row `details` (1 screen, phone ≤ 844 px; motion: reveal + the page's moment, "The layout, opened",
// DESIGN-DIRECTION §4.5). A two-line factual summary, "About this home" closed after 3 lines (the "Call us / Email us" second contact left
// out), "Where you'll sleep" = the layout-sheet crop itself with "See the layout", 10 of the amenities + "Show all 52", "Where it is" with an
// area-level map (OpenStreetMap tiles, a circle, never a pin). The sheet's band (m², 1.5 bathrooms, three services) is never repeated as text (§6).
import { escapeHtml, picture, ROOT, img } from '../../lib/data.js';
import { prefersReduced, stopScroll, startScroll } from '../../lib/motion-core.js';

export function render({ pdp: p }) {
  const L = p.layout; // the layout sheet exists for two homes only (page-data LAYOUTS); any other home shows its own bedroom lines as text
  const sheet = L ? p.photos.find((x) => /-5\.webp$/.test(x.file)) || p.photos[4] : null;
  const crop = !L ? '' : picture({ ...sheet, alt: 'The bnbme layout sheet of the apartment: bedroom, living area, kitchen and balcony drawn as a floor plan' }, { sizes: '(min-width: 1024px) 560px, 100vw', widths: [480, 720], cls: 'pdp-sleep__img' });
  // the 10 a guest decides on first (CRO review), picked from the page's own list; the rest keep the source's order under "Show all"
  const ORDER = ['Beach access', 'Balcony', 'Full kitchen', 'Free parking on premises', 'Gym access', 'Central air conditioning', 'Dishwasher', 'Coffee machine', 'Bathtub', 'Elevator'];
  const first = ORDER.filter((a) => p.amenities.includes(a)), rest = p.amenities.filter((a) => !first.includes(a));
  const fav = p.fav ? ' · Guest favourite' : '';
  const tiles = p.map.map((t) => `<img src="${t.url}" width="256" height="256" alt="" loading="lazy" decoding="async" style="left:${t.left}px;top:${t.top}px">`).join('');
  return `<section class="pdp-sec pdp-details" data-section="details" aria-label="About this home" ${L ? ` data-sheet="${escapeHtml(sheet.file)}" data-sheet-w="${sheet.width}" data-sheet-h="${sheet.height}" data-plan="${L.plan ? escapeHtml(L.plan) : ''}" data-at-phone="${L.atPhone}" data-at="${L.at}" data-notes="${escapeHtml(JSON.stringify(L.notes))}"` : ''} data-price="${escapeHtml(p.price.label)}">
  <div class="pdp-det__l">
  <p class="pdp-sum">${escapeHtml(p.bedText)}${fav} · ${escapeHtml(p.place)}<br>Sleeps ${p.sleeps} · ${p.bathrooms} bathroom${p.bathrooms > 1 ? 's' : ''}${p.pets ? ' · Pets welcome' : ''} · Self check-in with a code</p>
  <div class="pdp-blk pdp-blk--about">
    <h2 class="pdp-h3" id="about-h">About this home</h2>
    <div class="pdp-about" id="about-t" data-about>${p.description.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}</div>
    <button class="pdp-link pdp-more" type="button" aria-expanded="false" aria-controls="about-t" data-about-btn>Show more</button>
  </div>
  <div class="pdp-blk pdp-blk--am">
    <h2 class="pdp-h3">What this place offers</h2>
    <ul class="pdp-am" role="list">${first.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
    <details class="pdp-all"><summary class="pdp-link">${p.main ? 'Show all 52 amenities' : 'Show more amenities'}</summary>
      <ul class="pdp-am" role="list">${rest.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
    </details>
  </div>
  </div>
  <div class="pdp-det__r">
  <div class="pdp-blk pdp-blk--sleep">
    <h2 class="pdp-h3" data-reveal>Where you’ll sleep</h2>
    ${L ? `<div class="pdp-sleepw">
      <button class="pdp-sleep" type="button" data-layout-open data-track="pdp_layout_open" aria-haspopup="dialog" aria-label="See the layout of the apartment">${crop}<span class="pdp-sleep__pill">See the layout</span></button>
      <div class="pdp-sleepw__t"><p class="pdp-sleep__c">${p.sleep.map(escapeHtml).join('<br>')}</p>
        <button class="btn btn--solid pdp-sleep__btn" type="button" data-layout-open data-track="pdp_layout_open_btn" aria-haspopup="dialog">See the layout</button></div>
    </div>` : `<ul class="pdp-sleep__l" role="list">${p.sleep.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`}
  </div>
  <div class="pdp-blk pdp-blk--map">
    <h2 class="pdp-h3">Where it is</h2>
    <p class="pdp-where">${escapeHtml(p.place)}. The exact address is sent once the booking is paid.</p>
    <div class="pdp-map" role="img" aria-label="Map of ${escapeHtml(p.place)}. A circle marks the area, not the home."><div class="pdp-map__t">${tiles}</div><span class="pdp-map__c" aria-hidden="true"></span><a class="pdp-map__a" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></div>
  </div>
  </div>
</section>`;
}

export function mount(el) {
  /* "About this home": closed after 3 lines */
  const btn = el.querySelector('[data-about-btn]'), about = el.querySelector('[data-about]');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    about.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Show less' : 'Show more';
  });

  /* The layout, opened (§4.5): a <dialog>; the drawing is revealed from the ENTRANCE arrow by a circle; the notes fade up after 400 ms.
     The sheet is fetched when the section comes within 800 px, so the iris never reveals a blank. */
  if (!el.dataset.sheet) return; // a home without a layout sheet: nothing more to mount
  const NOTES = JSON.parse(el.dataset.notes || '[]');
  const src = `${ROOT}img/${el.dataset.sheet}`;
  const plan = el.dataset.plan ? `${ROOT}img/${el.dataset.plan}` : '';
  const phone = () => matchMedia('(max-width: 767px)').matches;
  let warm = null;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { warm = new Image(); warm.src = phone() && plan ? `${plan}-960.webp` : src; io.disconnect(); } }, { rootMargin: '800px 0px' });
    io.observe(el);
  }
  let dlg;
  const build = () => {
    dlg = document.createElement('dialog');
    dlg.className = 'pdp-layout';
    dlg.setAttribute('aria-labelledby', 'layout-h');
    dlg.innerHTML = `<div class="pdp-layout__bar" data-layout-handle><span class="pdp-layout__rod" aria-hidden="true"></span><h2 id="layout-h" class="pdp-layout__t">The layout</h2>
  <button class="icon-btn" type="button" data-layout-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close the layout</span></button></div>
<div class="pdp-layout__scroll" data-layout-scroll>
  <div class="pdp-layout__draw" data-layout-draw><picture>${plan ? `<source media="(max-width: 767px)" type="image/avif" srcset="${plan}-960.avif"><source media="(max-width: 767px)" srcset="${plan}-640.webp 640w, ${plan}-960.webp 960w" sizes="100vw">` : ''}<img src="${src}" width="${el.dataset.sheetW}" height="${el.dataset.sheetH}" alt="The bnbme layout sheet of the apartment: bedroom, living area, kitchen and balcony drawn as a floor plan" decoding="async"></picture></div>
  <ul class="pdp-layout__n" role="list" data-layout-notes>${NOTES.map((n) => `<li class="hand">${escapeHtml(n)}</li>`).join('')}</ul>
  ${plan ? `  <div class="pdp-layout__full"><img src="${src}" width="${el.dataset.sheetW}" height="${el.dataset.sheetH}" alt="The whole bnbme layout sheet, with the area and the services of the apartment" loading="lazy" decoding="async"></div>` : ''}
</div>
<div class="pdp-layout__foot"><p class="pdp-layout__p price">${escapeHtml(el.dataset.price)}</p><button class="btn btn--solid" type="button" data-add="" data-track="pdp_layout_reserve">Reserve</button></div>`;
    document.body.append(dlg);
    const close = () => {
      if (!dlg.open) return;
      if (prefersReduced()) return dlg.close();
      dlg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-out' }).finished.then(() => dlg.close()).catch(() => dlg.close());
    };
    dlg.addEventListener('click', (e) => {
      if (e.target.closest('[data-layout-close]') || e.target === dlg) return close();
      if (e.target.closest('[data-add]')) { dlg.close(); return; } // the drawer (a lazy sheet) opens from the page's own handler, after the dialog's top layer is gone
      const im = e.target.closest('.pdp-layout__draw img');
      if (im && matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const r = im.getBoundingClientRect();
        im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
        im.classList.toggle('is-zoom');
      }
    });
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dlg.addEventListener('close', () => { startScroll(); dispatchEvent(new CustomEvent('dialog:change')); dlg.querySelector('.is-zoom')?.classList.remove('is-zoom'); });
    // swipe down on the top bar (phones): the dialog follows the finger, closes past 30 % or on a flick
    const bar = dlg.querySelector('[data-layout-handle]');
    let drag = null;
    bar.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; drag = { y: e.clientY, t: performance.now(), dy: 0 }; bar.setPointerCapture(e.pointerId); dlg.style.transition = 'none'; });
    bar.addEventListener('pointermove', (e) => { if (!drag) return; drag.dy = Math.max(0, e.clientY - drag.y); dlg.style.transform = `translateY(${drag.dy}px)`; });
    const end = () => {
      if (!drag) return; const { dy, t } = drag; drag = null; dlg.style.transition = ''; dlg.style.transform = '';
      if (dy > dlg.offsetHeight * 0.3 || dy / Math.max(1, performance.now() - t) > 0.6) close();
    };
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  };
  el.querySelectorAll('[data-layout-open]').forEach((o) => o.addEventListener('click', () => {
    if (!dlg) build();
    dlg.querySelector('[data-add]').dataset.add = document.querySelector('[data-reserve-main]')?.dataset.add || '';
    stopScroll(); dispatchEvent(new CustomEvent('dialog:change'));
    dlg.showModal();
    const draw = dlg.querySelector('[data-layout-draw]'), notes = dlg.querySelector('[data-layout-notes]');
    dlg.querySelector('[data-layout-scroll]').scrollTop = 0;
    if (prefersReduced()) return;
    const at = phone() ? el.dataset.atPhone : el.dataset.at; // the ENTRANCE arrow: on the phone crop and on the whole sheet
    draw.animate([{ clipPath: `circle(0% at ${at})` }, { clipPath: `circle(150% at ${at})` }], { duration: 600, easing: 'cubic-bezier(.6,0,.3,1)' });
    notes.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay: 400, easing: 'cubic-bezier(.22,.9,.24,1)', fill: 'backwards' });
    // the whole sheet (phones, under the notes) comes in with the notes, so the first frames show only the opening circle
    dlg.querySelector('.pdp-layout__full').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 400, easing: 'ease-out', fill: 'backwards' });
  }));
}
