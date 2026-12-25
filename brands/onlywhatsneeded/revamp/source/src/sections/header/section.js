// Platform port: Mosaic storefront header (navigation.json "header" menu; custom component for the pouch dots).
// Shopify-style equivalent: sections/header.liquid + snippets/menu-drawer.liquid + snippets/search-index.liquid.
// Header V2 (V2-PLAN §3 "Header: search · account · bag"; audit §2.9): logo, the live menu verbatim (All Products with
// its 6 products, Shop All, Why are whey prices increasing?, For you, Check test reports, Vote now), the five pouch
// worlds as filled 14 px dots in a pill, the announcement as a right-side mono line on desktop (a bar on phones),
// search (lib/search.js over the 14 Shop All cards, from the JSON index rendered here), account (toast: no login in
// the preview) and the bag with its count (lib/bag.js drawer). Phones: 36 px logo, search, bag, menu sheet.
// Hides on scroll down. render() is DOM-free (prerendered at build time); mount() only adds behaviour.
import { brand, nav, PACKS } from '../../lib/brand.js';
import { linkAttrs, escapeHtml, client } from '../../lib/data.js';
import { shopAll } from '../../lib/catalogue.js';
import { cardItem } from '../../lib/components/store-card.js';
import { srcMark } from '../../lib/chapter.js';
import { hideOnScroll, stopScroll, startScroll, prefersReduced } from '../../lib/motion.js';
import { bagCount, toast, openBag, openSearch } from '../../lib/ui.js';
import { setPack, getPack } from '../../lib/world.js';

const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true" focusable="false"${extra}>${d}</svg>`;
const icon = {
  menu: svg('<path d="M3 8h18M3 16h18"/>'),
  close: svg('<path d="M5 5l14 14M19 5L5 19"/>'),
  bag: svg('<path d="M4.5 8h15l-1 12.5h-13L4.5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'),
  account: svg('<circle cx="12" cy="8.5" r="3.5"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/>'),
  chev: svg('<path d="M7 10l5 5 5-5"/>', ' class="chev"'),
  out: svg('<path d="M9 5h10v10M19 5L6 18"/>', ' class="out"'),
};

/** Link markup: preview route if built, live-site link out for absolute URLs, else the "not in this preview" toast. */
function link(item, cls = '', page) {
  const current = page && client.pages[page]?.live === item.live ? ' aria-current="page"' : '';
  if (item.href && /^https?:\/\//.test(item.href)) {
    return `<a class="${cls}" href="${escapeHtml(item.href)}" target="_blank" rel="noopener">${escapeHtml(item.label)}${icon.out}<span class="visually-hidden"> (opens the live site)</span></a>`;
  }
  return `<a class="${cls}" ${linkAttrs(item.live || '/')}${current}>${escapeHtml(item.label)}</a>`;
}

/** The five pouch worlds as filled 14 px dots in a pill (V2: no outlined squares). */
const dots = (cls, idSuffix) => `
<div class="dots ${cls}" role="group" aria-label="Pouch colour">
  ${PACKS.map((p) => `<button class="dot" type="button" data-pack-set="${p.key}" aria-pressed="${p.key === 'whey'}" style="--sw: var(--${p.key === 'unflavoured' ? 'unflav' : p.key})" id="dot-${p.key}-${idSuffix}"><span class="visually-hidden">${escapeHtml(p.label)}</span></button>`).join('')}
</div>`;

const announce = (page) => (page === 'product'
  ? `${escapeHtml(brand.announcementPdp.label)}${srcMark(brand.announcementPdp.source, { plain: true })}`
  : escapeHtml(brand.announcement.label));

export function render({ page } = {}) {
  const n = bagCount();
  const primary = nav.primary.map((i) => ({ ...i, href: i.label === 'Vote now' ? 'https://onlywhatsneeded.in/engage/' : null }));
  const [shopAllItem, whey, reports, vote] = [
    primary.find((i) => i.label === 'Shop All'), primary.find((i) => i.label.startsWith('Why are whey')),
    primary.find((i) => i.label === 'Check test reports'), primary.find((i) => i.label === 'Vote now'),
  ];
  // Search index: the 14 Shop All cards as the store-card data (lib/search.js renders them client-side).
  const index = JSON.stringify(shopAll().map(cardItem).filter(Boolean)).replace(/</g, '\\u003c');
  return `
<header class="site-header" data-header>
  <p class="announce"><a class="announce__link" href="${escapeHtml(brand.announcement.href)}" target="_blank" rel="noopener">${announce(page)}<span class="visually-hidden"> (opens the app download page)</span></a></p>
  <div class="hbar">
    <div class="hbar__inner container">
      <a class="hbar__logo" ${linkAttrs('/')} aria-label="${escapeHtml(brand.name)} home">
        <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="" decoding="async" fetchpriority="low">
      </a>

      <nav class="hnav" aria-label="Main">
        <ul class="hnav__list" role="list">
          <li class="hnav__item">
            <button class="hnav__trigger" type="button" aria-expanded="false" aria-controls="menu-products" data-disclosure>All Products ${icon.chev}</button>
            <ul class="hnav__panel" id="menu-products" role="list" hidden>
              ${nav.products.map((p) => `<li>${link(p, 'hnav__sub', page)}</li>`).join('')}
            </ul>
          </li>
          <li class="hnav__item">${link(shopAllItem, 'hnav__link', page)}</li>
          <li class="hnav__item hnav__item--whey">${link(whey, 'hnav__link', page)}</li>
          <li class="hnav__item">
            <button class="hnav__trigger" type="button" aria-expanded="false" aria-controls="menu-foryou" data-disclosure>For you ${icon.chev}</button>
            <ul class="hnav__panel" id="menu-foryou" role="list" hidden>
              <li class="hnav__sub-whey">${link(whey, 'hnav__sub', page)}</li>
              ${nav.forYou.map((p) => `<li>${link(p, 'hnav__sub', page)}</li>`).join('')}
            </ul>
          </li>
          <li class="hnav__item">${link(reports, 'hnav__link', page)}</li>
          <li class="hnav__item">${link(vote, 'hnav__link hnav__link--vote', page)}</li>
        </ul>
      </nav>

      <div class="hbar__actions">
        ${dots('dots--bar', 'bar')}
        <a class="hbar__announce t-mono" href="${escapeHtml(brand.announcement.href)}" target="_blank" rel="noopener">${announce(page)}${icon.out}<span class="visually-hidden"> (opens the app download page)</span></a>
        <button class="icon-btn" type="button" data-search-open>${icon.search}<span class="visually-hidden">Search products</span></button>
        <button class="icon-btn hbar__account" type="button" data-account>${icon.account}<span class="visually-hidden">Account</span></button>
        <button class="icon-btn hbar__bag" type="button" data-bag aria-haspopup="dialog">
          ${icon.bag}<span class="visually-hidden">Bag, </span><span class="hbar__count t-num" data-bag-count${n ? '' : ' hidden'}>${n}</span><span class="visually-hidden"> items</span>
        </button>
        <button class="icon-btn hbar__menu" type="button" aria-expanded="false" aria-controls="menu-sheet" data-menu-open>
          ${icon.menu}<span class="visually-hidden">Open menu</span>
        </button>
      </div>
    </div>
  </div>

  <div class="sheet" id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <div class="sheet__scrim" data-menu-close></div>
    <div class="sheet__panel">
      <div class="sheet__top">
        <span class="t-eyebrow">Menu</span>
        <button class="icon-btn" type="button" data-menu-close>${icon.close}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav class="sheet__nav" aria-label="Menu">
        <section class="sheet__group">
          <h2 class="t-eyebrow sheet__h">All Products</h2>
          <ul role="list" class="sheet__list">${nav.products.map((p) => `<li>${link(p, 'sheet__link', page)}</li>`).join('')}</ul>
        </section>
        <section class="sheet__group">
          <ul role="list" class="sheet__list">
            ${[shopAllItem, whey, reports, vote].map((i) => `<li>${link(i, 'sheet__link', page)}</li>`).join('')}
          </ul>
        </section>
        <section class="sheet__group">
          <h2 class="t-eyebrow sheet__h">For you</h2>
          <ul role="list" class="sheet__list">${nav.forYou.map((p) => `<li>${link(p, 'sheet__link', page)}</li>`).join('')}</ul>
        </section>
        <section class="sheet__group">
          <h2 class="t-eyebrow sheet__h" id="sheet-pouch">Pouch colour</h2>
          ${dots('dots--sheet', 'sheet')}
        </section>
        <section class="sheet__group">
          <ul role="list" class="sheet__list sheet__list--small">
            <li><button class="sheet__link sheet__btn" type="button" data-account>Login</button></li>
            ${nav.secondary.filter((i) => i.label !== 'Login').map((i) => `<li>${link(i, 'sheet__link', page)}</li>`).join('')}
          </ul>
          <p class="sheet__help t-mono">WhatsApp <a class="link-underline" href="${brand.contact.whatsappHref}" target="_blank" rel="noopener">${escapeHtml(brand.contact.whatsapp)}</a></p>
        </section>
      </nav>
    </div>
  </div>
  <script type="application/json" data-search-index>${index}</script>
</header>`;
}

export function mount(el) {
  const root = el.parentElement; // #header-root is the sticky element
  hideOnScroll(root);
  const html = document.documentElement;

  /* ---- Desktop disclosures (click/Enter toggles; hover opens on fine pointers) ---- */
  const triggers = [...el.querySelectorAll('[data-disclosure]')];
  const panelOf = (t) => el.querySelector(`#${t.getAttribute('aria-controls')}`);
  let closeTimer;
  const closeAll = (except) => triggers.forEach((t) => { if (t !== except) { t.setAttribute('aria-expanded', 'false'); panelOf(t).hidden = true; } });
  const open = (t) => { clearTimeout(closeTimer); closeAll(t); t.setAttribute('aria-expanded', 'true'); panelOf(t).hidden = false; };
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
  el.querySelector('.hnav')?.addEventListener('focusout', (e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeAll(); });
  document.addEventListener('click', (e) => { if (!el.contains(e.target)) closeAll(); });

  /* ---- Pouch worlds (§4.2): the dots set data-pack on <html>; sessionStorage keeps it across pages ---- */
  const syncDots = (pack) => el.querySelectorAll('[data-pack-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.packSet === pack)));
  el.querySelectorAll('[data-pack-set]').forEach((b) => b.addEventListener('click', () => setPack(b.dataset.packSet)));
  window.addEventListener('pack:change', (e) => syncDots(e.detail.pack));
  syncDots(getPack());

  /* ---- Phone menu sheet (focus trapped, Esc closes, scroll locked) ---- */
  const sheet = el.querySelector('#menu-sheet');
  const opener = el.querySelector('[data-menu-open]');
  const focusables = () => [...sheet.querySelectorAll('a[href], button:not([disabled])')];
  const openSheet = () => {
    sheet.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    html.classList.add('menu-open');
    stopScroll();
    requestAnimationFrame(() => { sheet.classList.add('is-open'); focusables()[0]?.focus(); });
  };
  const closeSheet = () => {
    sheet.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    html.classList.remove('menu-open');
    startScroll();
    const done = () => { sheet.hidden = true; };
    prefersReduced() ? done() : setTimeout(done, 300);
    opener.focus();
  };
  opener.addEventListener('click', openSheet);
  sheet.querySelectorAll('[data-menu-close]').forEach((b) => b.addEventListener('click', closeSheet));
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return closeSheet();
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  sheet.addEventListener('click', (e) => { if (e.target.closest('a[href]:not([data-unbuilt])')) closeSheet(); });

  /* ---- Search, account, bag ---- */
  el.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', () => openSearch()));
  el.querySelectorAll('[data-account]').forEach((b) => b.addEventListener('click', () => toast('Login is not part of the concept preview')));
  const countEl = el.querySelector('[data-bag-count]');
  const n = bagCount();
  countEl.textContent = n; countEl.hidden = !n;
  window.addEventListener('bag:change', (e) => { countEl.textContent = e.detail.count; countEl.hidden = !e.detail.count; });
  el.querySelector('[data-bag]').addEventListener('click', () => openBag());
}
