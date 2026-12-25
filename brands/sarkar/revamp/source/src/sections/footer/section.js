// Shopify port: sections/footer.liquid (menu blocks = linklists "fragrances", "company", "policy"; contact + social from
// settings_schema.json; sign-off = richtext setting). DESIGN-DIRECTION §5 home #12: ebony square; Fragrances, Company,
// Policy and Contact Us menus verbatim (navigation.json, content/products__orion.md footer); support@sarkar.store;
// Customer Care +91 92177 55755 (product-page legal block, tel: link); one global provenance note in the base; Instagram / YouTube / X / Facebook @houseofsarkar;
// © line verbatim; "THE ONE & ONLY" edge to edge. The board's file letters a–h run along the top edge (decoration only).
import { brand, footerMenus } from '../../lib/brand.js';
import { escapeHtml, linkAttrs, route } from '../../lib/data.js';

const ext = (href) => `href="${escapeHtml(href)}" target="_blank" rel="noopener"`;
const newTab = '<span class="visually-hidden"> (opens in a new tab)</span>';
const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export function render() {
  const home = route('/') ?? './';
  const cols = footerMenus.map((m) => `
    <div class="ftr__col">
      <h2 class="t-label ftr__title">${escapeHtml(m.title)}</h2>
      <ul role="list">${m.links.map((l) => `<li><a class="ftr__link" ${linkAttrs(l.href)}>${escapeHtml(l.label)}</a></li>`).join('')}</ul>
    </div>`).join('');
  return `<footer class="ftr" data-square="dark">
  <div class="ftr__files" aria-hidden="true">${FILES.map((f) => `<span class="board-label">${f}</span>`).join('')}</div>
  <div class="ftr__inner">
    <p class="ftr__signoff">${escapeHtml(brand.signoff).replace('&amp;', '<em>&amp;</em>')}</p>
    <div class="ftr__grid">
      ${cols}
      <div class="ftr__col">
        <h2 class="t-label ftr__title">Contact Us</h2>
        <ul role="list">
          <li><a class="ftr__link" href="mailto:${brand.contact.email}">${brand.contact.email}</a></li>
          <li><a class="ftr__link" ${ext(brand.contact.whatsapp.href)}>${escapeHtml(brand.contact.whatsapp.label)}${newTab}</a></li>
          <li><a class="ftr__link" ${ext(brand.trackOrder.href)}>${escapeHtml(brand.trackOrder.label)}${newTab}</a></li>
          <li class="ftr__phone">${brand.contact.phone ? `<a class="ftr__link" href="${brand.contact.phone.href}">${escapeHtml(brand.contact.phone.label)}</a>` : brand.contact.phoneNeedsInput}</li>
        </ul>
      </div>
    </div>
    <ul class="ftr__social" role="list" aria-label="Sarkar on social media">
      ${brand.social.map((s) => `<li><a class="ftr__soc" ${ext(s.href)}>${s.label}${newTab}</a></li>`).join('')}
    </ul>
    <div class="ftr__base">
      <a class="ftr__logo" href="${home}"><img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${brand.logo.alt} home" loading="lazy" decoding="async"></a>
      <p class="ftr__legal">${escapeHtml(brand.copyright)}</p>
      <p class="ftr__note">Concept preview, not the live store. Products, prices and policies mirror sarkar.store.<br>Copy, counts and photos from sarkar.store; to be confirmed with Sarkar.</p>
    </div>
  </div>
</footer>`;
}
