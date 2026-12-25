// Shopify port: sections/header.liquid (+ sections/announcement-bar.liquid, snippets/predictive-search.liquid,
// snippets/bottom-tab-bar.liquid). Menu = linklist "main-menu" with the six tabs below; logo = settings.logo.
// DESIGN-DIRECTION §5 Sitewide: logo; tabs Lips · Eyes · Face · Face Wash · Combos · Bestsellers ("Recode" prefix
// dropped, corporate links moved to the footer, H-5); search; bag with a live count. Static offer line with reserved
// height, no marquee (H-3, H-6). Phone: logo + search + bag on top, the six tabs as an app-style bottom bar.
// Motion (§4.8): hides on scroll down, returns on scroll up (hideOnScroll); the offer line tucks away once scrolled.
// The bottom bar follows the header and steps aside while the sticky buy bar shows (html.sbar-on).
import { brand } from '../../lib/brand.js';
import { linkAttrs, route, ROOT, escapeHtml } from '../../lib/data.js';
import { bagCount, toast } from '../../lib/ui.js';
import { hideOnScroll } from '../../lib/motion-lite.js';
import { SWIPE_LINE_D, SWIPE_LINE_VIEWBOX } from '../../lib/swipe.js';

/** The six tabs (navigation.json URLs). `tint` colours the tab's little swipe on the phone bar. */
export const TABS = [
  { label: 'Lips', href: '/collections/best-lipsticks', tint: 'var(--m05-red-flag)', pages: ['collection', 'product'] },
  { label: 'Eyes', href: '/collections/eye-makeup-products', tint: 'var(--ink)' },
  { label: 'Face', href: '/collections/face-products', tint: 'var(--sun)' },
  { label: 'Face Wash', href: '/collections/recode-face-wash-scrub', tint: 'var(--m04-pink-era)' },
  { label: 'Combos', href: '/collections/recode-combos', tint: 'var(--m02-cherry-chaos)' },
  { label: 'Bestsellers', href: '/collections/new-best-seller', tint: 'var(--pink)' },
];

const icon = {
  search: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',
  bag: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8" stroke-linecap="round"/></svg>',
};

const tabLink = (t, page, cls) => {
  const current = t.pages?.includes(page);
  return `<a class="${cls}" ${linkAttrs(t.href)}${current ? ' aria-current="page"' : ''} style="--tint:${t.tint}" data-track="nav_tab" data-track-value="${escapeHtml(t.label)}">` +
    (cls === 'tabbar__a' ? `<svg class="tabbar__swipe" viewBox="${SWIPE_LINE_VIEWBOX}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${SWIPE_LINE_D}" fill="none" vector-effect="non-scaling-stroke"/></svg>` : '') +
    `<span>${escapeHtml(t.label)}</span></a>`;
};

export function render({ page } = {}) {
  const home = route('/') ?? ROOT;
  const n = typeof window !== 'undefined' ? bagCount() : 0;
  return `
<div class="shell">
  <header class="hdr" data-hdr>
    <p class="hdr__offer"><span class="hdr__offer-in"><span>${escapeHtml(brand.announcement)}</span><span class="hdr__cod"> · ${escapeHtml(brand.cod)}</span></span></p>
    <div class="hdr__row">
      <a class="hdr__logo" href="${home}" aria-label="${escapeHtml(brand.name)} home"${page === 'home' ? ' aria-current="page"' : ''}>
        <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" decoding="async">
      </a>
      <nav class="hdr__nav" aria-label="Shop">
        <ul role="list">${TABS.map((t) => `<li>${tabLink(t, page, 'hdr__tab')}</li>`).join('')}</ul>
      </nav>
      <div class="hdr__tools">
        <button class="icon-btn" type="button" data-search-open aria-haspopup="dialog" data-track="header_search_open">${icon.search}<span class="visually-hidden">Search products</span></button>
        <button class="icon-btn hdr__account" type="button" data-account>${icon.user}<span class="visually-hidden">Sign in</span></button>
        <button class="icon-btn hdr__bag" type="button" data-bag-open data-track="header_bag_open">${icon.bag}<span class="visually-hidden">Bag, </span><span class="hdr__count" data-bag-count${n ? '' : ' hidden'}>${n}</span><span class="visually-hidden"> items</span></button>
      </div>
    </div>
  </header>
  <nav class="tabbar" aria-label="Shop by category">
    <ul role="list">${TABS.map((t) => `<li>${tabLink(t, page, 'tabbar__a')}</li>`).join('')}</ul>
  </nav>
</div>`;
}

export function mount(el) {
  const hdr = el.querySelector('[data-hdr]');
  hideOnScroll(hdr, { offset: 160 });

  const count = el.querySelector('[data-bag-count]');
  addEventListener('bag:change', (e) => {
    const n = e.detail?.count ?? bagCount();
    if (count.textContent !== String(n)) count.textContent = n;
    count.hidden = !n;
    if (n) { count.classList.remove('is-bump'); void count.offsetWidth; count.classList.add('is-bump'); }
  });

  el.querySelector('[data-account]').addEventListener('click', () => toast('Sign in is not part of this preview'));

  // Search works over the crawled catalogue (CRO S4). Lazy chunk, loaded on first open.
  const openBtn = el.querySelector('[data-search-open]');
  const openSearch = () => import('./search.js').then((m) => m.openSearch(openBtn));
  openBtn.addEventListener('click', openSearch);
  openBtn.addEventListener('pointerenter', () => import('./search.js'), { once: true });
  addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.target.closest('input, textarea, [contenteditable]')) { e.preventDefault(); openSearch(); }
  });
}
