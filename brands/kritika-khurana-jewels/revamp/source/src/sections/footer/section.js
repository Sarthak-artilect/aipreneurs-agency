// Footer. Shopify port: sections/footer.liquid (menu = footer, contact + newsletter blocks).
// Instagram handle verified from the live footer (source/content/social-links.md).
// Facts the crawl could not settle (source/missing.md) are listed once, behind the "Concept preview" line,
// instead of as inline placeholders. Remove an entry when the client answers it.
import { brand, footerLinks, headerLinks, linkAttrs, escapeHtml, payments } from '../../lib/data.js';
import { captureForm, mountCapture } from '../capture/section.js';

const OPEN_QUESTIONS = [
  'Halo: the size options are Big and Small, but the description says "Size: One size". Which is right?',
  'Exchanges for damaged items: the Exchange & Return Policy allows them (reported within 24 to 48 hours, with an unboxing video), but Shipping & Delivery says no exchanges once an order is confirmed. Which is current?',
  'Brand story: there is no About page yet. Is there a longer founder story to tell beyond the Founder’s Note?',
  'Lumi (Luna listing): the option says Silver Tone, the description mentions matte gold and silver plating. Silver, gold or dual-tone? (The Solaris Lumi is listed as Gold Tone, 14K gold plating.)',
  'Phe: Silver-tone and Gold-tone options, but the description says only 14K gold plating. Does a silver-tone Phe exist?',
  'Eris: no size or dimensions are listed.',
  'Zila: the description says oxidized silver earrings, the details say gold plating, and the photo looks silver. Which is it? (No material line is shown for Zila until then.)',
  'Dispatch or delivery: Shipping & Delivery says orders are dispatched within 7–10 working days; the Shipping Policy and the FAQ say delivered within 7–10 days. Which is it?',
];

export function render({ page } = {}) {
  const c = brand.contact;
  // Home carries its own capture band just above the footer; every other page gets it here.
  const withForm = page !== 'home';
  const shop = headerLinks();
  return `
<footer class="footer" data-sky-follow aria-labelledby="footer-title">
  <h2 id="footer-title" class="visually-hidden">Site footer</h2>
  <div class="container footer__top">
    <div class="footer__brand" data-reveal>
      <img class="footer__logo" src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${brand.name}" loading="lazy" decoding="async">
      <p class="footer__hello h4 italic">${brand.announcement}</p>
    </div>
    ${withForm ? captureForm('footer-cap', { cls: 'footer__news' }) : ''}
  </div>
  <div class="container footer__grid${brand.instagram ? '' : ' footer__grid--3'}" data-reveal-group>
    <section class="footer__col" data-reveal aria-labelledby="f-touch">
      <h3 class="eyebrow" id="f-touch">${c.heading}</h3>
      <p class="footer__sub">${c.subheading}</p>
      <p class="small footer__muted">${escapeHtml(c.intro)}</p>
      <p class="footer__contact mono"><a class="link-underline" href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a><br><a class="link-underline" href="mailto:${c.email}">${c.email}</a></p>
      <p class="footer__wa small"><span class="footer__wa-label mono">WhatsApp</span> <a class="link-underline" href="${brand.whatsapp.url}" target="_blank" rel="noopener">Chat with us <span aria-hidden="true">↗</span><span class="visually-hidden"> on WhatsApp (opens WhatsApp)</span></a></p>
      <p class="small footer__muted">Monday to Saturday: 10:30 AM – 7:00 PM (IST)</p>
    </section>
    <nav class="footer__col" data-reveal aria-labelledby="f-shop">
      <h3 class="eyebrow" id="f-shop">Shop</h3>
      <ul role="list">${shop.map((l) => `<li><a class="link-underline" ${linkAttrs(l.href)}>${escapeHtml(l.label)}</a></li>`).join('')}</ul>
    </nav>
    <nav class="footer__col" data-reveal aria-labelledby="f-support">
      <h3 class="eyebrow" id="f-support">Support</h3>
      <ul role="list">${footerLinks().map((l) => `<li><a class="link-underline" href="${l.url}" rel="noopener">${escapeHtml(l.label)}</a></li>`).join('')}</ul>
    </nav>
    ${brand.instagram ? `<section class="footer__col" data-reveal aria-labelledby="f-social">
      <h3 class="eyebrow" id="f-social">Instagram</h3>
      <p class="small"><a class="link-underline" href="https://www.instagram.com/${escapeHtml(brand.instagram)}/" target="_blank" rel="noopener">@${escapeHtml(brand.instagram)} <span aria-hidden="true">↗</span></a> <span class="mono footer__muted">${brand.instagramFollowers} followers</span></p>
      <p class="small"><a class="link-underline" href="https://www.instagram.com/${escapeHtml(brand.founderHandle)}/" target="_blank" rel="noopener">@${escapeHtml(brand.founderHandle)} <span aria-hidden="true">↗</span></a> <span class="mono footer__muted">Founder · ${brand.founderFollowers}</span></p>
    </section>` : ''}
  </div>
  <div class="container footer__pay" aria-label="Payments">
    <p class="eyebrow">Prepaid only</p>
    <ul class="footer__marks mono" role="list">${payments.map((m) => `<li class="footer__mark">${escapeHtml(m)}</li>`).join('')}<li class="footer__mark footer__mark--no">No COD</li></ul>
    <p class="footer__ship mono">Free standard shipping within India · Free repairs for 6 months</p>
  </div>
  <div class="container footer__base mono">
    <span>© 2026 ${brand.name}</span>
    <span>${brand.currency}</span>
    <details class="footer__qs">
      <summary>Concept preview · not the live store <span class="footer__qs-n">· ${OPEN_QUESTIONS.length} open questions</span></summary>
      <div class="footer__qs-body">
        <p class="footer__qs-title">Open questions for Kritika</p>
        <ol role="list">${OPEN_QUESTIONS.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
      </div>
    </details>
  </div>
</footer>`;
}

export function mount(el) {
  mountCapture(el);
}
