// Shopify port: sections/product-parts.liquid (the four layer images and their offsets from snippets/parts-stack.liquid;
// tile blocks: name, material, part = upper | insole | midsole | outsole | none, ring box x0 y0 x1 y1 on the exploded
// photo).
// Product 5 · "MADE TO LAST, PART BY PART." · TAP A PART (DESIGN-DIRECTION §4.7, quiet; CRO P14 materials). The
// brand's sentence and its seven tiles, verbatim, beside the exploded view cut from the brand's own photo (state E, as
// photographed; lib/parts.js). Tap or click a tile (desktop: hover previews it): Outsole, Midsole, Insole and Upper
// lift clearly out of the stack along their free side (upper −32, insole −24, midsole +24, outsole +32 px on desktop;
// 0.7× on phones; 300 ms, power3.out) and a cream tag capsule beside the lifted layer names it; Lacing, Lining and
// Heel counter (Ease: Strap, Opening, Heel) have no layer of their own, so the upper lifts and a slate ring (on a 5 px
// cream casing, so it reads on the navy upper) draws around the region, with the tag above it. Every part keeps its
// full colour (no dimming: true product colours). The tile shows aria-pressed; its text is always visible; a caption
// under the figure names the selection (status, for screen readers). Nothing is selected at load and nothing plays by
// itself. Phones: the same, tap-driven, the 2-column tile grid under a figure kept ≤ 300 px tall; press feedback
// scale(.97); the bench has 28 px of room above the stack so the upper's lift clears its edge.
// The lift is a GSAP `y` on the layer (never a CSS translate: GSAP writes translate: none on what it moves). The tag
// is placed once per tap from the layer's lifted box (one read, one write); nothing runs at rest.
// Colours: each colour's own parts where its photo keys cleanly (Ink Blue and Castle Grey, the series' base photos, and
// Kohl Black, scripts/parts.mjs --colours). Ice Blue and Lime White show Ink Blue's parts and say so on the bench
// itself, "Shown in Ink Blue" in a cream capsule at its top left, visible before any tap (fix round 2; a tag placed by a
// tap keeps clear of it): their white midsoles are as bright as their photo's ground, so no clean cut exists
// (scripts/parts.mjs "Result"), and their uncut exploded photos carry the brand's baked-in health lines.
// Reduced motion: the selection swaps at once; the ring and the tag appear at once.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { info } from '../../lib/catalogue.js';
import { content } from '../../lib/product-content.js';
import { stackHtml, partsOf, revealLayers, GEOM } from '../../lib/parts.js';
import { gsap, prefersReduced } from '../../lib/motion.js';

/** The stack each colour shows: its own cut where one exists, else its series' base photo (with a caption). */
const OWN = { 'silwer-ease-kohl-black': 'kohl-black' };
const BASE = { active: { key: 'active', handle: 'silwer-active-ink-blue' }, ease: { key: 'ease', handle: 'silwer-ease-castle-grey' } };
const LIFT = { upper: -32, insole: -24, midsole: 24, outsole: 32 }; // desktop px; phones 0.7×
const RING_LIFT = -20;

export function render({ handle }) {
  const x = info(handle);
  const c = content(handle);
  const series = x.series.key;
  const own = OWN[handle];
  const stackKey = own || BASE[series].key;
  const shown = own ? x : info(BASE[series].handle);
  const g = GEOM[stackKey];
  const f = g.frames.E;
  const [sx, sy] = g.ringShift || [0, 0]; // this photo against its series' base photo (the ring boxes are in base px)
  const alt = series === 'active'
    ? `Silwer Active ${shown.colour} taken apart: upper, insole, midsole and outsole`
    : `Silwer Ease ${shown.colour} taken apart: upper, insole, midsole, and the outsole as the brand draws it, an outline with its two grip pads`;
  const rings = c.parts.tiles.filter((t) => t.ring).map((t) => {
    const [x0, y0, x1, y1] = t.ring, pad = 14;
    const e = `cx="${(x0 + x1) / 2 + sx}" cy="${(y0 + y1) / 2 + sy}" rx="${(x1 - x0) / 2 + pad}" ry="${(y1 - y0) / 2 + pad}" pathLength="1"`;
    return `<g class="tap__ring" data-ring="${escapeHtml(t.name)}"><ellipse class="tap__ringcase" ${e}/><ellipse class="tap__ringln" ${e}/></g>`;
  }).join('');
  return `<section class="tap section" id="parts" data-series="${series}" aria-labelledby="tap-h" data-tap>
  <div class="container tap__grid">
    <header class="tap__head">
      <p class="t-eyebrow">${escapeHtml(c.parts.eyebrow)}</p>
      <h2 class="t-h2 tap__h" id="tap-h">${escapeHtml(c.parts.h)}</h2>
      <p class="tap__line">${escapeHtml(c.parts.line)}</p>
    </header>
    <figure class="tap__fig">
      <div class="tap__bench" data-tap-bench>
        <div class="tap__stack" data-tap-stack style="aspect-ratio:${f.w} / ${f.h}">
          ${stackHtml({ product: stackKey, frame: 'E', state: 'E', live: true, sizes: '(min-width: 1024px) 360px, 210px', alt })}
          <div class="tap__marks" data-tap-marks aria-hidden="true"><svg viewBox="${f.x} ${f.y} ${f.w} ${f.h}" preserveAspectRatio="none" focusable="false">${rings}</svg></div>
        </div>
        <span class="tap__tag" aria-hidden="true" data-tap-tag></span>
        ${shown.handle !== x.handle ? `<span class="tap__shown" data-tap-shown>Shown in ${escapeHtml(shown.colour)}</span>` : ''}
      </div>
      <figcaption class="tap__cap"><span class="tap__now" role="status" aria-live="polite" data-tap-now>Tap a tile to look closer</span></figcaption>
    </figure>
    <div class="tap__side">
      <ul class="tap__tiles" role="list" data-reveal-group="60">
        ${c.parts.tiles.map((t) => `<li data-reveal><button class="tap__tile" type="button" aria-pressed="false" data-tile="${escapeHtml(t.name)}"${t.part ? ` data-part="${t.part}"` : ''}${t.ring ? ' data-ringed' : ''} data-track="product_part" data-track-value="${escapeHtml(t.name.toLowerCase().replace(/\s+/g, '-'))}"><span class="tap__name">${escapeHtml(t.name)}</span><span class="tap__mat">${escapeHtml(t.text)}</span></button></li>`).join('\n        ')}
      </ul>
      <p class="tap__confirm">${needsInput('Lining (bamboo or lycra) and insole material')}</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const stack = el.querySelector('.stack');
  revealLayers(stack);
  const { layers } = partsOf(stack);
  const byPart = Object.fromEntries(['upper', 'insole', 'midsole', 'outsole'].map((k, i) => [k, layers[i]]));
  const bench = el.querySelector('[data-tap-bench]');
  const marks = el.querySelector('[data-tap-marks]');
  const tag = el.querySelector('[data-tap-tag]');
  const shownTag = el.querySelector('[data-tap-shown]'); // "Shown in Ink Blue" (Ice Blue, Lime White): a tag never covers it
  const rings = [...el.querySelectorAll('[data-ring]')];
  const tiles = [...el.querySelectorAll('[data-tile]')];
  const now = el.querySelector('[data-tap-now]');
  const idle = now.textContent;
  const reduced = prefersReduced();
  const dur = reduced ? 0 : 0.3;
  const phone = matchMedia('(max-width: 1023px)');
  const KEYS = ['upper', 'insole', 'midsole', 'outsole'];
  const geo = GEOM[stack.dataset.stack];
  const frameW = geo.frames.E.w, gaps = geo.gaps || [];
  let selected = null, shownTile = undefined;

  // The tag: beside the lifted layer: insole and midsole beside their raised heel end when the bench has room, else
  // in the empty corner of the box (upper and insole rise to the right, so their top-left is free; midsole and
  // outsole, their bottom-right); a ringed region gets it above the ring, or beside it when the bench top is near. Placed from
  // the layer's box after the lift (one read, one write per tap), clamped inside the bench.
  const placeTag = (tile, part, lift) => {
    if (!tile) { gsap.to(tag, { opacity: 0, duration: dur * 0.6, overwrite: true }); return; }
    tag.textContent = tile.dataset.tile;
    const b = bench.getBoundingClientRect();
    const ring = tile.hasAttribute('data-ringed') && rings.find((r) => r.dataset.ring === tile.dataset.tile);
    const target = ring || byPart[part];
    const r = (ring ? ring.querySelector('ellipse') : target).getBoundingClientRect();
    const dy = lift - (ring ? gsap.getProperty(marks, 'y') : gsap.getProperty(target, 'y'));
    const w = tag.offsetWidth, h = tag.offsetHeight;
    let x, y;
    if (ring) {
      x = r.left + r.width / 2 - w / 2; y = r.top + dy - h - 12; // above the ring and its 7.5 px casing; no room there: beside it
      if (y - b.top < 6) { y = r.top + dy + r.height / 2 - h / 2; x = r.left - w - 8 - b.left >= 8 ? r.left - w - 8 : r.right + 8; }
    }
    else if ((part === 'insole' || part === 'midsole') && r.right + 8 + w <= b.right - 8) { x = r.right + 8; y = r.top + dy + 2; } // the middle layers: beside their raised heel end
    else if (part === 'midsole') {
      // phones: above the midsole's toe end, in the gap its lift opens under the insole's toe (the toe's top edge sits
      // at 52 % of the midsole's box in both series' cuts, src/lib/parts-edges.json); centred in that gap, from the tip
      const ins = byPart.insole.getBoundingClientRect(), insDy = -gsap.getProperty(byPart.insole, 'y');
      const toeTop = r.top + dy + r.height * 0.52, insBottom = ins.bottom + insDy;
      x = r.left - w * 0.3; y = (insBottom + toeTop) / 2 - h / 2; // a third of it out past the tip, clear of the rim
    }
    else if (part === 'upper' || part === 'insole') { x = r.left + 6; y = r.top + dy + 2; }
    else { x = r.right - w - 6; y = r.bottom + dy - h - 2; }
    x = Math.max(8, Math.min(b.width - w - 8, x - b.left));
    y = Math.max(6, Math.min(b.height - h - 6, y - b.top));
    if (shownTag) { // keep clear of "Shown in Ink Blue": a layer's tag moves beside the layer's toe end (left of
      // the stack) where there is room, else it steps below the capsule
      const s = shownTag.getBoundingClientRect(), sx1 = s.right - b.left + 6, sy1 = s.bottom - b.top + 6;
      if (x < sx1 && y < sy1) {
        const left = r.left - w - 8 - b.left;
        if (!ring && left >= 8) { x = left; y = Math.max(sy1, Math.min(b.height - h - 6, r.top + dy + r.height * 0.55 - h / 2 - b.top)); }
        else y = sy1;
      }
    }
    gsap.set(tag, { left: Math.round(x), top: Math.round(y) });
    gsap.fromTo(tag, { opacity: 0, y: reduced ? 0 : (lift > 0 ? -6 : 6) }, { opacity: 1, y: 0, duration: reduced ? 0 : 0.24, delay: reduced ? 0 : 0.08, ease: 'power3.out', overwrite: true });
  };

  // Show one tile's part (or none): the layer lifts along its free side; a ringed tile lifts the upper and draws its ring.
  const show = (tile) => {
    if (tile === shownTile) return;
    shownTile = tile;
    const k = phone.matches ? 0.7 : 1;
    const part = tile?.dataset.part || (tile?.hasAttribute('data-ringed') ? 'upper' : null);
    const lift = Math.round((tile?.dataset.part ? LIFT[part] : tile ? RING_LIFT : 0) * k);
    // the neighbour on the side the part moves toward makes room when the gap is smaller than the lift (phones:
    // the insole's 12 px gap under the upper), keeping 4 px between them; nothing ever overlaps
    const ys = { upper: 0, insole: 0, midsole: 0, outsole: 0 };
    if (part) {
      ys[part] = lift;
      const i = KEYS.indexOf(part), u = stack.clientWidth / frameW;
      const j = lift < 0 ? i - 1 : i + 1;
      if (tile?.dataset.part && j >= 0 && j < 4) {
        const gap = (gaps[Math.min(i, j)] || 0) * u;
        const need = Math.abs(lift) - gap + 4;
        if (need > 0) ys[KEYS[j]] = Math.sign(lift) * Math.round(need);
      }
    }
    placeTag(tile, part, lift);
    Object.entries(byPart).forEach(([n, l]) => l && gsap.to(l, { y: ys[n], duration: dur, ease: 'power3.out', overwrite: true }));
    gsap.to(marks, { y: ys.upper, duration: dur, ease: 'power3.out', overwrite: true });
    rings.forEach((r) => {
      const on = !!tile && r.dataset.ring === tile.dataset.tile;
      gsap.to(r.querySelectorAll('ellipse'), { strokeDashoffset: on ? 0 : 1, duration: on ? (reduced ? 0 : 0.45) : dur * 0.6, ease: on ? 'power2.out' : 'power1.out', overwrite: true });
      gsap.to(r, { opacity: on ? 1 : 0, duration: on ? 0 : dur * 0.6, overwrite: true });
    });
  };
  const caption = (tile) => { now.textContent = tile ? `${tile.dataset.tile}: ${tile.querySelector('.tap__mat').textContent}` : idle; };

  tiles.forEach((t) => {
    t.addEventListener('click', () => {
      selected = selected === t ? null : t;
      tiles.forEach((b) => b.setAttribute('aria-pressed', String(b === selected)));
      caption(selected);
      show(selected);
    });
    // Desktop: hover previews; leaving returns to the selection
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(t); });
    t.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(selected); });
  });
}
