// Shopify port: sections/header.liquid (+ sections/announcement-bar.liquid, snippets/menu-drawer.liquid,
// snippets/promise-sheet.liquid). Menu = linklist "main-menu"; counts = collection.products_count; bag = cart.item_count.
// Shell rows S1, S2, S4, S5, S10 (DESIGN-DIRECTION §5 "Shell", CRO-SPEC §4).
//   Promise bar: one static line on stone, no rotation (calm until touched); tap → "Our promises" sheet, every row a
//   short form of a policy sentence with its page (lib/brand.js promises).
//   Header (56 px, cream, hairline, sticky; hides on scroll down, returns on up): phone = menu · logo · search ·
//   WhatsApp · bag; desktop = logo · Shop (Active 3 · Ease 2 · All 5) · Body Science ↗ · Our Story ↗ · Journal ↗ ·
//   search · WhatsApp · account · bag with a live count that opens the drawer. Every target 48 px and named.
//   Live-site pages open silwer.in in a new tab and are marked ↗ before the tap (S10).
// The root is display: contents (shell-top), so the header can stick against the whole page and the sheets (fixed)
// never sit inside the transformed header. Motion: hideOnScroll (CSS transition 300 ms; instant in reduced motion).
import { img, linkAttrs, liveAttrs, liveMark, route, escapeHtml, formatPrice } from '../../lib/data.js';
import { brand, livePages, promises } from '../../lib/brand.js';
import { SERIES } from '../../lib/catalogue.js';
import { icon } from '../../lib/icons.js';
import { makeDialog } from '../../lib/dialog.js';
import { hideOnScroll } from '../../lib/motion-core.js'; // GSAP-free: the header is in the entry chunk
import { bindBagCount } from '../../lib/ui.js';

const live = (key, cls = '') => `<a class="${cls}" ${liveAttrs(livePages[key].path)}>${escapeHtml(livePages[key].label)}${liveMark()}</a>`;

export function render() {
  const home = route('/') || './';
  const all = linkAttrs('/collections/all');
  const shop = [
    { label: SERIES.active.name, count: SERIES.active.count, price: SERIES.active.price, href: linkAttrs('/collections/all?series=active'), series: 'active', line: SERIES.active.line },
    { label: SERIES.ease.name, count: SERIES.ease.count, price: SERIES.ease.price, href: linkAttrs('/collections/all?series=ease'), series: 'ease', line: SERIES.ease.line },
  ];
  return `<div class="shell-top">
  <div class="promise">
    <button class="promise__btn" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open">${escapeHtml(brand.promise)}<span class="promise__chev">${icon.chevron()}</span></button>
  </div>
  <header class="site-header" data-site-header>
    <div class="site-header__in">
      <button class="icon-btn site-header__menu" type="button" data-menu-open aria-haspopup="dialog" aria-controls="menu">${icon.menu()}<span class="visually-hidden">Menu</span></button>
      <a class="site-header__logo" href="${home}"><img src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="Silwer, home"></a>
      <nav class="site-nav" aria-label="Main">
        <ul class="site-nav__list" role="list">
          <li class="site-nav__shop">
            <button class="site-nav__link" type="button" aria-expanded="false" aria-controls="shop-menu" data-shop-toggle>Shop <span class="site-nav__chev">${icon.down()}</span></button>
            <div class="shop-menu" id="shop-menu" hidden>
              <ul role="list" class="shop-menu__list">
                ${shop.map((s) => `<li><a class="shop-menu__tile" ${s.href} data-series="${s.series}"><span class="shop-menu__name">${s.label} <span class="num">· ${s.count} colours</span></span><span class="shop-menu__line">${escapeHtml(s.line)}</span><span class="shop-menu__price">From <span class="num">${formatPrice(s.price)}</span></span></a></li>`).join('')}
                <li><a class="shop-menu__all" ${all}>Shop all <span class="num">5</span> styles <span class="arrow" aria-hidden="true">→</span></a></li>
              </ul>
            </div>
          </li>
          <li>${live('bodyScience', 'site-nav__link')}</li>
          <li>${live('ourStory', 'site-nav__link')}</li>
          <li>${live('journal', 'site-nav__link')}</li>
        </ul>
      </nav>
      <div class="site-header__tools">
        <button class="icon-btn" type="button" data-search-open aria-haspopup="dialog" data-track="header_search">${icon.search()}<span class="visually-hidden">Search</span></button>
        <a class="icon-btn site-header__wa" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="header_whatsapp">${icon.whatsapp()}<span class="visually-hidden">WhatsApp us about sizing (opens WhatsApp)</span></a>
        <button class="icon-btn site-header__account" type="button" data-toast="Accounts are not part of this concept preview">${icon.account()}<span class="visually-hidden">Account</span></button>
        <button class="icon-btn site-header__bag" type="button" data-bag-open data-track="header_bag" aria-label="Bag, 0 items">${icon.bag()}<span class="site-header__count num" data-bag-count hidden>0</span></button>
      </div>
    </div>
  </header>

  <div class="sheet sheet--promises" id="promises" role="dialog" aria-modal="true" aria-labelledby="promises-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <div class="sheet__top">
        <p class="sheet__h" id="promises-h">Our promises</p>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close</span></button>
      </div>
      <ul class="promises" role="list">
        ${promises.map((p) => `<li class="promises__i"><p class="promises__t">${escapeHtml(p.title)}</p><p class="promises__d">${escapeHtml(p.text)}</p></li>`).join('\n        ')}
      </ul>
      <p class="promises__links">Read the full policies: ${live('shipping', 'link')} · ${live('returns', 'link')} · ${live('warranty', 'link')}</p>
    </div>
  </div>

  <div class="sheet sheet--menu" id="menu" role="dialog" aria-modal="true" aria-labelledby="menu-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <div class="sheet__top">
        <p class="sheet__h" id="menu-h">Menu</p>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav class="menu" aria-label="Menu">
        <p class="menu__label t-eyebrow">Shop</p>
        <ul class="menu__shop" role="list">
          ${shop.map((s) => `<li><a class="menu__tile" ${s.href} data-series="${s.series}"><span class="menu__name">${s.label}</span><span class="menu__meta">${s.count} colours · <span class="num">${formatPrice(s.price)}</span></span></a></li>`).join('')}
        </ul>
        <a class="menu__row" ${all}>Shop all <span class="num">5</span> styles <span class="arrow" aria-hidden="true">→</span></a>
        <p class="menu__soon">Coming soon: ${brand.comingSoon.map(escapeHtml).join(' · ')}</p>
        <ul class="menu__list" role="list">
          <li>${live('bodyScience', 'menu__row')}</li>
          <li>${live('ourStory', 'menu__row')}</li>
          <li>${live('journal', 'menu__row')}</li>
          <li><button class="menu__row" type="button" data-toast="Accounts are not part of this concept preview">Account</button></li>
        </ul>
        <div class="menu__help">
          <p class="menu__label t-eyebrow">Questions about fit?</p>
          <a class="btn btn--ghost btn--block" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="menu_whatsapp">${icon.whatsapp()} WhatsApp us</a>
          <p class="t-small">${escapeHtml(brand.contact.email)} · ${escapeHtml(brand.contact.hours)}</p>
        </div>
      </nav>
    </div>
  </div>
</div>`;
}

export function mount(el, { page } = {}) {
  const header = el.querySelector('[data-site-header]');
  // Home: gone after 40 px so it has left before the Teardown stage sticks (§4.1); elsewhere after 140 px.
  hideOnScroll(header, { offset: page === 'home' ? 40 : 140 });
  // html.is-hdr-off mirrors the header's hidden state (written only when it changes), so a sticky panel that sits under
  // the header (the collection's chips and Side by Side band, the product's Measured panel on phones) moves to the very
  // top while the header is away and back under it when it returns: no text under the header (owner rule). Moved here
  // from pages/collection.js in product fix round 2, so every page has it.
  const root = document.documentElement;
  let off = null;
  const syncOff = () => {
    const o = header.classList.contains('is-hidden') && !header.classList.contains('is-shop');
    if (o === off) return;
    off = o;
    root.classList.toggle('is-hdr-off', o);
  };
  new MutationObserver(syncOff).observe(header, { attributes: true, attributeFilter: ['class'] });
  syncOff();
  bindBagCount(el.querySelector('[data-bag-count]'));

  // "Our promises": the promise bar, and any [data-promise-open] a page adds (the collection's trust row and the line
  // under Side by Side's buttons), so a short "free pickup" always leads to its terms.
  const promises = makeDialog(el.querySelector('#promises'));
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-promise-open]'); if (b) { e.preventDefault(); promises.open(b); } });
  const menu = makeDialog(el.querySelector('#menu'));
  el.querySelector('[data-menu-open]').addEventListener('click', (e) => menu.open(e.currentTarget));
  el.querySelector('#menu').addEventListener('click', (e) => { if (e.target.closest('a[href]:not([target])')) menu.close({ returnFocus: false }); });

  // Search: a lazy chunk, fetched on the first tap
  el.querySelector('[data-search-open]').addEventListener('click', (e) => {
    const b = e.currentTarget;
    import('../../lib/search.js').then((m) => m.open(b));
  });

  // Desktop "Shop" disclosure: click or keyboard toggles; Esc and an outside click close it.
  const toggle = el.querySelector('[data-shop-toggle]');
  const panel = el.querySelector('#shop-menu');
  const setShop = (on) => { toggle.setAttribute('aria-expanded', String(on)); panel.hidden = !on; header.classList.toggle('is-shop', on); };
  toggle.addEventListener('click', () => setShop(panel.hidden));
  document.addEventListener('click', (e) => { if (!panel.hidden && !e.target.closest('.site-nav__shop')) setShop(false); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { setShop(false); toggle.focus({ preventScroll: true }); } });
  el.querySelector('.site-nav__shop').addEventListener('focusout', (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setShop(false); });
}
