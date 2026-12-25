// Shopify port: none (Port: static). Would be sections/three-to-send.liquid (3 question blocks, chips, button label).
// Three to send (DESIGN-DIRECTION §4.13, §5 contact row 3): the contact page's one signature moment.
// Three questions, one at a time; each valid answer fills one chevron of the real mark (lib/logo.js geometry, white
// on black, ember lead edge). The third opens WhatsApp with the answers prefilled: formEndpoint is null, so there is no
// fake submit. wa.me is opened INSIDE the submit handler with no timeout (iOS and in-app browsers block anything later).
//
// Works with no JS: a native GET <form> to wa.me with all three questions visible and the audit prefill as `text`.
// Desktop and phone are built in the same pass (gsap.matchMedia):
//   desktop: mark 26vw at left, question at right; on enter the mark arrives through a chevron wipe, a ghost chevron
//            crosses the section with scroll (scrub true), questions swap out x -40 / in x 40 -> 0 (.6 s ease-out).
//   phone:   same story, one question per screen, mark 22vw top left, ghost travel ~60 %, scrub .25, actions in flow
//            under the field, sticky above the keyboard only while a text field has focus, chips press .97.
//   both:    after the wipe-in (ends at clip-path none) chevron 1 carries an ember outline ("you are here"); typing
//            in Q1 fills it white. Every Next runs one ember chevron blade (lib/chevron.js blade(), .6 s) across the
//            mark, landing on the chevron that just filled; the 01/03 counter rolls through a y-mask. The final send
//            sweeps one large ember chevron across the whole section before the sent state. Same beat on the phone.
//   reduced motion: all three visible as one form, the mark fills as each is answered, no transitions.
import './section.css';
import { contact } from '../../lib/content.js';
import { cta, whatsappLink } from '../../lib/brand.js';
import { client, escapeHtml } from '../../lib/data.js';
import { markSvg } from '../../lib/logo.js';
import { gsap, mm, DESK_Q, PHONE_Q, crossfade, lineRise, prefersReduced, scrubValue, EASE_OUT } from '../../lib/motion.js';
import { wipeSetter, blade } from '../../lib/chevron.js';
import { MARK_POLYGONS } from '../../lib/logo.js';

const chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const pad = (n) => String(n).padStart(2, '0');
const Q = contact.questions;

function step(q, i) {
  const n = i + 1;
  const head = `<span class="tts__qn" aria-hidden="true">${pad(n)}</span>`;
  const err = `<p class="tts__err" id="tts-${q.id}-err" hidden>${escapeHtml(q.error)}</p>`;
  if (q.type === 'chips') {
    return `
        <fieldset class="tts__step" data-step="${n}" aria-describedby="tts-${q.id}-err">
          <legend class="tts__q">${head}<span>${escapeHtml(q.label)}</span></legend>
          <div class="tts__chips">
            ${q.options.map((o, k) => `<label class="tts__chip"><input type="radio" name="${q.id}" value="${escapeHtml(o)}"${k === 0 ? ' required' : ''}><span>${escapeHtml(o)}</span></label>`).join('\n            ')}
          </div>
          ${err}
        </fieldset>`;
  }
  return `
        <div class="tts__step" data-step="${n}">
          <label class="tts__q" for="tts-${q.id}">${head}<span>${escapeHtml(q.label)}</span></label>
          <span class="tts__field">
            <input class="tts__input" id="tts-${q.id}" name="${q.id}" type="text" required autocomplete="${q.autocomplete}"
              autocapitalize="${q.id === 'brand' ? 'off' : 'words'}" enterkeyhint="${n === 3 ? 'send' : 'next'}" aria-describedby="tts-${q.id}-err"
              placeholder="${q.id === 'brand' ? 'yourbrand.com' : ' '}">
            <span class="tts__caret" aria-hidden="true"></span>
          </span>
          ${err}
        </div>`;
}

const marks = () => ['ghost', 'lead', 'fill'].map((k) => markSvg({ cls: `tts__svg tts__svg--${k}` })).join('');

export function render() {
  return `
<section class="tts" id="three-to-send" data-section="three-to-send" data-scheme="night" aria-labelledby="tts-h2">
  <span class="tts__ghost chev-shape" aria-hidden="true"></span>
  <span class="tts__sweep" aria-hidden="true"></span>
  <div class="tts__grid">
    <div class="tts__side">
      <div class="tts__mark" data-fill="0" aria-hidden="true">${marks()}<span class="tts__blade"></span></div>
      <p class="tts__count" aria-hidden="true"><span class="tts__count-mask"><span class="tts__count-n">01</span></span><span class="tts__count-of"> / 03</span></p>
    </div>
    <div class="tts__main">
      <p class="t-label tts__eyebrow">${escapeHtml(cta.label)}</p>
      <h2 id="tts-h2" class="tts__title">${escapeHtml(contact.formTitle)}</h2>
      <p class="tts__line">${escapeHtml(contact.formLine)}</p>
      <form class="tts__form" action="https://wa.me/${client.whatsapp}" method="get" target="_blank" rel="noopener" data-track="lead_whatsapp">
        <input type="hidden" name="text" value="${escapeHtml(cta.prefillAudit)}">
        <div class="tts__stage">${Q.map(step).join('')}
        </div>
        <p class="visually-hidden tts__status" aria-live="polite"></p>
        <div class="tts__actions">
          <button type="button" class="btn btn--ghost tts__back" hidden>Back</button>
          <button type="button" class="btn btn--ink tts__next" hidden>Next${chev}</button>
          <p class="tts__hint" hidden>${escapeHtml(cta.label)} after 3 answers</p>
          <button type="submit" class="btn btn--ember tts__send" data-track="cta_primary_click" data-section="three-to-send">${escapeHtml(cta.label)}${chev}</button>
        </div>
      </form>
      <div class="tts__done" hidden>
        <p class="tts__done-line" role="status" tabindex="-1">${escapeHtml(contact.sent)}</p>
        <div class="tts__done-actions">
          <a class="btn btn--ember tts__again" href="${escapeHtml(whatsappLink())}" target="_blank" rel="noopener">Open WhatsApp again${chev}</a>
          <button type="button" class="btn btn--ghost tts__edit">Edit answers</button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------------------------------------------------ */

export function mount(el) {
  const form = el.querySelector('.tts__form');
  const stage = el.querySelector('.tts__stage');
  const steps = [...el.querySelectorAll('.tts__step')];
  const mark = el.querySelector('.tts__mark');
  const countN = el.querySelector('.tts__count-n');
  const status = el.querySelector('.tts__status');
  const back = el.querySelector('.tts__back');
  const next = el.querySelector('.tts__next');
  const send = el.querySelector('.tts__send');
  const done = el.querySelector('.tts__done');
  const again = el.querySelector('.tts__again');
  const hint = el.querySelector('.tts__hint');
  const reduced = prefersReduced();
  const stepped = !reduced; // reduced motion: one long form (§4.13)
  form.noValidate = true; // our own messages (COPY-r2 Forms), shown inline
  el.classList.add(stepped ? 'is-stepped' : 'is-long');

  const value = (q) => (q.type === 'chips'
    ? form.querySelector(`input[name="${q.id}"]:checked`)?.value || ''
    : form.elements[q.id].value.trim());
  const valid = (i) => value(Q[i]).length > 0;
  const errOf = (i) => steps[i].querySelector('.tts__err');
  const showErr = (i, on) => {
    errOf(i).hidden = !on;
    const input = Q[i].type === 'chips' ? null : form.elements[Q[i].id];
    if (input) input.setAttribute('aria-invalid', String(on));
    steps[i].classList.toggle('has-err', on);
  };
  const setFill = (n) => { mark.dataset.fill = String(n); };
  // Apex x of each chevron as a fraction of the mark's width (real geometry, lib/logo.js).
  const apexFrac = MARK_POLYGONS.map((p) => Math.max(...p.split(/\s+/).map(Number).filter((_, k) => k % 2 === 0)) / 183.23);
  const bladeEl = mark.querySelector('.tts__blade');
  // One ember blade across the mark, its apex landing on chevron n's apex as that chevron fills white.
  const runBlade = (n) => {
    if (reduced || n < 1) return;
    const r = mark.getBoundingClientRect();
    if (!r.width) return;
    const b = blade(Math.max(10, r.width * 0.09), r.height);
    bladeEl.style.width = `${b.width}px`; bladeEl.style.clipPath = b.clip;
    const land = apexFrac[n - 1] * r.width;
    gsap.killTweensOf(bladeEl);
    gsap.timeline()
      .set(bladeEl, { opacity: 1, x: -b.width })
      .to(bladeEl, { x: land - b.width, duration: 0.6, ease: 'power3.inOut' })
      .to(bladeEl, { opacity: 0, duration: 0.25, ease: 'none' });
  };
  // Counter rolls through a y-mask (old out up, new in from below; reversed when going back).
  const rollCount = (txt, dir) => {
    if (countN.textContent === txt) return;
    if (reduced || !dir) { countN.textContent = txt; return; }
    gsap.killTweensOf(countN);
    gsap.timeline()
      .to(countN, { yPercent: -110 * dir, duration: 0.22, ease: 'power2.in' })
      .add(() => { countN.textContent = txt; })
      .fromTo(countN, { yPercent: 110 * dir }, { yPercent: 0, duration: 0.42, ease: EASE_OUT });
  };
  const prefixValid = () => { let n = 0; while (n < 3 && valid(n)) n++; return n; };

  let cur = 0;
  let busy = false;
  const show = (i, { focus = true } = {}) => {
    steps.forEach((s, k) => { s.hidden = stepped && k !== i; });
    const dir = i > cur ? 1 : -1;
    cur = i;
    rollCount(pad(i + 1), cur >= 0 && stepped ? dir : 0);
    back.hidden = !stepped || i === 0;
    next.hidden = !stepped || i === 2;
    hint.hidden = !stepped || i === 2;
    send.hidden = stepped && i !== 2;
    status.textContent = `Question ${i + 1} of 3: ${Q[i].label}`;
    if (!focus) return;
    const target = Q[i].type === 'chips'
      ? (steps[i].querySelector('input:checked') || steps[i].querySelector('input'))
      : form.elements[Q[i].id];
    target?.focus({ preventScroll: true });
  };
  const go = (to) => {
    if (busy || to === cur || to < 0 || to > 2) return;
    busy = true;
    const dir = to > cur ? 1 : -1;
    const tl = crossfade(stage, () => show(to), { duration: 0.6, out: 0.28, x: 40 * dir, ease: EASE_OUT });
    if (tl) tl.eventCallback('onComplete', () => { busy = false; }); else busy = false;
  };
  const advance = () => {
    if (!valid(cur)) { showErr(cur, true); return false; }
    showErr(cur, false);
    setFill(Math.max(Number(mark.dataset.fill), cur + 1));
    runBlade(cur + 1);
    go(cur + 1);
    return true;
  };

  if (stepped) show(0, { focus: false });
  else { [back, next, hint].forEach((b) => { b.hidden = true; }); send.hidden = false; }

  // Typing in Q1 fills chevron 1 live (0 -> 100 % over the first 3 characters); the ember lead runs just ahead.
  const typeFill = () => {
    const k = Math.min(form.elements[Q[0].id].value.trim().length, 3) / 3;
    mark.style.setProperty('--fill1', `${(1 - k) * 100}%`);
  };
  form.elements[Q[0].id].addEventListener('input', typeFill);

  next.addEventListener('click', advance);
  back.addEventListener('click', () => go(cur - 1));
  // Enter in a text field: next question (the last one sends, via the native submit below).
  form.addEventListener('keydown', (e) => {
    if (!stepped || e.key !== 'Enter' || e.target.type !== 'text' || cur === 2) return;
    e.preventDefault(); advance();
  });
  // Chips: a tap or click picks and moves on once the chevron has filled; arrow keys only pick (Next moves on).
  let pointerAt = 0;
  steps[1].addEventListener('pointerdown', () => { pointerAt = performance.now(); });
  steps[1].addEventListener('change', () => {
    showErr(1, false);
    if (!stepped) return;
    const was = Number(mark.dataset.fill);
    setFill(Math.max(was, 2));
    if (was < 2) runBlade(2);
    if (performance.now() - pointerAt < 900) setTimeout(() => cur === 1 && advance(), 420);
  });
  // Long form (reduced motion, or as errors clear): the mark fills as answered.
  form.addEventListener('input', (e) => {
    const i = Q.findIndex((q) => q.id === e.target.name);
    if (i >= 0 && valid(i)) showErr(i, false);
    if (!stepped) setFill(prefixValid());
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (stepped && cur < 2) { advance(); return; }
    const bad = Q.findIndex((_, i) => !valid(i));
    if (bad >= 0) {
      Q.forEach((_, i) => showErr(i, !valid(i)));
      if (stepped) go(bad); else (form.elements[Q[bad].id][0] || form.elements[Q[bad].id]).focus?.();
      return;
    }
    const text = `${cta.prefillAudit}${value(Q[0])}\n${Q[1].label} ${value(Q[1])}\n${Q[2].label}: ${value(Q[2])}`;
    const url = whatsappLink(text);
    // Inside the user's tap, no timeout: otherwise iOS Safari and in-app browsers block the new tab.
    const w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch { /* cross-origin */ } } else { location.href = url; return; }
    setFill(3); // third chevron fills while WhatsApp opens
    runBlade(3);
    again.href = url;
    const finish = () => { form.hidden = true; done.hidden = false; el.classList.add('is-sent'); done.querySelector('.tts__done-line').focus?.(); };
    if (reduced) { finish(); return; }
    // One large ember chevron crosses the whole section; the sent state swaps in behind it.
    const sweep = el.querySelector('.tts__sweep');
    const W = el.offsetWidth, H = el.offsetHeight;
    const b = blade(Math.max(W * 0.5, 240), H);
    sweep.style.width = `${b.width}px`; sweep.style.clipPath = b.clip;
    gsap.timeline({ delay: 0.5 })
      .set(sweep, { visibility: 'visible', x: -b.width })
      .to(sweep, { x: W + b.width * 0.05, duration: 1.1, ease: 'power3.inOut' })
      .add(finish, 0.55)
      .set(sweep, { visibility: 'hidden' });
  });
  el.querySelector('.tts__edit').addEventListener('click', () => {
    done.hidden = true; form.hidden = false; el.classList.remove('is-sent');
    if (stepped) { cur = -1; show(0); } else form.elements[Q[0].id].focus();
  });

  // The ghost chevron always sits clear of the mark's box (behind the question column).
  const ghost = el.querySelector('.tts__ghost');
  const startX = () => mark.getBoundingClientRect().right - el.getBoundingClientRect().left + 24;
  if (reduced) {
    setFill(prefixValid()); typeFill(); mark.classList.add('is-cued'); mark.style.clipPath = 'none';
    const park = () => gsap.set(ghost, { x: startX() });
    park(); addEventListener('resize', park, { passive: true });
    return;
  }

  /* ---- Scroll motion: the mark arrives through the chevron edge, the title rises, a ghost chevron crosses ---- */
  lineRise(el.querySelector('.tts__title'), { start: 'top 85%' });
  const markBox = mark;
  const { set } = wipeSetter(markBox);
  set(0);
  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    const s = { p: 0 };
    // After the wipe-in, the ember lead runs chevron 1 to ~35 % and holds: the "you are here" cue.
    gsap.to(s, { p: 1, duration: phone ? 0.9 : 1.1, ease: 'power3.inOut', onUpdate: () => set(s.p),
      onComplete: () => { set(1); mark.style.clipPath = 'none'; mark.classList.add('is-cued'); },
      scrollTrigger: { trigger: el, start: phone ? 'top 75%' : 'top 65%', once: true } });
    gsap.fromTo(el.querySelectorAll('.tts__line, .tts__form'), { opacity: 0, x: 40 }, {
      opacity: 1, x: 0, duration: 1.1, stagger: 0.12, ease: EASE_OUT, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: phone ? 'top 75%' : 'top 65%', once: true } });
    // Ghost chevron crosses left to right with scroll (forward = left to right), always starting clear of the mark's
    // box (behind the question column), so the white mark is the only bright object on the left.
    gsap.fromTo(ghost, { x: startX }, { x: () => startX() + el.offsetWidth * (phone ? 0.6 : 0.45), ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: scrubValue(), invalidateOnRefresh: true } });
    return () => { set(1); mark.style.clipPath = 'none'; };
  });
}
