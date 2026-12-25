// Markup of the shared header (service bar, header, menu drawer). No browser-only imports, so it can be prerendered. Logic: ./section.js
import { brand, mainMenu, serviceLines } from '../../lib/brand.js';
import { escapeHtml, img, linkAttrs, route } from '../../lib/data.js';

const PAGE_PATH = { home: '/', collection: '/collections/shop-all', product: '/products/orion' };

const current = (href, page) => (PAGE_PATH[page] === href ? ' aria-current="page"' : '');
const ext = (href) => `href="${escapeHtml(href)}" target="_blank" rel="noopener"`;

function menuLink(item, page, cls) {
  const dot = item.piece ? `<span class="pdot" data-piece="${item.piece}" aria-hidden="true"></span>` : '';
  return `<a class="${cls}" ${linkAttrs(item.href)}${current(item.href, page)}>${dot}<span>${escapeHtml(item.label)}</span></a>`;
}

function serviceBar() {
  const line = serviceLines.map((l) => (typeof l === 'string' ? `<span>${escapeHtml(l)}</span>`
    : `<a class="sbar__a" href="${escapeHtml(l.href)}" target="_blank" rel="noopener" title="${escapeHtml(l.title || '')}">${escapeHtml(l.text)}<span class="visually-hidden"> (Orders &amp; Shipping, opens in a new tab)</span></a>`)).join('<span class="sbar__sep" aria-hidden="true">·</span>');
  return `<div class="sbar" data-square="dark">
  <p class="sbar__line"><span class="sbar__track">${line}<span class="sbar__sep" aria-hidden="true">·</span></span><span class="sbar__track sbar__track--dup" aria-hidden="true">${line.replaceAll('<a ', '<a tabindex="-1" ')}<span class="sbar__sep">·</span></span></p>
</div>`;
}

export const ssrId = 'header';

/** Prerendered into the home and collection HTML (vite.config.js passes the page from <body data-page>); the bag count is read in the browser only. */
export function render({ page, ssr } = {}) {
  const home = route('/') ?? './';
  const desktopLeft = mainMenu.slice(0, 5);   // Shop All + the four pieces
  const desktopRight = mainMenu.slice(5);     // Legacy Gift Set, Know Sarkar
  const count = ssr || typeof sessionStorage === 'undefined' ? 0 : (() => { try { return Number(sessionStorage.getItem('preview-bag')) || 0; } catch { return 0; } })();
  return `<div class="shell-top" data-ssr="${ssrId}">
${serviceBar()}
<header class="hdr" data-square="light">
  <div class="hdr__bar">
    <button class="hdr__menu tap" type="button" aria-expanded="false" aria-controls="site-drawer">
      <span class="hdr__burger" aria-hidden="true"><i></i><i></i></span><span class="hdr__menu-label">Menu</span>
    </button>
    <nav class="hdr__nav hdr__nav--left" aria-label="Main">
      ${desktopLeft.map((i) => menuLink(i, page, 'hdr__link')).join('')}
    </nav>
    <a class="hdr__logo" href="${home}"${page === 'home' ? ' aria-current="page"' : ''}>
      <img src="${img('logo-1-480.webp')}" width="480" height="59" alt="${brand.logo.alt} home" decoding="async">
      <span class="hdr__dot" aria-hidden="true"></span>
    </a>
    <div class="hdr__end">
      <nav class="hdr__nav hdr__nav--right" aria-label="More">
        ${desktopRight.map((i) => menuLink(i, page, 'hdr__link')).join('')}
        <a class="hdr__link" ${ext(brand.trackOrder.href)}>${escapeHtml(brand.trackOrder.label)}<span class="visually-hidden"> (opens in a new tab)</span></a>
      </nav>
      <button class="hdr__bag tap" type="button" aria-label="Cart, ${count} items">
        <span class="hdr__bag-label">Cart</span><span class="hdr__count" data-bag-count>${count}</span>
      </button>
    </div>
  </div>
</header>
<div class="drawer" id="site-drawer" data-square="dark" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="drawer__head">
    <span class="t-label">Menu</span>
    <button class="drawer__close tap" type="button" aria-label="Close menu"><span aria-hidden="true">✕</span></button>
  </div>
  <nav class="drawer__nav" aria-label="Main">
    <ul role="list">
      ${mainMenu.map((i, n) => `<li style="--i:${n}">${menuLink(i, page, 'drawer__link')}</li>`).join('')}
      <li style="--i:${mainMenu.length}"><a class="drawer__link" ${ext(brand.trackOrder.href)}><span>${escapeHtml(brand.trackOrder.label)}</span><span class="visually-hidden"> (opens in a new tab)</span></a></li>
    </ul>
  </nav>
  <div class="drawer__foot">
    <a class="t-mono link-underline" href="mailto:${brand.contact.email}">${brand.contact.email}</a>
    <ul class="drawer__social" role="list">
      ${brand.social.map((s) => `<li><a class="t-label" ${ext(s.href)}>${s.label}<span class="visually-hidden"> (opens in a new tab)</span></a></li>`).join('')}
    </ul>
  </div>
</div>
</div>`;
}

