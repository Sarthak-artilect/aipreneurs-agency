// Shopify port: sections/chapter-look.liquid (settings: word "SLAY", quote, look image + hotspot block (product, x, y),
// collection "tshirt-pjs-by-pc"). Home §5 Chapter 02 SLAY (CRO H4). Kinetic SLAY punches out wide-heavy once (§4.2);
// the page is in Slay mode while the chapter is ≥ 50 % in view (lib/mode.js). Line verbatim from products.json
// (T-shirt PJs descriptions: "Experience luxurious, loud, trend forward comfort…"). Shop the look: the Amalfi beach photo
// with ONE hotspot, static until tapped. Rail: all 16 Tshirt PJs by PC (₹1,799) with quick add; desktop shows six
// beside the look and links to the rest.
import { escapeHtml, img, linkAttrs, countOf, productsIn, formatPrice, lqipStyle } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { homeCard } from '../../lib/curation.js';
import { kineticWord, mountKineticWord } from '../../lib/kinetic.js';
import { railHtml, mountRail } from '../../lib/home-rail.js';
import { modeWhileInView } from '../../lib/mode.js';

const LOOK = { file: 'amalfi-tshirt-pjs-by-pc-1.webp', handle: 'amalfi-tshirt-pjs-by-pc', spot: [50, 47] };

export function render() {
  const n = countOf('tshirt-pjs-by-pc');
  const cards = productsIn('tshirt-pjs-by-pc').map((p) => homeCard('slay', p.handle)).filter(Boolean); // fix round 3: no photo twice on the home (lib/curation.js)
  const c = cardData(LOOK.handle);
  const end = `<li class="hrail__end"><a class="hrail__endlink" ${linkAttrs('/collections/tshirt-pjs-by-pc')} data-track="home_slay_all"><span class="hrail__endn t-num">${n}</span><span>All ${n} T-shirt PJs <span aria-hidden="true">→</span></span></a></li>`;
  return `
<section class="chapter chapter--slay section" data-chapter="slay" data-section="slay" aria-labelledby="slay-h">
  <div class="container chapter__head">
    <p class="chapter__n t-eyebrow">Chapter 02</p>
    ${kineticWord('SLAY')}
    <h2 class="t-h2 chapter__h" id="slay-h">Slay: T-shirt PJs by PC</h2>
    <blockquote class="chapter__quote" data-source="products.json, Tshirt PJs by PC descriptions"><p>“…luxurious, loud, trend forward comfort…”</p></blockquote>
  </div>
  <div class="container slay__body">
    <figure class="look" data-look>
      <span class="look__media"${lqipStyle(LOOK.file)}>
        <img src="${img(`w720/${LOOK.file}`)}" srcset="${img(LOOK.file)} 480w, ${img(`w720/${LOOK.file}`)} 720w, ${img(`w1080/${LOOK.file}`)} 1080w" sizes="(max-width: 767px) 92vw, 40vw" width="928" height="1152" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async">
      </span>
      <button class="look__spot" type="button" style="left:${LOOK.spot[0]}%;top:${LOOK.spot[1]}%" aria-expanded="false" aria-controls="look-pop" data-spot><span class="visually-hidden">Shop this look: ${escapeHtml(c.name)}</span></button>
      <div class="look__pop" id="look-pop" hidden data-card data-handle="${c.handle}">
        <div class="look__poptext" data-fold-src>
          <img class="look__thumb" src="${img(`c/${c.img.file}`)}" width="${c.img.width}" height="${c.img.height}" alt="" loading="lazy" decoding="async">
          <span><strong class="look__name">${escapeHtml(c.name)}</strong><br><span class="t-small">${escapeHtml(c.line)} · ${escapeHtml(c.range)}</span><br><span class="t-price">${formatPrice(c.price)}</span></span>
        </div>
        <button class="btn btn--solid look__add" type="button" data-quick="${c.handle}" data-quick-track="home_card_add" data-track="home_look_quick" aria-haspopup="dialog">Add to bag · ${formatPrice(c.price)}</button>
      </div>
      <figcaption class="look__cap t-small">Shop the look: tap the dot</figcaption>
    </figure>
    <div class="chapter__rail slay__rail">
      ${railHtml('slay-rail', cards, { label: 'T-shirt PJs by PC', end })}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  mountKineticWord(el.querySelector('[data-kword]'));
  mountRail(el);
  modeWhileInView(el, 'slay', { threshold: 0.5 });
  const spot = el.querySelector('[data-spot]');
  const pop = el.querySelector('#look-pop');
  const set = (on) => { spot.setAttribute('aria-expanded', String(on)); pop.hidden = !on; };
  spot.addEventListener('click', () => set(pop.hidden));
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { set(false); spot.focus(); } });
}
