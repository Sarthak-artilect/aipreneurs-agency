// Port: components/SiteHeader.tsx (announcement bar + header + menu). Shell rows S1 (announcement), S2 (header), S4 (search icon),
// S5 (WhatsApp). Mounted on every page by main.js; prerendered into #header-root.
// Layout: announcement 40 px (two lines on phones, one line with a gold dot from 768 px; not on the product page, where the
// cancellation promise lives under Reserve), header 48 px: real logo, AED, WhatsApp, search (collection and product), "Your
// stay" (only once a stay is picked: the booking drawer is the bag), menu. Menu of 6 + Manage my booking.
import { img, ROOT, linkAttrs, ext, route, escapeHtml } from '../../lib/data.js';
import { brand, menu, manageBooking } from '../../lib/brand.js';
import { hideOnScroll } from '../../lib/motion-core.js';
import { bagCount } from '../../lib/ui.js';

const ICON = {
  wa: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" class="i-open"><path d="M4 8h16M4 16h16"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" class="i-close"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  stay: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/></svg>',
};

const link = (l) => `<a class="menu__a" ${linkAttrs(l.href)}${l.href.startsWith('/') ? '' : ' rel="noopener"'} data-track="menu_${l.label.toLowerCase().replace(/[^a-z]+/g, '_')}">${escapeHtml(l.label)}${ext(l.href)}</a>`;

export function render({ page } = {}) {
  const announce = page === 'product' ? '' : `<div class="announce" role="region" aria-label="Offers">
  <a class="announce__in container" ${linkAttrs(brand.announcement[1].href)} data-track="announce_cancellation">${brand.announcement.map((a) => `<span class="announce__l">${escapeHtml(a.text)}${a.note ? ` <span class="announce__n">${escapeHtml(a.note)}</span>` : ''}</span>`).join('<span class="announce__dot" aria-hidden="true"></span>')}${ext(brand.announcement[1].href)}</a>
</div>`;
  const showSearch = page !== 'home';
  return `<div class="shell-top" data-section="header">
${announce}
<header class="site-header" id="site-header" data-page="${page || ''}">
  <div class="site-header__in container">
    <a class="logo" href="${route('/') || ROOT}" aria-label="bnbme, home"><img src="${ROOT}${brand.logo.file}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" fetchpriority="high"></a>
    <nav class="menu" id="site-menu" aria-label="Main" data-menu>
      <ul class="menu__list" role="list">${menu.map((l) => `<li>${link(l)}</li>`).join('')}</ul>
      <div class="menu__more">
        ${link(manageBooking)}
        <a class="menu__a menu__wa" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="menu_whatsapp">WhatsApp ${brand.contact.phone}</a>
      </div>
    </nav>
    <div class="site-header__tools">
      <span class="cur" aria-label="Prices in AED">AED</span>
      <a class="icon-btn" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="header_whatsapp" aria-label="WhatsApp, a person answers at any hour">${ICON.wa}</a>
      ${showSearch ? `<button class="icon-btn" type="button" data-search-open data-track="header_search" aria-label="Find a home">${ICON.search}</button>` : ''}
      <button class="icon-btn stay-btn" type="button" data-bag-open data-track="header_stay" aria-label="Your stay" hidden>${ICON.stay}<span class="stay-btn__n" data-stay-n>1</span></button>
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" data-menu-btn aria-label="Menu">${ICON.menu}</button>
    </div>
  </div>
</header>
</div>`;
}

export function mount(el, { page } = {}) {
  const header = el.querySelector('.site-header');
  const html = document.documentElement;
  hideOnScroll(header, { offset: page === 'home' ? 96 : 120 });
  addEventListener('header:hide', (e) => html.classList.toggle('header-hidden', e.detail.hidden));
  // Menu (phone): a panel under the header; Esc and a second tap close it.
  const btn = el.querySelector('[data-menu-btn]');
  const menuEl = el.querySelector('[data-menu]');
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    menuEl.classList.toggle('is-open', open);
    html.classList.toggle('menu-open', open);
    if (open) { header.classList.remove('is-hidden'); menuEl.style.setProperty('--menu-top', `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`); }
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuEl.classList.contains('is-open')) { set(false); btn.focus(); } });
  menuEl.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  // "Your stay": visible only once a stay is picked; the count is live.
  const stay = el.querySelector('.stay-btn');
  const sync = () => { const n = bagCount(); stay.hidden = !n; stay.querySelector('[data-stay-n]').textContent = n; };
  addEventListener('bag:change', sync);
  sync();
}
