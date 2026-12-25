// Shopify port: sections/proof.liquid (blocks: rating chips from product metafields, review quotes, stall events, a
// video block that loads on tap).
// Home 7 · Real kids, real parents (DESIGN-DIRECTION §5 Home row 7) · CRO H6.
// Verbatim only: the heading "Real kids. Real parents. Real experiences." (content/home.md); ratings per kit as the
// cards print them (lib/data.js RATINGS; never a store-wide figure); Taruni Singh's review (the pouch set's product
// page); the six "<child>'s mother says –" quotes (content/home__testimonials.md, first names as on the live site:
// client question 6); "Real Moments From Our Stall", "Captured at public exhibitions and kids events across India." and
// "Try-before-you-buy convenience for parents" (content/home.md); the four stalls with their venues and dates
// (pages__previous-events.md; the organiser's award is not ours and is never shown); "As Seen on Shark Tank India".
// The two dated reviews named in the direction (Mansi Shah, Neha Kapoor) are not in source/ (only in an audit
// screenshot), so they stay on the product page's reviews block until the client's export arrives.
// The stall film (media/stall-film-720p.mp4, 2.29 MB) costs nothing until it is tapped: a poster button, then the video
// with controls. Nobody in it is named and nothing implies an endorsement.
// Motion: cards reveal in view; the quotes are a snap rail on phones, a 3-column grid on desktop.
import { ROOT, info, escapeHtml, keep, POUCH_SET, NR } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ratingHtml } from '../../lib/card.js';

const KITS = [POUCH_SET, NR, 'sunshine-glow-makeup-combo', 'shin-sparkle-makeup-combo'];
const MOTHERS = [
  ['Naisha’s mother says –', 'These colours are so soft and playful. She loves mixing shades and creating her own little looks. It’s become our favourite playtime ritual!'],
  ['Yamee\'s mother says –', 'The sparkles are just the right amount. Fun but not too much. She feels so happy dressing up and trying new looks on her own.'],
  ['Saksham\'s mother says –', 'The personal care range is so gentle and comforting. His skin feels soft and nourished, even with daily use.'],
  ['Riya\'s mother says –', 'I was surprised at how smooth and gentle the makeup feels. The colours show beautifully and wash off easily. Perfect for kids.'],
  ['Meher\'s mother says –', 'These products make playtime so exciting. The colours blend well, don’t irritate the skin, and truly feel made for children.'],
  ['Reyansh\'s mother says –', 'I love how mild and natural these products feel. They’ve become part of our everyday routine, and he actually enjoys using them.'],
];
const TARUNI = 'This is the ONLY kit I trust completely. My daughter has sensitive skin so I always check ingredients. This passed every test. ayurvedic and safe, she loves it and her skin is perfectly fine, washes off with water.';
const STALLS = [
  ['Hyderabad', 'The carousel Co', 'Taj Deccan', '20th July 2024'],
  ['Indore', 'Humpy Bumpy', 'Essentia Luxury hotel', '27th July 2024'],
  ['Mumbai', 'KidTown Fair Exhibition', 'WTC Mumbai', '3rd & 4th August 2024'],
  ['Bangalore', 'Sunday Soul Sante Bangalore', 'Jayamahal palace Exhibition Grounds', '22nd Sept 2024'],
];
const FILM_MB = '2.3 MB'; // public/media/stall-film-720p.mp4 is 2,293,122 bytes (cutouts/README.md)

export function render() {
  return `<section class="proof section" data-section="proof" aria-labelledby="proof-h">
  <div class="container">
    <h2 class="t-h2 proof__h" id="proof-h">Real kids. Real parents. Real experiences.</h2>
    <ul class="proof__ratings" role="list" aria-label="Ratings as each kit shows them">
      ${KITS.map((h) => { const x = info(h); return `<li class="proof__r"><span class="proof__rn">${escapeHtml(x.name)}</span><span class="t-rating">${ratingHtml(x.rating)}</span></li>`; }).join('\n      ')}
    </ul>
    <figure class="proof__review" data-reveal>
      <blockquote><p>“${escapeHtml(TARUNI)}”</p></blockquote>
      <figcaption><strong>Taruni Singh</strong> · as shown on our product pages</figcaption>
    </figure>
  </div>
  <ul class="proof__quotes" role="list" data-reveal-rail>
    ${MOTHERS.map(([who, q]) => `<li class="mq" data-reveal><p class="mq__who">${escapeHtml(who)}</p><blockquote><p>“${escapeHtml(q)}”</p></blockquote></li>`).join('\n    ')}
  </ul>
  <div class="container proof__stall">
    <div class="proof__film">
      <button class="film" type="button" data-film data-track="home_film_play" aria-label="Play the stall film, ${FILM_MB}, no sound">
        <img src="${ROOT}media/stall-poster.webp" width="576" height="1024" alt="" loading="lazy" decoding="async">
        <span class="film__play"><span class="film__ic" aria-hidden="true"></span>Play · ${FILM_MB}</span>
      </button>
    </div>
    <div class="proof__events">
      <div class="proof__head">
        <h2 class="t-h3 proof__sh">Real Moments From Our Stall</h2>
        <p class="proof__sl">Captured at public exhibitions and kids events across India.</p>
        <p class="proof__try">Try-before-you-buy convenience for parents</p>
      </div>
      <ul class="proof__list" role="list">
        ${STALLS.map(([city, ev, venue, date]) => `<li class="stall"><p class="stall__city">${escapeHtml(city)}</p><p class="stall__ev">${escapeHtml(ev)} · ${escapeHtml(venue)}</p><p class="stall__date">${keep(date)}</p></li>`).join('\n        ')}
      </ul>
      <p class="proof__st"><span class="proof__stb">${escapeHtml(brand.sharkTank)}</span></p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const b = el.querySelector('[data-film]');
  b?.addEventListener('click', () => {
    const v = document.createElement('video');
    v.src = b.querySelector('img').getAttribute('src').replace('stall-poster.webp', 'stall-film-720p.mp4');
    v.poster = b.querySelector('img').currentSrc || '';
    Object.assign(v, { controls: true, playsInline: true, autoplay: true, muted: true, width: 576, height: 1024 });
    v.className = 'film__video';
    v.setAttribute('aria-label', 'Real moments from our stall (no sound)');
    b.replaceWith(v);
    v.play?.().catch(() => {});
    v.focus();
  }, { once: true });
}
