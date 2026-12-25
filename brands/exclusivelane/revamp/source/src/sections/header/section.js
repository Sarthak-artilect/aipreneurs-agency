// Shopify port: sections/header.liquid (+ snippets/announcement-bar.liquid, snippets/mega-menu.liquid, snippets/menu-drawer.liquid).
// Header (CRO-SPEC S1, S2, S4, S5, S10; DESIGN-DIRECTION §5 Shell). On every page, prerendered.
//   Announcement: one static line ("Free shipping on prepaid orders · COD shipping ₹49", one line at 360 px); the › steps to
//     "Return or replacement if damaged, wrong or different", then "WhatsApp +91 9599198374". No auto-rotation.
//   Bar: the real logo at its native 80 × 60 with the dashed lane line drawn beside it; 7 menu items (Dining · Lighting
//     · Decor · Garden · Gifting · Karigars · Art forms) with a mega menu of in-stock counts (desktop) and a drawer
//     (phone); search (overlay over every crawled product, in-stock first), WhatsApp (prefilled), account (toast) and
//     the bag with a live count that opens the drawer. Phone: ☰ · logo · search · WhatsApp · bag.
//   Hides on scroll down, returns on scroll up (240 ms). No WhatsApp bubble anywhere: WhatsApp lives here, in the bars
//   and on the product page's help line.
import { escapeHtml, linkAttrs, route, img, fmtCount, menu } from '../../lib/data.js';
import { brand, waLink } from '../../lib/brand.js';
import { icon } from '../../lib/components/icons.js';
import { hideOnScroll, prefersReduced } from '../../lib/motion-base.js';

const WA_MSG = 'Hi ExclusiveLane, I have a question';

const countTag = (n) => (n ? ` <span class="nav-n">${fmtCount(n)}</span>` : '');
const navLink = (l, cls = '') => `<a class="${cls}" ${linkAttrs(l.live)}>${escapeHtml(l.label)}${countTag(l.count)}</a>`;

function megaPanel(m, i) {
  return `<div class="mega" id="mega-${i}" data-mega-panel hidden>
  <div class="mega__in container">
    <div class="mega__groups">${m.groups.map((g) => `
      <div class="mega__group">
        <p class="t-eyebrow">${escapeHtml(g.label)}</p>
        <ul role="list">${g.links.map((l) => `<li>${navLink(l, 'mega__link')}</li>`).join('')}</ul>
      </div>`).join('')}
    </div>
    <a class="mega__all" ${linkAttrs(m.live)}>Shop all ${escapeHtml(m.label)}${m.count ? ` · ${fmtCount(m.count)} in stock` : ''}</a>
  </div>
</div>`;
}

function drawerItem(m, i) {
  return `<details class="drw__item">
  <summary class="drw__top">${escapeHtml(m.label)}${m.count ? `<span class="nav-n">${fmtCount(m.count)}</span>` : ''}</summary>
  <div class="drw__body">
    ${m.groups.map((g) => `<p class="t-eyebrow drw__group">${escapeHtml(g.label)}</p><ul role="list">${g.links.map((l) => `<li>${navLink(l, 'drw__link')}</li>`).join('')}</ul>`).join('')}
    <a class="drw__all" ${linkAttrs(m.live)}>Shop all ${escapeHtml(m.label)}</a>
  </div>
</details>`;
}

export function render() {
  const items = menu();
  const home = route('/') ?? './';
  const ann = brand.announcement.map((a, i) => (a.wa
    ? `<a class="ann__msg" data-ann-i="${i}" href="${escapeHtml(waLink(WA_MSG))}" target="_blank" rel="noopener" data-track="announcement_whatsapp"${i ? ' hidden' : ''}>${escapeHtml(a.text)}</a>`
    : `<span class="ann__msg" data-ann-i="${i}"${i ? ' hidden' : ''}>${escapeHtml(a.text)}</span>`)).join('');
  return `<header class="hdr" data-section="header">
  <div class="ann">
    <div class="ann__in container">
      <p class="ann__text" aria-live="polite">${ann}</p>
      <button class="ann__next" type="button" data-ann-next aria-label="Next store message">${icon.chevron()}</button>
    </div>
  </div>
  <div class="hdr__bar">
    <div class="hdr__in container">
      <button class="icon-btn hdr__menu" type="button" data-menu-open aria-expanded="false" aria-controls="hdr-drawer">${icon.menu()}<span class="visually-hidden">Menu</span></button>
      <a class="hdr__logo" href="${home}" aria-label="ExclusiveLane, home">
        <img src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" fetchpriority="high" decoding="async">
        <span class="hdr__lane" aria-hidden="true"></span>
      </a>
      <nav class="hdr__nav" aria-label="Main">
        <ul class="hdr__list" role="list">${items.map((m, i) => `
          <li class="hdr__li" data-mega-item>
            <button class="hdr__top" type="button" aria-expanded="false" aria-controls="mega-${i}" data-mega-btn>${escapeHtml(m.label)}</button>
            ${megaPanel(m, i)}
          </li>`).join('')}
        </ul>
      </nav>
      <div class="hdr__tools">
        <button class="icon-btn" type="button" data-search-open data-track="header_search_open">${icon.search()}<span class="visually-hidden">Search</span></button>
        <a class="icon-btn" href="${escapeHtml(waLink(WA_MSG))}" target="_blank" rel="noopener" data-track="header_whatsapp">${icon.whatsapp()}<span class="visually-hidden">WhatsApp +91 9599198374 (opens WhatsApp)</span></a>
        <button class="icon-btn hdr__acct" type="button" data-account>${icon.account()}<span class="visually-hidden">Account</span></button>
        <button class="icon-btn" type="button" data-bag-open data-bag-label aria-label="Open bag">${icon.bag()}<span class="hdr__count" data-bag-count hidden></span></button>
      </div>
    </div>
  </div>
  <div class="drw" id="hdr-drawer" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <div class="drw__scrim" data-menu-close></div>
    <div class="drw__panel">
      <div class="drw__head">
        <img src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="" loading="lazy" decoding="async">
        <button class="icon-btn" type="button" data-menu-close>${icon.close()}<span class="visually-hidden">Close menu</span></button>
      </div>
      <nav class="drw__nav" aria-label="Main">${items.map(drawerItem).join('')}</nav>
      <div class="drw__foot">
        <a class="btn btn--ghost btn--block" href="${escapeHtml(waLink(WA_MSG))}" target="_blank" rel="noopener" data-track="menu_whatsapp">${icon.whatsapp()} WhatsApp +91 9599198374</a>
        <button class="btn btn--quiet" type="button" data-account>${icon.account()} Account</button>
        <p class="t-small t-soft">${escapeHtml(brand.contact.email)} · ${escapeHtml(brand.contact.hours)}</p>
      </div>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const root = document.documentElement;
  hideOnScroll(el, { offset: 160 });

  // Announcement: › steps to the next message (no timer: calm until touched).
  const msgs = [...el.querySelectorAll('[data-ann-i]')];
  let at = 0;
  el.querySelector('[data-ann-next]')?.addEventListener('click', () => {
    msgs[at].hidden = true; at = (at + 1) % msgs.length; msgs[at].hidden = false;
  });

  // Desktop mega menu: click or hover (pointer: fine) opens one panel; Esc, outside click or focus leaving closes.
  const lis = [...el.querySelectorAll('[data-mega-item]')];
  let openLi = null, timer = 0;
  const setOpen = (li) => {
    if (openLi === li) return;
    if (openLi) { openLi.querySelector('[data-mega-btn]').setAttribute('aria-expanded', 'false'); openLi.querySelector('[data-mega-panel]').hidden = true; openLi.classList.remove('is-open'); }
    openLi = li;
    if (li) { li.querySelector('[data-mega-btn]').setAttribute('aria-expanded', 'true'); li.querySelector('[data-mega-panel]').hidden = false; li.classList.add('is-open'); }
    root.classList.toggle('menu-open', !!li);
  };
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  lis.forEach((li) => {
    li.querySelector('[data-mega-btn]').addEventListener('click', () => setOpen(openLi === li ? null : li));
    li.addEventListener('pointerenter', () => { if (!fine.matches) return; clearTimeout(timer); timer = setTimeout(() => setOpen(li), openLi ? 0 : 90); });
    li.addEventListener('pointerleave', () => { if (!fine.matches) return; clearTimeout(timer); timer = setTimeout(() => setOpen(null), 160); });
    li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) setTimeout(() => { if (!li.contains(document.activeElement) && openLi === li) setOpen(null); }, 0); });
  });
  document.addEventListener('click', (e) => { if (openLi && !openLi.contains(e.target)) setOpen(null); });

  // Phone drawer: slides in from the left (300 ms; instant under reduced motion); focus trapped; Esc closes.
  const drw = el.querySelector('#hdr-drawer');
  const opener = el.querySelector('[data-menu-open]');
  const openDrawer = () => {
    drw.hidden = false; opener.setAttribute('aria-expanded', 'true');
    root.classList.add('dialog-open', 'menu-open'); dispatchEvent(new CustomEvent('dialog:change'));
    requestAnimationFrame(() => { drw.classList.add('is-open'); drw.querySelector('[data-menu-close].icon-btn')?.focus(); });
  };
  const closeDrawer = () => {
    if (drw.hidden) return;
    drw.classList.remove('is-open'); opener.setAttribute('aria-expanded', 'false');
    root.classList.remove('dialog-open', 'menu-open'); dispatchEvent(new CustomEvent('dialog:change'));
    setTimeout(() => { drw.hidden = true; }, prefersReduced() ? 0 : 300);
    opener.focus();
  };
  opener?.addEventListener('click', openDrawer);
  drw.querySelectorAll('[data-menu-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  drw.addEventListener('click', (e) => { if (e.target.closest('a[href]:not([href="#"]), [data-account]')) closeDrawer(); });
  drw.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return closeDrawer();
    if (e.key !== 'Tab') return;
    const f = [...drw.querySelectorAll('a[href], button:not([disabled]), summary')].filter((x) => x.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openLi) { const b = openLi.querySelector('[data-mega-btn]'); setOpen(null); b.focus(); } });
}
