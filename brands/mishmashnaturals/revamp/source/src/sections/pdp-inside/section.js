// Shopify port: sections/product-whats-inside.liquid (blocks: piece cards from the product's "pieces" metafield; the
// swatch image block).
// Product 5 · What's inside (DESIGN-DIRECTION §5 Product row 5, §4.5 Turn It Over; CRO P14 + beauty add-ons:
// ingredients beside the photo, shades). One card per piece, from the product's own page (lib/pdp.js):
//   front: the piece's cut-out on its pastel pedestal ground (the brand's own photos, cutouts/README.md; a piece with no
//          cut-out of its own shows its type block, never another piece), its name and the page's short note, its job
//          ("Key Benefits", verbatim) and its ingredients, verbatim; where the page prints one ingredient line for two
//          pieces (Natural Radiance's "Lip Gloss:"), the card says which line it quotes;
//   back:  its How to use, verbatim, with the page's tip ("Tip: Wash off easily with mild soap and water").
// Single products and body care: one card, the product's own picture, its ingredients list (labelled items as the page
// prints them) and its usage directions on the back.
// The swatch photo (gallery -4 on Natural Radiance) as "Shades in this kit": a fixed-shade kit, no picker; shade
// names: client (A8).
// Motion (§4.5): a CSS turn (rotateY 0 → 180°, 400 ms, --ease-inout, perspective 900 px) toggled by a 10-line handler;
// the "Turn over ↻" button is always visible (48 px, aria-pressed), and on touch a tap anywhere on the card turns it.
// Desktop hover lifts the card 4 px. The hidden face is inert. Reduced motion: the faces swap at once. How to use is
// also in Details (open by default), so nothing is reachable by tap only.
import { escapeHtml, keep, img, needsInput } from '../../lib/data.js';
import { pdp, PIECE_TYPES } from '../../lib/pdp.js';

const GROUND = { gloss: 'pink', blush: 'peach', eyeshadow: 'mint', balm: 'sky', pouch: 'canvas', body: 'peach' };
const W360 = { 'piece-blush': 486, 'piece-vanilla-gloss': 349, 'piece-strawberry-gloss': 338, 'piece-eyeshadow': 516, 'piece-balm': 228, 'piece-beetroot-balm': 212 };

function media(k) {
  if (k.cutout === 'pouch') return `<img class="pi__photo" src="${img('cards/personalized-pouch-1-400.webp')}" width="400" height="400" alt="" loading="lazy" decoding="async">`;
  if (k.cutout) {
    const w = W360[k.cutout], w2 = Math.round((w * 200) / 360);
    return `<img class="pi__cut" src="${img(`cutouts/${k.cutout}-200.webp`)}" srcset="${img(`cutouts/${k.cutout}-200.webp`)} ${w2}w, ${img(`cutouts/${k.cutout}-360.webp`)} ${w}w" sizes="(min-width: 1024px) 180px, 150px" width="${w2}" height="200" alt="" loading="lazy" decoding="async">`;
  }
  if (k.photo) return `<img class="pi__photo" src="${k.photo.src}" srcset="${k.photo.srcset}" sizes="(min-width: 1024px) 320px, 90vw" width="${k.photo.w}" height="${k.photo.h}" alt="" loading="lazy" decoding="async">`;
  return `<span class="pi__blk" aria-hidden="true">${escapeHtml(PIECE_TYPES[k.type]?.word || 'care')}</span>`;
}

function card(k, i) {
  const back = k.use.length || k.tip;
  const ing = k.ingredients
    ? `<div class="pi__row"><p class="pi__k">Ingredients${k.ingLabel && k.ingLabel.toLowerCase() !== k.name.toLowerCase() ? ` <span class="pi__as">(as listed for “${escapeHtml(k.ingLabel)}”)</span>` : ''}</p><p class="pi__v">${keep(k.ingredients)}</p></div>`
    : k.list?.length
      ? `<div class="pi__row"><p class="pi__k">${k.type === 'body' && !k.photo ? 'About it' : 'Ingredients'}</p><ul class="pi__list" role="list">${k.list.map((it) => `<li>${it.label ? `<strong>${escapeHtml(it.label)}${it.text ? ':' : ''}</strong> ` : ''}${keep(it.text)}</li>`).join('')}</ul></div>`
      : '';
  return `<li class="pi${k.photo ? ' pi--wide' : ''}${k.single ? ' pi--single' : ''}" data-pi data-ground="${GROUND[k.type] || 'pink'}" data-reveal>
    <div class="pi__in">
      <div class="pi__face pi__front" data-pi-front>
        ${k.single && !k.photo ? '' : `<div class="pi__media">${media(k)}</div>`}
        <h3 class="pi__name">${escapeHtml(k.name)}</h3>
        ${k.note ? `<p class="pi__note">${keep(k.note)}</p>` : ''}
        ${k.benefit ? `<div class="pi__row"><p class="pi__k">Key benefit</p><p class="pi__v">${keep(k.benefit)}</p></div>` : ''}
        ${ing}
      </div>
      ${back ? `<div class="pi__face pi__back" data-pi-back inert>
        <p class="pi__bk">How to use</p>
        <h3 class="pi__bn">${escapeHtml(k.name)}</h3>
        ${k.use.map((u) => `<p class="pi__use">${keep(u)}</p>`).join('')}
        ${k.tip ? `<p class="pi__tip">${keep(k.tip)}</p>` : ''}
      </div>` : ''}
    </div>
    ${back ? `<button class="pi__turn" type="button" aria-pressed="false" data-pi-turn aria-label="Turn over: how to use ${escapeHtml(k.name)}"><span data-pi-l>Turn over</span> <span aria-hidden="true">↻</span></button>` : ''}
  </li>`;
}

export function render({ handle }) {
  const m = pdp(handle);
  if (!m.cards.length) return '<div hidden data-none></div>';
  const many = m.cards.length > 1;
  return `<section class="pins section" data-section="inside" aria-labelledby="pins-h">
  <div class="container">
    <div class="pins__head">
      <h2 class="t-h2 pins__h" id="pins-h">${many ? 'What’s inside' : 'What it’s made of'}</h2>
      <p class="pins__sub">${many ? `${m.cards.length} pieces. ` : ''}Turn a card over for how to use it.</p>
    </div>
    <ul class="pins__list${many ? '' : ' pins__list--one'}" role="list" data-reveal-group="80" data-reveal-rail>
      ${m.cards.map(card).join('\n      ')}
    </ul>
    ${m.shades ? `<figure class="pins__shades" data-reveal>
      <img src="${m.shades.src}" srcset="${m.shades.srcset}" sizes="(min-width: 1024px) 360px, 90vw" width="600" height="600" alt="${escapeHtml(m.shades.alt)}" loading="lazy" decoding="async">
      <figcaption><strong>Shades in this kit</strong> Fixed shades, as on the brand’s swatch photo. ${needsInput('shade names')}</figcaption>
    </figure>` : ''}
  </div>
</section>`;
}

export function mount(el) {
  const turn = (li) => {
    const on = !li.classList.contains('is-turned');
    li.classList.toggle('is-turned', on);
    const b0 = li.querySelector('[data-pi-turn]');
    b0?.setAttribute('aria-pressed', String(on));
    const l = b0?.querySelector('[data-pi-l]');
    if (l) l.textContent = on ? 'Turn back' : 'Turn over';
    const f = li.querySelector('[data-pi-front]'), b = li.querySelector('[data-pi-back]');
    if (f) f.inert = on;
    if (b) b.inert = !on;
  };
  el.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pi-turn]');
    const li = e.target.closest('[data-pi]');
    if (!li || !li.querySelector('[data-pi-back]')) return;
    // the button everywhere; on touch screens a tap anywhere on the card (§4.5 phone translation)
    if (btn || matchMedia('(hover: none)').matches) turn(li);
  });
}
