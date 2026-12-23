// Port: static (no Shopify theme; platform is open, missing.md M7). Would map to sections/header.liquid.
// Site header, v3 (owner's brief 2026-12-23, "Premium interactive navigation"; interaction pattern studied on
// thatworks.agency, drawn and written here): one floating pill, centred, on every page and at every scroll. Inside it:
// the real »» AiPreneurs wordmark left, three groups in the middle (Services, Our Work, Company), "Book a call" right.
// A group opens *inside* the pill: the pill grows downward into a panel (no detached mega menu) with a tile on the left
// and the group's destinations on the right, each with its one-line description from lib/content.js. Hover or focus
// opens on a desktop pointer, click toggles (touch laptops), Esc closes and returns focus, tabbing out closes, the
// pointer leaving the pill closes after a short grace. Only destinations that exist on this site are listed: the five
// services (#pillar-*), the five case plates (#plate-*) and the film (#reel), the team (#team), process, FAQ, contact,
// and the School's live site. No careers page exists, so none is offered.
// Colours follow the surface under the pill (lib/scheme.js sets data-scheme): glass white over paper, glass black over
// night; the logo is kit green on paper and white on night.
// Phone (< 1024 px): wordmark + Menu; the menu is a full-screen sheet with the same three groups as tap-to-open
// <details>, the CTA and the city. Esc and Close shut it; focus moves in and back.
// Anchor ids every page builder must use: #services #process #work #team #faq #reel.
import { wordmarkSvg, markSvg } from '../../lib/logo.js';
import { brand, cta, bookAttrs } from '../../lib/brand.js';
import { pillars, pillarsIntro, cases, casesIntro, reel, founder, process as proc, faqIntro } from '../../lib/content.js';
import { route, homeAnchor, PAGE, media, escapeHtml as e } from '../../lib/data.js';

const chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const down = '<svg class="nav__down" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5l3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** The three groups: label, the tile (a destination in its own right) and the list. All text from lib/content.js. */
export function groups() {
  return [
    {
      id: 'services', label: 'Services',
      tile: { href: homeAnchor('services'), kicker: 'Services', title: pillarsIntro.title, line: pillarsIntro.sub, art: 'mark' },
      items: pillars.map((p) => ({ href: homeAnchor(`pillar-${p.id}`), title: p.word, line: p.line })),
    },
    {
      id: 'work', label: 'Our Work',
      tile: { href: homeAnchor('work'), kicker: 'Our Work', title: casesIntro.title, line: 'Live work, built and running for brands today.', art: 'plates' },
      items: [
        ...cases.map((c, i) => ({ href: homeAnchor(`plate-${i}`), title: c.title, line: c.eyebrow })),
        { href: homeAnchor('reel'), title: reel.label, line: 'Spec work: a short film made with AI.' },
      ],
    },
    {
      id: 'company', label: 'Company',
      tile: { href: homeAnchor('team'), kicker: founder.eyebrow, title: founder.name, line: founder.role, art: 'founder' },
      items: [
        { href: homeAnchor('team'), title: 'Meet the team', line: 'Who you work with, and where they come from.' },
        { href: homeAnchor('process'), title: 'How it works', line: proc.title },
        { href: homeAnchor('faq'), title: 'FAQ', line: faqIntro.title },
        { href: route('/contact/'), title: 'Contact', line: `${brand.contact.city} · WhatsApp, phone or email.`, current: PAGE === 'contact' },
        { href: 'https://www.theaipreneurs.school/', title: 'The AiPreneurs School', line: 'Our sister school teaches teams AI.', external: true },
      ],
    },
  ];
}

function tileArt(kind) {
  if (kind === 'mark') return `<span class="nav__art nav__art--mark" aria-hidden="true">${markSvg({ cls: 'nav__artMark' })}</span>`;
  if (kind === 'founder') return `<span class="nav__art nav__art--founder" aria-hidden="true"><img src="${media(founder.imgSmall)}" width="420" height="392" alt="" loading="lazy" decoding="async"></span>`;
  return `<span class="nav__art nav__art--plates" aria-hidden="true"><i></i><i></i><i></i></span>`;
}

function group(g) {
  const items = g.items.map((it) => `<li><a class="nav__row" href="${it.href}"${it.external ? ' target="_blank" rel="noopener"' : ''}${it.current ? ' aria-current="page"' : ''}>
        <b>${e(it.title)}${it.external ? ' <span aria-hidden="true">↗</span>' : ''}</b><span>${e(it.line)}</span></a></li>`).join('');
  return `
      <section class="nav__group" data-group="${g.id}" aria-label="${e(g.label)}">
        <a class="nav__tile nav__tile--${g.tile.art}" href="${g.tile.href}">
          ${tileArt(g.tile.art)}
          <span class="nav__tileText"><small>${e(g.tile.kicker)}</small><b>${e(g.tile.title)}</b><span>${e(g.tile.line)}</span></span>
        </a>
        <ul class="nav__list" role="list">${items}</ul>
      </section>`;
}

function sheetGroup(g, i) {
  return `
      <details class="site-menu__group"${i === 0 ? ' open' : ''}>
        <summary class="site-menu__sum">${e(g.label)}${down}</summary>
        <ul role="list" class="site-menu__list">
          <li><a class="site-menu__link" href="${g.tile.href}">${e(g.id === 'company' ? 'Meet the team' : g.id === 'work' ? 'All work' : 'All services')}</a></li>
          ${g.items.filter((it) => !(g.id === 'company' && it.href === g.tile.href)).map((it) => `<li><a class="site-menu__link" href="${it.href}"${it.external ? ' target="_blank" rel="noopener"' : ''}>${e(it.title)}</a></li>`).join('')}
        </ul>
      </details>`;
}

export function render() {
  const gs = groups();
  return `
<header class="site-header" data-scheme="paper">
  <div class="nav" id="nav">
    <div class="nav__bar">
      <a class="nav__logo" href="${route('/')}"${PAGE === 'home' ? ' aria-current="page"' : ''}>${wordmarkSvg({ cls: 'nav__mark', title: brand.logo.alt })}</a>
      <nav class="nav__menu" aria-label="Main">
        <ul role="list">${gs.map((g) => `
          <li><button class="nav__item" type="button" aria-expanded="false" aria-controls="nav-panel" data-group="${g.id}">${e(g.label)}${down}</button></li>`).join('')}
        </ul>
      </nav>
      <a class="nav__cta" ${bookAttrs('header')}>${e(cta.labelNav)}${chev}</a>
      <button class="nav__burger" type="button" aria-expanded="false" aria-controls="site-menu"><span>Menu</span></button>
    </div>
    <div class="nav__panel" id="nav-panel" hidden>
      <div class="nav__panelIn">${gs.map(group).join('')}
      </div>
    </div>
  </div>
  <div class="site-menu" id="site-menu" hidden>
    <nav aria-label="Menu" class="site-menu__nav">${gs.map(sheetGroup).join('')}
    </nav>
    <div class="site-menu__foot">
      <a class="btn btn--ember" ${bookAttrs('menu')}>${e(cta.labelHero)}${chev}</a>
      <p class="t-label">${e(brand.contact.city)}</p>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const nav = el.querySelector('.nav');
  const panel = el.querySelector('.nav__panel');
  const groupsEl = [...el.querySelectorAll('.nav__group')];
  const items = [...el.querySelectorAll('.nav__item')];
  const html = document.documentElement;
  const desktop = matchMedia('(min-width: 1024px)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Desktop: the pill opens into a panel ---- */
  let open = null, closeT = 0, openT = 0, endT = 0;
  const groupOf = (id) => groupsEl.find((g) => g.dataset.group === id);
  const setHeight = (h) => { panel.style.height = `${h}px`; };
  const show = (id) => {
    clearTimeout(closeT); clearTimeout(endT);
    const g = groupOf(id); if (!g) return;
    const was = open; open = id;
    nav.dataset.open = id;
    items.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.group === id)));
    groupsEl.forEach((x) => { const on = x === g; x.classList.toggle('is-on', on); x.inert = !on; });
    if (panel.hidden) { panel.hidden = false; setHeight(0); void panel.offsetHeight; } // start from closed, then grow
    setHeight(g.offsetHeight);
    if (!was) nav.classList.add('is-open');
  };
  const hide = ({ restore = false } = {}) => {
    clearTimeout(openT); clearTimeout(closeT);
    if (!open) return;
    const btn = items.find((b) => b.dataset.group === open);
    open = null; delete nav.dataset.open; nav.classList.remove('is-open');
    items.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    setHeight(0);
    const done = () => { if (!open) { panel.hidden = true; groupsEl.forEach((x) => { x.classList.remove('is-on'); x.inert = true; }); } };
    clearTimeout(endT); endT = setTimeout(done, reduced.matches ? 0 : 480);
    if (restore) btn?.focus({ preventScroll: true });
  };
  groupsEl.forEach((x) => { x.inert = true; });

  items.forEach((b) => {
    b.addEventListener('click', () => (open === b.dataset.group ? hide() : show(b.dataset.group)));
    b.addEventListener('pointerenter', (ev) => { if (ev.pointerType !== 'mouse' || !finePointer.matches) return; clearTimeout(closeT); openT = setTimeout(() => show(b.dataset.group), open ? 0 : 70); });
    b.addEventListener('pointerleave', () => clearTimeout(openT));
    b.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown' && open === b.dataset.group) { ev.preventDefault(); groupOf(open)?.querySelector('a')?.focus(); }
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { const i = items.indexOf(b), n = items[(i + (ev.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length]; n.focus(); if (open) show(n.dataset.group); }
    });
  });
  nav.addEventListener('pointerleave', (ev) => { if (ev.pointerType !== 'mouse') return; clearTimeout(openT); closeT = setTimeout(() => hide(), 160); });
  nav.addEventListener('pointerenter', () => clearTimeout(closeT));
  nav.addEventListener('focusout', (ev) => { if (open && !nav.contains(ev.relatedTarget)) hide(); });
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && open) hide({ restore: true }); });
  document.addEventListener('pointerdown', (ev) => { if (open && !nav.contains(ev.target)) hide(); });
  panel.addEventListener('click', (ev) => { if (ev.target.closest('a')) hide(); });
  // a real scroll away closes it; measured from where it opened, so a smooth scroll still settling cannot shut it
  let openY = 0;
  nav.addEventListener('pointerenter', () => { openY = scrollY; });
  items.forEach((b) => b.addEventListener('focus', () => { openY = scrollY; }));
  addEventListener('scroll', () => { if (open && Math.abs(scrollY - openY) > 90) hide(); }, { passive: true });
  addEventListener('resize', () => { if (open) setHeight(groupOf(open).offsetHeight); }, { passive: true });
  desktop.addEventListener('change', (m) => { if (!m.matches && open) hide(); });

  /* ---- Phone: the sheet ---- */
  const btn = el.querySelector('.nav__burger');
  const sheet = el.querySelector('.site-menu');
  const label = btn.querySelector('span');
  const app = document.getElementById('app');
  const footer = document.getElementById('footer-root');
  const setOpen = (on, { restore = true } = {}) => {
    btn.setAttribute('aria-expanded', String(on));
    label.textContent = on ? 'Close' : 'Menu';
    html.classList.toggle('menu-open', on);
    [app, footer].forEach((n) => n && (n.inert = on));
    if (on) {
      sheet.hidden = false;
      requestAnimationFrame(() => sheet.classList.add('is-open'));
      sheet.querySelector('summary, a')?.focus({ preventScroll: true });
    } else {
      sheet.classList.remove('is-open');
      const done = () => { if (!sheet.classList.contains('is-open')) sheet.hidden = true; };
      sheet.addEventListener('transitionend', done, { once: true });
      setTimeout(done, 500);
      if (restore) btn.focus({ preventScroll: true });
    }
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', (ev) => { if (ev.target.closest('a')) setOpen(false, { restore: false }); });
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && html.classList.contains('menu-open')) setOpen(false); });
  desktop.addEventListener('change', (m) => m.matches && html.classList.contains('menu-open') && setOpen(false, { restore: false }));

  const onScroll = () => el.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
