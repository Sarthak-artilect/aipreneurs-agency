// Shopify port: sections/home-doors.liquid. Plan row `doors` (choose, 0.5 screen): "Find your home": five windows (the five biggest areas, by count) in one snap rail,
// then four group doors as a 2 x 2 grid. Each opens /stays/dubai with that filter (counts computed from products.json at build). Pattern: category portals.
import { escapeHtml, linkAttrs, img, lqipStyle } from '../../lib/data.js';

export function render({ home: h }) {
  return `<section class="doors home-sec" data-section="doors" aria-labelledby="doors-h">
  <h2 class="sec-h" id="doors-h">Find your home</h2>
  <ul class="wins" role="list">${h.doors.map((d) => `<li class="wins__i"><a class="win" ${linkAttrs(`/stays/dubai?area=${d.slug}`)} data-track="home_door_open" data-track-value="${d.slug}">
    <span class="win__ph"${lqipStyle(`${d.photo}.webp`)}><img src="${img(`${d.photo}-d270.webp`)}" srcset="${img(`${d.photo}-d270.webp`)} 270w, ${img(`${d.photo}-d540.webp`)} 540w" sizes="(min-width:1024px) 18vw, 132px" width="270" height="360" alt="" loading="lazy" decoding="async"></span>
    <span class="win__sheer win__sheer--l" aria-hidden="true"></span><span class="win__sheer win__sheer--r" aria-hidden="true"></span>
    <span class="win__t"><span class="win__n area-word">${escapeHtml(d.name)}</span><span class="win__c">${d.count} homes</span></span>
  </a></li>`).join('')}</ul>
  <ul class="gdoors" role="list">${h.groupDoors.map((g) => `<li><a class="gdoor" ${linkAttrs(`/stays/dubai?${g.q}`)} data-track="home_door_open" data-track-value="${escapeHtml(g.q)}"><span>${escapeHtml(g.label)}</span><span class="gdoor__n">${g.n}</span></a></li>`).join('')}</ul>
</section>`;
}
