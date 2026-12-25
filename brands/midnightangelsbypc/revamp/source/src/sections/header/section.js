// Shopify port: sections/header.liquid (+ sections/announcement-bar.liquid, snippets/header-dropdown.liquid,
// snippets/menu-drawer.liquid). Menu = linklist "main-menu" rebuilt to 7 items (DESIGN-DIRECTION §5 Shell "Header");
// counts are collection.products_count. Carries S1 (announcement), S2 (search, account, bag), S4 (search sheet).
// Announcement: three verbatim messages changed by tap or swipe, never autoplay (calm until touched).
// Header: 56 px; phone = menu left, logo centre, search + bag right; desktop = logo, 7 items, Sleep/Slay pill, search,
// account, bag. Hides on scroll down, returns on scroll up (240 ms). The pill mirrors <html data-mode> in CSS only.
import { brand, nav } from '../../lib/brand.js';
import { linkAttrs, route, escapeHtml } from '../../lib/data.js';
import { hideOnScroll } from '../../lib/motion.js';
import { toast } from '../../lib/ui.js';
import { makeDialog, closeIcon } from '../../lib/dialog.js';
import { bagIcon } from '../../lib/shell.js';

const icon = {
  menu: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h11"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',
  prev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M10 6l6 6-6 6"/></svg>',
};

const here = (live) => {
  if (typeof location === 'undefined') return '';
  const r = route(live || '');
  return r !== null && new URL(r, location.href).pathname === location.pathname ? ' aria-current="page"' : '';
};
const count = (n) => (n ? ` <span class="t-num nav-count">${n}</span>` : '');
const link = (item, cls = '') => `<a class="${cls}" ${linkAttrs(item.live)}${here(item.live)}>${escapeHtml(item.label)}${count(item.count)}</a>`;

export function render() {
  return `
<header class="site-header" data-header>
  <div class="announce" role="region" aria-roledescription="carousel" aria-label="Store news" data-announce>
    <button class="announce__btn" type="button" data-ann="-1" aria-label="Previous message">${icon.prev}</button>
    <div class="announce__view">
      <ul class="announce__track" role="list" data-ann-track>
        ${brand.announcement.map((a, i) => `<li class="announce__msg" aria-roledescription="slide" aria-label="${i + 1} of ${brand.announcement.length}"${i ? ' aria-hidden="true"' : ''}>${escapeHtml(a.text)}</li>`).join('')}
      </ul>
    </div>
    <button class="announce__btn" type="button" data-ann="1" aria-label="Next message">${icon.next}</button>
  </div>
  <div class="hbar">
    <div class="hbar__inner">
      <button class="icon-btn hbar__menu" type="button" aria-expanded="false" aria-controls="menu-drawer" data-menu-open>${icon.menu}<span class="visually-hidden">Open menu</span></button>
      <a class="hbar__logo" ${linkAttrs('/')} aria-label="MidNight Angels by PC home">
        <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" fetchpriority="high" decoding="async">
      </a>
      <nav class="hnav" aria-label="Main">
        <ul class="hnav__list" role="list">
          ${nav.map((item, i) => item.children ? `
          <li class="hnav__item">
            <button class="hnav__link hnav__trigger" type="button" aria-expanded="false" aria-controls="hdrop-${i}" data-drop>${escapeHtml(item.label)} ${icon.chev}</button>
            <div class="hdrop" id="hdrop-${i}" hidden>
              <ul class="hdrop__list" role="list">${item.children.map((c) => `<li>${link(c, 'hdrop__link')}</li>`).join('')}</ul>
            </div>
          </li>` : `<li class="hnav__item">${link({ ...item, count: 0 }, 'hnav__link')}</li>`).join('')}
        </ul>
      </nav>
      <div class="hbar__actions">
        <span class="mode-pill" aria-hidden="true"><span class="mode-pill__s">Sleep</span><span class="mode-pill__y">Slay</span></span>
        <button class="icon-btn hbar__search" type="button" aria-haspopup="dialog" data-search-open>${icon.search}<span class="visually-hidden">Search</span></button>
        <button class="icon-btn hbar__account" type="button" data-account>${icon.user}<span class="visually-hidden">Account</span></button>
        <button class="icon-btn hbar__bag" type="button" data-bag-open data-bag-icon>
          ${bagIcon}<span class="visually-hidden">Bag, items: </span><span class="hbar__count t-num" data-bag-count hidden>0</span>
        </button>
      </div>
    </div>
  </div>

  <div class="mdrawer" id="menu-drawer" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <div class="mdrawer__scrim" data-dialog-close></div>
    <div class="mdrawer__panel">
      <div class="mdrawer__top">
        <img class="mdrawer__logo" src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="" loading="lazy" decoding="async">
        <button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav class="mdrawer__nav" aria-label="Menu">
        <ul class="mdrawer__list" role="list">
          ${nav.map((item) => item.children ? `
          <li class="mdrawer__item">
            <details class="mdrawer__group">
              <summary class="mdrawer__link">${escapeHtml(item.label)} ${icon.chev}</summary>
              <ul class="mdrawer__sub" role="list">${item.children.map((c) => `<li>${link(c, 'mdrawer__sublink')}</li>`).join('')}</ul>
            </details>
          </li>` : `<li class="mdrawer__item">${link(item, 'mdrawer__link')}</li>`).join('')}
        </ul>
        <p class="mdrawer__help t-small">Questions? WhatsApp <a class="link-underline" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="menu_whatsapp">${escapeHtml(brand.contact.whatsapp)}</a><br>${escapeHtml(brand.contact.hours)}</p>
      </nav>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const root = el.parentElement; // #header-root is the sticky element
  hideOnScroll(root);

  /* ---- Announcement: tap the arrows or swipe; no autoplay ---- */
  const ann = el.querySelector('[data-announce]');
  const track = ann.querySelector('[data-ann-track]');
  const msgs = [...track.children];
  let at = 0;
  const go = (d) => {
    at = (at + d + msgs.length) % msgs.length;
    track.style.transform = `translateX(${-at * 100}%)`;
    msgs.forEach((m, i) => m.setAttribute('aria-hidden', String(i !== at)));
  };
  ann.querySelectorAll('[data-ann]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.ann))));
  let x0 = null;
  ann.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; }, { passive: true });
  ann.addEventListener('pointerup', (e) => { if (x0 != null && Math.abs(e.clientX - x0) > 30) go(e.clientX < x0 ? 1 : -1); x0 = null; }, { passive: true });

  /* ---- Desktop dropdowns (disclosure: click/Enter toggles; hover opens on fine pointers) ---- */
  const triggers = [...el.querySelectorAll('[data-drop]')];
  const panel = (t) => el.querySelector(`#${t.getAttribute('aria-controls')}`);
  let closeTimer;
  const closeAll = (except) => triggers.forEach((t) => { if (t !== except) { t.setAttribute('aria-expanded', 'false'); panel(t).hidden = true; } });
  const open = (t) => { clearTimeout(closeTimer); closeAll(t); t.setAttribute('aria-expanded', 'true'); panel(t).hidden = false; };
  triggers.forEach((t) => {
    t.addEventListener('click', () => (t.getAttribute('aria-expanded') === 'true' ? closeAll() : open(t)));
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const li = t.parentElement;
      li.addEventListener('pointerenter', () => open(t));
      li.addEventListener('pointerleave', () => { closeTimer = setTimeout(() => closeAll(), 160); });
    }
  });
  el.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const t = triggers.find((x) => x.getAttribute('aria-expanded') === 'true');
    if (t) { closeAll(); t.focus(); }
  });
  el.addEventListener('focusout', (e) => { if (!el.querySelector('.hnav')?.contains(e.relatedTarget)) closeAll(); });
  document.addEventListener('click', (e) => { if (!el.querySelector('.hnav').contains(e.target)) closeAll(); });

  /* ---- Phone menu drawer ---- */
  const drawer = el.querySelector('#menu-drawer');
  const opener = el.querySelector('[data-menu-open]');
  const html = document.documentElement;
  const dlg = makeDialog(drawer, {
    closeMs: 260,
    initialFocus: () => drawer.querySelector('.mdrawer__link'),
    onClose: () => { opener.setAttribute('aria-expanded', 'false'); html.classList.remove('menu-open'); },
  });
  opener.addEventListener('click', () => { opener.setAttribute('aria-expanded', 'true'); html.classList.add('menu-open'); dlg.open(opener); });
  drawer.addEventListener('click', (e) => { if (e.target.closest('a[href]:not([data-unbuilt]):not([target])')) dlg.close(); });

  /* ---- Search, account ---- */
  const sBtn = el.querySelector('[data-search-open]');
  sBtn.addEventListener('click', () => import('../../lib/search.js').then((m) => m.open(sBtn)));
  el.querySelector('[data-account]').addEventListener('click', () => toast('Accounts are not part of this preview'));
}
