// Shopify port: sections/header.liquid (+ sections/announcement-bar.liquid, snippets/menu-drawer.liquid,
// snippets/promise-sheet.liquid). Menu = linklist "main-menu"; counts = the curated collection filters; bag =
// cart.item_count. Shell rows S1, S2, S4, S5, S10 (DESIGN-DIRECTION §5 "Shell", CRO-SPEC §4).
//   Announcement bar (S1): one static line on marigold, 36 px, no rotation (calm until touched): the gift (₹699 above
//   ₹1,499) + free shipping; tap → "Our promises" sheet, each line verbatim from the policy pages (lib/brand.js).
//   Header (S2): 56 px cream + the 2 px four-colour rainbow hairline; the real logo-1.svg centred. Phone: menu · logo ·
//   search · bag, 48 px each. Desktop: Shop (six categories with curated counts + "Shop all 31") · About ↗ · Blog ↗ ·
//   Events ↗ | logo | search · account (toast) · bag with a live count. Hides on scroll down, returns on scroll up.
//   Menu sheet (phone): the six categories, Shop all, the live pages ↗, account, and the contact path (S5: tel:, mailto:,
//   hours). Live-site pages open mishmashnaturals.com in a new tab and are marked ↗ before the tap (S10).
// The root is display: contents (.shell-top), so the header can stick against the whole page and the sheets (fixed)
// never sit inside the transformed header. Motion: hideOnScroll (CSS transition 300 ms; instant in reduced motion).
import { img, linkAttrs, liveAttrs, liveMark, route, escapeHtml, keep, formatPrice, CATEGORIES, categoryPath, CURATED_COUNT } from '../../lib/data.js';
import { brand, gift, livePages, promises } from '../../lib/brand.js';
import { icon } from '../../lib/icons.js';
import { makeDialog } from '../../lib/dialog.js';
import { hideOnScroll } from '../../lib/motion-core.js'; // GSAP-free: the header is in the entry chunk
import { bindBagCount } from '../../lib/ui.js';

const live = (key, cls = '') => `<a class="${cls}" ${liveAttrs(livePages[key].path)}>${escapeHtml(livePages[key].label)}${liveMark()}</a>`;
const terms = () => `<span class="needs-input">[${gift.termsLabel}: needs client input]</span>`;

export function render() {
  const home = route('/') || './';
  const all = linkAttrs('/collections/shop-all');
  const cats = CATEGORIES.map((c) => ({ ...c, href: linkAttrs(categoryPath(c.key)) }));
  const g = formatPrice(gift.value), t = formatPrice(gift.threshold);
  return `<div class="shell-top">
  <div class="promo">
    <button class="promo__btn" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="bar">
      <span class="promo__t promo__t--s">Free shipping · Free gift <span class="num">${g}</span> above <span class="num">${t}</span>*</span>
      <span class="promo__t promo__t--m">Free shipping · Free gift worth <span class="num">${g}</span> on orders above <span class="num">${t}</span>*</span>
      <span class="promo__t promo__t--l">${escapeHtml(brand.announcement)}</span>
      <span class="promo__chev" aria-hidden="true">${icon.chevron()}</span><span class="visually-hidden"> · Our promises</span>
    </button>
  </div>
  <header class="site-header" data-site-header>
    <div class="site-header__in">
      <div class="site-header__start">
        <button class="icon-btn site-header__menu" type="button" data-menu-open aria-haspopup="dialog" aria-controls="menu">${icon.menu()}<span class="visually-hidden">Menu</span></button>
        <nav class="site-nav" aria-label="Main">
          <ul class="site-nav__list" role="list">
            <li class="site-nav__shop">
              <button class="site-nav__link" type="button" aria-expanded="false" aria-controls="shop-menu" data-shop-toggle>Shop <span class="site-nav__chev">${icon.down()}</span></button>
              <div class="shop-menu" id="shop-menu" hidden>
                <ul role="list" class="shop-menu__list">
                  ${cats.map((c) => `<li><a class="shop-menu__tile" ${c.href} data-cat="${c.key}"><span class="shop-menu__dot" aria-hidden="true"></span><span class="shop-menu__name">${escapeHtml(c.label)}</span><span class="shop-menu__n num">${c.count}</span></a></li>`).join('\n                  ')}
                </ul>
                <a class="shop-menu__all" ${all}><span>Shop all <span class="num">${CURATED_COUNT}</span></span><span aria-hidden="true">${icon.arrow()}</span></a>
              </div>
            </li>
            <li>${live('about', 'site-nav__link')}</li>
            <li>${live('blog', 'site-nav__link')}</li>
            <li>${live('events', 'site-nav__link')}</li>
          </ul>
        </nav>
      </div>
      <a class="site-header__logo" href="${home}"><img src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="Mishmash Naturals, home" fetchpriority="low"></a>
      <div class="site-header__tools">
        <button class="icon-btn" type="button" data-search-open aria-haspopup="dialog" data-track="header_search">${icon.search()}<span class="visually-hidden">Search</span></button>
        <button class="icon-btn site-header__account" type="button" data-toast="Accounts are not part of this concept preview">${icon.account()}<span class="visually-hidden">Account</span></button>
        <button class="icon-btn site-header__bag" type="button" data-bag-open data-track="header_bag" aria-label="Bag, 0 items">${icon.bag()}<span class="site-header__count num" data-bag-count hidden>0</span></button>
      </div>
    </div>
  </header>

  <div class="sheet sheet--promises" id="promises" role="dialog" aria-modal="true" aria-labelledby="promises-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <span class="sheet__edge" aria-hidden="true"></span>
      <div class="sheet__top">
        <h2 class="sheet__h" id="promises-h">Our promises</h2>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close</span></button>
      </div>
      <ul class="promises" role="list">
        ${promises.map((p) => `<li class="promises__i"><span class="promises__ic">${icon.sparkle()}</span><div><p class="promises__t">${escapeHtml(p.title)}</p><p class="promises__d">${keep(p.text)}${p.terms ? ` <span class="promises__star" aria-hidden="true">*</span>${terms()}` : ''}</p></div></li>`).join('\n        ')}
      </ul>
      <p class="promises__links">The full policies: ${live('shipping', 'link')} · ${live('refund', 'link')}</p>
      <p class="promises__help">Questions? <a class="link" href="${brand.contact.tel}" data-track="promises_call">Call ${escapeHtml(brand.contact.phone)}</a> · ${escapeHtml(brand.contact.hours)}</p>
    </div>
  </div>

  <div class="sheet sheet--menu" id="menu" role="dialog" aria-modal="true" aria-labelledby="menu-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <span class="sheet__edge" aria-hidden="true"></span>
      <div class="sheet__top">
        <h2 class="sheet__h" id="menu-h">Menu</h2>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav class="menu" aria-label="Menu">
        <p class="menu__label t-eyebrow">Shop</p>
        <ul class="menu__cats" role="list">
          ${cats.map((c) => `<li><a class="menu__cat" ${c.href} data-cat="${c.key}"><span class="menu__dot" aria-hidden="true"></span><span>${escapeHtml(c.label)}</span><span class="num menu__n">${c.count}</span></a></li>`).join('\n          ')}
        </ul>
        <a class="btn btn--solid btn--block menu__all" ${all}>Shop all <span class="num">${CURATED_COUNT}</span></a>
        <ul class="menu__list" role="list">
          <li>${live('about', 'menu__row')}</li>
          <li>${live('blog', 'menu__row')}</li>
          <li>${live('events', 'menu__row')}</li>
          <li><button class="menu__row" type="button" data-toast="Accounts are not part of this concept preview">Account</button></li>
        </ul>
        <div class="menu__help">
          <p class="menu__label t-eyebrow">Customer care</p>
          <a class="menu__contact" href="${brand.contact.tel}" data-track="menu_call">${icon.phone()}<span>${escapeHtml(brand.contact.phone)}</span></a>
          <a class="menu__contact" href="${brand.contact.mailto}" data-track="menu_email">${icon.mail()}<span>${escapeHtml(brand.contact.email)}</span></a>
          <p class="t-small">${escapeHtml(brand.contact.hours)}</p>
        </div>
      </nav>
    </div>
  </div>
</div>`;
}

export function mount(el) {
  const header = el.querySelector('[data-site-header]');
  hideOnScroll(header, { offset: 36 }); // hides as soon as it starts to stick on a downward scroll (round 2)
  // html.is-hdr-off mirrors the header's hidden state (written only when it changes), so a sticky panel under the header
  // (the collection's chip rail) can move to the very top while the header is away: no text under the header.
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

  // "Our promises": the announcement bar, the trust strips' "details" buttons and any [data-promise-open] a page adds.
  const promisesDlg = makeDialog(el.querySelector('#promises'));
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-promise-open]'); if (b) { e.preventDefault(); promisesDlg.open(b); } });
  const menu = makeDialog(el.querySelector('#menu'));
  el.querySelector('[data-menu-open]').addEventListener('click', (e) => menu.open(e.currentTarget));
  el.querySelector('#menu').addEventListener('click', (e) => { if (e.target.closest('a[href]:not([target]):not([data-unbuilt])')) menu.close({ returnFocus: false }); });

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
