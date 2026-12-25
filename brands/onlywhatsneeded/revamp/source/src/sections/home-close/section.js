// Shopify port: sections/home-close.liquid (bundle receipts snippet, collapsible FAQ blocks, a newsletter form, the
// closing heading + 2 buttons + image). Platform port: BANNER + ACCORDION + custom form, merged into one band.
// Closing band (V2-PLAN §5 Home "Bundles + FAQ (4) + capture + closing CTA on --whey-deep"; CRO audit: bundles, FAQ /
// objection block, email capture, risk reversal near the ask). One --whey-deep band (the only use of that colour):
//  · Bundles: the two cocoa-whey + shaker combos as receipts (sections/shop-bundles receipts(); savings are arithmetic
//    on the listed prices: ₹200 and ₹299 less than separate). "Add bundle" → the bag drawer (home_bundle_add).
//  · FAQ: the 4 Q&As of /pages/faqs, verbatim (lib/brand faqs), as native <details>; under them the two contact paths
//    from pages__faqs.md / contactus.md (email; WhatsApp with a prefilled message).
//  · Capture: one email field, a real <label>, inline error, a privacy link, and a visible "nothing was sent" state (the
//    preview sends nothing). No incentive or promise: none is in source/. The consent wording is an open client input
//    (footer list "What the brand still needs to confirm"), so no consent line is invented here; W3 r2: the dashed
//    placeholder line shows only with ?sources (html.show-sources), so the page has no placeholder above the footer.
//  · Closing CTA: "Ready to try the protein that has Only What's Needed?" (pages.json banner title), Order Now with the
//    listed price → the 1 kg cocoa whey PDP, Shop all 14 → the collection, the cancel line (pages__faqs.md) beside it.
// Motion: receipts rise and strike (shop-bundles CSS, the same on phones), the H2 widens on entry; reduced motion: static.
import { brand, faqs, policies } from '../../lib/brand.js';
import { cutout, linkAttrs, escapeHtml, formatPrice, getProduct, countOf } from '../../lib/data.js';
import { lines } from '../../lib/chapter.js';
import { receipts } from '../shop-bundles/section.js';
import { toast } from '../../lib/ui.js';

const HOME_COMBOS = ['whey-cocoa-shaker-combo', 'whey-cocoa-500g-shaker-combo'];

export function render() {
  const c = cutout('hero');
  const p = getProduct('whey-protein-2');
  const n = countOf('shop-all');
  const b = receipts(HOME_COMBOS, { track: 'home_bundle_add', idp: 'hbund' });
  const k = brand.contact;
  const privacy = linkAttrs('/privacy-policy');
  return `
<section class="hclose" aria-labelledby="hclose-h">
  <div class="container">
    <div class="hclose__bunds">
      <header class="hclose__bh">
        <p class="t-eyebrow">Bundles</p>
        <h2 class="hclose__h2 t-display" id="hbunds-h" data-reveal="widen"><span class="line">Pack + shaker,</span><span class="line">for less</span></h2>
        <p class="hclose__sub">Each saving is the listed bundle price against the listed prices of its two parts.</p>
      </header>
      <ul class="bunds__grid hclose__grid" role="list" aria-labelledby="hbunds-h" data-reveal-group="90">${b.html}</ul>
    </div>

    <div class="hclose__mid">
      <div class="hclose__faq">
        <h2 class="hclose__h3 t-display" id="hfaq-h">Questions, answered</h2>
        <ol class="hfaq" role="list" aria-labelledby="hfaq-h">
          ${faqs.map((f, i) => `<li><details class="hfaq__d"><summary class="hfaq__q"><span class="hfaq__n t-num">${String(i + 1).padStart(2, '0')}</span><span>${escapeHtml(f.q)}</span><span class="hfaq__plus" aria-hidden="true"></span></summary><p class="hfaq__a">${escapeHtml(f.a)}</p></details></li>`).join('')}
        </ol>
        <p class="hclose__contact t-mono">Still asking? <a href="${k.emailHref}" data-track="home_email">${escapeHtml(k.email)}</a> · <a href="${k.whatsappHref}" target="_blank" rel="noopener" data-track="home_whatsapp">WhatsApp ${escapeHtml(k.whatsapp)}<span class="visually-hidden"> (opens WhatsApp)</span></a> <span class="hclose__hours">${escapeHtml(k.hours)}</span></p>
      </div>
      <form class="hcap" data-capture data-track="home_capture_submit" novalidate aria-labelledby="hcap-h">
        <h2 class="hclose__h3 t-display" id="hcap-h">Stay on the list</h2>
        <p class="hcap__p">Leave your email to hear from ${escapeHtml(brand.name)}.</p>
        <label class="hcap__l t-mono" for="hcap-e">Email</label>
        <div class="hcap__row">
          <input class="hcap__i" id="hcap-e" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="hcap-err hcap-note">
          <button class="btn btn--solid hcap__b" type="submit">Sign up</button>
        </div>
        <p class="hcap__err t-mono" id="hcap-err" role="alert" hidden>Enter an email address like name@example.com.</p>
        <p class="hcap__note t-mono" id="hcap-note">See the <a class="link-underline" ${privacy}>Privacy Policy</a>.</p>
        <p class="hcap__ni src-note"><span class="needs-input">[Sign-up and consent wording — to confirm with brand]</span></p>
        <p class="hcap__ok t-mono" role="status" hidden></p>
      </form>
    </div>

    <div class="hclose__end">
      <div class="hclose__copy">
        <h2 class="hclose__h t-display" id="hclose-h" data-reveal="widen">${lines(['Ready to try', 'the protein', 'that has Only', "What's Needed?"])}</h2>
        <div class="btn-row">
          <a class="btn btn--solid" ${linkAttrs('/product/whey-protein-2')} data-track="home_closing_order">Order Now · ${formatPrice(p?.price_min || 3899)}</a>
          <a class="btn btn--ghost" ${linkAttrs('/shop/all')} data-track="home_closing_shop">Shop all ${n}</a>
        </div>
        <p class="hclose__cancel t-mono">${escapeHtml(policies.cancel.summary)}</p>
      </div>
      <img class="hclose__img" src="${c.src}" srcset="${c.srcset}" sizes="(max-width: 767px) 92vw, 46vw" width="${c.width}" height="${c.height}" alt="${escapeHtml(p?.title || '')}, front of pack" loading="lazy" decoding="async">
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const f = el.querySelector('[data-capture]');
  if (!f) return;
  const i = f.querySelector('input'), err = f.querySelector('.hcap__err'), ok = f.querySelector('.hcap__ok');
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = i.checkValidity() && i.value.trim() !== '';
    err.hidden = valid;
    i.setAttribute('aria-invalid', String(!valid));
    if (!valid) { i.focus(); return; }
    ok.hidden = false;
    ok.textContent = `Thanks. This is a concept preview, so ${i.value.trim()} was not sent anywhere.`;
    toast('Concept preview: the sign-up is not live.');
    setTimeout(() => f.reset()); // after lib/track.js has read the valid value (document listener, same event)
  });
  i.addEventListener('input', () => { if (!err.hidden && i.checkValidity()) { err.hidden = true; i.removeAttribute('aria-invalid'); } });
}
