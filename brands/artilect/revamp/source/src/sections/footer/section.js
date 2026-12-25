// Next port: site/src/components/SiteFooter (home branch). Shopify port: n/a. Sand (§5.12): real logo, services, studio
// links, contact, the footer line and Privacy. No AI tagline or blurb.
import './section.css';
import { brand, services } from '../../lib/brand.js';
import { img, escapeHtml } from '../../lib/data.js';

const list = (items) => `<ul role="list">${items.map((n) => `<li><a href="${n.href}">${escapeHtml(n.label)}</a></li>`).join('')}</ul>`;

export function render() {
  const { logoDark: l, contact: c } = brand;
  return `
<footer class="footer" data-world="sand" data-section="footer">
  <div class="wrap footer__in">
    <a class="footer__logo" href="./" aria-label="${escapeHtml(brand.name)} home"><img src="${img(l.src)}" width="${l.width}" height="${l.height}" alt="${escapeHtml(brand.name)}" loading="lazy"></a>
    <div class="footer__cols">
      <nav aria-label="Services"><h2>Services</h2>${list(services.map((s) => ({ label: s.name, href: s.href })))}</nav>
      <nav aria-label="Studio"><h2>Studio</h2>${list(brand.footerStudio)}</nav>
      <div class="footer__contact"><h2>Contact</h2>
        <ul role="list"><li><a href="${c.emailHref}">${escapeHtml(c.email)}</a></li><li><a href="${c.phoneHref}">${escapeHtml(c.phone)}</a></li><li>${escapeHtml(c.location)}</li></ul>
      </div>
    </div>
    <div class="footer__base">
      <p>${escapeHtml(brand.footerLine)}</p>
      <a href="${brand.privacy.href}">${escapeHtml(brand.privacy.label)}</a>
    </div>
  </div>
</footer>`;
}
