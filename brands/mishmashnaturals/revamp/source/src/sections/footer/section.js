// Shopify port: sections/footer.liquid (+ snippets/open-questions.liquid, removed at launch). Shell rows S5, S6, S10
// (DESIGN-DIRECTION §5 "Shell", CRO-SPEC §4).
// Marigold band under the four-stripe rainbow rule. Customer care (tel:, mailto:, hours: S5) · Shop (the six categories
// with curated counts + Shop all) · Help (Shipping ↗, Refund ↗, Privacy ↗, Terms ↗ and "Our promises") · Pay
// ([payment methods: needs client input]: no marks until the client confirms, A4) · Follow (Instagram, Facebook,
// YouTube). Then the marketer line, the live copyright line, the concept-preview line and the open-questions block (§6):
// the only place the full list of client questions lives (the pages carry at most one short placeholder per component).
// Phones: Shop and Help are accordions with 48 px rows and 17 px links; Customer care is always open.
// No motion (a footer never moves; the sticky bar hides over it, lib/sticky-bar.js).
import { img, linkAttrs, liveAttrs, liveMark, escapeHtml, CATEGORIES, categoryPath, CURATED_COUNT, needsInput } from '../../lib/data.js';
import { brand, livePages, openQuestions } from '../../lib/brand.js';
import { icon } from '../../lib/icons.js';

const live = (key) => `<a class="foot__link" ${liveAttrs(livePages[key].path)}>${escapeHtml(livePages[key].label)}${liveMark()}</a>`;
const SOCIAL_ICON = { Instagram: 'instagram', Facebook: 'facebook', YouTube: 'youtube' };

export function render() {
  const c = brand.contact;
  return `<footer class="foot on-marigold" aria-labelledby="foot-h">
  <span class="foot__rule" aria-hidden="true"></span>
  <div class="foot__in container">
    <h2 class="visually-hidden" id="foot-h">Mishmash Naturals: help, shop and contact</h2>
    <div class="foot__brand">
      <img class="foot__logo" src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="Mishmash Naturals" loading="lazy" decoding="async">
    </div>
    <div class="foot__care">
      <h3 class="foot__h">Customer care</h3>
      <a class="foot__contact" href="${c.tel}" data-track="footer_call">${icon.phone()}<span>${escapeHtml(c.phone)}</span></a>
      <a class="foot__contact" href="${c.mailto}" data-track="footer_email">${icon.mail()}<span>${escapeHtml(c.email)}</span></a>
      <p class="foot__hours">${escapeHtml(c.hours)}</p>
    </div>
    <details class="foot__col" data-foot-acc>
      <summary class="foot__h foot__sum">Shop<span class="foot__chev" aria-hidden="true">${icon.down()}</span></summary>
      <ul class="foot__list" role="list">
        ${CATEGORIES.map((k) => `<li><a class="foot__link" ${linkAttrs(categoryPath(k.key))}>${escapeHtml(k.label)} <span class="num foot__n">${k.count}</span></a></li>`).join('\n        ')}
        <li><a class="foot__link" ${linkAttrs('/collections/shop-all')}>Shop all <span class="num foot__n">${CURATED_COUNT}</span></a></li>
      </ul>
    </details>
    <details class="foot__col" data-foot-acc>
      <summary class="foot__h foot__sum">Help<span class="foot__chev" aria-hidden="true">${icon.down()}</span></summary>
      <ul class="foot__list" role="list">
        <li><button class="foot__link" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="footer">Our promises</button></li>
        <li>${live('shipping')}</li>
        <li>${live('refund')}</li>
        <li>${live('privacy')}</li>
        <li>${live('terms')}</li>
      </ul>
    </details>
    <div class="foot__side">
    <div class="foot__pay">
      <h3 class="foot__h">Pay</h3>
      <p>${needsInput(brand.paymentLabel)}</p>
    </div>
    <div class="foot__social">
      <h3 class="foot__h">Follow</h3>
      <ul class="foot__soc" role="list">
        ${brand.social.map((s) => `<li><a class="foot__soclink" href="${s.href}" target="_blank" rel="noopener" data-track="footer_social" data-track-value="${s.label.toLowerCase()}">${icon[SOCIAL_ICON[s.label]]()}<span>${escapeHtml(s.label)}</span><span class="ext" aria-hidden="true">↗</span><span class="visually-hidden"> (opens ${escapeHtml(s.label)} in a new tab)</span></a></li>`).join('\n        ')}
      </ul>
    </div>
    </div>
  </div>
  <div class="foot__base container">
    <p class="foot__legal">Marketer: ${escapeHtml(brand.marketer)}</p>
    <p class="foot__legal">© 2026, Mishmash Naturals</p>
    <div class="foot__preview">
      <p><strong>Concept preview.</strong> A working redesign of mishmashnaturals.com for Mishmash Naturals. The bag is not live and nothing is sold here; every fact is quoted from the live store.</p>
      <details class="foot__qs">
        <summary class="foot__qsum">Open questions for Mishmash <span class="num">(${openQuestions.length})</span><span class="foot__chev" aria-hidden="true">${icon.down()}</span></summary>
        <ol class="foot__qlist">
          ${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('\n          ')}
        </ol>
      </details>
    </div>
  </div>
</footer>`;
}

export function mount(el) {
  // Desktop shows the Shop and Help columns open (they are plain lists there); phones keep them as accordions.
  const mq = matchMedia('(min-width: 768px)');
  const sync = () => el.querySelectorAll('[data-foot-acc]').forEach((d) => { if (mq.matches) d.open = true; });
  sync();
  mq.addEventListener('change', sync);
  el.querySelectorAll('[data-foot-acc] > summary').forEach((s) => s.addEventListener('click', (e) => { if (mq.matches) e.preventDefault(); }));
}
