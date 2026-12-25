// Shopify port: sections/duo-builder.liquid (4 piece blocks = product pickers; 5 move blocks = duo product + pair
// [two product refs, product.metafields.custom.pair]; fallback link setting = /pages/pack-of-2) + assets/duo-builder.js.
// Liquid renders the static list of the five moves (the-moves-grid); this JS enhances it into the board.
// Signature moment "Make a Move" (DESIGN-DIRECTION §4.3, collection hero). A 2 × 2 mini-board holds the four pieces.
// Tap one (it lifts 220 ms, its square rings in its colour; prompt "Now its partner"), then another: THE MOVE. The
// first king slides 10 % of a square out of its side (GSAP 520 ms, power3.out) while a chess-analysis arrow draws
// from there to its partner, routed through the gutters around every bottle and name label (SVG cubic, pathLength=1,
// 560 ms; arrowhead last 120 ms, tip just outside the partner's bottle). At +400 ms THE REVEAL (Run D1): the
// result card becomes a stage, rendered whole at once (Run D3: its two board squares, the move's name, pair, live
// price + struck compare-at and Add to Cart are all on screen from the first frame, so the card is never an empty
// box), and both cut-outs are carried by Flip from their squares onto it, each king standing on its own square at
// scale (lib/shelf.js duoHTML, no photo). The name is set at the section's h2 size on desktop (Unbounded; the §2 limit
// of two display sizes per viewport holds). The page scrolls while they fly, so price and ATC are on screen when they
// land (1440 × 900, 390 × 844, 360 × 740). Reset, or a third tap, Flips them back to their squares. Orion + Regal,
// or the same piece twice: "No named move for this pair." + /pages/pack-of-2.
// Carried squares keep their king, lifted (the cut-out at -6 % with a 2 px --piece outline and a stronger contact
// shadow; no white silhouette), so the arrow (10 px, round
// caps, shaft in the first piece's colour, head in the second's) still joins two kings. Payoff when Flip lands: a
// 2 px --piece underline draws under the name left to right in 400 ms and the kings' contact shadows fade in.
// Phones (< 1024, §4.3): head → card → bar → board, so the thumb stays on the pieces. Every card swap is anchored to
// the board (keepBoard: the page scrolls by the card's change in height, so the pieces never move under the thumb);
// a result then scrolls once so price + Add to Cart and the board's top row are in view together (reveal). Desktop
// idle card: sized to its content; each of the five named moves is a row button (mini-board + arrow) that plays it.
// URL state ?move=throne-regal renders straight to the result. Reduced motion: no lift, slide or Flip (2 px ring),
// arrow drawn at once, the pair rendered statically in the card. Facts: lib/pieces.js MOVES, prices via priceBlock().
import './section.css';
import { escapeHtml, linkAttrs, needsInput, priceBlock } from '../../lib/data.js';
import { MOVES, PIECES, moveFor, movesOf } from '../../lib/pieces.js';
import '../../styles/shelf.css';
import { duoHTML } from '../../lib/shelf.js';
import { Flip, crossfade, gsap, lenis, prefersReduced, setPiece, smoothScrollTo } from '../../lib/motion.js';

/** Squares as on the home hero (one mapping sitewide): Throne a1, Regal b1, Noble a2, Orion b2. */
const SQUARES = [
  { key: 'throne', lab: 'a1', tone: 'light' },
  { key: 'regal', lab: 'b1', tone: 'stone' },
  { key: 'noble', lab: 'a2', tone: 'stone' },
  { key: 'orion', lab: 'b2', tone: 'light' },
];
const PROMPT = { idle: 'Pick your first piece', one: 'Now its partner', two: 'Tap another piece to change it' };

/* ---------- Result card states ---------- */
/** Mini-board for an idle-card row: the 2 × 2 squares as dots, an arrow from the first piece to the second. */
const POS = { throne: [6, 6], regal: [18, 6], noble: [6, 18], orion: [18, 18] };
function mini([a, b]) {
  const [x1, y1] = POS[a]; const [x2, y2] = POS[b];
  const len = Math.hypot(x2 - x1, y2 - y1); const ux = (x2 - x1) / len; const uy = (y2 - y1) / len;
  const sx = x1 + ux * 3; const sy = y1 + uy * 3; const tx = x2 - ux * 3; const ty = y2 - uy * 3;
  const bx = tx - ux * 3.6; const by = ty - uy * 3.6;
  const f = (n) => n.toFixed(1);
  return `<svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
    ${Object.entries(POS).map(([k, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${k === a || k === b ? 2.6 : 1.4}" style="fill:var(--${k === a || k === b ? k : 'rule'})"/>`).join('')}
    <path d="M${f(sx)} ${f(sy)} L${f(bx)} ${f(by)}" style="stroke:var(--${a})" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <path d="M${f(tx)} ${f(ty)} L${f(bx - uy * 2.4)} ${f(by + ux * 2.4)} L${f(bx + uy * 2.4)} ${f(by - ux * 2.4)} Z" style="fill:var(--${b})"/>
  </svg>`;
}
function idleCard() {
  return `<div class="mam__c mam__c--idle">
    <p class="mam__oneline">${MOVES.length} named moves · tap two kings</p>
    <p class="mam__k t-label">Your move</p>
    <h3 class="mam__t">Pick two pieces</h3>
    <p class="mam__s">${MOVES.length} named moves on the board:</p>
    <ul class="mam__list mam__list--pairs mam__list--all" role="list">${MOVES.map((m) => `<li><button class="mam__row" type="button" data-play="${m.pair[0]}-${m.pair[1]}">
      <span class="mam__mini" aria-hidden="true">${mini(m.pair)}</span>
      <span class="mam__mv">${escapeHtml(m.name)}</span><span class="mam__pr">${escapeHtml(m.pairLabel)}</span><span class="mam__go" aria-hidden="true">Play →</span><span class="visually-hidden">: play this move on the board</span></button></li>`).join('')}</ul>
  </div>`;
}
function oneCard(a) {
  const p = PIECES[a];
  return `<div class="mam__c mam__c--one" data-piece="${a}">
    <p class="mam__k t-label">First piece</p>
    <h3 class="mam__t">${escapeHtml(p.name)}</h3>
    <p class="mam__s">Its named moves:</p>
    <ul class="mam__list mam__list--pairs" role="list">${movesOf(a).map((m) => {
      const other = m.pair.find((k) => k !== a);
      return `<li><span class="pdot" data-piece="${other}" aria-hidden="true"></span><span>${escapeHtml(PIECES[other].name)}</span><span class="mam__arrowtxt" aria-hidden="true">→</span><span>${escapeHtml(m.name)}</span></li>`;
    }).join('')}</ul>
  </div>`;
}
/** The reveal stage. `order` = the tapped order [first, second]: each king stands on its own square in that order, and
 *  the notation (e.g. a1 → b1) matches the arrow on the board. The pair line keeps the product's own wording. */
function moveCard(m, { order = m.pair } = {}) {
  const p = m.product;
  const [a, b] = order;
  const lab = (k) => SQUARES.find((q) => q.key === k).lab;
  return `<div class="mam__c mam__c--move" data-piece="${a}">
    <a class="mam__shot" ${linkAttrs(`/products/${m.handle}`)} tabindex="-1">${duoHTML({ ...m, pair: [a, b] }, { flip: 'mam', lazy: false })}
      <span class="mam__sqlab mam__sqlab--a board-label" aria-hidden="true">${lab(a)}</span><span class="mam__sqlab mam__sqlab--b board-label" aria-hidden="true">${lab(b)}</span></a>
    <p class="mam__k t-label">Named move <span class="mam__nota" aria-hidden="true">${lab(a)} → ${lab(b)}</span></p>
    <h3 class="mam__t"><a ${linkAttrs(`/products/${m.handle}`)}>${escapeHtml(m.name)}</a></h3>
    <p class="mam__pair">${escapeHtml(m.pairLabel)} <span>2 × 100ml</span></p>
    <div class="mam__buy">
      ${priceBlock(p, { size: 'lg' })}
      <button class="btn btn--solid mam__atc" type="button" data-atc="${escapeHtml(p?.title || m.name)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(m.name)}</span></button>
    </div>
  </div>`;
}
function noneCard(a, b) {
  return `<div class="mam__c mam__c--none">
    <p class="mam__k t-label">${escapeHtml(PIECES[a].name)} &amp; ${escapeHtml(PIECES[b].name)}</p>
    <h3 class="mam__t">No named move for this pair.</h3>
    <a class="mam__own link-underline" ${linkAttrs('/pages/pack-of-2')}>Build your own bundle <span aria-hidden="true">→</span></a>
    <p class="mam__ni">${needsInput('Bundle pricing')}</p>
  </div>`;
}

export function render() {
  return `<section class="mam" id="make-a-move" data-square="dark" aria-labelledby="mam-title">
  <div class="container mam__inner">
    <header class="mam__head">
      <p class="t-label"><span class="board-label">d</span> The builder</p>
      <h2 class="t-h2 mam__title" id="mam-title">Make a Move</h2>
      <p class="mam__lead">Tap two pieces. If they make a named move, it appears with its price.</p>
    </header>
    <div class="mam__cardwrap">
      <div class="mam__card" data-square="light" aria-live="polite" aria-atomic="true">${idleCard()}</div>
    </div>
    <div class="mam__play">
      <div class="mam__bar">
        <p class="mam__prompt" data-prompt>${PROMPT.idle}</p>
        <button class="mam__reset" type="button" data-reset disabled>Reset</button>
      </div>
      <div class="mam__board" role="group" aria-label="The four pieces">
        ${SQUARES.map((s) => `<button class="mam__sq" type="button" data-key="${s.key}" data-piece="${s.key}" data-tone="${s.tone}" aria-pressed="false">
          <span class="board-label mam__lab" aria-hidden="true">${s.lab}</span>
          <span class="mam__tag" aria-hidden="true"></span>
          <span class="piece mam__piece"><img src="${PIECES[s.key].cutout.src}" width="288" height="736" alt="" loading="lazy" decoding="async"></span>
          <span class="mam__ghost" aria-hidden="true"><img src="${PIECES[s.key].cutout.src}" width="288" height="736" alt="" loading="lazy" decoding="async"></span>
          <span class="mam__nm">${escapeHtml(PIECES[s.key].name)}</span>
        </button>`).join('')}
        <svg class="mam__arrow" aria-hidden="true" focusable="false" preserveAspectRatio="none">
          <path class="mam__shaft" pathLength="1" d="M0 0"/>
          <path class="mam__tip" d="M0 0"/>
        </svg>
      </div>
      <p class="mam__files" aria-hidden="true"><span class="board-label">a</span><span class="board-label">b</span></p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const board = el.querySelector('.mam__board');
  const sqs = [...el.querySelectorAll('.mam__sq')];
  const sqOf = (k) => sqs.find((s) => s.dataset.key === k);
  const imOf = (k) => sqOf(k).querySelector('.mam__piece img');
  const allIms = sqs.map((s) => s.querySelector('.mam__piece img'));
  const svg = el.querySelector('.mam__arrow');
  const shaft = svg.querySelector('.mam__shaft');
  const head = svg.querySelector('.mam__tip');
  const card = el.querySelector('.mam__card');
  const prompt = el.querySelector('[data-prompt]');
  const reset = el.querySelector('[data-reset]');
  const desktop = () => matchMedia('(min-width: 1024px)').matches;
  let A = null; let B = null; let arrowT = 0; let cardT = 0; let cardState = 'idle'; let cardT2 = 0;
  let carried = null; let flipTl = null; let initing = false;
  allIms.forEach((im, i) => { im.dataset.flipId = `mam-${sqs[i].dataset.key}`; });

  /* Arrow geometry: routed once per draw (no layout reads while it animates), around the kings, never through them.
     Obstacles, in board coordinates from layout offsets (transforms ignored, so a lift or slide in progress cannot
     skew them): the four bottle boxes (the cut-out's rendered box; the first piece's grown by its 8 % lift), the four
     name labels (their text box), the square labels a1–b2 and the 1 / 2 tags. Candidates are single cubics that leave
     the first bottle from its left or right side and enter the second from its left or right side (the gutters beside
     the bottles), at three heights and four bends each; every candidate is sampled and the shortest one that keeps its
     shaft ≥ stroke/2 + 4 px off every box (with the most room as the tie-break) wins. The head points along the
     path's end tangent and its tip stops 6 px outside the second bottle's box. */
  // Arrow ink per piece: its --piece colour; Throne (matte black bottle) uses its deep tone, so it never reads grey.
  const ink = (k) => (k === 'throne' ? 'var(--throne-deep)' : `var(--${k})`);
  const SW = 10; const HL = SW * 2.6; const HW = SW * 1.7; const GAP = 6; const PAD = SW / 2 + 4;
  let route = null; // the drawn route: { k, nx, d } (the first king slides along its exit side)
  const offs = (n, stop) => { let x = 0; let y = 0; for (let e = n; e && e !== stop; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y]; };
  const box = (n) => { const [x, y] = offs(n, board); return { l: x, t: y, r: x + n.offsetWidth, b: y + n.offsetHeight }; };
  function obstacles(a, b) {
    const br = board.getBoundingClientRect();
    const bottles = {}; const marks = [];
    sqs.forEach((s) => {
      const k = s.dataset.key; const piece = s.querySelector('.mam__piece');
      const bb = box(piece.querySelector('img'));
      if (k === a) bb.t -= piece.offsetHeight * 0.08; // the chosen king stands lifted
      bottles[k] = bb;
      const nm = s.querySelector('.mam__nm');
      const rg = document.createRange(); rg.selectNodeContents(nm);
      const tr = rg.getBoundingClientRect();
      if (tr.width) marks.push({ l: tr.left - br.left, t: tr.top - br.top, r: tr.right - br.left, b: tr.bottom - br.top });
      [s.querySelector('.mam__lab'), (k === a || k === b) && s.querySelector('.mam__tag')].forEach((m) => {
        if (m && m.offsetWidth) marks.push(box(m));
      });
    });
    return { bottles, marks, w: board.clientWidth, h: board.clientHeight };
  }
  // Signed distance from a point to a rect (negative inside).
  const dist = (x, y, q) => {
    const dx = Math.max(q.l - x, 0, x - q.r); const dy = Math.max(q.t - y, 0, y - q.b);
    return dx || dy ? Math.hypot(dx, dy) : -Math.min(x - q.l, q.r - x, y - q.t, q.b - y);
  };
  const bez = (p, t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]); };
  function routeFor(a, b) {
    const o = obstacles(a, b);
    const A = o.bottles[a]; const Bx = o.bottles[b];
    const all = [...Object.values(o.bottles), ...o.marks];
    const sqW = sqOf(a).offsetWidth;
    const room = (x, y, edge) => Math.min(x - edge, o.w - edge - x, y - edge, o.h - edge - y, ...all.map((q) => dist(x, y, q)));
    const H = [0.5, 0.35, 0.65, 0.2, 0.8]; const K = [0.06, 0.12, 0.24, 0.36, 0.5];
    let best = null;
    for (const sb of [-1, 1]) for (const fb of H) {
      const tipX = (sb < 0 ? Bx.l : Bx.r) + sb * GAP; const tipY = Bx.t + (Bx.b - Bx.t) * fb;
      const bx = tipX + sb * HL; const by = tipY;
      // head triangle: tip, base corners and edge midpoints (it points along -sb, into the bottle's side)
      const headPts = [[tipX, tipY], [bx, by - HW], [bx, by + HW], [(tipX + bx) / 2, by - HW / 2], [(tipX + bx) / 2, by + HW / 2], [bx, by]];
      const headRoom = Math.min(...headPts.map(([x, y]) => room(x, y, 2)));
      if (headRoom < 2) continue;
      for (const sa of [-1, 1]) for (const fa of H) for (const sl of [0.1, 0.05, 0]) {
        // the first king slides `slideD` out of this side; the shaft starts clear of the slid bottle
        const slideD = sl * sqW;
        const x0 = (sa < 0 ? A.l : A.r) + sa * (slideD + PAD + 1); const y0 = A.t + (A.b - A.t) * fa;
        for (const k1 of K) for (const k2 of K) {
          const p = [[x0, y0], [x0 + sa * k1 * sqW, y0], [bx + sb * k2 * sqW, by], [bx, by]];
          let len = 0; let min = Infinity; let prev = p[0];
          for (let i = 0; i <= 40; i += 1) {
            const q = bez(p, i / 40);
            len += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q;
            min = Math.min(min, room(q[0], q[1], PAD) - PAD);
            if (min < 0) break;
          }
          const clear = Math.min(min, headRoom - 2);
          // shortest clear route, with room to spare and the full slide preferred
          const score = clear >= 0 ? len - 3 * Math.min(clear, 16) + (0.1 - sl) * sqW * 2 : 1e6 - clear * 1e3;
          if (!best || score < best.score) best = { score, p, sa, sb, tipX, tipY, bx, by, slideD };
        }
      }
    }
    return best;
  }
  function setArrow(a, b, r = routeFor(a, b)) {
    if (!r) return;
    const { p, sb, tipX, tipY, bx, by } = r;
    const f = (n) => n.toFixed(1);
    svg.setAttribute('viewBox', `0 0 ${f(board.clientWidth)} ${f(board.clientHeight)}`);
    // The shaft runs 1 px into the head so no seam shows; its round cap stays inside the head.
    shaft.setAttribute('d', `M${f(p[0][0])} ${f(p[0][1])} C${f(p[1][0])} ${f(p[1][1])} ${f(p[2][0])} ${f(p[2][1])} ${f(bx - sb)} ${f(by)}`);
    head.setAttribute('d', `M${f(tipX)} ${f(tipY)} L${f(bx)} ${f(by - HW)} L${f(bx)} ${f(by + HW)} Z`);
    shaft.style.strokeWidth = SW;
    head.style.strokeWidth = 2;
    svg.style.setProperty('--arrow', ink(a));
    svg.style.setProperty('--arrow2', ink(b));
  }
  /** Plan the route now (so the slide knows its side), draw it when the previous arrow has retracted. */
  function plan(a, b) {
    const r = routeFor(a, b);
    route = r && { k: a, nx: r.sa, d: r.slideD };
    return r;
  }
  function drawArrow(a, b, { instant = false } = {}) {
    clearTimeout(arrowT);
    const r = plan(a, b);
    const go = () => {
      setArrow(a, b, r);
      if (instant || prefersReduced()) {
        svg.classList.add('is-instant', 'is-drawn');
        requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.remove('is-instant')));
        return;
      }
      svg.classList.remove('is-drawn');
      void svg.getBoundingClientRect();
      requestAnimationFrame(() => svg.classList.add('is-drawn'));
    };
    if (svg.classList.contains('is-drawn') && !instant && !prefersReduced()) {
      svg.classList.add('is-retract');
      svg.classList.remove('is-drawn');
      arrowT = setTimeout(() => { svg.classList.remove('is-retract'); go(); }, 220);
    } else go();
  }
  function clearArrow() {
    clearTimeout(arrowT);
    if (!svg.classList.contains('is-drawn')) return;
    svg.classList.add('is-retract');
    svg.classList.remove('is-drawn');
    arrowT = setTimeout(() => svg.classList.remove('is-retract'), 240);
  }

  /* State flag only: the order is fixed (card, then board) on phones. */
  function setOrder(two) { el.classList.toggle('is-two', two); }

  /* Phones: the card sits above the board, so a card that changes height would push the pieces away from the thumb.
     keepBoard() runs a DOM swap and scrolls by the board's shift at once, so the board stays where it was on screen. */
  const stacked = () => !desktop();
  const jump = (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }));
  function keepBoard(fn) {
    if (!stacked() || initing) return fn();
    const y0 = board.getBoundingClientRect().top;
    const out = fn();
    const dy = board.getBoundingClientRect().top - y0;
    if (Math.abs(dy) > 0.5) jump(scrollY + dy);
    return out;
  }

  /* Payoff: the move's name rises word by word and a 2 px underline in the first piece's colour draws in (400 ms). */
  /* The underline sits under the title's last line only (measured from the link's line boxes), so a wrapped name
     never has a rule running into its next line. */
  function underline() {
    const h = card.querySelector('.mam__c--move .mam__t');
    const a = h?.querySelector('a');
    if (!a) return;
    const rs = [...a.getClientRects()].filter((r) => r.width > 1);
    if (!rs.length) return;
    const last = rs.reduce((m, r) => (r.bottom > m.bottom + 1 ? r : m), rs[0]);
    const line = rs.filter((r) => Math.abs(r.bottom - last.bottom) < 2);
    const left = Math.min(...line.map((r) => r.left)); const right = Math.max(...line.map((r) => r.right));
    const hr = h.getBoundingClientRect();
    h.style.setProperty('--ul-x', `${(left - hr.left).toFixed(1)}px`);
    h.style.setProperty('--ul-w', `${(right - left).toFixed(1)}px`);
    h.style.setProperty('--ul-y', `${(last.bottom - hr.top).toFixed(1)}px`);
  }
  function land(animated) {
    const c = card.querySelector('.mam__c--move');
    if (!c) return;
    underline();
    if (animated) requestAnimationFrame(() => c.classList.add('is-landed'));
    else c.classList.add('is-landed', 'is-instant');
  }

  /* THE MOVE, part 1: the first king slides 10 % of a square out of its gutter side, along the arrow's first stretch
     (the route keeps its start clear of the slid bottle), then the arrow carries on to its partner. */
  function slide(a, b, { delay = 0, back = false } = {}) {
    const d = route && route.k === a ? route.nx * route.d : 0;
    return gsap.to(imOf(a), { x: d, y: 0, duration: 0.52, ease: 'power3.out', delay,
      ...(back ? { yoyo: true, repeat: 1, repeatDelay: 0.3 } : {}) });
  }

  /* THE MOVE, part 2: the result card is rendered whole (squares, name, pair, price, Add to Cart), then both cut-outs
     are carried by Flip from their squares onto it. The card is never blank: only the kings travel. */
  function carry(m) {
    const order = [A, B]; // the first-tapped king flies first
    const ims = order.map(imOf);
    gsap.killTweensOf(ims);
    gsap.killTweensOf(card);
    gsap.set(card, { clearProps: 'opacity,transform' });
    setOrder(true);
    // Swap first (anchored to the board on phones), then read the kings' state: the board images are still on their
    // squares, lifted and slid, at their final on-screen place after any anchoring scroll.
    keepBoard(() => { card.innerHTML = moveCard(m, { order: [A, B] }); });
    const state = Flip.getState(ims);
    m.pair.forEach((k) => sqOf(k).classList.add('is-carried'));
    gsap.set(ims, { clearProps: 'transform' });
    carried = m.pair.slice();
    const targets = order.map((k) => card.querySelector(`[data-flip-id="mam-${k}"]`)).filter(Boolean);
    el.classList.add('is-carrying');
    flipTl = Flip.from(state, { targets, duration: 0.9, ease: 'power3.inOut', stagger: 0.08, scale: true,
      onComplete: () => { el.classList.remove('is-carrying'); land(true); } });
    // The stage is in its final layout now: bring it (with its price and Add to Cart) into view while the kings fly,
    // so the camera follows them instead of scrolling after they land.
    reveal();
  }

  /* Reset / third tap: capture the carried pair in the card, then (after the DOM updates) Flip it home. */
  function captureReturn(instant) {
    flipTl?.kill(); flipTl = null;
    el.classList.remove('is-carrying', 'is-returning');
    gsap.killTweensOf(allIms);
    const keys = carried; carried = null;
    if (!keys) { gsap.set(allIms, { clearProps: 'transform' }); return null; }
    const from = [...card.querySelectorAll('[data-flip-id]')];
    const state = !instant && !prefersReduced() && from.length ? Flip.getState(from) : null;
    return () => {
      keys.forEach((k) => sqOf(k).classList.remove('is-carried'));
      gsap.set(allIms, { clearProps: 'transform' });
      if (!state) return;
      from.forEach((f) => { f.style.visibility = 'hidden'; });
      el.classList.add('is-returning');
      Flip.from(state, { targets: keys.map(imOf), duration: 0.45, ease: 'power3.inOut', scale: true,
        onComplete: () => el.classList.remove('is-returning') });
    };
  }

  function showCard(state, html, { instant = false, delay = 0, move = null } = {}) {
    clearTimeout(cardT);
    if (state === cardState) return;
    cardState = state;
    const animated = !instant && !prefersReduced();
    const swap = () => keepBoard(() => { card.innerHTML = html; if (move) land(false); });
    const run = () => {
      if (move && animated) return carry(move);
      if (state.startsWith('two:')) setOrder(true);
      return animated ? crossfade(card, swap) : swap();
    };
    if (delay && animated) cardT = setTimeout(run, delay); else run();
  }

  function syncURL() {
    const u = new URL(location.href);
    if (A && B) u.searchParams.set('move', `${A}-${B}`); else u.searchParams.delete('move');
    history.replaceState(history.state, '', u);
  }

  function update({ instant = false } = {}) {
    const back = captureReturn(instant);
    const lag = back && !instant && !prefersReduced() ? 0.45 : 0;
    sqs.forEach((s) => {
      const k = s.dataset.key;
      const isA = k === A; const isB = k === B;
      s.classList.toggle('is-a', isA);
      s.classList.toggle('is-b', isB && !isA);
      s.classList.toggle('is-twice', isA && isB);
      s.classList.toggle('is-cand', !!A && !B && k !== A && !!moveFor(A, k));
      s.setAttribute('aria-pressed', String(isA || isB));
      const role = isA && isB ? ', first and second piece' : isA ? ', first piece' : isB ? ', second piece' : '';
      s.setAttribute('aria-label', `${PIECES[k].name}${role}`);
    });
    reset.disabled = !A;
    prompt.textContent = !A ? PROMPT.idle : !B ? PROMPT.one : PROMPT.two;
    setPiece(A || null);
    if (!(A && B)) setOrder(false);
    back?.();
    if (!A) { clearArrow(); showCard('idle', idleCard(), { instant }); }
    else if (!B) { clearArrow(); showCard(`one:${A}`, oneCard(A), { instant }); }
    else {
      const m = moveFor(A, B);
      const animated = !instant && !prefersReduced();
      if (A !== B) {
        drawArrow(A, B, { instant });
        if (animated) slide(A, B, { delay: lag, back: !m });
      } else clearArrow();
      showCard(`two:${A}-${B}`, m ? moveCard(m, { order: [A, B] }) : noneCard(A, B), { instant, delay: 400 + lag * 1000, move: m });
      clearTimeout(cardT2);
      // A carried move scrolls when Flip lands (carry → onComplete); other results once the card has swapped.
      if (!instant && !(m && animated)) cardT2 = setTimeout(reveal, animated ? 460 + lag * 1000 : 0);
    }
    syncURL();
  }
  /** Bring a result into view, once. Desktop: the card's foot (price + Add to Cart). Phones (card above the board):
   *  the whole card and the board's top row if they fit; else the card's top and as much board as fits; else (short
   *  screens) price + Add to Cart whole with the board peeking below the prompt bar. */
  function reveal({ instant = false } = {}) {
    const r = card.getBoundingClientRect();
    const duration = instant || prefersReduced() ? 0 : 0.8;
    // Instant (deep link): a native jump. Lenis follows native scroll; its own immediate scrollTo can clamp to a stale
    // limit just after load, and native smoothScrollTo would glide.
    const go = (y) => (instant ? scrollTo({ top: y, behavior: 'instant' }) : smoothScrollTo(y, { duration }));
    const hdr = document.querySelector('.hdr')?.offsetHeight || 0;
    if (desktop()) {
      // Desktop: the card sits beside the board. If its foot (price, compare-at, Add to Cart) is below the fold,
      // scroll just enough to show it whole, never pushing its top under the header.
      if (r.bottom <= innerHeight - 8) return;
      const dy = Math.min(r.bottom - innerHeight + 24, r.top - (hdr + 12));
      if (dy > 4) go(scrollY + dy);
      return;
    }
    const top = hdr + 8; const foot = innerHeight - 8;
    const buy = (card.querySelector('.mam__buy, .mam__own') || card).getBoundingClientRect();
    const bt = board.getBoundingClientRect().top;
    const row1 = sqs[0].getBoundingClientRect().bottom;
    const full = row1 - foot;      // ≥ this: the board's top row is whole
    const peek = bt + 64 - foot;   // ≥ this: 64 px of the board shows under the bar
    const hi = r.top - top;        // ≤ this: the card's top is below the header
    let dy;
    if (full <= hi) dy = Math.min(Math.max(0, full), hi);
    else if (peek <= hi) dy = hi;
    else dy = Math.max(Math.min(peek, buy.top - top), buy.bottom - foot);
    if (Math.abs(dy) > 4) go(scrollY + dy);
  }

  function pick(k) {
    if (!A) { A = k; B = null; }
    else if (!B) B = k;                    // a second piece, or the same piece twice
    else if (k === A || k === B) B = null; // tap a chosen piece again: back to "Now its partner"
    else B = k;                            // a third piece replaces the second
    update();
  }

  board.addEventListener('click', (e) => {
    const s = e.target.closest('.mam__sq');
    if (s) pick(s.dataset.key);
  });
  // Idle card: each named move is a button that plays it on the board.
  card.addEventListener('click', (e) => {
    const b = e.target.closest('[data-play]');
    if (!b) return;
    const [a, c] = b.dataset.play.split('-');
    A = null; B = null; update({ instant: true });
    pick(a);
    setTimeout(() => pick(c), prefersReduced() ? 0 : 420);
    sqOf(a).focus({ preventScroll: true });
  });
  reset.addEventListener('click', () => { A = null; B = null; update(); sqs[0].focus({ preventScroll: true }); });

  // Keep the arrow on its squares when the board resizes (rotation, font load).
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { if (A && B && A !== B) setArrow(A, B, plan(A, B)); }).observe(board);
    new ResizeObserver(() => underline()).observe(card);
  }

  // "Play it on the board" from a move card further down.
  addEventListener('move:play', (e) => {
    const [a, b] = e.detail?.pair || [];
    if (!PIECES[a] || !PIECES[b]) return;
    A = null; B = null; update({ instant: true });
    const offset = -((document.querySelector('.hdr')?.offsetHeight) || 0);
    smoothScrollTo(el, { offset });
    const wait = prefersReduced() ? 0 : 900;
    setTimeout(() => { pick(a); setTimeout(() => pick(b), prefersReduced() ? 0 : 520); }, wait);
  });

  // Deep link: ?move=throne-regal renders straight to the result (no animation; the pair stands in the card).
  const q = new URL(location.href).searchParams.get('move');
  const [qa, qb] = q ? q.split('-') : [];
  if (q && PIECES[qa] && PIECES[qb]) {
    A = qa; B = qb;
    // After the page has scrolled to this section (pages/collection.js, also in a rAF), bring the stage's price and
    // Add to Cart on screen too, at once.
    requestAnimationFrame(() => { update({ instant: true }); setTimeout(() => reveal({ instant: true }), 150); });
  } else {
    // Sell-plan pass: opens in The King's Move (Throne → Regal) from first paint, price and Add to Cart on screen with no
    // wait. The arrow is held back and draws once, when the section is half in view. No scroll, URL left as it was.
    const href0 = location.href;
    A = 'throne'; B = 'regal';
    initing = true;
    update({ instant: true });
    initing = false;
    history.replaceState(history.state, '', href0);
    const still = prefersReduced();
    if (!still) {
      const sqA = sqOf('throne'); const sqB = sqOf('regal');
      const bottles = () => [...card.querySelectorAll('[data-flip-id]')];
      // Rest state: the arrow is not drawn yet and the rings are off; the card (price, Add to Cart) stays whole.
      svg.classList.add('is-instant');
      svg.classList.remove('is-drawn');
      requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.remove('is-instant')));
      sqA.classList.remove('is-a'); sqB.classList.remove('is-b');
      const playOpening = () => {
        if (A !== 'throne' || B !== 'regal') return;
        sqA.classList.add('is-a');                                        // Throne lifts, ring in its colour (220 ms)
        setTimeout(() => { if (A === 'throne' && B === 'regal') drawArrow('throne', 'regal'); }, 220); // arrow, 560 ms
        setTimeout(() => sqB.classList.add('is-b'), 220 + 560);          // Regal's ring lights
        const bs = bottles();                                            // the card's two bottles step in (about 600 ms)
        if (bs.length) gsap.fromTo(bs, { y: 18 }, { y: 0, duration: 0.6, stagger: 0.1, delay: 0.78, ease: 'power3.out', clearProps: 'transform' });
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          playOpening();
        }, { threshold: 0.6, rootMargin: '0px 0px -10% 0px' });
        io.observe(board);
      } else playOpening();
    }
  }
}
