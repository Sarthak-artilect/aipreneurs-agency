// Shopify port: sections/home-owner-line.liquid. Plan row `owner` (navigate, 0.3 screen): one line for owners, "Your home, earning more than a long lease", and one link into
// /list-your-property (outside the preview, marked before the tap, S10). No owner form on this page.
import { linkAttrs, ext } from '../../lib/data.js';

export function render() {
  return `<section class="owner" data-section="owner" aria-label="For owners">
  <div class="owner__in"><p class="owner__t">Your home, earning more than a long lease</p>
    <a class="owner__a" ${linkAttrs('/list-your-property')} data-track="home_owner_open">See what my home could earn${ext('/list-your-property')}</a></div>
</section>`;
}
