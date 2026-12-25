// Shopify port: sections/collection-area-links.liquid. Plan row `area-links` (0.5 screen): the live line about Dubai (content/stays__dubai.md), then a
// directory of the 14 areas with counts, by count (Downtown 23 first, the seven 1-home areas A to Z), and Munich (32 homes, price on request) as a door.
// Counts come from products.json at build. In the preview each area link filters this page (/stays/dubai?area=<slug>); Munich is outside the preview, so marked.
// Below the grid, never above it (SEO text that does not push the homes down).
import { escapeHtml, linkAttrs, ext } from '../../lib/data.js';
import { set } from '../../lib/stays.js';

const LINE = 'Marina towers, Downtown skylines and Palm villas, every one cleaned to a hotel standard before you arrive.'; // content/stays__dubai.md

export function render({ col }) {
  const other = col.total - col.areas.reduce((n, a) => n + a.count, 0); // the chips add up to the page's homes
  return `<section class="coll-areas" data-section="coll-areas" aria-labelledby="areas-h">
  <h2 class="visually-hidden" id="areas-h">Homes by area</h2>
  <p class="coll-areas__line">${escapeHtml(LINE)}</p>
  <ul class="areas" role="list">
    ${col.areas.map((a) => `<li><a class="areas__a" ${linkAttrs(`/stays/dubai?area=${a.slug}`)} data-area-link="${a.slug}" data-track="collection_area_link" data-track-value="${a.slug}"><span class="areas__n">${escapeHtml(a.name.replace(/\S+$/, ''))}<span class="areas__nb">${escapeHtml(a.name.match(/\S+$/)[0])}<span class="areas__c"> · ${a.count}</span></span></span></a></li>`).join('')}
    <li><a class="areas__a" ${linkAttrs('/stays/munich')} data-track="collection_area_link" data-track-value="munich" aria-label="Munich, ${col.munich} homes, price on request, on bnbmehomes.com"><span class="areas__n">Munich<span class="areas__c"> · ${col.munich} homes</span><br><span class="areas__s">price on request${ext('/stays/munich')}</span></span></a></li>
  </ul>
  ${other ? `<p class="coll-areas__other">${other} more home${other === 1 ? ' is' : 's are'} in other areas of Dubai. They show when no area is picked.</p>` : ''}
</section>`;
}

export function mount(el) {
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-area-link]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    set({ area: a.dataset.areaLink });
    dispatchEvent(new CustomEvent('coll:top'));
  });
}
