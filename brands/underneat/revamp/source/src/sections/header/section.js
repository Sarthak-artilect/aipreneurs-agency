// Shopify port: sections/header.liquid (+ sections/announcement-bar.liquid, snippets/mega-menu.liquid,
// snippets/menu-drawer.liquid). Menus map to linklists "shop-by-need" / "shop-by-type"; counts are collection.products_count.
// Header: announcement, logo, need-led menu (DESIGN-DIRECTION §5 home rows 1–2). Hides on scroll down, shows on up.
import { brand, nav, itemAttrs } from '../../lib/brand.js';
import { linkAttrs, route, escapeHtml } from '../../lib/data.js';
import { hideOnScroll, stopScroll, startScroll } from '../../lib/motion.js';
import { bagCount, toast } from '../../lib/ui.js';

const icon = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',
};

const here = (live) => {
  const r = route(live);
  return r !== null && new URL(r, location.href).pathname === location.pathname ? ' aria-current="page"' : '';
};
const link = (item, cls = '') => `<a class="${cls}" ${itemAttrs(item)}${here(item.live || '')}>${escapeHtml(item.label)}</a>`;

const needList = (cls) => `<ul class="${cls}" role="list">${nav.need.map((n) => `
  <li><a class="need-link" ${linkAttrs(n.live)}><span class="need-link__label">${n.label}</span><span class="need-link__count t-count">${n.count} styles</span></a></li>`).join('')}
</ul>`;
const typeList = (cls) => `<ul class="${cls}" role="list">${nav.type.map((t) => `<li>${link(t, 'type-link')}</li>`).join('')}</ul>`;

export function render() {
  const n = bagCount();
  return `
<header class="site-header" data-header>
  <p class="announce"><span>${escapeHtml(brand.announcement)}</span></p>
  <div class="hbar">
    <div class="hbar__inner container">
      <button class="icon-btn hbar__menu" type="button" aria-expanded="false" aria-controls="menu-drawer" data-menu-open>
        ${icon.menu}<span class="visually-hidden">Open menu</span>
      </button>
      <a class="hbar__logo logo-pill" ${linkAttrs('/')} aria-label="Underneat home">
        <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${brand.logo.alt}" fetchpriority="high" decoding="async">
      </a>
      <nav class="hnav" aria-label="Main">
        <ul class="hnav__list" role="list">
          <li class="hnav__item">
            <button class="hnav__trigger" type="button" aria-expanded="false" aria-controls="mega-need" data-mega>Shop by need ${icon.chev}</button>
          </li>
          <li class="hnav__item">
            <button class="hnav__trigger" type="button" aria-expanded="false" aria-controls="mega-type" data-mega>Shop by type ${icon.chev}</button>
          </li>
          ${nav.more.map((m) => `<li class="hnav__item">${link(m, 'hnav__link')}</li>`).join('')}
          <li class="hnav__item">${link(nav.fit, 'hnav__link hnav__link--fit')}</li>
        </ul>
      </nav>
      <div class="hbar__actions">
        <a class="icon-btn hbar__search" ${linkAttrs('/search')}>${icon.search}<span class="visually-hidden">Search</span></a>
        <a class="icon-btn hbar__account" ${linkAttrs('/account')}>${icon.user}<span class="visually-hidden">Account</span></a>
        <button class="icon-btn hbar__bag" type="button" data-bag>
          ${icon.bag}<span class="visually-hidden">Bag, </span><span class="hbar__count" data-bag-count${n ? '' : ' hidden'}>${n}</span><span class="visually-hidden"> items</span>
        </button>
      </div>
    </div>

    <div class="mega" id="mega-need" hidden>
      <div class="mega__inner container">
        <div class="mega__intro">
          <p class="t-eyebrow">Shop by need</p>
          <p class="mega__line">${escapeHtml(brand.needLine)}</p>
          ${link(nav.fit, 'btn btn--ghost btn--sm')}
        </div>
        ${needList('mega__needs')}
      </div>
    </div>
    <div class="mega" id="mega-type" hidden>
      <div class="mega__inner container">
        <div class="mega__intro">
          <p class="t-eyebrow">Shop by type</p>
        </div>
        ${typeList('mega__types')}
      </div>
    </div>
  </div>

  <div class="drawer" id="menu-drawer" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <div class="drawer__scrim" data-menu-close></div>
    <div class="drawer__panel">
      <div class="drawer__top">
        <span class="logo-pill drawer__logo"><img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="Underneat" loading="lazy" decoding="async"></span>
        <button class="icon-btn" type="button" data-menu-close>${icon.close}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav class="drawer__nav" aria-label="Menu">
        <section class="drawer__group">
          <h2 class="t-eyebrow">Shop by need</h2>
          ${needList('drawer__needs')}
        </section>
        <section class="drawer__group">
          <h2 class="t-eyebrow">Shop by type</h2>
          ${typeList('drawer__types')}
        </section>
        <section class="drawer__group">
          <ul class="drawer__more" role="list">
            ${nav.more.map((m) => `<li>${link(m)}</li>`).join('')}
          </ul>
        </section>
        ${link(nav.fit, 'btn btn--solid btn--block')}
        <p class="drawer__help t-small">WhatsApp <a class="link-underline" href="${brand.contact.whatsappHref}" target="_blank" rel="noopener">${brand.contact.whatsapp}</a></p>
      </nav>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const root = el.parentElement; // #header-root is the sticky element
  hideOnScroll(root);
  const html = document.documentElement;

  /* ---- Desktop mega panels (disclosure pattern: click/Enter toggles, hover opens on fine pointers) ---- */
  const triggers = [...el.querySelectorAll('[data-mega]')];
  const panel = (t) => el.querySelector(`#${t.getAttribute('aria-controls')}`);
  let closeTimer;
  const closeAll = (except) => triggers.forEach((t) => {
    if (t === except) return;
    t.setAttribute('aria-expanded', 'false');
    panel(t).hidden = true;
  });
  const open = (t) => { clearTimeout(closeTimer); closeAll(t); t.setAttribute('aria-expanded', 'true'); panel(t).hidden = false; el.classList.add('has-mega'); };
  const close = () => { closeAll(); el.classList.remove('has-mega'); };
  triggers.forEach((t) => {
    t.addEventListener('click', () => (t.getAttribute('aria-expanded') === 'true' ? close() : open(t)));
    if (matchMedia('(hover: hover)').matches) {
      t.addEventListener('pointerenter', () => open(t));
      t.parentElement.addEventListener('pointerleave', () => { closeTimer = setTimeout(close, 180); });
      panel(t).addEventListener('pointerenter', () => clearTimeout(closeTimer));
      panel(t).addEventListener('pointerleave', () => { closeTimer = setTimeout(close, 180); });
    }
  });
  el.querySelectorAll('.hnav__link').forEach((a) => a.addEventListener('pointerenter', close));
  el.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openT = triggers.find((t) => t.getAttribute('aria-expanded') === 'true');
    if (openT) { close(); openT.focus(); }
  });
  el.addEventListener('focusout', (e) => { if (!el.querySelector('.hbar').contains(e.relatedTarget)) close(); });
  document.addEventListener('click', (e) => { if (!el.contains(e.target)) close(); });

  /* ---- Phone drawer ---- */
  const drawer = el.querySelector('#menu-drawer');
  const opener = el.querySelector('[data-menu-open]');
  const focusables = () => [...drawer.querySelectorAll('a[href], button:not([disabled])')];
  const openDrawer = () => {
    drawer.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    html.classList.add('menu-open');
    stopScroll();
    requestAnimationFrame(() => { drawer.classList.add('is-open'); focusables()[0]?.focus(); });
  };
  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    html.classList.remove('menu-open');
    startScroll();
    const done = () => { drawer.hidden = true; };
    matchMedia('(prefers-reduced-motion: reduce)').matches ? done() : setTimeout(done, 260);
    opener.focus();
  };
  opener.addEventListener('click', openDrawer);
  drawer.querySelectorAll('[data-menu-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return closeDrawer();
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  drawer.addEventListener('click', (e) => { if (e.target.closest('a[href]:not([data-unbuilt])')) closeDrawer(); });

  /* ---- Bag (UI only) ---- */
  const countEl = el.querySelector('[data-bag-count]');
  window.addEventListener('bag:change', (e) => {
    countEl.textContent = e.detail.count;
    countEl.hidden = !e.detail.count;
    countEl.classList.remove('is-bump'); void countEl.offsetWidth; countEl.classList.add('is-bump');
  });
  el.querySelector('[data-bag]').addEventListener('click', () => toast('The bag is not part of the concept preview'));
}
