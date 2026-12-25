// Shopify port: sections/announcement-bar.liquid + sections/header.liquid (+ snippets/menu-drawer.liquid; menu = main-menu).
// Shell S1, S2, S4, S8 (CRO-SPEC §4; DESIGN-DIRECTION §5 "Shell").
// Announcement (32 px, mist): three verbatim facts from lib/brand.js. Desktop: all three inline. Phones: one at a time in
// a swipe rail with a "1/3" counter. No auto-rotation (calm until touched).
// Bar (56 px, white, flow seam under it): the real logo file as a black tile (owner decision 3), six menu items
// (Shop all · Nasal Strips → Pro · Mouth Tape · Deep Sleep · Find yours · Is this safe?), search (lib/search.js, lazy),
// account (toast: no login in the preview) and the bag with its live count (lib/bag.js drawer).
// Below 1100 px the menu is a sheet that opens like the passage: a flow band scales open from the centre line,
// then the links fade up (transform/opacity only). Hides on scroll down, shows on scroll up (hideOnScroll).
// render() is DOM-free; mount() only adds behaviour.
import { brand, nav } from '../../lib/brand.js';
import { escapeHtml, client, route } from '../../lib/data.js';
import { liveLink, whatsappLink } from '../../lib/shell.js';
import { hideOnScroll, stopScroll, startScroll, prefersReduced } from '../../lib/motion.js';
import { bagCount, toast, openBag } from '../../lib/ui.js';

const svg = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false">${d}</svg>`;
const icon = {
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  account: svg('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>'),
  bag: svg('<path d="M5 8.5h14l-1.1 11.5H6.1L5 8.5z"/><path d="M9 8.5V7a3 3 0 016 0v1.5"/>'),
};

const current = (page, live) => (page && client.pages[page]?.live === live ? ' aria-current="page"' : '');
const navLink = (item, cls, page) => liveLink(item.live, item.label, cls).replace('<a ', `<a${current(page, item.live)} `);

export function render({ page } = {}) {
  const n = bagCount();
  const msgs = brand.announcement;
  return `
<header class="site-header" data-header>
  <div class="announce">
    <button class="announce__step announce__step--prev" type="button" data-announce-step="-1" aria-controls="announce-list" aria-label="Previous message" data-track="header_announce_step"><span aria-hidden="true">‹</span></button>
    <ul class="announce__list" id="announce-list" role="list" tabindex="0" aria-label="Store news, ${msgs.length} messages">
      ${msgs.map((m, i) => `<li class="announce__i" data-i="${i}">${escapeHtml(m.text)}</li>`).join('')}
    </ul>
    <span class="announce__n" role="status"><span class="visually-hidden">Message </span><span data-announce-n>1</span><span aria-hidden="true">/</span><span class="visually-hidden"> of </span>${msgs.length}</span>
    <button class="announce__step announce__step--next" type="button" data-announce-step="1" aria-controls="announce-list" aria-label="Next message" data-track="header_announce_step"><span aria-hidden="true">›</span></button>
  </div>
  <div class="hbar">
    <div class="hbar__in">
      <button class="icon-btn hbar__menu" type="button" aria-expanded="false" aria-controls="site-menu" data-menu-open>${icon.menu}<span class="visually-hidden">Menu</span></button>
      <a class="hbar__logo" href="${route('/')}" aria-label="${escapeHtml(brand.name)} home"${page === 'home' ? ' aria-current="page"' : ''}>
        <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="" decoding="async">
      </a>
      <nav class="hnav" aria-label="Main">
        <ul class="hnav__list" role="list">
          ${nav.primary.map((i) => `<li>${navLink(i, 'hnav__link', page)}</li>`).join('')}
        </ul>
      </nav>
      <div class="hbar__actions">
        <button class="icon-btn" type="button" data-search-open aria-haspopup="dialog">${icon.search}<span class="visually-hidden">Search products</span></button>
        <button class="icon-btn hbar__account" type="button" data-account>${icon.account}<span class="visually-hidden">Account</span></button>
        <button class="icon-btn hbar__bag" type="button" data-bag aria-haspopup="dialog">
          ${icon.bag}<span class="visually-hidden">Bag, </span><span class="hbar__count" data-bag-count${n ? '' : ' hidden'}>${n}</span><span class="visually-hidden"> items</span>
        </button>
      </div>
    </div>
    <span class="seam seam--bottom" aria-hidden="true"></span>
  </div>

  <div class="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <span class="menu__bg" aria-hidden="true"></span>
    <div class="menu__panel">
      <div class="menu__top">
        <p class="t-eyebrow">Menu</p>
        <button class="icon-btn" type="button" data-menu-close>${icon.close}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav aria-label="Menu">
        <ul class="menu__list" role="list">
          ${nav.primary.map((i) => `<li>${navLink(i, 'menu__link', page)}</li>`).join('')}
        </ul>
      </nav>
      <div class="menu__foot">
        <button class="menu__small" type="button" data-account>Account</button>
        ${whatsappLink({ track: 'menu_whatsapp', label: `WhatsApp ${brand.contact.whatsapp}`, cls: 'menu__small' })}
        <p class="menu__note t-small">WhatsApp: ${escapeHtml(brand.contact.whatsappNote)} · <a class="menu__mail" href="mailto:${brand.contact.email}">${brand.contact.email}</a></p>
        <p class="menu__note t-small"><span class="live-mark" aria-hidden="true">↗</span> marks a page on the live site, not in this preview.</p>
      </div>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const root = el.parentElement; // #header-root is the sticky element
  root.classList.add('header-root');
  hideOnScroll(root, { offset: 160 });
  const html = document.documentElement;

  /* ---- Announcement counter on phones: writes only when the visible message changes ---- */
  const list = el.querySelector('.announce__list');
  const nEl = el.querySelector('[data-announce-n]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { const v = String(Number(e.target.dataset.i) + 1); if (nEl.textContent !== v) nEl.textContent = v; }
    }, { root: list, threshold: 0.6 });
    list.querySelectorAll('.announce__i').forEach((li) => io.observe(li));
  }
  // Tap arrows (S1): step one message at a time; no auto-rotation (calm until touched). Wraps at either end.
  el.querySelectorAll('[data-announce-step]').forEach((b) => b.addEventListener('click', () => {
    const w = list.clientWidth, n = list.children.length;
    const i = Math.round(list.scrollLeft / w), next = (i + Number(b.dataset.announceStep) + n) % n;
    list.scrollBy({ left: (next - i) * w, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  /* ---- Menu sheet (focus trapped, Esc closes, scroll locked) ---- */
  const sheet = el.querySelector('#site-menu');
  const opener = el.querySelector('[data-menu-open]');
  const focusables = () => [...sheet.querySelectorAll('a[href], button:not([disabled])')];
  let timer = 0;
  const openSheet = () => {
    clearTimeout(timer);
    sheet.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    html.classList.add('menu-open', 'dialog-open');
    dispatchEvent(new CustomEvent('dialog:change'));
    stopScroll();
    requestAnimationFrame(() => requestAnimationFrame(() => { sheet.classList.add('is-open'); focusables()[0]?.focus({ preventScroll: true }); }));
  };
  const closeSheet = (refocus = true) => {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    html.classList.remove('menu-open', 'dialog-open');
    dispatchEvent(new CustomEvent('dialog:change'));
    startScroll();
    const done = () => { sheet.hidden = true; };
    if (prefersReduced()) done(); else timer = setTimeout(done, 260);
    if (refocus) opener.focus({ preventScroll: true });
  };
  opener.addEventListener('click', openSheet);
  sheet.querySelectorAll('[data-menu-close]').forEach((b) => b.addEventListener('click', () => closeSheet()));
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return closeSheet();
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  sheet.addEventListener('click', (e) => { if (e.target.closest('a[href]:not([data-unbuilt])')) closeSheet(false); });
  matchMedia('(min-width: 1100px)').addEventListener('change', (e) => { if (e.matches) closeSheet(false); });

  /* ---- Search, account, bag ---- */
  el.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', () => import('../../lib/search.js').then((m) => m.open(b))));
  el.querySelectorAll('[data-account]').forEach((b) => b.addEventListener('click', () => toast('Account and login are not part of this preview')));
  const countEl = el.querySelector('[data-bag-count]');
  const setCount = (n) => { const v = String(n); if (countEl.textContent !== v) countEl.textContent = v; countEl.hidden = !n; };
  setCount(bagCount());
  window.addEventListener('bag:change', (e) => setCount(e.detail.count));
  el.querySelector('[data-bag]').addEventListener('click', () => openBag());
}
