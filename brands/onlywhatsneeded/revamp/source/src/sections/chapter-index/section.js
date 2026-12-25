// Platform port: custom component (sticky chapter index; no Mosaic widget). Shopify-style equivalent: snippets/chapter-index.liquid.
// Chapter index (DESIGN-DIRECTION §5 home row 3, §3.4): sticky mono strip "01 What's in · 02 What's not · 03 Tested ·
// 04 Voted · 05 Made". It is the Unfold's dock target (§4.1 ⑥): a zero-height sticky box placed before the hero, so
// its cells sit at a fixed screen position while the hero stage is pinned. Hidden while the Unfold runs and after
// chapter 05; the active cell's underline scrubs across its chapter and aria-current follows.
import { CHAPTERS } from '../../lib/chapter.js';
import { escapeHtml } from '../../lib/data.js';
import { ScrollTrigger, prefersReduced, afterLCP } from '../../lib/motion.js';

// The Unfold's tile colours (hero-unfold PANELS): each cell's number chip keeps the colour of the tile that docked there.
const TILES = ['#fff', 'var(--isolate)', 'var(--paper)', 'var(--plant)', 'var(--yeast)'];

export function render() {
  return `
<nav class="cindex" aria-label="Chapters" data-cindex>
  <div class="cindex__bar">
    <p class="cindex__count t-num" aria-hidden="true"><span data-cindex-now>01</span> / 05</p>
    <ol class="cindex__list" role="list">
      ${CHAPTERS.map((c, i) => `<li><a class="cindex__cell" href="#${c.id}" style="--tile:${TILES[i]}" data-unfold-dock data-ch="${c.id}"><span class="cindex__n t-num">${c.n}</span><span class="cindex__l">${escapeHtml(c.label)}</span><i class="cindex__u" aria-hidden="true"></i></a></li>`).join('')}
    </ol>
  </div>
</nav>`;
}

export function mount(el) {
  const html = document.documentElement;
  const hdr = document.getElementById('header-root');
  // Sit under the header while it is showing, at the very top while it hides (hideOnScroll toggles .is-hidden).
  const sync = () => {
    el.style.setProperty('--cindex-top', hdr && !hdr.classList.contains('is-hidden') ? `${hdr.offsetHeight}px` : '0px');
  };
  if (hdr) new MutationObserver(sync).observe(hdr, { attributes: true, attributeFilter: ['class'] });
  sync();

  const now = el.querySelector('[data-cindex-now]');
  const cells = [...el.querySelectorAll('[data-ch]')];
  afterLCP(() => {
    cells.forEach((cell, i) => {
      const ch = document.getElementById(cell.dataset.ch);
      if (!ch) return;
      ScrollTrigger.create({
        trigger: ch, start: 'top 50%', end: 'bottom 50%',
        onToggle: (s) => {
          if (s.isActive) { cells.forEach((c) => c.removeAttribute('aria-current')); cell.setAttribute('aria-current', 'true'); now.textContent = cell.querySelector('.cindex__n').textContent; }
          else if (cell.getAttribute('aria-current')) { cell.removeAttribute('aria-current'); }
        },
        onUpdate: prefersReduced() ? undefined : (s) => cell.style.setProperty('--p', s.progress.toFixed(3)),
      });
    });
    const last = document.getElementById(CHAPTERS[CHAPTERS.length - 1].id);
    if (last) ScrollTrigger.create({ trigger: last, start: 'bottom top', end: 'max', onToggle: (s) => el.classList.toggle('is-past', s.isActive) });
    const first = document.getElementById(CHAPTERS[0].id);
    if (first) ScrollTrigger.create({ trigger: first, start: 'top 50%', end: 'max', onToggle: (s) => { if (!s.isActive) now.textContent = '01'; } });
    // W3 r1: the Unfold lands in this strip and it stays over the trust strip; from the products on (products, chooser)
    // it steps aside, and returns at chapter 01. Static hero (reduced motion / no IO): hidden from the top until ch-01.
    const hero = document.querySelector('[data-unfold]');
    const live = document.documentElement.classList.contains('unfold-on');
    const from = live ? document.getElementById('products') : hero;
    if (from && first) {
      ScrollTrigger.create({ trigger: from, start: live ? 'top 25%' : 'top bottom', endTrigger: first, end: 'top 50%',
        onToggle: (s) => el.classList.toggle('is-gap', s.isActive) });
    }
  });
  html.classList.add('cindex-on');
}
