// Shopify port: sections/chapter-rail.liquid (settings: word "SLEEP", chapter accent, quote, lead image, product list).
// Home §4 Chapter 01 SLEEP (CRO H4). Kinetic SLEEP sinks in narrow-thin once (§4.2); the page is in Sleep mode while the
// chapter is in view. Line verbatim from pages__about-us.md. Rail: six at-home sets from all-sleepwear-women with quick
// add (prices from products.json), led by the Christmas print set as a normal store card (fix round 2: the old photo-only
// lead tile read as a broken product), ending in "See all 77".
import { escapeHtml, linkAttrs, countOf } from '../../lib/data.js';
import { kineticWord, mountKineticWord } from '../../lib/kinetic.js';
import { railHtml, mountRail } from '../../lib/home-rail.js';
import { modeWhileInView } from '../../lib/mode.js';

const SETS = [
  'merry-christmas-nightwear-ho-ho-ho-xmas',
  'hearts-on-display-nightwear',
  'stripes-bow-nightwear',
  'lilac-bows-nightwear',
  'silly-sicily-polkas-nightwear-pink',
  'classic-satin-nightwear', // satin
  'blue-frill-velvet-nightwear', // velvet
];
const LINE = 'the comfiest yet stylish set of outfits that not only gives you comfort but makes you stand out too!';

export function render() {
  const n = countOf('all-sleepwear-women');
  const end = `<li class="hrail__end"><a class="hrail__endlink" ${linkAttrs('/collections/all-sleepwear-women')} data-track="home_sleep_all"><span class="hrail__endn t-num">${n}</span><span>See all ${n} sets for her <span aria-hidden="true">→</span></span></a></li>`;
  return `
<section class="chapter chapter--sleep section" data-chapter="sleep" data-section="sleep" aria-labelledby="sleep-h">
  <div class="container chapter__head">
    <p class="chapter__n t-eyebrow">Chapter 01</p>
    ${kineticWord('SLEEP')}
    <h2 class="t-h2 chapter__h" id="sleep-h">Sleep: the sets you live in at home</h2>
    <blockquote class="chapter__quote" data-source="pages__about-us.md"><p>“…${escapeHtml(LINE)}”</p></blockquote>
  </div>
  <div class="container chapter__rail">
    ${railHtml('sleep-rail', SETS, { label: 'At-home sets', end })}
  </div>
</section>`;
}

export function mount(el) {
  mountKineticWord(el.querySelector('[data-kword]'));
  mountRail(el);
  modeWhileInView(el, 'sleep', { threshold: 0.5 });
}
