// Shopify port: sections/hero-wave-wash.liquid (blocks: room × 4 — product, variant, job word, ground; settings: heading,
// sub, CTA link, proof line) + assets/wave-wash.js. Home §5 row 2, DESIGN-DIRECTION §4.1 "The Wave Wash".
// One cream bottle on its room ground; scroll raises the label's wave and, behind its crest, the ground, the bottle, the
// job word and the buy chip all turn to the next room (laundry → floors → kitchen → hands), then the bottles become the
// room index. <html data-room> follows (lib/room.js), so the header, bag badge and sticky bar recolour with it.
// - Copy (H1, sub, CTA, proof) and the laundry photo + chip are prerendered and visible at first paint, never faded.
// - Opening (plays once by itself, ~1.4 s): resting wave rises, the job word stretches, the chip settles. Then nothing moves.
// - Scroll: one GSAP timeline scrubbed over a CSS-sticky frame (no pin), maskWipe per wash, label snap; Flip-style fit of
//   the hands bottle into tile 04. Desktop: the job word is huge behind the bottle, cut by its silhouette mask
//   (public/img/masks, scripts/masks.py). Phone (< 768 px): the same timeline on a 100svh frame, word on the crest.
// - Buy chip: one per room, anchored to the frame's foot, inside the first phone screen at every scroll position;
//   covered layers are inert, so a tap always hits the chip the visitor can see.
// - Reduced motion / no JS: one frame (laundry), room chips swap rooms at once, the index is a block under the frame.
// Facts: products, packs and prices from products.json via lib/curation.js; review counts verbatim (content/home.md);
// sub from content/pages__about.md; proof from pages__about.md + pages__reviews.md. H1 approved by the owner (§ status).
import { escapeHtml, img, srcset, linkAttrs, route, productImages, getProduct, formatPrice } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { HERO_ROOMS, ROOM_MENU, SHOP_ALL, shopAllAttrs, cardItem } from '../../lib/curation.js';
import { addPayload, cardLabel } from '../../lib/components/store-card.js';
import { stickyBar } from '../../lib/components/sticky-bar.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { waveSvg } from '../../lib/wave.js';
import { gsap, ScrollTrigger, mm, PIN_MQ, PHONE_MOTION_MQ, prefersReduced, smoothScrollTo, maskWipe, EASE_OUT, EASE_WAVE, saveData, afterFirstPaint } from '../../lib/motion.js';
import { setRoom, ROOMS } from '../../lib/room.js';

const LABEL = { laundry: 'var(--label-blue)', floors: 'var(--label-coral)', kitchen: 'var(--label-yellow)', hands: 'var(--label-lilac)' };
// Index tile → the room it opens (ROOM_MENU). The hand wash sits in Kitchen care on the live store (collections.json).
const TILE_ROOM = { laundry: 'laundry', floors: 'floors', kitchen: 'kitchen', hands: 'kitchen' };
// Tile sub-line: the room and its in-stock count; the hand wash tile names the product and where it lives instead.
const tileLine = (r, m) => (r.room === 'hands' ? `hand wash · ${m.label} collection` : `${m.label} · ${m.count} products`);
const SIZES = '(max-width: 767px) 62vw, 40vw';
const fmt = (n) => Number(n).toLocaleString('en-IN');
const pad = (i) => String(i + 1).padStart(2, '0');

/** The rooms as plain data (prerender only). */
function rooms() {
  return HERO_ROOMS.map((r, i) => {
    const p = getProduct(r.handle);
    const card = cardItem(r.handle, { pack: r.pack });
    const photo = { ...productImages(p)[0], badge: !!productImages(p)[0].badge };
    const size = card.packTitle.split(' / ').find((s) => /\d\s*(L|ml)\b/i.test(s)) || card.pack;
    const menu = ROOM_MENU.find((m) => m.key === TILE_ROOM[r.room]);
    return { ...r, i, card, photo, size, menu };
  });
}

/** head(): the laundry photo, preloaded at high priority (the phone LCP). */
export function heroPreload() {
  const r = rooms()[0];
  return `<link rel="preload" as="image" href="${img(r.photo.file.replace(/\.webp$/, '-480.webp'))}" imagesrcset="${srcset(r.photo.file, r.photo.width)}" imagesizes="${SIZES}" fetchpriority="high">`;
}

function photoTag(r) {
  const ph = r.photo;
  const first = r.i === 0;
  const src = img(ph.file.replace(/\.webp$/, '-480.webp'));
  const set = srcset(ph.file, ph.width);
  // Rooms 2–4 load after first paint (mount), or on the first scroll / tap under Save-Data (§3).
  const attrs = first
    ? `src="${src}" srcset="${set}" sizes="${SIZES}" fetchpriority="high"`
    : `data-src="${src}" data-srcset="${set}" sizes="${SIZES}"`;
  return `<img class="ww__img${ph.badge ? ' ww__img--badge' : ''}" ${attrs} width="${ph.width}" height="${ph.height}" alt="${escapeHtml(`${r.card.title}, ${r.card.pack}`)}" decoding="async">`;
}

function reviews(c) {
  if (!c.reviews?.count) return '';
  const fn = c.reviews.pooled ? `<a class="ww__fn" href="#pooled-note" aria-label="About this review count">*</a>` : '';
  return `<span class="ww__dot" aria-hidden="true">·</span><span>${fmt(c.reviews.count)} reviews${fn}</span>`;
}

// Desktop: the bottle's silhouette cuts the word (inline, so the URL resolves against the page; phones override it to none).
const maskStyle = (r) => { const u = `url(${img(`masks/${r.photo.file.replace(/\.webp$/, '.png')}`)})`; return `-webkit-mask-image:linear-gradient(#000 0 0),${u};mask-image:linear-gradient(#000 0 0),${u}`; };

function layer(r) {
  const c = r.card;
  const wipe = r.i > 0;
  // A product page outside the preview: a small "live store ↗" glyph after the name (14 px), so the tap's toast is no surprise.
  const mark = route(c.live) === null ? ' <span class="live-mark" aria-hidden="true">↗</span>' : '';
  const name = `<a class="ww__chip-name" ${linkAttrs(c.live)}>${escapeHtml(c.title)}${mark}</a>`;
  return `<div class="ww__layer${wipe ? ' wipe' : ' is-on'}" data-ground="${r.room}" data-ww-layer="${r.i}"${wipe ? ' inert aria-hidden="true"' : ''}>
  <div class="ww__in${wipe ? ' wipe__in' : ''}">
    <div class="ww__photo" data-ww-photo>
      ${photoTag(r)}
      <p class="ww__word" aria-hidden="true" data-ww-word style="${maskStyle(r)}"><span class="ww__word-t" data-ww-axes>${escapeHtml(r.word)}</span></p>
    </div>
    <div class="ww__band" aria-hidden="true" data-ww-band>${waveSvg({ cls: 'ww__band-wave', fill: 'var(--metal)', band: 'var(--paper)', strokeWidth: 3 })}</div>
    <div class="ww__chip" data-ww-chip>
      <div class="ww__chip-txt">
        ${name}
        <p class="ww__chip-meta"><span>${escapeHtml(r.size)}</span><span class="ww__dot" aria-hidden="true">·</span><b class="ww__price">${formatPrice(c.price)}</b>${reviews(c)}</p>
      </div>
      <button class="btn btn--tonal ww__add" type="button" data-add="${addPayload(c)}" data-track="home_hero_add" aria-label="Add to bag: ${escapeHtml(cardLabel(c))}">Add · ${formatPrice(c.price)}</button>
      <p class="ww__chip-trust">${escapeHtml(brand.chipTrust)}</p>
    </div>
  </div>
</div>`;
}

function crest(r) {
  // wash INTO room r: fill = the incoming ground; strokes = the outgoing room's label colour over the incoming one's.
  const out = HERO_ROOMS[r.i - 1].room;
  return `<div class="ww__crest" aria-hidden="true" data-ww-crest data-ground="${r.room}">
  <div class="ww__crest-w">${waveSvg({ cls: 'ww__crest-svg', fill: 'var(--haze)', stroke: LABEL[out], band: LABEL[r.room], strokeWidth: 5 })}</div>
</div>`;
}

function tile(r) {
  const c = r.card, m = r.menu;
  const tileImg = `<img class="ww-tile__img${r.photo.badge ? ' ww-tile__img--badge' : ''}" src="${img(r.photo.file.replace(/\.webp$/, '-480.webp'))}" width="${r.photo.width}" height="${r.photo.height}" alt="" loading="lazy" decoding="async">`;
  return `<li class="ww-tile" data-ground="${r.room}" data-ww-tile>
  <span class="ww-tile__media">${tileImg}</span>
  <span class="ww-tile__txt">
    <a class="ww-tile__link" ${linkAttrs(m.live)}><span class="ww-tile__n">${pad(r.i)}</span> ${escapeHtml(r.word)}</a>
    <span class="ww-tile__room">${escapeHtml(tileLine(r, m))}</span>
  </span>
  <button class="ww-tile__add" type="button" data-add="${addPayload(c)}" data-track="home_index_add" aria-label="Add to bag: ${escapeHtml(cardLabel(c))}"><span aria-hidden="true">+</span></button>
</li>`;
}

export function render() {
  const list = rooms();
  const bar = list[0].card;
  const sub = escapeHtml(brand.sub);
  return `<section class="ww" id="wave-wash" aria-labelledby="ww-h" data-ww>
  <div class="ww__frame" data-ww-frame>
    <div class="ww__copy">
      <h1 class="ww__h" id="ww-h">we make every cleaner in your home plant-based.</h1>
      <p class="ww__sub">${sub}</p>
      <p class="ww__cta"><a class="btn btn--solid ww__shop" ${shopAllAttrs()} data-track="home_hero_shop">shop all ${SHOP_ALL.count} products</a></p>
      <p class="ww__proof">USDA certified <span aria-hidden="true">·</span> <span class="ww__proof-x">tested at </span>Bureau Veritas <span aria-hidden="true">·</span> 2,976&nbsp;reviews</p>
    </div>
    <div class="ww__layers">${list.map(layer).join('')}</div>
    ${list.slice(1).map(crest).join('')}
    <div class="ww__rooms" role="group" aria-label="Rooms" data-ww-rooms>
      <p class="ww__count" aria-hidden="true"><span data-ww-n>01</span> / 04</p>
      <div class="ww__room-list">${list.map((r) => `<button class="ww__room" type="button" data-ground="${r.room}" data-ww-go="${r.i}" data-track="home_hero_room" data-track-value="${r.room}" aria-pressed="${r.i === 0}"><span class="ww__room-dot" aria-hidden="true"></span><span aria-hidden="true">${pad(r.i)}</span><span class="visually-hidden">${escapeHtml(r.word)}</span></button>`).join('')}</div>
    </div>
    <p class="ww__ih" aria-hidden="true" data-ww-ih><span class="ww__ih-t">shop by room</span></p>
    <ol class="ww__index" role="list" aria-label="Shop by room">${list.map(tile).join('')}</ol>
  </div>
  ${stickyBar({ shop: { label: `shop all ${SHOP_ALL.count} products`, attrs: shopAllAttrs(), track: 'home_bar_shop' }, add: { card: bar, track: 'home_bar_add' }, label: 'Shop Born Good' })}
</section>`;
}

/* ------------------------------------------------------------------ behaviour ------------------------------------------------------------------ */

/** Position of `el` inside `root` from offsets (ignores transforms, so it is stable while the scene plays). */
function offsetIn(el, root) {
  let x = 0, y = 0, n = el;
  while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

/** Font axes on one word (contain: layout paint in CSS). Returns a setter for a proxy object. */
const axesWriter = (el) => (s) => { el.style.fontVariationSettings = `"wdth" ${s.wdth.toFixed(1)}, "wght" ${Math.round(s.wght)}, "opsz" 96`; };

export function mount(el) {
  const frame = el.querySelector('[data-ww-frame]');
  const layers = [...el.querySelectorAll('[data-ww-layer]')];
  const crests = [...el.querySelectorAll('[data-ww-crest]')];
  const wordWraps = layers.map((l) => l.querySelector('[data-ww-word]'));
  const words = layers.map((l) => l.querySelector('[data-ww-axes]'));
  const bands = layers.map((l) => l.querySelector('[data-ww-band]'));
  const chips = layers.map((l) => l.querySelector('[data-ww-chip]'));
  const photos = layers.map((l) => l.querySelector('[data-ww-photo]'));
  const roomBtns = [...el.querySelectorAll('[data-ww-go]')];
  const roomsBox = el.querySelector('[data-ww-rooms]');
  const counter = el.querySelector('[data-ww-n]');
  const tiles = [...el.querySelectorAll('[data-ww-tile]')];
  const copy = el.querySelector('.ww__copy');

  // The sticky bar shows only after the hero has ended, and steps aside while the closing CTA (same ask) is in view.
  mountBar(el.querySelector('[data-sbar]'), el, { hide: [document.querySelector('[data-close-cta]'), document.querySelector('[data-capture]')] });

  // Rooms 2–4: after first paint; under Save-Data only on the first scroll or tap (§3).
  let loaded = false;
  const loadRooms = () => {
    if (loaded) return; loaded = true;
    el.querySelectorAll('img[data-srcset]').forEach((i) => { i.srcset = i.dataset.srcset; i.src = i.dataset.src; i.removeAttribute('data-srcset'); });
  };
  if (saveData()) {
    const go = () => { loadRooms(); removeEventListener('scroll', go); };
    addEventListener('scroll', go, { passive: true, once: true });
    roomsBox.addEventListener('pointerdown', loadRooms, { once: true });
  } else afterFirstPaint(loadRooms); // load event, then two frames: never shares the first paint's bandwidth

  // Which room is on top: data-room, inert on covered layers, the counter and the chips. DOM writes only on change.
  let cur = 0;
  const show = (i) => {
    if (i === cur) return;
    cur = i;
    setRoom(ROOMS[i]);
    layers.forEach((l, j) => { const off = j !== i; if (l.inert !== off) { l.inert = off; l.toggleAttribute('aria-hidden', off); } });
    counter.textContent = pad(i);
    roomBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
  };
  layers.forEach((l, j) => { if (j) { l.inert = true; } });

  const motion = () => !prefersReduced();
  let st = null;

  // Room chips: jump to the room's label in the scene (motion), or swap at once (reduced motion / calm frame).
  roomsBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ww-go]');
    if (!b) return;
    const i = Number(b.dataset.wwGo);
    loadRooms();
    if (st && motion()) { smoothScrollTo(st.labelToScroll(ROOMS[i]), { duration: 0.6 }); return; }
    layers.forEach((l, j) => l.classList.toggle('is-on', j === i));
    show(i);
  });

  if (!motion()) return; // reduced motion: the end frames are the CSS defaults

  /* ---- Opening: plays once after first paint; nothing waits for it, nothing loops ---- */
  const a0 = { wdth: 75, wght: 300 };
  const write0 = axesWriter(words[0]);
  const desk = () => matchMedia(PIN_MQ).matches;
  const opening = () => {
    const wave = bands[0].querySelector('svg');
    gsap.timeline({ defaults: { overwrite: 'auto' } })
      .fromTo(bands[0], { y: 64 }, { y: 0, duration: 1.1, ease: EASE_WAVE }, 0)
      .fromTo(wave, { x: 0 }, { x: -40, duration: 1.1, ease: EASE_WAVE }, 0)
      .fromTo(words[0], { y: 24 }, { y: 0, duration: 0.7, ease: EASE_OUT }, 0.35)
      .fromTo(a0, { wdth: 75, wght: 300 }, { wdth: 100, wght: desk() ? 800 : 700, duration: 0.7, ease: EASE_OUT, onUpdate: () => write0(a0) }, 0.35)
      .fromTo(chips[0], { y: 12 }, { y: 0, duration: 0.6, ease: EASE_OUT, clearProps: 'transform' }, 0.5);
  };
  const first = layers[0].querySelector('img');
  let opened = false;
  const open = () => { if (!opened) { opened = true; requestAnimationFrame(opening); } };
  setTimeout(open, 300); // never a gate: 300 ms cap
  (first.decode ? first.decode() : Promise.resolve()).then(open, open);

  /* ---- Scroll: the wash (both sizes; phone values in the same builder) ---- */
  mm.add({ isDesk: PIN_MQ, isPhone: PHONE_MOTION_MQ }, (ctx) => {
    const { isDesk } = ctx.conditions;
    const D = isDesk ? 40 / 70 : 50 / 60; // index segment vs one wash: desktop 40vh of 350vh (no bare ground at the end), phone 330svh (§4.1)
    const wght = isDesk ? 800 : 700;
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.addLabel('laundry', 0);
    for (let i = 1; i < 4; i++) {
      const s = i - 1;
      const L = layers[i], C = crests[i - 1];
      const svg = C.querySelector('svg'), cw = C.firstElementChild;
      const ax = { wdth: 75, wght: 300 }, write = axesWriter(words[i]);
      tl.add(maskWipe(L, { inner: L.firstElementChild, duration: 1, ease: 'power1.inOut' }), s)
        .fromTo(C, { yPercent: 100 }, { yPercent: 0, duration: 1, ease: 'power1.inOut' }, s)
        .fromTo(C, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, s)
        .fromTo(svg, { xPercent: 0 }, { xPercent: -50, duration: 1 }, s)
        .fromTo(cw, { scaleY: 1 }, { scaleY: 0.6, duration: 0.4 }, s + 0.6)
        .fromTo(wordWraps[i - 1], { y: 0, opacity: 1 }, { y: -40, opacity: 0, duration: 0.28 }, s + 0.06)
        .fromTo(ax, { wdth: 75, wght: 300 }, { wdth: 100, wght, duration: 0.5, onUpdate: () => write(ax) }, s + 0.5)
        .addLabel(ROOMS[i], s + 1);
    }
    // Index: the hands bottle shrinks into tile 04 (fit computed on refresh), tiles 01–03 rise in, the chips give way.
    const s = 3;
    let fit = null;
    const measure = () => {
      const from = offsetIn(photos[3], frame);
      const to = offsetIn(tiles[3].querySelector('.ww-tile__media'), frame);
      const k = Math.min(to.w / from.w, (isDesk ? 1 : 0.92) * to.h / from.h); // phones: ~8 % headroom, as the tiles' own photos
      fit = { x: to.x + (to.w - from.w * k) / 2 - from.x, y: to.y + (to.h - from.h * k) - from.y, k };
      return fit;
    };
    gsap.set(photos[3], { transformOrigin: '0 0' });
    const s0 = s + D * 0.08; // a short hold, so the hands frame rests whole at its snap point
    // Desktop: the index row spans the copy's column too, so the copy steps aside; the resting wave band stays under
    // the row (the shelf the bottles stand on). Phone: the band goes with the chip.
    tl.to(isDesk ? [wordWraps[3], chips[3]] : [wordWraps[3], bands[3], chips[3]], { autoAlpha: 0, y: 24, duration: D * 0.36 }, s0)
      .to(roomsBox, { autoAlpha: 0, duration: D * 0.3 }, s0)
      .fromTo(photos[3], { x: 0, y: 0, scale: 1 }, { x: () => measure().x, y: () => fit.y, scale: () => fit.k, duration: D, ease: 'power1.inOut', immediateRender: false }, s)
      .fromTo(tiles, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: D * 0.44, stagger: 0.12 * D }, s + D * 0.2)
      .addLabel('index', s + D);
    // Desktop: the copy steps aside and the room word gives way to "shop by room" over the row, in the same kinetic face
    // and stretch as the job words, so the end frame is a full composition, not a row in an empty field.
    if (isDesk) {
      const ih = el.querySelector('[data-ww-ih]'), ihT = ih.firstElementChild, ax = { wdth: 75, wght: 300 }, write = axesWriter(ihT);
      tl.to(copy, { autoAlpha: 0, y: -24, duration: D * 0.3 }, s0)
        .fromTo(ih, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: D * 0.4 }, s + D * 0.3)
        .fromTo(ax, { wdth: 75, wght: 300 }, { wdth: 100, wght: 800, duration: D * 0.5, onUpdate: () => write(ax) }, s + D * 0.4);
    }

    const roomAt = (t) => (t < 0.5 ? 0 : t < 1.5 ? 1 : t < 2.5 ? 2 : 3);
    tl.eventCallback('onUpdate', () => show(roomAt(tl.time())));
    st = ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom bottom', animation: tl, scrub: isDesk ? 0.6 : 0.5, invalidateOnRefresh: true, // desktop 0.6 on top of Lenis' glide; phones 0.5 with a later, shorter snap, so the wash settles in ONE movement after the thumb lifts (not catch-up then snap)
      snap: isDesk
        ? { snapTo: 'labels', inertia: false, duration: { min: 0.25, max: 0.6 }, delay: 0.08, ease: 'power1.inOut' }
        : { snapTo: 'labels', inertia: false, duration: { min: 0.2, max: 0.45 }, delay: 0.15, ease: 'power1.inOut' },
      onEnter: loadRooms,
    });
    el.classList.add('is-live');
    return () => { st = null; el.classList.remove('is-live'); };
  });
}
