// Shopify port: n/a (Pique is not a store). Port: static HTML section + a form endpoint / Next.js <Waitlist/> / Framer.
// #11 Final CTA (PAGE-PLAN §2b #11, New Leaf). Heading "Join the waitlist" (owner: plain ending), the brand.json
// tagline, the form (one email field, a real label, consent = a visible gap, the preview note), a check row of verbatim
// brand.json lines only ("Freemium entry", "Comment-to-DM automation", "Coming soon") and the Campaign Snapshot mock
// (brand.json ui_mock, every number SAMPLE, "Create Flow" not clickable). Preview: posts nowhere.
// Submit: validate → (phone: blur, wait for the keyboard to close, <= 300 ms) → the button label crossfades to
// "✓ You're on the list", the founding-creator card rises above the form with the visitor's name, the name gets the
// mark, one toast. Joining from the sheet shows the same end state here (lib/founding.js `waitlist:joined`).
// Motion (phone = desktop): the Snapshot counts up once in view (~900 ms). Reduced motion: final numbers; on submit the
// card, the marked name and the toast appear at once. Desktop: heading, tagline, check row, form left; Snapshot right.
// Phone: heading → tagline → form (thumb zone) → check row → Snapshot (the ask is never pushed down by the mock).
import { escapeHtml, formatNumber, needsInput } from '../../lib/data.js';
import { brand, COPY, PAGE } from '../../lib/brand.js';
import { tickSm } from '../../lib/icons.js';
import { leafGlyph } from '../../lib/logo.js';
import { toast } from '../../lib/ui.js';
import { track } from '../../lib/track.js';
import { foundingCard, nameCard, isEmail, join, joined } from '../../lib/founding.js';
import { gsap, GROW, playInView, prefersReduced, isPhone, tickTo, crossfade } from '../../lib/motion.js';

const SNAP = Object.entries(brand.snapshot.rows);
const [PANEL, PERIOD] = brand.snapshot.panel.split(' · ');
const CHECKS = [brand.businessModel[0], brand.features[0], brand.status];

export function render() {
  return `
<section class="sec band wl" id="waitlist" data-section="waitlist" aria-labelledby="wl-title">
  <div class="sec__in wl__grid">
    <div class="wl__main">
      <h2 class="wl__h" id="wl-title">${escapeHtml(brand.cta)}</h2>
      <p class="wl__tag">${escapeHtml(brand.tagline)}</p>
      <div class="wl__slot" hidden>${foundingCard({ cls: 'wl__card' })}</div>
      <form class="wl__form" action="#" novalidate data-track="waitlist_submit">
        <label class="wl__label" for="wl-email">Email</label>
        <div class="wl__row">
          <input class="wl__input" id="wl-email" type="email" autocomplete="email" inputmode="email" enterkeyhint="send" required placeholder="you@example.com" aria-describedby="wl-err wl-note">
          <button class="btn wl__submit" type="submit"><span class="wl__lbl">${leafGlyph}${escapeHtml(brand.cta)}</span></button>
        </div>
        <p class="wl__err" id="wl-err" aria-live="polite"></p>
        <p class="wl__ok" hidden>${tickSm}${PAGE.joinedLine}</p>
      </form>
      <p class="wl__consent">${needsInput('consent line')}</p>
      <p class="wl__note" id="wl-note">${COPY.previewNote}</p>
      <ul class="wl__checks" role="list">${CHECKS.map((c) => `<li><span class="okring">${tickSm}</span>${escapeHtml(c)}</li>`).join('')}</ul>
    </div>
    <div class="wl__snap card" role="group" aria-label="Sample Campaign Snapshot">
      <p class="wl__st"><span><b>${escapeHtml(PANEL)}</b> · ${escapeHtml(PERIOD)}</span><span class="tag-sample">Sample</span></p>
      <dl class="wl__rows">${SNAP.map(([k, v]) => `<div class="wl__r"><dt>${escapeHtml(k)}</dt><dd><span class="wl__n" data-to="${v}">${formatNumber(v)}</span></dd></div>`).join('')}</dl>
      <span class="wl__flow" aria-hidden="true">${escapeHtml(brand.snapshot.cta)}</span>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const q = (s) => el.querySelector(s);
  const form = q('.wl__form');
  const input = q('.wl__input');
  const err = q('.wl__err');
  const lbl = q('.wl__lbl');
  const slot = q('.wl__slot');
  const card = q('.fc');
  const rm = prefersReduced();
  let shown = false;

  const keyboardDown = () => new Promise((resolve) => {
    const vv = window.visualViewport;
    if (!isPhone() || !vv || vv.height > innerHeight * 0.85) return resolve();
    const done = () => { vv.removeEventListener('resize', done); clearTimeout(t); resolve(); };
    const t = setTimeout(done, 300);
    vv.addEventListener('resize', done);
  });

  // The joined end state (from this form, animated; from the sheet, quietly). 6b fix M6: waitlist_submit fires once a
  // visit; afterwards the button is a secondary "Change email" (it renames the card, pushes waitlist_change_email).
  const btn = q('.wl__submit');
  function success(name, { animate }) {
    const was = shown;
    shown = true;
    const setLbl = () => { lbl.textContent = PAGE.changeEmail; btn.classList.add('wl__submit--alt'); q('.wl__ok').hidden = false; };
    if (!was && animate && !rm) crossfade(lbl, setLbl, { duration: 0.18 }); else setLbl();
    slot.hidden = false;
    nameCard(card, name, { mark: false });
    const who = card.querySelector('.fc__who');
    if (!animate || rm) { who.classList.add('is-hit'); return; }
    gsap.fromTo(card, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: GROW, clearProps: 'transform,opacity',
      onComplete: () => { who.classList.add('is-hit'); setTimeout(() => toast(PAGE.joinedToast), 280); } });
    card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  addEventListener('waitlist:joined', (e) => success(e.detail.name, { animate: e.detail.via === 'form' && !shown }));
  if (joined.name) success(joined.name, { animate: false });

  // Round 2 (M2): the first valid submit is claimed BEFORE the keyboard wait, so two quick taps push one
  // waitlist_submit; a submit during that wait is ignored. (No `name` on the field: a no-JS submit carries nothing, L7.)
  let busy = false, submitted = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // preview only: posts nowhere
    if (busy) return;
    const email = input.value.trim();
    if (!isEmail(email)) {
      err.textContent = PAGE.emailError;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    err.textContent = '';
    const again = shown || submitted;
    submitted = true; busy = true;
    track(again ? 'waitlist_change_email' : 'waitlist_submit', { method: 'email' });
    input.blur();
    await keyboardDown();
    join(email, again ? 'change' : 'form');
    busy = false;
    if (rm && !again) toast(PAGE.joinedToast);
  });

  // The Snapshot counts up once in view (tabular numerals in fixed boxes: no shift).
  if (rm) return;
  const nums = [...el.querySelectorAll('.wl__n')];
  nums.forEach((n) => { n.textContent = '0'; n.dataset.v = '0'; });
  playInView(q('.wl__snap'), () => {
    const o = { p: 0 };
    return gsap.timeline().to(o, { p: 1, duration: 0.9, ease: GROW, onUpdate: () => nums.forEach((n) => {
      const v = Math.round(Number(n.dataset.to) * o.p);
      if (n.dataset.v !== String(v)) { n.dataset.v = String(v); n.textContent = formatNumber(v); }
    }) });
  }, { threshold: 0.5 });
}
