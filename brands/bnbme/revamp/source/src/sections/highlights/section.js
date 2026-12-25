// Port: components/product/Highlights.tsx. Plan row `highlights` (0.35 screen; phone 244 px): four information chips from products.json
// stay (guests, bedroom, bathroom, pets) and four highlights from this home's own page. No square metres (not in source).
import { escapeHtml } from '../../lib/data.js';

export function render({ pdp: p }) {
  const chips = [`${p.sleeps} guests`, (p.bedrooms === 0 ? 'Studio' : `${p.bedrooms} bedroom${p.bedrooms > 1 ? 's' : ''}`), `${p.bathrooms} bathroom${p.bathrooms > 1 ? 's' : ''}`, p.pets ? 'Pets welcome' : ''].filter(Boolean);
  // c6fbb: its own page's four lines (amenities list, the page's balcony line, "Where you'll sleep", the page's own heading). Any other home: its amenities list
  // names (only those the list holds), then "Cleaned to a hotel standard", a heading every home page prints.
  const PICK = ['Beach access', 'Balcony', 'Gym access', 'Dedicated workspace', 'Free parking on premises', 'Shared pool', 'Full kitchen'];
  const items = p.main ? ['Beach access', 'Private balcony with outdoor dining', '1 king bed with its own bathroom', 'Cleaned to a hotel standard']
    : [...PICK.filter((a) => p.amenities.includes(a)).slice(0, 3), 'Cleaned to a hotel standard'];
  return `<section class="pdp-hl" data-section="highlights" aria-label="Highlights">
  <ul class="pdp-chips" role="list">${chips.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
  <ul class="pdp-hl__g" role="list">${items.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
</section>`;
}
