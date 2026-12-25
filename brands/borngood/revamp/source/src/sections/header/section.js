// Shopify port: sections/announcement-bar.liquid + sections/header.liquid (+ snippets/menu-drawer.liquid,
// snippets/search-index.liquid). Menu = a linklist of the six room collections + "Our story"; counts are the in-stock
// product counts (collection.products_count filtered by availability).
// Shell (DESIGN-DIRECTION §5 Shell; CRO-SPEC S1, S2, S4, S10):
// - Announcement bar: 3 lines, STATIC (never auto-rotates; §3 "nothing moves at rest"). Line 1 shows; lines 2–3 on tap
//   of the arrows, a swipe, or ←/→ while it has focus. Ink on --bottle. The offer line carries "offer as on the live site".
// - Header: the logo as is; the 7-room menu with in-stock counts (inline from 1280 px, a sheet below); search (icon
//   visible on phones; lib/search.js over the JSON index rendered here); account (marked: not in the preview); bag with
//   a live count that opens the drawer. No dead links, no Hand Wash, no sold-out items. The bag badge and the active
//   room's underline take the room colour (<html data-room>, lib/room.js). Hides on scroll down, shows on scroll up.
import { escapeHtml, img, linkAttrs, ROOT, route } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ROOM_MENU, STORY_LINK, searchIndex } from '../../lib/curation.js';
import { hideOnScroll, stopScroll, startScroll, prefersReduced } from '../../lib/motion.js';
import { bagCount } from '../../lib/ui.js';

const svg = (d, w = 24) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const icon = {
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  close: svg('<path d="M5 5l14 14M19 5L5 19"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'),
  user: svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c1.4-3.6 4.2-5.3 7.5-5.3s6.1 1.7 7.5 5.3"/>'),
  bag: svg('<path d="M9 7.5V7a3 3 0 0 1 6 0v.5"/><path d="M6.2 7.5h11.6l1 12.5H5.2z"/>'),
  prev: svg('<path d="M14.5 6l-6 6 6 6"/>', 20),
  next: svg('<path d="M9.5 6l6 6-6 6"/>', 20),
};

const activeRoom = (page) => (page === 'collection' || page === 'product' ? 'laundry' : null); // both built pages live in Clothing Care

function announcement() {
  const lines = brand.announcement || [];
  if (!lines.length) return '';
  const items = lines.map((l, i) => `<p class="annc__line" data-annc-i="${i}"${i ? ' hidden' : ''}><span>${escapeHtml(l.text)}</span>${l.tag ? ` <span class="annc__tag">${escapeHtml(l.tag)}</span>` : ''}</p>`).join('');
  return `<div class="annc" role="region" aria-label="Store announcements" aria-roledescription="announcements" data-annc>
  <div class="annc__in container">
    <button class="annc__nav" type="button" data-annc-step="-1" aria-label="Previous announcement">${icon.prev}</button>
    <div class="annc__lines" tabindex="0" aria-live="polite" aria-atomic="true" data-annc-lines>${items}<span class="visually-hidden" data-annc-pos>1 of ${lines.length}</span></div>
    <button class="annc__nav" type="button" data-annc-step="1" aria-label="Next announcement">${icon.next}</button>
  </div>
</div>`;
}

function roomLink(r, cur, cls) {
  const isCur = r.key === cur;
  return `<a class="${cls}" ${linkAttrs(r.live)} data-ground="${r.ground}"${isCur ? ' aria-current="page"' : ''}><span class="${cls}-l">${escapeHtml(r.label)}</span> <span class="${cls}-n">${r.count}</span></a>`;
}

export function render({ page }) {
  const cur = activeRoom(page);
  const home = route('/') ?? ROOT;
  const index = JSON.stringify(searchIndex()).replace(/</g, '\\u003c');
  return `<div class="shell" data-shell>
${announcement()}
<header class="hdr" data-hdr>
  <div class="hdr__in container">
    <button class="icon-btn hdr__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-open>${icon.menu}<span class="visually-hidden">Menu: shop by room</span></button>
    <a class="hdr__logo" href="${home}"${page === 'home' ? ' aria-current="page"' : ''}><img src="${img(brand.logo.file.replace(/\.webp$/, '-300.webp'))}" srcset="${img(brand.logo.file.replace(/\.webp$/, '-300.webp'))} 300w, ${img(brand.logo.file)} ${brand.logo.width}w" sizes="(min-width: 1024px) 172px, 152px" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}, home" decoding="async"></a>
    <nav class="hdr__nav" aria-label="Shop by room">
      <ul role="list">${ROOM_MENU.map((r) => `<li>${roomLink(r, cur, 'hdr__link')}</li>`).join('')}
        <li><a class="hdr__link" ${linkAttrs(STORY_LINK.live)}><span class="hdr__link-l">${escapeHtml(STORY_LINK.label)}</span></a></li></ul>
    </nav>
    <div class="hdr__tools">
      <button class="icon-btn" type="button" data-search-open>${icon.search}<span class="visually-hidden">Search products</span></button>
      <a class="icon-btn hdr__account" ${linkAttrs('/account')}>${icon.user}<span class="visually-hidden">Account</span></a>
      <button class="icon-btn hdr__bag" type="button" data-bag-open>${icon.bag}<span class="hdr__badge" data-bag-count aria-hidden="true" hidden>0</span><span class="visually-hidden" data-bag-label>Bag, empty</span></button>
    </div>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Shop by room" hidden data-menu>
  <div class="menu__scrim" data-menu-close></div>
  <div class="menu__panel" tabindex="-1">
    <div class="menu__top">
      <p class="menu__h">shop by room</p>
      <button class="icon-btn" type="button" data-menu-close>${icon.close}<span class="visually-hidden">Close menu</span></button>
    </div>
    <ul class="menu__rooms" role="list">${ROOM_MENU.map((r, i) => `<li>${roomLink(r, cur, 'menu__room').replace('<span class="menu__room-l">', `<span class="menu__room-i" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="menu__room-l">`)}</li>`).join('')}</ul>
    <ul class="menu__more" role="list">
      <li><a class="menu__link" ${linkAttrs(STORY_LINK.live)}>${escapeHtml(STORY_LINK.label)}</a></li>
      <li><a class="menu__link" ${linkAttrs('/pages/faqs')}>FAQs</a></li>
      <li><a class="menu__link" ${linkAttrs('/pages/contact-us')}>Contact Us</a></li>
      <li><a class="menu__link" ${linkAttrs('/account')}>Account</a></li>
    </ul>
    <p class="menu__help">Questions? <a class="link-underline" href="tel:${brand.contact.tel}">${escapeHtml(brand.helpLine)}</a></p>
  </div>
</div>
<script type="application/json" data-search-index>${index}</script>
</div>`;
}

/* ---------- behaviour ---------- */
function mountAnnouncement(el) {
  const bar = el.querySelector('[data-annc]');
  if (!bar) return;
  const lines = [...bar.querySelectorAll('[data-annc-i]')];
  const pos = bar.querySelector('[data-annc-pos]');
  let i = 0;
  const show = (to) => {
    const next = (to + lines.length) % lines.length;
    if (next === i) return;
    lines[i].hidden = true; lines[next].hidden = false;
    if (!prefersReduced()) lines[next].animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' });
    i = next; pos.textContent = `${i + 1} of ${lines.length}`;
  };
  bar.addEventListener('click', (e) => { const b = e.target.closest('[data-annc-step]'); if (b) show(i + Number(b.dataset.anncStep)); });
  const box = bar.querySelector('[data-annc-lines]');
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  let x0 = null, swiped = false;
  box.addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
  box.addEventListener('pointerup', (e) => {
    if (x0 != null && Math.abs(e.clientX - x0) > 32) { swiped = true; show(i + (e.clientX < x0 ? 1 : -1)); }
    x0 = null;
  });
  box.addEventListener('click', () => { if (!swiped) show(i + 1); swiped = false; }); // a tap on the text steps forward
}

function mountMenu(el) {
  const menu = el.querySelector('[data-menu]');
  const openBtn = el.querySelector('[data-menu-open]');
  const panel = menu.querySelector('.menu__panel');
  const html = document.documentElement;
  const open = () => {
    menu.hidden = false; openBtn.setAttribute('aria-expanded', 'true');
    html.classList.add('dialog-open', 'menu-open'); dispatchEvent(new CustomEvent('dialog:change')); stopScroll();
    requestAnimationFrame(() => { menu.classList.add('is-open'); panel.focus(); });
  };
  const close = () => {
    if (menu.hidden) return;
    menu.classList.remove('is-open'); openBtn.setAttribute('aria-expanded', 'false');
    html.classList.remove('dialog-open', 'menu-open'); dispatchEvent(new CustomEvent('dialog:change')); startScroll();
    const done = () => { menu.hidden = true; };
    prefersReduced() ? done() : setTimeout(done, 300);
    openBtn.focus();
  };
  openBtn.addEventListener('click', open);
  menu.addEventListener('click', (e) => { if (e.target.closest('[data-menu-close]')) close(); else if (e.target.closest('a[data-unbuilt]')) close(); });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...menu.querySelectorAll('a[href], button')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  matchMedia('(min-width: 1280px)').addEventListener('change', (m) => { if (m.matches) close(); });
}

function mountBag(el) {
  const badge = el.querySelector('[data-bag-count]');
  const label = el.querySelector('[data-bag-label]');
  let shown = -1;
  const set = (n) => {
    if (n === shown) return; // DOM writes only on change
    shown = n;
    badge.textContent = n; badge.hidden = n === 0;
    label.textContent = n ? `Bag, ${n} item${n === 1 ? '' : 's'}` : 'Bag, empty';
    if (n > 0 && !prefersReduced()) badge.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
  set(bagCount());
  addEventListener('bag:change', (e) => set(e.detail.count));
}

export function mount(el) {
  mountAnnouncement(el);
  mountMenu(el);
  mountBag(el);
  el.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', () => import('../../lib/search.js').then((m) => m.open())));
  // "shop all 43 products" (hero, sticky bar, closing CTA): the overlay with every in-stock product and quick add.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-shop-all]');
    if (!a) return;
    e.preventDefault();
    import('../../lib/search.js').then((m) => m.open({ all: true }));
  });
  const hdr = el.querySelector('[data-hdr]');
  if (hdr) hideOnScroll(hdr, { offset: 200 });
}

