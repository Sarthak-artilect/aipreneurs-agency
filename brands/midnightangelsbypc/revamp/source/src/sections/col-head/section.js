// Shopify port: sections/main-collection-banner.liquid (collection.title split into "For Her:" + the line word,
// collection.products_count, a fact line from a collection metafield).
// Collection §1 Header (CRO C1; first phone screen, CRO-SPEC §5). Breadcrumb "Home / For Her", the H1
// "For Her: All Sleepwear" whose line word is the Wardrobe Switch's kinetic word (§4.5), set big: clamp(44px, 14.36vw,
// 120px) under 1024 px (56 px at 390, breaking at its space into two lines in a fixed two-line box) and clamp(56px, 9vw,
// 120px) on one line from 1024 px, each line in its own Anybody width and weight. Behind it, a decorative SLEEP / SLAY
// word (aria-hidden, Angel pink at low contrast, the same size) follows the line's mode. Then the count and price range of
// the line ("77 sets · ₹1,450–₹3,500") and one fact line (the line's fabric note + its computed size range).
// The H1, count and line are final at first paint (never revealed). On a line chip tap (lib/wardrobe.js 'line'):
//   word  – lineMorph: outgoing letters tip back, incoming rise, axes to the line's personality (600 ms; phone 480 ms);
//           the word may break onto two lines (letters grouped per word), inside the fixed box
//   ghost – lineMorph SLEEP ↔ SLAY, same duration, and the page mode flips (both modes bright)
//   count + note – crossfade 600 ms (phone 480 ms)
//   then col-shop reflows the first cards (Flip, they leave and enter), starting a beat after the word.
// First visit (calm until touched: the opening plays once, by itself): after the first card image has painted, the
// switch previews itself once, All Sleepwear → T-shirt PJs → All Sleepwear, 600 ms each (phone 480 ms), with the
// Sleep → Slay → Sleep flip on the T-shirt beat. Word, ghost, count and the chip highlight only (wardrobe.preview); the
// grid and the note never move, so there is no layout shift. Any touch, key or scroll ends it at once. Skipped in
// reduced motion and after the first visit of the session. After that nothing moves until a tap.
// The word sits in a fixed box (contain: layout paint; two lines under 1024 px, one from 1024), so the chips never move.
import { escapeHtml, route, linkAttrs } from '../../lib/data.js';
import { gsap, crossfade, mm, prefersReduced } from '../../lib/motion.js';
import { LINES, lineOf, state, onChange, priceRange, sizeLine, preview, metaLine } from '../../lib/wardrobe.js';
import { setBaseMode } from '../../lib/mode.js';

const axesCss = (a) => `"wdth" ${a.wdth}, "wght" ${a.wght}`;
const countText = (l) => `<span class="t-num">${l.list.length}</span> sets · <span class="t-num">${priceRange(l.list)}</span>`;
const noteText = (l) => `${escapeHtml(l.note())} <span class="nowrap">${escapeHtml(sizeLine(l.list))}.</span>${l.more ? ` <a class="colhead__more" ${linkAttrs(l.more.live)} data-track="collection_tshirt_all">${escapeHtml(l.more.label)}&nbsp;→</a>` : ''}`;
const MODE = { sleep: { word: 'SLEEP', axes: { wdth: 70, wght: 420 } }, slay: { word: 'SLAY', axes: { wdth: 150, wght: 900 } } };
const modeOf = (l) => (l.slay ? 'slay' : 'sleep');
// Where the SLEEP / SLAY word sits under 1024 px (two-line box): beside a short first line ("All", "Printed"), else on
// the free second line ("PJs", or under one-line words). From 1024 px the word is one line and the ghost sits right.
const ghostRow = (l) => (l.key === 'all' || l.key === 'printed' ? 'top' : 'bottom');

/** Letters grouped per word (a word never breaks; the line may break at its space). */
const wordsHtml = (t) => t.split(' ').map((w) => `<span class="lw">${[...w].map((ch) => `<span class="k-l">${escapeHtml(ch)}</span>`).join('')}</span>`).join(' ');
/**
 * The line word's morph (morphWord's motion, wrap-aware): outgoing letters tip back out of the baseline (rotateX −90°,
 * fade), incoming letters rise from 60 % below, and the axes tween to the new line's personality. Out and in share one
 * grid cell, so a one-line word can become a two-line word inside the fixed box. Returns a PAUSED timeline.
 */
// tween: false (the first-visit preview, which runs without input) keeps each layer in its own axes instead of tweening
// them, so no letter changes width while visible: no layout shift outside the 500 ms after a tap (CLS).
function lineMorph(el, { from, to, axes, duration, stagger, tween = true }) {
  el.setAttribute('aria-label', to);
  const fix = (a) => (tween ? '' : ` style="font-variation-settings:${axesCss(a)}"`);
  el.innerHTML = `<span class="lm" aria-hidden="true"><span class="lm-out"${fix(axes[0])}>${wordsHtml(from)}</span><span class="lm-in"${fix(axes[1])}>${wordsHtml(to)}</span></span>`;
  const outL = el.querySelectorAll('.lm-out .k-l');
  const inL = el.querySelectorAll('.lm-in .k-l');
  const ax = { ...axes[0] };
  const paint = () => { el.style.fontVariationSettings = axesCss(ax); };
  paint();
  gsap.set(inL, { yPercent: 60, opacity: 0 });
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  if (tween) tl.to(ax, { ...axes[1], duration, ease: 'power2.inOut', onUpdate: paint }, 0);
  return tl
    .to(outL, { rotateX: -90, opacity: 0, transformOrigin: '50% 100%', duration: duration * 0.6, stagger, ease: 'power2.in' }, 0)
    .to(inL, { yPercent: 0, opacity: 1, duration: duration * 0.75, stagger }, duration * 0.25);
}

export function render() {
  const l = LINES[0];
  const m = MODE[modeOf(l)];
  return `
<section class="colhead" data-section="col-head" aria-labelledby="col-h1">
  <div class="container colhead__in">
    <nav class="crumbs t-small" aria-label="Breadcrumb">
      <ol role="list"><li><a class="link-underline" href="${route('/') ?? '#'}">Home</a></li><li aria-current="page">For Her</li></ol>
    </nav>
    <div class="colhead__title" data-gr="${ghostRow(l)}">
      <span class="colhead__ghost" data-mode-tag data-m="${modeOf(l)}" aria-hidden="true"><span class="colhead__ghost-in"><span class="colhead__ghost-w" data-mode-word style="font-variation-settings:${axesCss(m.axes)}">${m.word}</span></span></span>
      <h1 class="colhead__h1" id="col-h1">
        <span class="colhead__pre">For Her:</span>
        <span class="colhead__word" data-word style="font-variation-settings:${axesCss(l.axes)}">${escapeHtml(l.word)}</span>
      </h1>
    </div>
    <div class="colhead__facts" data-facts>
      <p class="colhead__count" data-count>${countText(l)}</p>
      <p class="colhead__note t-small" data-note>${noteText(l)}</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const word = el.querySelector('[data-word]');
  const tag = el.querySelector('[data-mode-tag]');
  const tagWord = el.querySelector('[data-mode-word]');
  const count = el.querySelector('[data-count]');
  const note = el.querySelector('[data-note]');
  let dur = 0.6;
  // From 1024 px the line word is capped at wdth 120 so it stays in its lane left of the SLEEP / SLAY ghost (fix round 3).
  const wide = matchMedia('(min-width: 1024px)');
  const ax = (a) => (wide.matches && a.wdth > 120 ? { ...a, wdth: 120 } : a);
  // Desktop and phone variants of the switch timing (MOBILE-PARITY: both in one matchMedia block).
  mm.add({ phone: '(max-width: 767px)', desk: '(min-width: 768px)' }, (ctx) => { dur = ctx.conditions.phone ? 0.48 : 0.6; });

  let shown = state.line, noteKey = state.line, tl = null, tagTl = null;
  const settle = (l) => {
    word.textContent = l.word;
    word.removeAttribute('aria-label');
    word.style.fontVariationSettings = axesCss(ax(l.axes));
  };
  const settleTag = (mode) => {
    tagWord.textContent = MODE[mode].word;
    tagWord.removeAttribute('aria-label');
    tagWord.style.fontVariationSettings = axesCss(MODE[mode].axes);
  };
  /** Show line `key` in the header. `withNote` = a real line change (the note follows); a preview leaves it. */
  function show(key, withNote, tween = true) {
    const from = lineOf(shown), to = lineOf(key);
    const swapNote = withNote && noteKey !== key;
    if (key === shown && !swapNote) return;
    const moved = key !== shown;
    shown = key;
    const fromM = modeOf(from), toM = modeOf(to);
    setBaseMode(toM); // T-shirt PJs is the SLAY world (§1); every other line sleeps. Both bright.
    tag.dataset.m = toM;
    const swap = () => {
      count.innerHTML = countText(to);
      if (swapNote) { note.innerHTML = noteText(to); noteKey = key; }
    };
    const title = el.querySelector('.colhead__title');
    const row = ghostRow(to), rowMoves = title.dataset.gr !== row;
    if (prefersReduced()) { if (moved) { settle(to); settleTag(toM); title.dataset.gr = row; } swap(); return; }
    if (rowMoves) crossfade(tag, () => { title.dataset.gr = row; }, { duration: dur });
    if (moved) {
      tl?.progress(1).kill();
      tl = lineMorph(word, { from: from.word, to: to.word, axes: [ax(from.axes), ax(to.axes)], duration: dur, stagger: 0.03, tween });
      tl.eventCallback('onComplete', () => settle(to)).play();
      if (fromM !== toM) {
        tagTl?.progress(1).kill();
        tagTl = lineMorph(tagWord, { from: MODE[fromM].word, to: MODE[toM].word, axes: [MODE[fromM].axes, MODE[toM].axes], duration: dur, stagger: 0.04, tween });
        tagTl.eventCallback('onComplete', () => settleTag(toM)).play();
      }
    }
    crossfade(swapNote ? el.querySelector('[data-facts]') : count, swap, { duration: dur });
  }
  wide.addEventListener('change', () => { if (!tl?.isActive()) settle(lineOf(shown)); });
  onChange((e) => {
    if (e.why === 'line') show(state.line, true);
    else if (e.why === 'preview') show(e.key, false, false);
  });

  // The static <meta description> must match the data (count, price range, size line): warn when it drifts.
  const desc = document.querySelector('meta[name="description"]')?.content || '';
  if (import.meta.env?.DEV && desc && !desc.startsWith(metaLine())) console.warn('[col-head] meta description drifted; expected:', metaLine());

  /* ---- first-visit preview: All → T-shirt PJs → All, once ---- */
  const KEY = 'ma-switch-demo';
  const seen = (() => { try { return sessionStorage.getItem(KEY); } catch { return '1'; } })();
  const demoTo = LINES.find((l) => l.slay)?.key;
  if (prefersReduced() || seen || !demoTo || state.line !== 'all') return;
  const timers = [];
  let running = false, done = false;
  const evs = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
  const y0 = scrollY;
  const onScroll = () => { if (Math.abs(scrollY - y0) > 24) stop(); };
  const off = () => { evs.forEach((t) => removeEventListener(t, stop, true)); removeEventListener('scroll', onScroll); };
  function stop() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    off();
    if (running && shown !== state.line) preview(state.line); // snap back to the real line before the tap lands
  }
  evs.forEach((t) => addEventListener(t, stop, { capture: true, passive: true }));
  addEventListener('scroll', onScroll, { passive: true });
  const start = () => {
    if (done) return;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode: plays each visit */ }
    running = true;
    const ms = dur * 1000;
    preview(demoTo);
    timers.push(setTimeout(() => preview(state.line), ms * 2)); // morph 600 ms, hold 600 ms, back 600 ms
    timers.push(setTimeout(() => { running = false; stop(); }, ms * 3 + 100));
  };
  // After LCP: the first card image has painted (or the page has loaded), then a short beat.
  const lcp = document.querySelector('[data-grid] .card__img');
  const ready = () => timers.push(setTimeout(start, 500));
  const loaded = () => (lcp && !lcp.complete ? lcp.decode().catch(() => {}).then(ready) : ready());
  if (document.readyState === 'complete') loaded(); else addEventListener('load', loaded, { once: true });
}
