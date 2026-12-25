// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <HeroDemo/> client component / Framer.
// V3 hero, amendment A "Narrated story" (design/v3/HERO-SPEC-A.md, approved 2026-11-15; overrides HERO-SPEC.md where
// they differ; New Leaf tokens, header, prerendered H1, waitlist sheet, tilt and autoplay rules stay as in HERO-SPEC).
// One story, read left to right: copy -> the viewer's phone (① a viewer comments a keyword, ② Pique DMs them) -> the
// creator's Pique dashboard (③ it is counted). A 3-step bar (brand.json how_it_works titles) narrates the step that is
// playing; the screen not in the step dims to 45 %, so one place moves at a time. Both screens show the same SAMPLE
// people. The phone's own comment box is the only text input; chips under the phone let the visitor comment as a viewer.
// Desktop >= 1024: copy | phone (cols 6-9) | dashboard (cols 10-12), step bar on top. 768-1023: copy on top.
// Phone < 768 (§3): a step caption line above a cropped phone; step ③ = a compact dashboard card that slides up inside
// the crop. Story tempo (autoplay) holds each step long enough to read; quick tempo answers a tap (DM <= 1.2 s).
// Autoplay: GUIDE -> LINK -> FREE while the hero is >= 50 % in view and the tab is visible; the first cycle types ~1.2 s
// after the hero is in view; any touch hands control to the visitor; resumes 8 s after the last input; leaving view
// jumps to the end frame. Autoplay is one SAMPLE viewer (@aarav.learns) end to end: their initial in the comment box,
// their comment, their DM, their tap on "Open"; the chips stay unpressed (they are the visitor's controls).
// Round 2 (blind tests): ③ shows a conversion (the viewer opens the link: Link Clicks +1; FREE: Leads +1), the DM
// banner holds >= 1.4 s on 2 lines, the screen push no longer dims the outgoing screen (no ghost at 40 %), the phone's
// step-③ card breaks out over the bezel. Reduced motion (§7): the GUIDE end frame from markup + CSS (html.rm), no
// cycling; taps swap state at once. Prerendered (ssr: true): the H1 is the LCP.
import { escapeHtml, formatNumber } from '../../lib/data.js';
import { brand, DEMO, PERSONA, KEYWORDS, COPY, STORY, avatar } from '../../lib/brand.js';
import { comment, words } from '../../lib/comment.js';
import { tickSm, send, arrow } from '../../lib/icons.js';
import { leafGlyph } from '../../lib/logo.js';
import { track } from '../../lib/track.js';
import { gsap, mm, GROW, prefersReduced, isPhone, autoType, screenStack, chatPlay, tickTo, hoverTilt } from '../../lib/motion.js';

const KWS = Object.keys(KEYWORDS);                        // guide, link, free
const SNAP = Object.entries(brand.snapshot.rows);         // [["Comments Triggered", 1248], …] SAMPLE
const [PANEL, PERIOD] = brand.snapshot.panel.split(' · ');
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const kwOf = (text) => words(text).find((w) => KEYWORDS[w]) || '';
const lineSet = (kw, who) => { const l = [...STORY.lines[kw]]; if (who === 'you') l[0] = STORY.you(KEYWORDS[kw].word); return l; };
// The conversion row step ③ is about (phone card): Leads Captured (FREE); Link Clicks (GUIDE / LINK, once opened).
const mainRow = (kw, clicked) => (KEYWORDS[kw].leads ? 2 : KEYWORDS[kw].clicks && clicked ? 3 : 1);
const deltas = (kw, clicked) => [1, 1, KEYWORDS[kw].leads ? 1 : 0, KEYWORDS[kw].clicks && clicked ? 1 : 0];

// §6 timelines, ms. Story: t = 0 when typing starts (the cycle begins LEAD earlier: card away, phone back to the Reel).
// Round 3: 200 ms a letter, the whole word held 400 ms, then it posts (R6); the banner holds ~1.1 s (R5); the typing
// dots (and, on desktop, the reply context) are already on the DM screen as it arrives and the bubble lands ~350 ms
// after the push ends, so the thread is never empty (R5); "✓ … sent by Pique" shows 700 ms before the viewer's
// "Open" tap (R3). chatPlay: w1 / w2 / w3 = waits before bubble / result / chip; each item appears LAG later.
// Quick: t = 0 at the tap; comment < 100 ms, DM bubble <= 1.2 s, the same order and "Open" tap (chip -> tap 650 ms).
const PER_CHAR = 200, HOLD = 400, LAG = 120;
function storyT(word) {
  const post = (word.length - 1) * PER_CHAR + HOLD;     // GUIDE 1,200 · LINK / FREE 1,000
  const s2 = post + 1100;                               // ② the DM banner drops (240 ms)
  const push = s2 + 240 + 1100;                         // held ~1.1 s once it has landed
  return { post, s2, push, thread: push - 200, w1: 750, w2: 300, w3: 300, press: push + 1970, s3: push + 2420, done: push + 3820 };
}
const QUICK_T = { post: 0, s2: 360, push: 480, thread: 280, w1: 660, w2: 180, w3: 240, press: 2130, s3: 2530, done: 3730 };
const LEAD = 480;
const FIRST = 1200;   // F1: the first autoplay cycle starts typing this long after the hero is >= 50 % in view
const VIEWER_I = STORY.viewer.charAt(1).toUpperCase(); // "A" (@aarav.learns) in the comment box during autoplay

const I = {
  back: '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  rail: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 4h12v16l-6-4-6 4V4Z"/></svg>',
  batt: '<svg viewBox="0 0 26 12" width="24" height="11" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor"/><rect x="2.5" y="2.5" width="16" height="7" rx="1.5" fill="currentColor"/><path d="M24 4v4" stroke="currentColor" stroke-width="1.5"/></svg>',
};
const tag = () => '<span class="tag-sample">Sample</span>';
/** Pause / play glyphs (the same .pp component as #5's control). */
export const PP_ICONS = '<svg class="pp__pause" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M7 4.5v11M13 4.5v11" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="pp__play" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6.5 4.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L7.4 4.1a.6.6 0 0 0-.9.5Z" fill="currentColor"/></svg>';
const fmt = formatNumber;
const [CAP_A, CAP_B] = DEMO.reelCaption.split('GUIDE');   // "Comment " / " and I’ll DM you my free guide."
const caption = (word = 'GUIDE', tail = CAP_B) => `${escapeHtml(CAP_A)}<span class="mark is-hit cap-kw">${word}</span><span class="cap-tail">${escapeHtml(tail)}</span>`;

/** A posted comment (phone sheet: no pill) or a dashboard row ("✓ DM sent" / "No keyword"). */
function phoneRow([text, handle], { kw = kwOf(text), posted = false, cls = '' } = {}) {
  const no = posted && !kw ? `<span class="cmt__no">${COPY.noKeyword}</span>` : '';
  return comment([text, handle], { ok: false, okHtml: no, mark: posted && kw ? [KEYWORDS[kw].word] : [], cls: `${handle === '@you' ? 'cmt--you ' : ''}${posted ? 'is-posted ' : ''}${cls}` });
}
function dashRow([text, handle], { kw = kwOf(text), fresh = false, cls = '' } = {}) {
  if (!kw) return comment([text, handle], { okHtml: `<span class="db__no">${STORY.noKeyword}</span>`, mark: [], cls });
  return comment([text, handle], { mark: [KEYWORDS[kw].word], cls: `${fresh ? 'is-fresh ' : 'is-sent '}${cls}` });
}

/** One DM screen, filled per keyword (GUIDE in the markup = the reduced-motion end frame). */
function dmThread(kw = 'guide') {
  const K = KEYWORDS[kw];
  return `<li class="dm__ctx">${COPY.replying} · <span class="mark is-hit dm__kw">${K.word}</span></li>
<li class="dm__dots" hidden aria-hidden="true"><i></i><i></i><i></i></li>
<li class="dm__in">${escapeHtml(K.dm)}</li>
<li class="dm__card"${K.reply ? ' hidden' : ''}><span class="dm__card-t"><b>${escapeHtml(K.card?.title || '')}</b><span>${escapeHtml(K.card?.sub || '')}</span></span><a class="dm__open" href="#" data-track="demo_link_tap" data-track-kw="${kw}">Open</a></li>
<li class="dm__out"${K.reply ? '' : ' hidden'}>${escapeHtml(KEYWORDS.free.reply)}</li>
<li class="dm__sys"><span class="dm__chip">${tickSm}${escapeHtml(K.chip)}</span></li>`;
}


/* The hero's screens as markup functions, exported so #5 how-it-works builds its stage from the SAME pieces (one source,
   no fork; 6b fix round 1, M3). Defaults = the hero's own markup (GUIDE end frame), byte for byte. */
const HERO_POST = [KEYWORDS.guide.word, STORY.viewer];
/** The viewer's phone: Reel (caption, comments, comment box) + DM screen. `idp` keeps ids unique per page section. */
export function phoneScreen({ kw = 'guide', post = HERO_POST, postCls = 'is-rmonly', idp = 'hd', me = VIEWER_I } = {}) {
  const K = KEYWORDS[kw], tail = STORY.captionTail[kw] ?? CAP_B;
  return `<div class="ph" role="group" aria-label="Sample phone: a viewer’s view of ${PERSONA.name}’s Reel and DMs. ${COPY.notInstagram}.">
  <div class="ph__screen">
    <div class="ph__status" aria-hidden="true"><span class="ph__time">9:41</span><i class="ph__island"></i>${I.batt}</div>
    <div class="ph__banner" aria-hidden="true">${avatar(28, { alt: '' })}<span class="ph__banner-t"><b>${PERSONA.handle.slice(1)}</b><span class="ph__banner-m">${escapeHtml(K.dm)}</span></span></div>
    <div class="ph__stack">
      <div class="scr scr--reel" data-screen="reel">
        <div class="scr__head">${avatar(32, { cls: 'scr__av' })}<span class="scr__who"><span class="scr__h">${PERSONA.handle}</span><span class="scr__cap">${caption(K.word, tail)}</span></span></div>
        <div class="reel"><span class="reel__label">Reel</span><p class="reel__cap">${caption(K.word, tail)}</p><span class="reel__rail">${I.rail}</span></div>
        <div class="sheet"><p class="sheet__t">Comments</p><ul class="sheet__rows" role="list">${phoneRow(post, { posted: true, cls: postCls })}${STORY.people.map((c) => phoneRow(c)).join('')}</ul></div>
        <form class="comp" action="#" autocomplete="off">
          <span class="comp__av" aria-hidden="true">${me}</span>
          <label class="visually-hidden" for="${idp}-input">Comment on the sample Reel as a viewer (try GUIDE, LINK or FREE)</label>
          <input class="comp__in" id="${idp}-input" name="comment" type="text" inputmode="text" enterkeyhint="send" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="${STORY.commentBox}">
          <button class="comp__send" type="submit" aria-label="Post the comment">${send}</button>
        </form>
      </div>
      <div class="scr scr--dm" data-screen="dm">
        <div class="scr__head"><button class="scr__back" type="button" aria-label="Back to the Reel" data-track="demo_back">${I.back}</button>${avatar(28, { alt: '' })}<span class="scr__who"><span class="scr__h">${PERSONA.handle.slice(1)}</span><span class="scr__ctx">${COPY.replying} · <span class="mark is-hit dm__kw">${K.word}</span></span></span></div>
        <div class="dm-win"><ol class="dm" role="list">${dmThread(kw)}</ol></div>
        <div class="comp comp--dm" aria-hidden="true"><span class="comp__ph">Message…</span></div>
      </div>
    </div>
  </div>
</div>`;
}
/** Phone step ③: the dark dashboard card with one row (`row` = Campaign Snapshot index) and its +1. */
export function ph3Card(row = 3) {
  return `<div class="ph3"><p class="ph3__t">${leafGlyph.replace('btn__leaf', 'ph3__leaf')}<span>${STORY.dashLabel}</span>${tag()}</p><p class="ph3__r"><span class="ph3__l">${escapeHtml(SNAP[row][0])}</span><span class="ph3__n"><span class="num ph3__a">${fmt(SNAP[row][1])}</span>${arrow.replace('btn__arrow', 'ph3__arr')}<span class="num ph3__b">${fmt(SNAP[row][1] + 1)}</span></span><span class="ph3__d">+1</span></p></div>`;
}
/** The creator's dashboard: Campaign Snapshot (`moves` = rows that carry a +1 end value) + "Comments on this Reel". */
export function dashCard({ post = HERO_POST, postCls = 'is-rmonly is-hit', moves = [0, 1, 3] } = {}) {
  return `<div class="db" role="group" aria-label="Sample Pique dashboard">
  <p class="db__t"><b>${escapeHtml(PANEL)}</b> · ${escapeHtml(PERIOD || '')}</p>
  <dl class="db__snap">${SNAP.map(([label, v], i) => `<div class="db__r" data-r="${i}"><dt class="db__l">${escapeHtml(label)}</dt><dd class="db__v"><span class="num db__d" aria-hidden="true">+1</span><span class="num db__n" data-snap="${i}" data-v="${v}">${fmt(v)}</span>${moves.includes(i) ? `<span class="num db__n db__rm" aria-hidden="true">${fmt(v + 1)}</span>` : ''}</dd></div>`).join('')}</dl>
  <p class="db__t db__t--c"><b>${COPY.windowTitle}</b></p>
  <ul class="db__rows" role="list">${dashRow(post, { fresh: true, cls: postCls })}${STORY.people.map((c) => dashRow(c)).join('')}</ul>
</div>`;
}

export function render() {
  const L = STORY.lines.guide;
  return `
<section class="hd" id="top" data-section="hero-demo" data-step="0" aria-labelledby="hd-title">
  <div class="hd__grid">
    <div class="hd__copy">
      <p class="hd__eyebrow eyebrow"><span class="hd__soon">${escapeHtml(brand.status)} · </span>${COPY.eyebrow}</p>
      <h1 class="hd__h1" id="hd-title">${escapeHtml(brand.headline)}</h1>
      <p class="hd__sub">${escapeHtml(brand.subhead)}</p>
      <a class="btn hd__join" href="#waitlist" data-join data-track="cta_waitlist_hero">${leafGlyph}${escapeHtml(brand.cta)}</a>
      <p class="hd__more"><span>${escapeHtml(brand.businessModel[0])}</span><span aria-hidden="true">·</span><a class="tlink" href="#how-it-works" data-track="cta_how_hero">${COPY.howLink}&nbsp;<span aria-hidden="true">↓</span></a></p>
    </div>

    <ol class="st" role="list" aria-label="How it works, sample demo">${brand.steps.map((s, i) => `<li class="st__i" data-st="up"><span class="st__top"><span class="st__n" aria-hidden="true"><span>${s.step}</span>${tickSm}</span><span class="st__h">${escapeHtml(STORY.titles[i])}</span></span><span class="st__l">${escapeHtml(L[i])}</span><i class="st__bar" aria-hidden="true"><i></i></i></li>`).join('')}</ol>
    <p class="hd__cap"><span class="cap__n" aria-hidden="true">1</span><span class="cap__t">${escapeHtml(L[0])}</span><span class="cap__t cap__t--rm" aria-hidden="true">${escapeHtml(L[2])}</span></p>

    <p class="hd__lab hd__lab--ph">${STORY.phoneLabel} ${tag()}</p>
    <button class="pp hd__pp" type="button" aria-label="${STORY.pause}" data-state="pause" data-track="demo_pause" data-track-state="pause">${PP_ICONS}</button>
    <div class="hd__stage">
      <div class="ph-wrap">
        ${phoneScreen()}
        ${ph3Card()}
      </div>
    </div>
    <div class="hd__try">
      <p class="hd__try-t" id="hd-try">${STORY.tryLabel}</p>
      <div class="hd__chips" role="group" aria-labelledby="hd-try">${KWS.map((k) => `<button class="chip" type="button" data-kw="${k}" aria-pressed="false" data-track="demo_keyword" data-track-kw="${k}" data-track-source="chip"><span class="chip__in">${tickSm.replace('<svg', '<svg class="chip__tick"')}${KEYWORDS[k].word}</span></button>`).join('')}</div>
    </div>

    <p class="hd__lab hd__lab--db">${STORY.dashLabel} ${tag()}</p>
    <div class="hd__dash">
      ${dashCard()}
    </div>
  </div>
</section>`;
}

/** Later sections (recipe cards, PAGE-PLAN #4) load a keyword into the hero: setKeyword('link', { source: 'recipe' }). */
let api = null;
export const setKeyword = (kw, opts) => api?.set(kw, opts);

export function mount(el) {
  const q = (s, r = el) => r.querySelector(s);
  const qa = (s, r = el) => [...r.querySelectorAll(s)];
  const rm = prefersReduced();
  const html = document.documentElement;
  const input = q('.comp__in');
  const form = q('form.comp');
  const chips = qa('.chip');
  const phList = q('.sheet__rows');
  const dbList = q('.db__rows');
  const thread = q('.dm');
  const banner = q('.ph__banner');
  const ph3 = q('.ph3');
  const open = q('.dm__open');
  const pp = q('.hd__pp');
  const LI = qa('.st__i');
  const compAv = q('.comp__av');
  const capN = q('.cap__n'), capT = q('.cap__t');
  const T = { ctx: q('.dm__ctx'), dots: q('.dm__dots'), dmIn: q('.dm__in'), card: q('.dm__card'), out: q('.dm__out'), sys: q('.dm__sys') };
  // F7: the outgoing screen keeps full opacity while it slides (dim 1): a dimmed Reel showed as faint green ghosts.
  const screens = screenStack(q('.ph__stack'), { duration: 0.32, back: 0.24, dim: 1 });
  qa('.is-rmonly').forEach((n) => n.remove());
  q('.cap__t--rm').remove();
  el.classList.add('is-live');

  // Rows in both lists are stacked by transform (absolute, y = index × pitch), so a new row at the top moves the others
  // without a layout change (CLS 0); the last row slides out under the list's bottom edge (phone) or fade (dashboard).
  const pitch = (list) => { const r = q('.cmt', list); return r ? r.offsetHeight + (parseFloat(getComputedStyle(list).rowGap) || 0) : 0; };
  const placeAll = (list) => { const p = pitch(list); qa('.cmt', list).forEach((r, i) => { gsap.killTweensOf(r); gsap.set(r, { y: i * p, opacity: 1 }); }); };
  const placeInit = () => { placeAll(phList); placeAll(dbList); };
  placeInit();

  let current = '';        // keyword shown ('' = rest)
  let who = 'viewer';      // 'viewer' (autoplay SAMPLE viewer) | 'you' (the visitor)
  let said = '';           // the comment text
  let lastKw = '';         // autoplay picks the next keyword after this one
  let phase = 0;           // step on screen (0 rest, 1–3, 4 done, 'n' no keyword)
  let token = 0;           // bumps cancel every queued beat
  let playing = false;
  let clicked = false;     // GUIDE / LINK: "Open" was tapped (visitor) or pressed (story, end of ②)
  let lift = 0;            // phone: px the DM thread moved up to make room for the step-③ card
  let ctl = null;
  let holdUntil = 0;       // autoplay waits until this time (a visitor's input, a recipe card, the comment box)
  let paused = false;      // 6b fix M7: the visitor paused the demo (WCAG 2.2.2)
  const timers = new Set();
  const at = (t0, ms, fn) => { const my = token; const t = setTimeout(() => { timers.delete(t); if (my === token) fn(); }, Math.max(0, t0 + ms - performance.now())); timers.add(t); };
  const later = (fn, ms) => at(performance.now(), ms, fn);
  const instantly = (fn) => { el.classList.add('is-instant'); fn(); el.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-instant'))); };
  // F3: chips show a pressed state only for the visitor's own choice; autoplay never presses them.
  const setChips = (kw) => chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kw === kw)));
  // F2: the comment box shows whoever is commenting: the autoplay viewer's initial, or "Y" once the visitor acts.
  const setWho = (by) => { compAv.textContent = by === 'you' ? 'Y' : VIEWER_I; compAv.classList.toggle('is-you', by === 'you'); };

  // ---- Narrator: step bar (desktop) + step caption line (phone). CSS dims the screen not in the step (data-step). ----
  let lines = STORY.lines.guide;
  function setLines(L) {
    if (L.join() === lines.join()) return;
    lines = L;
    LI.forEach((li, i) => { q('.st__l', li).textContent = L[i]; });
  }
  // R11: each step change sweeps a spearmint underline under the active line (CSS, 280 ms; desktop: data-st="on").
  const sweep = (on) => { capT.classList.remove('is-sweep'); if (on) { capT.offsetWidth; capT.classList.add('is-sweep'); } };
  function capLine(i, quiet, on = true) {
    const txt = lines[i];
    if (capT.textContent === txt && capN.textContent === String(i + 1)) { if (!on) sweep(false); return; }
    capN.textContent = String(i + 1);
    capT.textContent = txt;
    sweep(on && !quiet);
    if (!quiet && !rm && isPhone()) gsap.fromTo([capN, capT], { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: GROW, stagger: 0.03 });
  }
  function narrate(k, dur = 0, { quiet = false } = {}) {
    phase = k;
    el.dataset.step = String(k);
    const state = (n) => (k === 'n' ? (n === 1 ? 'done' : 'off') : n < k ? 'done' : n === k ? 'on' : 'up');
    LI.forEach((li, i) => {
      const s = state(i + 1);
      if (li.dataset.st === s) return;
      if (s === 'on') { li.style.setProperty('--dur', `${Math.max(0, dur)}ms`); if (li.dataset.st !== 'up') { li.dataset.st = 'up'; li.offsetWidth; } }
      li.dataset.st = s;
    });
    capLine(k === 'n' ? 0 : Math.min(Math.max(k, 1), 3) - 1, quiet, k === 'n' || (k >= 1 && k <= 3));
  }

  // ---- Phone: posted comment, caption keyword, DM thread ----
  function post(text, kw, { instant = false, quick = false } = {}) {
    const tpl = document.createElement('template');
    tpl.innerHTML = phoneRow([text, who === 'you' ? '@you' : STORY.viewer], { kw, posted: true });
    const row = tpl.content.firstElementChild;
    phList.prepend(row);
    input.value = '';
    el.classList.remove('has-val');
    const p = pitch(phList);
    qa('.cmt', phList).forEach((r, i) => {
      gsap.killTweensOf(r);
      if (instant || rm) gsap.set(r, { y: i * p });
      else if (r !== row) gsap.to(r, { y: i * p, duration: quick ? 0.14 : 0.24, ease: GROW });
    });
    if (instant || rm) { if (kw) row.classList.add('is-hit'); return row; }
    // R6: the rows below make room first, then the new comment grows in, in the space they left, under the "Comments"
    // heading (it never slides over the heading or another row's text).
    gsap.fromTo(row, { y: 0, opacity: 0, scale: 0.97, transformOrigin: '50% 0%' }, { opacity: 1, scale: 1, duration: 0.24, delay: quick ? 0.07 : 0.18, ease: GROW,
      onStart: () => { if (kw) row.classList.add('is-hit'); } });
    return row;
  }
  function unpost(animate) {
    const mine = qa('.is-posted', phList);
    if (!mine.length) return;
    mine.forEach((r) => { gsap.killTweensOf(r); r.remove(); });
    const p = pitch(phList);
    qa('.cmt', phList).forEach((r, i) => (animate ? gsap.to(r, { y: i * p, duration: 0.18, ease: GROW, overwrite: 'auto' }) : gsap.set(r, { y: i * p })));
  }
  function setCaption(kw, instant) {
    const word = KEYWORDS[kw].word;
    const marks = qa('.cap-kw');
    if (marks[0].textContent === word) return;
    const tail = STORY.captionTail[kw] ?? CAP_B;
    const setTail = () => qa('.cap-tail').forEach((t) => { t.textContent = tail; });
    if (instant || rm) { marks.forEach((m) => { m.textContent = word; }); setTail(); return; }
    // The mark leaves (180 ms, from the right), the word changes, the mark grows back under the new keyword.
    marks.forEach((m) => m.classList.remove('is-hit'));
    later(() => { marks.forEach((m) => { m.textContent = word; m.classList.add('is-hit'); }); setTail(); }, 200);
  }
  function fill(kw) {
    const K = KEYWORDS[kw];
    qa('.dm__kw').forEach((n) => { n.textContent = K.word; });
    T.dmIn.textContent = K.dm;
    q('.ph__banner-m').textContent = K.dm;
    q('.dm__card-t b').textContent = K.card?.title || '';
    q('.dm__card-t span').textContent = K.card?.sub || '';
    open.dataset.trackKw = kw;
    open.classList.remove('is-pressed', 'is-touch');
    q('.dm__chip').innerHTML = `${tickSm}${escapeHtml(K.chip)}`;
  }
  const resultEl = (kw) => (KEYWORDS[kw].reply ? T.out : T.card);
  // The DM thread keeps its final layout; only opacity / transform change (chatPlay), so the thread never shifts.
  function prepThread(kw, { visible = false } = {}) {
    fill(kw);
    const r = resultEl(kw);
    T.out.hidden = r !== T.out;
    T.card.hidden = r !== T.card;
    T.dots.hidden = true;
    const items = [T.ctx, T.dmIn, T.sys, T.card, T.out];
    gsap.killTweensOf([...items, thread]);
    gsap.set(thread, { y: 0 });
    gsap.set(items, visible ? { clearProps: 'transform,opacity,visibility' } : { opacity: 0, y: 0, clearProps: 'visibility' });
  }
  // The notification banner is an opaque card that slides in from above the screen (no fade, so nothing shows through).
  const showBanner = () => gsap.fromTo(banner, { y: 0, yPercent: -200 }, { yPercent: 0, duration: 0.24, ease: GROW });
  const hideBanner = (instant) => { gsap.killTweensOf(banner); gsap.to(banner, { y: 0, yPercent: -200, duration: instant || rm ? 0 : 0.2, ease: 'power2.in' }); };
  // F5: the viewer taps "Open"; ③ counts the click. R4: the press is momentary (ink fill + squeeze), then the button
  // returns to its normal look.
  const press = (animate = false) => {
    clicked = true;
    if (!animate || rm) return;
    open.classList.add('is-pressed');
    gsap.timeline().to(open, { scale: 0.9, duration: 0.1, ease: 'power2.out' }).to(open, { scale: 1, duration: 0.24, ease: GROW });
    setTimeout(() => open.classList.remove('is-pressed', 'is-touch'), 360);
  };
  // 6b polish (a): the viewer's finger lands on "Open" (a soft ink dot) TOUCH ms before the press, so the tap is seen;
  // the press then ripples it out. Autoplay and quick tempo alike; a visitor's own tap needs no dot.
  const TOUCH = 400;
  const touch = () => { if (!rm) open.classList.add('is-touch'); };

  // ---- Phone ③: the creator's dashboard as its own dark card (R9) over the middle-lower part of the crop ----
  // One row: the conversion (Link Clicks / Leads Captured) with a big spearmint "+1".
  function ph3Fill(kw) {
    const i = mainRow(kw, clicked), [label, base] = SNAP[i];
    const r = q('.ph3__r', ph3);
    q('.ph3__l', r).textContent = label;
    q('.ph3__a', r).textContent = fmt(base);
    q('.ph3__b', r).textContent = fmt(base + 1);
  }
  // The card covers the bottom of the crop, so the DM thread (an <ol> bottom-anchored in a clipping window) lifts by
  // the card's footprint in the same 320 ms: the card always lands in empty room, never over DM text. Short phones
  // (no room for the whole thread above the card): the result card / reply and the "✓ … sent" chip, already read in ②,
  // fade out first, and the DM bubble alone stays above the card, its first line clear of the top fade.
  let faded = [];
  const vis = (n) => !n.hidden && n.getBoundingClientRect().height > 0;
  // The card sits over the middle-lower part of the crop. The result card / reply and the "✓ … sent by Pique" chip
  // (read during ②) fade out first, so the card never lands on DM text; the DM bubble stays above it (the thread lifts
  // if needed, its first line kept clear of the top fade).
  function ph3Show(kw, { instant = false } = {}) {
    ph3Fill(kw);
    const now = !!(instant || rm);
    const rows = qa('.ph3__r', ph3);
    const fadeTop = thread.parentElement.getBoundingClientRect().top + 8;
    const items = [T.dmIn, resultEl(kw), T.sys].filter(vis);
    const bubble = T.dmIn.getBoundingClientRect();
    const cardTop = ph3.offsetParent.getBoundingClientRect().top + ph3.offsetTop;
    lift = Math.max(0, Math.min(Math.ceil(bubble.bottom + 8 - cardTop), Math.floor(bubble.top - fadeTop)));
    faded = items.slice(1);
    el.classList.add('has-ph3');
    gsap.killTweensOf([ph3, thread, ...faded]);
    if (now) { gsap.set(faded, { autoAlpha: 0 }); gsap.set(thread, { y: -lift }); gsap.set(ph3, { autoAlpha: 1, y: 0 }); rows.forEach((r) => r.classList.add('is-up')); return; }
    // Fade 140 ms, lift 280 ms from 100 ms, card from 180 ms: the phone part settles inside the step-change window.
    gsap.to(faded, { autoAlpha: 0, duration: 0.14, ease: 'power2.out' });
    gsap.to(thread, { y: -lift, duration: 0.28, delay: 0.1, ease: GROW });
    rows.forEach((r) => r.classList.remove('is-up'));
    // The card rises 16 px into the room the faded items left (it never crosses DM text), then its number ticks.
    gsap.fromTo(ph3, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.3, delay: 0.18, ease: GROW, onComplete: () => rows.forEach((r) => r.classList.add('is-up')) });
  }
  function ph3Hide(animate) {
    if (!el.classList.contains('has-ph3')) return 0;
    el.classList.remove('has-ph3');
    gsap.killTweensOf(ph3);
    lift = 0;
    // The thread and any faded items return once the DM screen has left (prepThread also resets them).
    if (!animate || rm) { gsap.set(ph3, { autoAlpha: 0, y: 16 }); return 0; }
    gsap.to(ph3, { autoAlpha: 0, y: 16, duration: 0.24, ease: 'power2.in' });
    return 240;
  }

  // ---- Dashboard ③: the viewer's row slides in at the top (rows below move down first; no overlap), cells tick +1 ----
  const cell = (i) => q(`.db__r[data-r="${i}"]`);
  function tick(i, on, instant) {
    const n = q('[data-snap]', cell(i)), base = SNAP[i][1];
    tickTo(n, on ? base + 1 : base, { duration: instant || rm ? 0 : 0.32, format: fmt });
    cell(i).classList.toggle('is-up', on);
  }
  function dashIn(kw, { instant = false } = {}) {
    const tpl = document.createElement('template');
    tpl.innerHTML = dashRow([said, who === 'you' ? '@you' : STORY.viewer], { kw, fresh: true });
    const row = tpl.content.firstElementChild;
    const p = pitch(dbList);
    const rows = qa('.cmt', dbList);
    dbList.prepend(row);
    const d = deltas(kw, clicked);
    if (instant || rm) {
      rows.forEach((r, i) => { gsap.killTweensOf(r); gsap.set(r, { y: (i + 1) * p, opacity: i < 2 ? 1 : 0 }); });
      gsap.set(row, { y: 0, opacity: 1 }); row.classList.add('is-hit');
      d.forEach((v, i) => tick(i, !!v, true));
      return;
    }
    gsap.set(row, { y: 0, opacity: 0 });
    // F11: the row pushed past the third slot fades out visibly as it leaves (under the list's bottom fade).
    rows.forEach((r, i) => gsap.to(r, { y: (i + 1) * p, duration: 0.32, ease: GROW }));
    rows.slice(2).forEach((r) => gsap.to(r, { opacity: 0, duration: 0.5, ease: 'power1.out' }));
    later(() => { gsap.fromTo(row, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.24, ease: GROW }); row.classList.add('is-hit'); }, 260);
    later(() => { tick(0, true); tick(1, true); }, 420);
    later(() => { if (d[2]) tick(2, true); if (d[3]) tick(3, true); }, 540);
  }
  function dashBase() {
    qa('.is-fresh', dbList).forEach((r) => { gsap.killTweensOf(r); r.remove(); });
    placeAll(dbList);
    SNAP.forEach((_, i) => tick(i, false, true));
  }

  /** Back to rest: the phone on the Reel with the 3 SAMPLE comments, the dashboard at the brief numbers, steps upcoming. */
  function reset({ animate = false } = {}) {
    token++; timers.forEach(clearTimeout); timers.clear(); ctl?.abort(); playing = false;
    current = ''; clicked = false;
    setChips('');
    hideBanner(!animate);
    const away = ph3Hide(animate);
    unpost(animate && screens.current === 'reel');
    if (away) later(() => screens.go('reel'), away); else screens.go('reel', { instant: !animate });
    return away;
  }

  /** §6: one story, one keyword. tempo 'story' (autoplay, starts LEAD before the typing) or 'quick' (a tap). */
  function run(kw, { by = 'you', text, source = 'chip', tempo = 'quick' } = {}) {
    const K = KEYWORDS[kw];
    // 6b fix M6: demo_keyword = the visitor's input only (typed, recipe; chips push it from their data-track);
    // the autoplay pushes demo_autoplay.
    if (source === 'auto') track('demo_autoplay', { kw }); else if (source !== 'chip') track('demo_keyword', { kw, source });
    if (rm) return end(kw, { by, text });
    const story = tempo === 'story';
    const TT = story ? storyT(K.word) : QUICK_T;
    reset({ animate: story });
    who = by; said = text || K.word; current = kw; lastKw = kw; playing = true;
    setWho(by);
    const t0 = performance.now() + (story ? LEAD : 0);
    setLines(lineSet(kw, by));
    narrate(1, (story ? LEAD : 0) + TT.s2);
    // The dashboard swaps back to the brief numbers once it has dimmed (story), or at once (a tap).
    if (story) later(dashBase, 330); else dashBase();
    at(t0, 0, () => setCaption(kw, !story));
    at(t0, TT.post, () => { post(said, kw, { quick: !story }); if (by === 'you') setChips(kw); });
    at(t0, TT.s2, () => {
      narrate(2, TT.s3 - TT.s2);
      prepThread(kw);
      showBanner();
    });
    at(t0, TT.push, () => { hideBanner(); screens.go('dm'); });
    at(t0, TT.thread, () => {
      const r = resultEl(kw);
      ctl = new AbortController();
      const phone = isPhone();
      // The dots (and the reply context) come first, so the DM screen arrives with them already showing (R5).
      chatPlay(thread, [
        { el: T.dots, dots: 1 },
        ...(phone ? [] : [{ el: T.ctx }]),
        { el: T.dmIn, from: 'in', replace: T.dots, wait: TT.w1 },
        r === T.out ? { el: r, from: 'out', wait: TT.w2 } : { el: r, rise: 8, wait: TT.w2 },
        { el: T.sys, chip: true, wait: TT.w3 },
      ], { signal: ctl.signal, lag: LAG / 1000, fade: 0.08, t0: t0 + TT.thread });
    });
    // GUIDE / LINK: the viewer taps "Open" while the phone still has the stage, so ③ can count it. Both tempos; if the
    // visitor tapped "Open" first, it is counted once.
    if (K.clicks) {
      at(t0, TT.press - TOUCH, () => { if (!clicked) touch(); });
      at(t0, TT.press, () => { if (!clicked) press(true); });
    }
    at(t0, TT.s3, () => {
      narrate(3, TT.done - TT.s3);
      if (isPhone()) { dashIn(kw, { instant: true }); ph3Show(kw); } else dashIn(kw);
    });
    at(t0, TT.done, () => { narrate(4); playing = false; });
  }

  /** The end frame of a keyword, at once (reduced motion, off-screen jump, breakpoint change). */
  function end(kw, { by = who, text } = {}) {
    instantly(() => {
      reset();
      dashBase();
      who = by; said = text || KEYWORDS[kw].word; current = kw; lastKw = kw;
      setWho(by);
      if (KEYWORDS[kw].clicks) clicked = true;
      setLines(lineSet(kw, by));
      setCaption(kw, true);
      post(said, kw, { instant: true });
      setChips(by === 'you' ? kw : '');
      prepThread(kw, { visible: true });
      if (clicked) press();
      hideBanner(true);
      screens.go('dm', { instant: true });
      dashIn(kw, { instant: true });
      narrate(4, 0, { quiet: true });
      if (isPhone()) ph3Show(kw, { instant: true });
    });
  }

  /** §5b: no keyword. The comment posts as a plain row, steps ② ③ grey out, the dashboard stays dim and unchanged. */
  function nomatch(text) {
    reset();
    dashBase();
    who = 'you'; said = text;
    setWho('you');
    setLines(STORY.none(text));
    narrate('n');
    post(text, '');
    later(() => capLine(2), rm ? 0 : 900);
    track('demo_nomatch', { text_length: text.length });
  }

  const settle = () => { if (playing && current) end(current); };

  // ---- Visitor input: the phone's comment box (Enter / send) and the chips under the phone ----
  // 6b fix L1: a tap or focus on the comment box takes over at once: a running autoplay story stops, any text the
  // autoplay left is cleared (the visitor's own text is kept) and the autoplay waits 8 s after the last input.
  let mine = false;
  const takeOver = () => {
    holdUntil = performance.now() + 8000;
    if (playing && who === 'viewer') { reset(); dashBase(); narrate(0, 0, { quiet: true }); setChips(''); }
    if (!mine && input.value) { input.value = ''; el.classList.remove('has-val'); }
    setWho('you');
  };
  input.addEventListener('pointerdown', takeOver);
  input.addEventListener('input', (e) => { if (e.isTrusted) mine = !!input.value; holdUntil = performance.now() + 8000; el.classList.toggle('has-val', !!input.value.trim()); });
  input.addEventListener('focus', () => { el.classList.add('has-focus'); takeOver(); keyboardFit(); });
  input.addEventListener('blur', () => el.classList.remove('has-focus'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim().slice(0, 18), v = norm(raw);
    if (!raw) return;
    mine = false;
    if (KEYWORDS[v]) run(v, { by: 'you', text: raw, source: 'typed' });
    else nomatch(raw);
    if (isPhone()) input.blur();
  });
  chips.forEach((b) => b.addEventListener('click', () => run(b.dataset.kw, { by: 'you', source: 'chip' })));
  q('.scr__back').addEventListener('click', () => screens.go('reel'));
  open.addEventListener('click', (e) => {
    e.preventDefault();
    if (!current || !KEYWORDS[current].clicks || clicked) return;
    press(true);
    // After ③ the click counts at once; before it, ③ counts it.
    if (phase === 3 || phase === 4) {
      tick(3, true, rm);
      if (el.classList.contains('has-ph3')) { ph3Fill(current); q('.ph3__r', ph3).classList.add('is-up'); }
    }
  });

  // Phone keyboard: keep the comment box inside the visual viewport.
  function keyboardFit() {
    if (!isPhone() || !window.visualViewport) return;
    setTimeout(() => {
      const f = form.getBoundingClientRect();
      const delta = f.bottom - (visualViewport.height - 12);
      if (Math.abs(delta) > 4) window.scrollBy({ top: delta, behavior: rm ? 'auto' : 'smooth' });
    }, 320);
  }

  // 6b: a recipe card (#4) loads its keyword here. It counts as the visitor's input: a word the autoplay is typing is
  // dropped and the autoplay waits 8 s after it (the same rule as a tap), so it never overrides the recipe's payoff.
  api = {
    set(kw, { source = 'recipe' } = {}) {
      if (!KEYWORDS[kw]) return;
      holdUntil = performance.now() + 8000;
      el.dispatchEvent(new Event('pointerdown'));
      run(kw, { by: 'you', source });
    },
  };

  if (rm) { end('guide', { by: 'viewer' }); return; }

  // Breakpoint change: the phone and desktop ③ differ, so a shown keyword re-renders its end frame at once.
  const onBp = () => { placeInit(); if (current) end(current); };
  matchMedia('(max-width: 767px)').addEventListener('change', onBp);
  matchMedia('(min-width: 768px)').addEventListener('change', placeInit);

  // Off-screen (< 10 % in view) or tab hidden: no work; a running story jumps to its end frame.
  new IntersectionObserver(([e]) => { if (e.intersectionRatio < 0.1) settle(); }, { threshold: [0, 0.1] }).observe(el);
  document.addEventListener('visibilitychange', () => { if (document.hidden) settle(); });

  // Load: the phone settles into its rest pose (turned toward the dashboard) once fonts are ready (cap 800 ms).
  const ph = q('.ph');
  const ready = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 800))]);
  mm.add({ desk: '(min-width: 1024px)', tab: '(min-width: 768px) and (max-width: 1023px)', phone: '(max-width: 767px)' }, (ctx) => {
    const { desk, phone } = ctx.conditions;
    let untilt = () => {};
    ready.then(() => {
      gsap.fromTo(ph, desk ? { y: 20, rotationX: 8, rotationY: 10, transformPerspective: 1400 } : { y: phone ? 12 : 16, rotationX: 0, rotationY: 0 },
        { y: 0, rotationX: desk ? 2 : 0, rotationY: desk ? 6 : 0, duration: 0.6, ease: GROW,
          onComplete: () => { if (desk) untilt = hoverTilt(q('.hd__stage'), { target: ph, rest: { rx: 2, ry: 6 } }); } });
      if (!phone) gsap.fromTo(q('.db'), { y: 8 }, { y: 0, duration: 0.6, ease: GROW, delay: 0.08, clearProps: 'transform' });
    });
    // Scroll exit, unpinned and scrubbed: the phone lifts (desktop 40 px, phone 12 px), the dashboard 16 px.
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: phone ? true : 0.4 } })
      .to(q('.ph-wrap'), { y: phone ? -12 : -40, ease: 'none' }, 0);
    if (!phone) tl.to(q('.hd__dash'), { y: -16, ease: 'none' }, 0);
    return () => { untilt(); gsap.set(ph, { clearProps: 'transform' }); };
  });

  // Autoplay: GUIDE -> LINK -> FREE while >= 50 % in view and the tab is visible, story tempo, one cycle every ~10.2 s
  // (typing start to typing start); the first one types FIRST ms after the hero comes into view (F1: no dead opening).
  // Any touch hands control back; the cycle resumes 8 s after the last input.
  // 6b fix M7 (WCAG 2.2.2): Pause demo stops the autoplay (a running story jumps to its end frame, nothing moves until
  // Play); Play demo restarts it 600 ms later. Taps on the chips still play a story (the visitor's own action).
  const setPP = (on) => { paused = on; pp.dataset.state = pp.dataset.trackState = on ? 'play' : 'pause'; pp.setAttribute('aria-label', on ? STORY.play : STORY.pause); };
  pp.addEventListener('click', () => {
    if (!paused) { setPP(true); settle(); return; }
    setPP(false); holdUntil = 0; auto.kick?.(600);
  });
  const auto = autoType(input, KWS.map((kw) => KEYWORDS[kw].word), {
    idle: FIRST - LEAD, gap: 8900, perChar: PER_CHAR / 1000, erasePerChar: 0.05, lead: LEAD, loop: true, resume: 8000, root: el,
    pick: () => (KWS.indexOf(lastKw) + 1) % KWS.length,
    hold: () => paused || document.activeElement === input || html.classList.contains('sheet-open') || performance.now() < holdUntil
      || (!!el.querySelector(':focus-visible') && document.activeElement !== pp), // fix round 2 (L5): keyboard focus only
    onStart: (w) => run(norm(w), { by: 'viewer', source: 'auto', tempo: 'story' }),
    onType: (v, { jump, cancel } = {}) => {
      el.classList.toggle('has-val', !!v);
      if (jump && KEYWORDS[norm(v)]) end(norm(v), { by: 'viewer' });
      else if (cancel && playing && who === 'viewer') { reset(); dashBase(); narrate(0, 0, { quiet: true }); setChips(''); }
    },
  });
}
