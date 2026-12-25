// Floating nav pill. Shopify port: sections/header.liquid (menu = main-menu, logo = settings.logo).
import { brand, headerLinks, linkAttrs, route, escapeHtml } from '../../lib/data.js';
import { getSky, lockedSky, toggleSky, otherSky } from '../../lib/sky.js';
import { bagCount, toast, openBag, openSearch } from '../../lib/ui.js';
import { stopScroll, startScroll } from '../../lib/motion.js';

const skyLabel = (s) => (s === 'luna' ? 'Luna' : 'Solaris');

export function render({ page } = {}) {
  const links = headerLinks();
  const current = page === 'collection' ? `/collections/${document.body.dataset.collection}` : null;
  const item = (l, cls) =>
    `<li><a class="${cls}" ${linkAttrs(l.href)}${l.href === current ? ' aria-current="page"' : ''}>${escapeHtml(l.label)}${
      cls === 'sheet__link' ? ` <span class="count">${l.count}</span>` : ''}</a></li>`;
  return `
<header class="nav" data-nav>
  <nav class="nav__pill" aria-label="Main">
    <a class="nav__logo" href="${route('/')}" aria-label="${brand.name}, home">
      <img class="nav__logo-full" src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="" fetchpriority="high">
      <img class="nav__logo-mark" src="${brand.mark.src}" width="${brand.mark.width}" height="${brand.mark.height}" alt="">
    </a>
    <ul class="nav__links" role="list">${links.map((l) => item(l, 'nav__link')).join('')}</ul>
    <div class="nav__actions">
      <button class="sky-toggle" type="button" data-sky-toggle>
        <span class="sky-toggle__disc" aria-hidden="true"><span class="sky-toggle__sun"></span><span class="sky-toggle__moon"></span></span>
        <span class="sky-toggle__label mono" data-sky-label></span>
      </button>
      <button class="nav__icon" type="button" data-search-open aria-label="Search" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      </button>
      <button class="nav__icon nav__account" type="button" data-account aria-label="Account">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.8 20c.9-3.6 3.7-5.6 7.2-5.6s6.3 2 7.2 5.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      </button>
      <button class="nav__bag" type="button" data-bag aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
        <span class="nav__bag-count mono" data-bag-count>0</span>
      </button>
      <button class="nav__menu" type="button" aria-expanded="false" aria-controls="nav-sheet" data-menu>
        <span class="nav__menu-lines" aria-hidden="true"></span><span class="visually-hidden">Menu</span>
      </button>
    </div>
  </nav>
  <div class="sheet" id="nav-sheet" hidden>
    <p class="eyebrow">Shop</p>
    <ul class="sheet__list" role="list">${links.map((l) => item(l, 'sheet__link')).join('')}</ul>
    <p class="sheet__extra"><button class="btn btn--ghost" type="button" data-account>Account</button> <button class="btn btn--ghost" type="button" data-search-open>Search</button></p>
    <p class="sheet__contact small"><a href="tel:${brand.contact.phone.replace(/\s/g, '')}">${brand.contact.phone}</a><br><a href="mailto:${brand.contact.email}">${brand.contact.email}</a><br><a href="${brand.whatsapp.url}" target="_blank" rel="noopener">WhatsApp <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens WhatsApp)</span></a></p>
  </div>
</header>`;
}

export function mount(el) {
  const pill = el.querySelector('.nav__pill');
  const toggle = el.querySelector('[data-sky-toggle]');
  const label = el.querySelector('[data-sky-label]');
  const bag = el.querySelector('[data-bag]');
  const count = el.querySelector('[data-bag-count]');
  const menu = el.querySelector('[data-menu]');
  const sheet = el.querySelector('#nav-sheet');

  // Sky toggle: shows current sky, announces the action.
  const syncSky = () => {
    const s = getSky();
    label.textContent = skyLabel(s);
    toggle.setAttribute('aria-label', lockedSky() ? `${skyLabel(s)} sky (this collection is set in ${skyLabel(s)})` : `Sky: ${skyLabel(s)}. Switch to ${skyLabel(otherSky(s))}`);
  };
  syncSky();
  window.addEventListener('sky:change', syncSky);
  toggle.addEventListener('click', () => {
    if (lockedSky()) return toast(`This collection lives in ${skyLabel(lockedSky())}`);
    toggleSky();
  });

  // Bag (preview only).
  const syncBag = () => {
    const n = bagCount();
    count.textContent = n;
    bag.setAttribute('aria-label', `Bag, ${n} ${n === 1 ? 'item' : 'items'}`);
  };
  syncBag();
  window.addEventListener('bag:change', syncBag);
  bag.addEventListener('click', openBag);
  el.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', () => { if (el.classList.contains('is-open')) setOpen(false); openSearch(); }));
  el.querySelectorAll('[data-account]').forEach((b) => b.addEventListener('click', () => toast('Accounts are not part of this concept preview')));
  // "/" opens search (desktop habit), unless the visitor is typing somewhere.
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.target.closest('input, textarea, select, [contenteditable]') && !document.querySelector('dialog[open]')) { e.preventDefault(); openSearch(); }
  });

  // Morph on scroll: pill compacts after the first screen-fold sliver.
  // The announcement bar sits in flow above the page; the fixed nav rides just under it until it scrolls away.
  let compact = false;
  const ann = document.querySelector('[data-ann]');
  const onScroll = () => {
    const c = scrollY > 48;
    if (c !== compact) { compact = c; el.classList.toggle('is-compact', c); }
    pill.style.translate = ann ? `0 ${Math.max(0, ann.offsetHeight - scrollY)}px` : '';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile sheet menu.
  const setOpen = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    el.classList.toggle('is-open', open);
    sheet.hidden = !open;
    if (open) { stopScroll(); sheet.querySelector('a')?.focus(); } else { startScroll(); }
  };
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.classList.contains('is-open')) { setOpen(false); menu.focus(); }
  });
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && el.classList.contains('is-open') && setOpen(false));
  pill.style.viewTransitionName = 'site-nav';
}
