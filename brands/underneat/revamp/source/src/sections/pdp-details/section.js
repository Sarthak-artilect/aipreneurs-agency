// Shopify port: sections/product-details.liquid (collapsible-content blocks; care/shipping/returns from shop policies).
// Product §5 row 7. Accordions, every line verbatim:
// Highlights, "Why you will love it", Fabric, Care, Manufacturing: source/content/products__strapless-butt-lifting-bodysuit.md.
// Shipping: the shipping policy page only (source/content/pages__shipping-policy.md via lib/brand.js); the PDP's
// "₹1000" / "2-4 days" wording conflicts with it and is held back until the client answers (P-C2, question 6).
// Returns: source/content/pages__returns-and-exchanges.md ("Bodysuits & brief bodysuits" are non-returnable) + the
// PDP's own return line, which agrees with it.
// Fabric composition is not in source/: visible needs-input tag. Motion: native <details> accordion.
import { escapeHtml, linkAttrs, needsInput } from '../../lib/data.js';
import { policies, brand } from '../../lib/brand.js';

const HIGHLIGHTS = 'Seamless, strapless, and made to move with you, not against you. Supports your silhouette from tummy to thighs with a finish that stays invisible under anything. Breathable, adaptive stretch fabric keeps you cool and comfortable all day. Built to last, and made with the planet in mind.';
const LOVE = ['Seamless Finish', '360* Sculpting', 'Adaptive Stretch', 'All-Day Breathability', 'Conscious Craftsmanship'];
// The live PDP also says "made with Sensil® yarn" in another FAQ answer; held back until the client says which yarn
// is correct (source/missing.md, client question). Only the Airflow+ answer is shown, matching the buy-panel tag.
const FABRIC = [
  'Airflow+ yarn powers this strapless butt lifting bodysuit – premium fabric known for softness, breathability, and 4-way stretch. It feels smooth against skin, allows airflow to reduce sweat, and retains shape after multiple wears.',
];
const RETURN_LINE = 'This product is not eligible for return or exchange due to hygiene and safety reasons.';
const ORIGIN = 'Country of Origin: PRC';
const IMPORTER = 'Imported and Marketed By: Underneat Clothing Pvt Ltd, Plot No. 17-18, Near Peer Baba Road, Udyog Vihar Phase 1, Dundahera Village, Sector 20, Gurugram, Haryana 122022';

const r = policies.returns;
const s = policies.shipping;
const acc = (id, title, body, open = false) => `
      <details class="acc" id="${id}"${open ? ' open' : ''}>
        <summary class="acc__sum"><span>${escapeHtml(title)}</span><span class="acc__icon" aria-hidden="true"></span></summary>
        <div class="acc__body">${body}</div>
      </details>`;

export function render() {
  return `
<section class="pdet section" id="details" data-scheme="evening" aria-labelledby="pdet-h">
  <div class="container pdet__inner">
    <header class="pdet__head" data-reveal>
      <p class="t-eyebrow">Details</p>
      <h2 class="t-h2" id="pdet-h">Fabric, care and policies</h2>
    </header>
    <div class="pdet__list" data-reveal>
      ${acc('details-highlights', 'Highlights', `
        <p>${escapeHtml(HIGHLIGHTS)}</p>
        <h3 class="pdet__sub">Why you will love it</h3>
        <ul class="pdet__chips" role="list">${LOVE.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`, true)}
      ${acc('details-fabric', 'Fabric', `
        ${FABRIC.map((x) => `<p>${escapeHtml(x)}</p>`).join('')}
        <p>${needsInput('Fabric composition')}</p>`)}
      ${acc('details-care', policies.care.summary, `
        <ol class="pdet__steps">${policies.care.lines.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ol>`)}
      ${acc('details-shipping', 'Shipping', `
        <ul class="pdet__bullets">${s.lines.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
        <p><a class="link-underline pdet__link" ${linkAttrs(s.live)}>Shipping policy</a></p>`)}
      ${acc('details-returns', 'Returns & exchange', `
        <p>${escapeHtml(RETURN_LINE)}</p>
        <p>${escapeHtml(r.nonReturnableLead)}</p>
        <ul class="pdet__bullets">${r.nonReturnable.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
        <p>${escapeHtml(r.defective)}</p>
        <p class="pdet__links">
          <a class="link-underline pdet__link" ${linkAttrs(r.live)}>Returns policy</a>
          <a class="link-underline pdet__link" href="${brand.contact.whatsappHref}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(brand.contact.whatsapp)}<span class="visually-hidden"> (opens in a new tab)</span></a>
        </p>`)}
      ${acc('details-made', 'Manufacturing details', `
        <p>${escapeHtml(ORIGIN)}</p>
        <p>${escapeHtml(IMPORTER)}</p>`)}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // In-page links (#details, #details-shipping…) open the matching accordion.
  const openFromHash = (hash) => {
    if (!hash || hash === '#details') return el.querySelector('#details-shipping')?.setAttribute('open', '');
    const d = el.querySelector(hash);
    if (d?.tagName === 'DETAILS') d.open = true;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#details"]');
    if (a) openFromHash(a.getAttribute('href'));
  });
  if (location.hash.startsWith('#details')) openFromHash(location.hash);
}
