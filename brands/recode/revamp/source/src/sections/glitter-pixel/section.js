// Shopify port: sections/fx-tiles.liquid (blocks: product + display name + effect select none|pixel|glitch).
// Home §5 row 8, moment 3 (§4.3). Shimmers 13 Pixel Party and 8 Glitter Glitch (₹199, MRP ₹249) and Lash Decode Black
// Mascara 9 ML (₹449), as the shared card with a display-size name. The two Shimmer names carry the "Decoded" accent:
// Pixel Party resolves from 8 px blocks, Glitter Glitch slices three ways. Mascara has no effect.
// Desktop: plays once per hover (mouseenter). Phone: plays once the first time the tile is ≥ 60 % in view
// (playInView, replay off) and again on each tap of the name (the name is not the link).
// Reduced motion: clean static names (playInView shows the finished frame; hover does nothing).
import './section.css';
import { card, mountCards } from '../../lib/card.js';
import { gsap, mm, playInView, prefersReduced } from '../../lib/motion.js';
import { chapter } from '../../lib/chapter.js';

// Name-led (R6, fix round 3): the poster-scale name sits inside each tile; under the card title a 40 px swipe in the
// colour sampled from the product's own photo (glitter, glitter, mascara wand) draws in view, then the size.
const TILES = [
  ['recode-shimmers-13-pixel-party-2g', { name: 'Shimmers 13 Pixel Party', line: '2G', big: 'Pixel Party', fx: 'pixel', stroke: '#a3aaaa' }],
  ['recode-shimmers-8-glitter-glitch-2g', { name: 'Shimmers 8 Glitter Glitch', line: '2G', big: 'Glitter Glitch', fx: 'glitch', stroke: '#b8c2ca' }],
  ['recode-lash-decode-black-mascara-9-ml', { name: 'Lash Decode Black Mascara', line: '9 ML', big: 'Lash Decode', stroke: '#141414' }],
];

export function render() {
  return `<section class="gp section" aria-labelledby="gp-h">
  ${chapter('07', 'Glitter & Pixel')}
  <div class="container">
    <div class="gp__head">
      <h2 class="t-h2" id="gp-h">Glitter &amp; Pixel</h2>
      <p class="t-lead">Shimmers at ₹199 and Lash Decode Black Mascara.</p>
    </div>
    <div class="gp__grid" data-reveal-group="90">
      ${TILES.map(([h, o]) => card(h, { ...o, cls: 'gp__tile' })).join('')}
    </div>
  </div>
</section>`;
}

const play = (fx) => {
  if (prefersReduced()) return;
  fx.classList.remove('is-fx');
  void fx.offsetWidth;
  fx.classList.add('is-fx');
};

export function mount(el) {
  mountCards();
  const tiles = [...el.querySelectorAll('.gp__tile')].map((t) => ({ t, fx: t.querySelector('.fx--pixel, .fx--glitch') })).filter((x) => x.fx);
  tiles.forEach(({ fx }) => fx.addEventListener('animationend', (e) => { if (e.target === fx) fx.classList.remove('is-fx'); }));
  mm.add('(hover: hover) and (pointer: fine)', () => {
    const offs = tiles.map(({ t, fx }) => { const on = () => play(fx); t.addEventListener('mouseenter', on); return () => t.removeEventListener('mouseenter', on); });
    return () => offs.forEach((f) => f());
  });
  mm.add('(hover: none), (pointer: coarse)', () => {
    const offs = tiles.map(({ t, fx }) => {
      const big = t.querySelector('.card__big');
      const tap = (e) => { e.preventDefault(); play(fx); };
      big.addEventListener('click', tap);
      const stop = playInView(t, () => gsap.timeline().call(() => play(fx)), { threshold: 0.6, replay: false, tapToReplay: false });
      return () => { big.removeEventListener('click', tap); stop(); };
    });
    return () => offs.forEach((f) => f());
  });
}
