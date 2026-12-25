// Shopify port: sections/lane-art-forms.liquid (signboard block + a collection list; each row: title, in-stock count,
// an origin text setting, a featured product image) + a second collection list for the materials row.
// Home #8 (DESIGN-DIRECTION §5, §4.5, §4.3; CRO-SPEC H5): the ART FORMS lane on mitti.
//   Index, in the home page's own order (home.md "Indian Art Forms"): Warli Art, Madhubani Art, Dhokra Art, Pyrography
//   Art, Hand-Carved, Hand-Etched, each with its in-stock count and one piece from that collection. Origins ONLY as the
//   collections state them: Warli "North Sahyadri Range in Maharashtra", Madhubani "Mithila region"; the other four show
//   their count (no history, place or technique is added).
//   Materials row (home "Shop The Best Material Based Crafts"): Made in Wood · Terracotta · Made in Brass · Made in
//   Ceramic, the store's own collection titles, with in-stock counts; all-terracotta ("Choose लोकल") carries the store
//   menu's own label "Terracotta" (navigation.json), as in the header menu (lib/catalog.js materialLabel).
//   Closing line, verbatim (pages__shipping-returns.md): "…our products are handcrafted by traditional craftsmen in
//   rural India, resulting in unique products that may have slight differences from each other."
// Motion (§4.5): the row crossing the middle of the screen widens (wdth 75 → 125) and goes to full ink; on desktop the
//   sticky panel swaps to that row's piece with a 600 ms crossfade and a step forward (it rests a step back, at full
//   colour, until a row is near, and holds the last piece when the rows leave the band); hovering or focusing a row does the same. Phone: each row carries its own thumbnail, which steps forward (1 → 1.15) with the same widening.
//   Reduced motion / no JS: every row at rest width and full ink, every thumbnail shown, the panel on Warli.
import { escapeHtml, linkAttrs, collectionPath, materialLabel, inStockCount, getProduct, imageAt, shortName, img, fmtCount } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';
import { ART_INDEX, MATERIALS } from '../../lib/curation.js';
import { signboard } from '../../lib/components/signboard.js';
import { ScrollTrigger, axisScrub, prefersReduced, mm, PHONE_MQ, WIDE_MQ } from '../../lib/motion.js';

export function render() {
  const rows = ART_INDEX.map((a, i) => {
    const n = inStockCount(a.handle);
    const p = getProduct(a.piece[0]);
    const m = imageAt(p, a.piece[1]);
    const meta = a.origin ? `${escapeHtml(a.origin)} · ${fmtCount(n)} in stock` : `${fmtCount(n)} in stock`;
    return { a, n, p, m, row: `<li class="af__row${i === 0 ? ' is-first' : ''}" data-af="${i}">
        <a class="af__a" ${linkAttrs(collectionPath(a.handle))} data-track="home_art_open" data-track-value="${escapeHtml(a.handle)}">
          <span class="af__words">
            <span class="af__name"><span class="af__word">${escapeHtml(a.name)}</span>${a.suffix ? ` <span class="af__suffix">${escapeHtml(a.suffix)}</span>` : ''}</span>
            <span class="af__meta live-mark">${meta}</span>
          </span>
          <span class="af__thumb"><img src="${img(m.file, 160)}" width="160" height="160" alt="" loading="lazy" decoding="async"></span>
        </a>
      </li>` };
  });
  const panel = rows.map(({ a, p, m, n }, i) => `<figure class="af__piece${i === 0 ? ' is-on' : ''}" data-af-piece="${i}">
        <img src="${img(m.file, 480)}" srcset="${img(m.file, 480)} 480w, ${img(m.file, 960)} 960w" sizes="(min-width: 1024px) 34vw, 0px" width="${m.width}" height="${m.height}" alt="${escapeHtml(shortName(p))}" loading="lazy" decoding="async">
        <figcaption class="af__cap"><span class="af__cap-tag">${escapeHtml(a.name)}${a.suffix ? ` ${escapeHtml(a.suffix)}` : ''} · ${a.origin ? escapeHtml(a.origin) : `${fmtCount(n)} in stock`}</span><span class="af__cap-name">${escapeHtml(shortName(p))}</span></figcaption>
      </figure>`).join('');
  const mats = MATERIALS.map((h) => `<li><a class="chip af__mat" ${linkAttrs(collectionPath(h))} data-track="home_art_open" data-track-value="${escapeHtml(h)}">${escapeHtml(materialLabel(h))} <span class="chip__n">${fmtCount(inStockCount(h))}</span></a></li>`).join('');
  return `<section class="chapter chapter--mitti chapter--wash af" data-section="art-forms" aria-labelledby="af-h">
  <div class="container">
    ${signboard({ word: 'Art forms', tint: 'mitti', id: 'af-h' })}
    <div class="af__body">
      <ul class="af__index" role="list">${rows.map((r) => r.row).join('')}</ul>
      <div class="af__panel" aria-hidden="true"><div class="af__stage">${panel}</div></div>
    </div>
    <div class="af__mats" data-reveal>
      <p class="t-eyebrow">Or by what it is made of</p>
      <ul class="af__matrow" role="list">${mats}</ul>
    </div>
    <figure class="af__close" data-reveal>
      <blockquote><p>“…${escapeHtml(policies.handmade)}”</p></blockquote>
      <figcaption class="t-eyebrow">From our Shipping &amp; Returns page</figcaption>
    </figure>
  </div>
</section>`;
}

export function mount(el) {
  axisScrub(el.querySelector('.board__word'), { axes: { wdth: [75, 125] }, peak: true });
  if (prefersReduced()) return; // CSS shows every row at rest width, full ink, thumbnails shown, the panel on Warli
  const index = el.querySelector('.af__index');
  const rows = [...el.querySelectorAll('.af__row')];
  const pieces = [...el.querySelectorAll('.af__piece')];
  const panel = el.querySelector('.af__panel');
  let scrollOn = 0, held = -1, shown = 0;
  // One writer: which row is "near" (class), and on desktop which piece is on and whether the panel has come forward
  // (it rests a step back until a row is near). Writes only when the answer changes.
  const paint = () => {
    const on = held >= 0 ? held : scrollOn;
    rows.forEach((r, i) => { if (r.classList.contains('is-near') !== (i === on)) r.classList.toggle('is-near', i === on); });
    if (on >= 0 && on !== shown) { pieces[shown]?.classList.remove('is-on'); pieces[on]?.classList.add('is-on'); shown = on; }
    if (panel && panel.classList.contains('is-awake') !== (on >= 0)) panel.classList.toggle('is-awake', on >= 0);
  };
  mm.add({ phone: PHONE_MQ, wide: WIDE_MQ }, () => {
    index.classList.add('is-live'); // from here CSS rests rows at wdth 75 / soft ink and the near row at 125 / ink
    panel?.classList.add('is-live'); // … and rests the desktop piece a step back until a row is near
    scrollOn = -1; paint();
    const sts = rows.map((r, i) => ScrollTrigger.create({ trigger: r, start: 'top 55%', end: 'bottom 45%',
      onToggle: (self) => { if (self.isActive) scrollOn = i; else if (scrollOn === i) scrollOn = -1; paint(); } }));
    // Desktop: hover or keyboard focus on a row activates it too (the same state; never hover-only content).
    const over = (e) => { const r = e.target.closest?.('.af__row'); if (r && matchMedia('(hover: hover) and (pointer: fine)').matches) { held = rows.indexOf(r); paint(); } };
    const out = () => { held = -1; paint(); };
    const focus = (e) => { const r = e.target.closest?.('.af__row'); if (r) { held = rows.indexOf(r); paint(); } };
    index.addEventListener('pointerover', over); index.addEventListener('pointerleave', out);
    index.addEventListener('focusin', focus); index.addEventListener('focusout', out);
    return () => {
      sts.forEach((s) => s.kill());
      index.removeEventListener('pointerover', over); index.removeEventListener('pointerleave', out);
      index.removeEventListener('focusin', focus); index.removeEventListener('focusout', out);
      index.classList.remove('is-live'); panel?.classList.remove('is-live'); rows.forEach((r) => r.classList.remove('is-near')); panel?.classList.remove('is-awake');
    };
  });
}
