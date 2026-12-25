// Shopify port: sections/product-buy-once.liquid (the product's variants as ladder rows; litres / loads / ₹ per litre as
// a Liquid filter on the variant title, labelled computed; the stage photos = variant.featured_media).
// Product §5 row 3, DESIGN-DIRECTION §4.4 "Buy the bottle once" (the page moment; add-ons: pack sizes with ₹ per litre,
// refill saving, loads per pack). The Japanese Cypress ladder (the fragrance that has all five packs in the feed), each
// row with its own pack photo (labels read by eye: yellow foot, size printed), price + MRP, ₹/L and loads at 40 ml
// (COMPUTED), and an add. Refill saving "₹299 against 2 × 1 L Bottle at ₹398" (computed); the refill FAQ line verbatim;
// the brand's rule "We suggest buying our bottle only ONCE." (content/pages__caring.md) closes the scene.
// Motion, ONE timeline (labels b1 … b5, end) built once and driven two ways (gsap.matchMedia):
//   desktop (≥ 768 px): the stage is CSS-sticky beside five tall rows; the rows' scroll scrubs the timeline (scrub 0.6),
//     so each row reaching the middle plays its beat; the active row gets the wave underline.
//   phones: one inline square stage above the compact ladder; playInView plays the five beats once (4.4 s) when half in
//     view; the active row and a 5-chip pack stepper under the readout (1 L · 2 L · 3 L · 5 L · 2×2) follow the same
//     timeline (follow(tl)); tap a chip or a row to jump to its pack (tweenTo, 600 ms).
//   beats: 1 L bottle, gauge fills to 1 L → the 2L pouch tilts in (y −60 % → 0, rotate 0 → −32°), the label-blue stream
//     draws into the gauge, 1 → 2 L → crossfades to the 3 L can, the 5 L can, the 2 L × 2 refills → the brand's line
//     rises word by word. Counters tween (₹/L, loads, ₹/load). Transforms, opacity, one stroke, text on 4 nodes.
//   reduced motion: no timeline; the HTML is the end frame the direction names (bottle + pouch standing beside it, no
//     tilt, no stream, gauge at 2 L, every row with its figures, the closing line shown). The chips still work: each
//     shows its pack's still frame at once (photo, gauge level, figures), with no movement.
//   The pour: a 10 px label-blue stream under a 4 px sky-white highlight that draws a beat behind it; the gauge's
//     fill has a wave crest (a CSS mask on the moving edge).
import { escapeHtml, formatPrice, img, srcset } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { addPayload } from '../../lib/components/store-card.js';
import { HANDLE, TITLE, variants, clipStyle } from '../../lib/pdp.js';
import { gsap, mm, PIN_MQ, PHONE_MOTION_MQ, playInView, splitWords, EASE_WAVE, EASE_OUT, afterFirstPaint } from '../../lib/motion.js';

const F = 'Japanese Cypress';
const ORDER = ['1 L Bottle', '2L refill', '3L Can', '5L Can', '2 L x 2 Refills'];
// rendered widths: the pack photo is ≈ 0.75 × the stage height wide (stage = the column on phones, ≤ 600 px from
// 768 px); the pouch ≈ 0.38 × (Lighthouse "properly size images")
const SIZES = '(max-width: 767px) 64vw, (max-width: 1279px) 30vw, 440px';
const SIZES_POUCH = '(max-width: 767px) 34vw, 220px';
const CHIPS = ['1 L', '2 L', '3 L', '5 L', '2×2'];

const money = (n) => formatPrice(n);

/* The pour, in stage units (the stage is square, viewBox 100 × 100). The spout: the pouch photo's cap mouth (≈ 20 %, 12 %
   of the photo) carried through .po__pour (left 14 %, top 1 %, 38.1 % × 44 %, origin at its centre) and its −32° tilt
   = (14.5, 15.2). The stream is a tapered liquid body, 3.4 units wide at the spout narrowing to 1.5 at the gauge mouth
   (11.5, 46), filled in --metal with no outline; a lighter highlight runs down its left side. It draws through a mask
   (one wide stroke along the centre line, pathLength 1), so the GSAP code drives two dash offsets. */
const STREAM = `<svg class="po__stream" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <defs><mask id="po-stream-m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><path class="po__stream-m" d="M14.5 14.2 C 13.9 24, 11.2 31, 11.5 47.5" pathLength="1"/></mask></defs>
  <path class="po__stream-body" mask="url(#po-stream-m)" d="M12.8 15.2 C 12.2 25, 10.1 32, 10.75 46 Q 11.5 47.1, 12.25 46 C 12.4 32, 15.4 25, 16.2 15.6 Q 14.5 14.3, 12.8 15.2 Z"/>
  <path class="po__stream-hi" d="M13.6 17 C 12.9 25, 11.2 31.5, 11.25 43" pathLength="1"/>
</svg>`;
const ladder = () => { const all = variants(); return ORDER.map((k) => all.find((v) => v.f === F && v.k === k)).filter(Boolean); };

function photo(v, cls, alt = '', sizes = SIZES) {
  // sources in data-*: mount() hands them over after the first paint, once the section is within 1200 px, so they never
  // share the first second with the product photo (the phone LCP) the way the browser's own lazy threshold did
  return `<img class="po__ph ${cls}${v.img.badge ? ' po__ph--badge' : ''}"${clipStyle(v.img)} data-src="${img(v.img.file.replace(/\.webp$/, '-480.webp'))}" data-srcset="${srcset(v.img.file, v.img.w)}" sizes="${sizes}" width="${v.img.w}" height="${v.img.h}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`;
}

function row(v, i, one) {
  const card = { handle: HANDLE, title: TITLE, img: v.img };
  const save = i === 1 ? `<span class="po__save"><span class="t-mono">${money(v.price)} against 2 × 1 L Bottle at ${money(one.price * 2)}</span> <span class="computed">computed</span></span>` : '';
  return `<li class="po__row${i === 1 ? ' is-on' : ''}" data-row="${i}">
    <span class="po__thumb" style="--ground:${v.img.ground}"><img class="${v.img.badge ? 'po__ph--badge' : ''}"${clipStyle(v.img)} data-src="${img(v.img.file.replace(/\.webp$/, '-480.webp'))}" width="${v.img.w}" height="${v.img.h}" alt="${escapeHtml(`${TITLE}, ${F}, ${v.k}`)}" loading="lazy" decoding="async"></span>
    <span class="po__body">
      <span class="po__k">${escapeHtml(v.k)}</span>
      <span class="po__p"><b>${money(v.price)}</b> <span class="t-mrp">MRP <s>${money(v.mrp)}</s></span></span>
      <span class="po__u"><span class="po__pl t-mono">${money(v.perL)}<span class="po__pl-u">/L</span></span> <span class="t-mono po__ld"><span class="po__dot">· </span>${v.loads} loads</span> <span class="computed">computed</span></span>
      ${save}
    </span>
    <button class="btn btn--tonal po__add" type="button" data-add="${addPayload(card, { label: v.label, price: v.price, img: v.img })}" data-track="pdp_ladder_add" aria-label="${escapeHtml(`Add to bag: ${TITLE}, ${v.label}, ${money(v.price)}`)}">Add · ${money(v.price)}</button>
    <svg class="po__wave" viewBox="0 0 480 16" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 8 C 40 1, 80 1, 120 8 S 200 15, 240 8 S 320 1, 360 8 S 440 15, 480 8" pathLength="1"/></svg>
  </li>`;
}

export function render() {
  const L = ladder();
  const [one, two, three, five, twoX2] = L;
  const freebie = brand.offers.find((o) => /freebie/i.test(o.text));
  // the reduced-motion end frame (and no-JS) shows the 2 L beat: its figures are the readout's HTML
  const r = two;
  const beats = L.map((v) => ({ L: v.litres, loads: v.loads, perL: v.perL, perLoad: v.perLoad }));
  return `<section class="po section" aria-labelledby="po-h" data-po>
  <div class="container">
    <header class="po__head" data-reveal>
      <p class="po__kicker">buy the bottle once</p>
      <h2 class="t-h2 po__h" id="po-h">one bottle, then refills</h2>
      <p class="po__lede">“Yes. Our aim is to encourage you to buy the bottle from us only once. Subsequent purchases should be of our refill pack. We also recommend reusing the bottle at home.” <span class="po__by">— product FAQ, “Can I reuse my detergent bottle”</span></p>
    </header>
    <div class="po__grid">
      <div class="po__side">
        <div class="po__stage" data-po-stage role="img" aria-label="The 1 L bottle, then the 2L refill pouring into a litre gauge, then the 3 L can, the 5 L can and two 2 L refills, with litres, loads and price per litre for each (computed)">
          <span class="po__gauge" aria-hidden="true"><span class="po__clip"><span class="po__fill" data-po-fill><span class="po__fill-in"></span></span></span>
            ${[5, 4, 3, 2, 1].map((n) => `<span class="po__tick" style="--n:${n}">${n} L</span>`).join('')}</span>
          ${photo(one, 'po__ph--bottle')}
          ${photo(three, 'po__ph--alt po__k2', '')}
          ${photo(five, 'po__ph--alt po__k3', '')}
          ${photo(twoX2, 'po__ph--alt po__ph--wide po__k4', '')}
          <span class="po__pour" data-po-pour>${photo(two, 'po__ph--pouch', '', SIZES_POUCH)}</span>
          ${STREAM}
        </div>
        <p class="po__read" aria-hidden="true">
          <span class="po__big t-mono"><span data-r="perL">${money(r.perL)}</span>/L</span>
          <span class="po__small t-mono"><span data-r="L">${r.litres}</span> L · <span data-r="loads">${r.loads}</span> loads · <span data-r="perLoad">${money(r.perLoad)}</span>/load</span>
          <span class="computed">computed from the listed price, 40 ml a load</span>
        </p>
        <div class="po__chips" role="group" aria-label="Show a pack in the scene" data-po-chips>${L.map((v, i) => `<button class="po__chip" type="button" data-chip="${i}" aria-pressed="${i === 1}" aria-label="${escapeHtml(`${v.k}: show it in the scene`)}" data-track="pdp_once_step" data-track-value="${escapeHtml(v.k)}">${CHIPS[i]}</button>`).join('')}</div>
        <p class="po__once" data-po-once>We suggest buying our bottle only ONCE.</p>
      </div>
      <div class="po__ladder">
        <p class="po__fk">${F}</p>
        <h3 class="po__sub">${escapeHtml(TITLE)}</h3>
        <ol class="po__rows" role="list" data-po-rows>${L.map((v, i) => row(v, i, one)).join('')}</ol>
        <blockquote class="po__quote"><p>“The overall plastic content is 70% lower than that of traditional plastic bottles making them much better for our planet.”</p><p class="po__src">— product FAQ, on the refill packs</p></blockquote>
        <p class="po__note">Of the five packs on this ladder, Brazilian Rosewood comes as the 1 L Bottle and the 5L Can (pick it above). ${freebie ? `<span class="po__offer">${escapeHtml(freebie.text)} <span class="po__tag">${escapeHtml(freebie.tag)}</span></span>` : ''}</p>
      </div>
    </div>
  </div>
  <script type="application/json" data-po-beats>${JSON.stringify(beats)}</script>
</section>`;
}

/* ================= behaviour ================= */
const fmt = (n) => (Math.abs(n - Math.round(n)) < 0.005 ? `₹${Math.round(n).toLocaleString('en-IN')}` : `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

/** The one scene timeline (paused). Initial frame: the 1 L bottle alone, gauge empty, readout at 1 L. */
function buildScene(el, beats) {
  const q = (s) => el.querySelector(s);
  const qa = (s) => [...el.querySelectorAll(s)];
  const bottle = q('.po__ph--bottle');
  const [can3, can5, refills] = qa('.po__ph--alt');
  const pour = q('[data-po-pour]');
  const streams = qa('.po__stream-m, .po__stream-hi');
  const fill = q('[data-po-fill]'), fillIn = fill.firstElementChild;
  const out = Object.fromEntries(qa('[data-r]').map((n) => [n.dataset.r, n]));
  const once = q('[data-po-once]');
  const words = splitWords(once);
  const s = { ...beats[0] };
  const write = () => {
    out.perL.textContent = fmt(s.perL); out.perLoad.textContent = fmt(s.perLoad);
    out.L.textContent = String(Math.round(s.L * 10) / 10); out.loads.textContent = String(Math.round(s.loads));
  };
  const level = (litres) => ({ o: { yPercent: (1 - litres / 5) * 100 }, i: { yPercent: -(1 - litres / 5) * 100 } });
  // initial frame (the class first, so the CSS end-frame transforms are gone before GSAP reads them)
  el.classList.add('is-scene');
  gsap.set([can3, can5, refills], { opacity: 0 });
  gsap.set(pour, { opacity: 0, yPercent: -60, rotate: 0 });
  const streamSvg = q('.po__stream');
  gsap.set(streams, { strokeDashoffset: 1 }); gsap.set(streamSvg, { opacity: 0 });
  gsap.set(fill, level(0).o); gsap.set(fillIn, level(0).i);
  gsap.set(words, { yPercent: 110, opacity: 0 });
  write();

  const tl = gsap.timeline({ paused: true, defaults: { ease: EASE_WAVE } });
  const gauge = (litres, at, d) => { const l = level(litres); tl.to(fill, { ...l.o, duration: d }, at).to(fillIn, { ...l.i, duration: d }, at); };
  const count = (b, at, d) => tl.to(s, { ...beats[b], duration: d, ease: EASE_OUT, onUpdate: write }, at);
  // b1: the 1 L bottle; the gauge fills to 1 L
  tl.addLabel('b1', 0);
  gauge(1, 0.05, 0.6);
  // b2: the 2L pouch tilts in over the gauge, the stream draws down, the gauge rises to 2 L
  tl.addLabel('b2', 0.7);
  tl.to(pour, { opacity: 1, yPercent: 0, rotate: -32, duration: 0.5, ease: EASE_OUT }, 0.7);
  tl.set(streamSvg, { opacity: 1 }, 1.05);
  tl.to(streams, { strokeDashoffset: 0, duration: 0.45, stagger: 0.05, ease: 'power1.in' }, 1.05);
  gauge(2, 1.25, 0.55); count(1, 1.25, 0.55);
  // b3: the pouch lifts away, the 3 L can crossfades in
  tl.addLabel('b3', 1.9);
  tl.to(streams, { strokeDashoffset: -1, duration: 0.3, ease: 'power1.out' }, 1.9);
  tl.set(streamSvg, { opacity: 0 }, 2.2);
  tl.to(pour, { opacity: 0, yPercent: -40, duration: 0.35 }, 1.95);
  tl.to(bottle, { opacity: 0, duration: 0.4 }, 2.0).to(can3, { opacity: 1, duration: 0.4 }, 2.0);
  gauge(3, 2.0, 0.55); count(2, 2.0, 0.55);
  // b4: the 5 L can
  tl.addLabel('b4', 2.6);
  tl.to(can3, { opacity: 0, duration: 0.4 }, 2.65).to(can5, { opacity: 1, duration: 0.4 }, 2.65);
  gauge(5, 2.65, 0.55); count(3, 2.65, 0.55);
  // b5: two 2 L refills
  tl.addLabel('b5', 3.3);
  tl.to(can5, { opacity: 0, duration: 0.4 }, 3.35).to(refills, { opacity: 1, duration: 0.4 }, 3.35);
  gauge(4, 3.35, 0.55); count(4, 3.35, 0.55);
  // end: the brand's rule rises word by word
  tl.addLabel('end', 4.0);
  tl.to(words, { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.035, ease: EASE_OUT }, 4.0);
  return tl;
}

export function mount(el) {
  // photos: after the first paint, once the section is within 1200 px (the scene never waits on them)
  const feed = () => el.querySelectorAll('img[data-src]').forEach((i) => {
    if (i.dataset.srcset) i.srcset = i.dataset.srcset;
    i.src = i.dataset.src; i.removeAttribute('data-src');
  });
  afterFirstPaint(() => {
    if (!('IntersectionObserver' in window)) return feed();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); feed(); } }, { rootMargin: '1200px 0px' });
    io.observe(el);
  });
  const rows = [...el.querySelectorAll('[data-row]')];
  const chips = [...el.querySelectorAll('[data-chip]')];
  const beats = JSON.parse(el.querySelector('[data-po-beats]').textContent);
  const LABELS = ['b1', 'b2', 'b3', 'b4', 'b5'];
  let active = rows.findIndex((r) => r.classList.contains('is-on'));
  // writes only on a change: the active row and the active chip
  const setActive = (i) => {
    if (i === active) return;
    rows[active]?.classList.remove('is-on'); rows[i]?.classList.add('is-on');
    chips[active]?.setAttribute('aria-pressed', 'false'); chips[i]?.setAttribute('aria-pressed', 'true');
    active = i;
  };
  const follow = (tl) => () => { const t = tl.time(); let i = 0; LABELS.forEach((l, k) => { if (t >= tl.labels[l] - 0.001) i = k; }); setActive(i); };
  // the frame of pack i is the end of its beat: just before the next beat's label (the closing line after the last)
  const frameOf = (tl, i) => (i === 4 ? tl.duration() : tl.labels[LABELS[i + 1]] - 0.02);

  // Desktop / tablet: the rows' scroll scrubs the scene beside them (stage is CSS-sticky, no pin).
  mm?.add(PIN_MQ, () => {
    const tl = buildScene(el, beats);
    tl.eventCallback('onUpdate', follow(tl));
    setActive(0);
    gsap.to(tl, { progress: 1, ease: 'none', scrollTrigger: { trigger: el.querySelector('[data-po-rows]'), start: 'top 55%', end: 'bottom 60%', scrub: 0.6 } });
    return () => { tl.kill(); el.classList.remove('is-scene'); };
  });
  // Phones: the same five beats as one 4.4 s scene when the stage is half in view; the chips and the rows follow it,
  // and a tap on either jumps to that pack.
  mm?.add(PHONE_MOTION_MQ, () => {
    const stage = el.querySelector('[data-po-stage]');
    let tl;
    const build = () => { if (!tl) { tl = buildScene(el, beats); tl.eventCallback('onUpdate', follow(tl)); } return tl; };
    const stop = playInView(stage, build, { threshold: 0.5, replay: false });
    setActive(0);
    const go = (i) => { const t = build(); t.tweenTo(frameOf(t, i), { duration: 0.6, ease: 'power2.inOut' }); };
    const onRow = (e) => { if (e.target.closest('button, a')) return; go(Number(e.currentTarget.dataset.row)); };
    const onChip = (e) => go(Number(e.currentTarget.dataset.chip));
    const onStage = () => build().restart(); // a tap on the stage replays the scene from the 1 L bottle
    rows.forEach((r) => r.addEventListener('click', onRow));
    chips.forEach((c) => c.addEventListener('click', onChip));
    stage.addEventListener('click', onStage);
    return () => { stop(); rows.forEach((r) => r.removeEventListener('click', onRow)); chips.forEach((c) => c.removeEventListener('click', onChip)); stage.removeEventListener('click', onStage); el.classList.remove('is-scene'); };
  });
  // Reduced motion (any width): no timeline. A chip shows its pack's still frame at once: photo, gauge level, figures.
  mm?.add('(prefers-reduced-motion: reduce)', () => {
    const out = Object.fromEntries([...el.querySelectorAll('[data-r]')].map((n) => [n.dataset.r, n]));
    const still = (i) => {
      const b = beats[i];
      el.dataset.still = String(i);
      el.style.setProperty('--lvl', String(i === 4 ? 4 : b.L));
      out.perL.textContent = fmt(b.perL); out.perLoad.textContent = fmt(b.perLoad);
      out.L.textContent = String(b.L); out.loads.textContent = String(b.loads);
      setActive(i);
    };
    const onChip = (e) => still(Number(e.currentTarget.dataset.chip));
    chips.forEach((c) => c.addEventListener('click', onChip));
    return () => { chips.forEach((c) => c.removeEventListener('click', onChip)); delete el.dataset.still; el.style.removeProperty('--lvl'); };
  });
}
