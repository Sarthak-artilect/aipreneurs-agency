// Shopify port: n/a (Pique is not a store). Port: static HTML <dialog> + form endpoint / Next.js <JoinSheet/> / Framer.
// Shell: the one-field waitlist sheet (PAGE-PLAN §2b "Shell", §4 CTA map, owner decision 3). Every "Join the waitlist"
// ([data-join]) opens it: email field focused, button, consent line (gap), preview note. Phone: bottom sheet that rides
// above the keyboard (visualViewport); desktop: centred dialog. Submit (preview): posts nowhere, success state
// "✓ You're on the list" + the honest note. Native <dialog>: focus stays inside, Escape closes, focus returns to the
// opener. Reduced motion: opens and closes without movement. No JS: the buttons are plain links to #waitlist.
// 6b: the success state is the same as #11's (owner decision 3): "✓ You're on the list" + the founding-creator card with
// the visitor's name (lib/founding.js). Joining anywhere (here or the #11 form) puts the sheet in that state.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { brand, COPY, PAGE } from '../../lib/brand.js';
import { foundingCard, nameCard, isEmail, join, joined } from '../../lib/founding.js';
import { leafGlyph } from '../../lib/logo.js';
import { tickSm } from '../../lib/icons.js';
import { track } from '../../lib/track.js';
import { gsap, GROW, prefersReduced, isPhone } from '../../lib/motion.js';

export function render() {
  return `
<dialog class="jsh" id="join-sheet" aria-labelledby="js-title" data-section="join-sheet">
  <div class="jsh__scrim" data-close></div>
  <div class="jsh__panel">
    <span class="jsh__handle" aria-hidden="true"></span>
    <button class="jsh__x" type="button" data-close aria-label="Close"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    <div class="jsh__form-wrap">
      <h2 class="jsh__title" id="js-title">${escapeHtml(brand.cta)}</h2>
      <p class="jsh__tag">${escapeHtml(brand.tagline)}</p>
      <form class="jsh__form" action="#" novalidate data-track="waitlist_submit_sheet">
        <label class="jsh__label" for="js-email">Email</label>
        <input class="jsh__input" id="js-email" name="email" type="email" autocomplete="email" inputmode="email" enterkeyhint="send" required placeholder="you@example.com" aria-describedby="js-err js-note">
        <p class="jsh__err" id="js-err" aria-live="polite"></p>
        <button class="btn jsh__submit" type="submit">${leafGlyph}${escapeHtml(brand.cta)}</button>
      </form>
      <ul class="jsh__checks" role="list">${[brand.businessModel[0], brand.features[0], brand.status].map((c) => `<li><span class="okring">${tickSm}</span>${escapeHtml(c)}</li>`).join('')}</ul>
      <p class="jsh__consent">${needsInput('consent line')}</p>
    </div>
    <div class="jsh__done" hidden>
      <p class="jsh__ok" tabindex="-1"><span class="jsh__tick" aria-hidden="true">${tickSm}</span>${COPY.onList}</p>
      <p class="jsh__email num"></p>
      ${foundingCard({ cls: 'jsh__card' })}
    </div>
    <p class="jsh__note" id="js-note">${COPY.previewNote}</p>
  </div>
</dialog>`;
}

export function mount(el) {
  const panel = el.querySelector('.jsh__panel');
  const scrim = el.querySelector('.jsh__scrim');
  const form = el.querySelector('.jsh__form');
  const input = el.querySelector('.jsh__input');
  const err = el.querySelector('.jsh__err');
  const wrap = el.querySelector('.jsh__form-wrap');
  const done = el.querySelector('.jsh__done');
  const html = document.documentElement;
  const rm = prefersReduced();
  let opener = null;

  // Phone keyboard: the sheet rides on top of it (iOS keeps fixed boxes on the layout viewport).
  const vv = window.visualViewport;
  const fit = () => { if (vv) el.style.setProperty('--kb', `${Math.max(0, innerHeight - vv.height - vv.offsetTop)}px`); };
  vv?.addEventListener('resize', fit);

  function open(from) {
    if (el.open) return;
    opener = from || document.activeElement;
    el.showModal();
    html.classList.add('sheet-open');
    fit();
    if (!rm) {
      gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power1.out' });
      gsap.fromTo(panel, isPhone() ? { yPercent: 100, opacity: 1 } : { y: 16, opacity: 0 }, { yPercent: 0, y: 0, opacity: 1, duration: isPhone() ? 0.32 : 0.24, ease: GROW });
    }
    (done.hidden ? input : el.querySelector('.jsh__ok')).focus({ preventScroll: true });
  }
  function close() {
    if (!el.open) return;
    const fin = () => { el.close(); html.classList.remove('sheet-open'); gsap.set([scrim, panel], { clearProps: 'all' }); opener?.focus?.({ preventScroll: true }); };
    if (rm) return fin();
    gsap.to(scrim, { opacity: 0, duration: 0.18 });
    gsap.to(panel, { ...(isPhone() ? { yPercent: 100 } : { y: 12, opacity: 0 }), duration: 0.2, ease: 'power2.in', onComplete: fin });
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-join]');
    if (!b) return;
    e.preventDefault();
    open(b);
  });
  el.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  el.addEventListener('cancel', (e) => { e.preventDefault(); close(); });

  // The joined end state (any surface): the label, the email, the named card.
  function done_(email, name, animate) {
    el.querySelector('.jsh__email').textContent = email;
    nameCard(el.querySelector('.fc'), name, { mark: animate && !rm });
    if (!animate || rm) el.querySelector('.fc__who').classList.add('is-hit');
    wrap.hidden = true;
    done.hidden = false;
  }
  addEventListener('waitlist:joined', (e) => {
    const { email, name, via } = e.detail;
    done_(email, name, via === 'sheet');
    if (via === 'sheet' && !rm) gsap.fromTo(done, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: GROW, clearProps: 'transform,opacity' });
    if (via === 'sheet' && el.open) el.querySelector('.jsh__ok').focus({ preventScroll: true });
  });
  if (joined.name) done_(joined.email, joined.name, false);

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // preview only: posts nowhere
    const email = input.value.trim();
    if (!isEmail(email)) {
      err.textContent = PAGE.emailError;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    err.textContent = '';
    track('waitlist_submit_sheet', { method: 'email' });
    input.blur();
    join(email, 'sheet');
  });
}
