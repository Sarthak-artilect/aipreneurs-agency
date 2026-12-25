// Shopify port: sections/testimonials.liquid (blocks: name, quote, optional photo) + a text block for the summary.
// Home §5 row 8 (CRO-SPEC H6). The live home page's heading "the good feedback" and its four named testimonials,
// verbatim (content/home.md). No photos of them are in source/, so each shows initials on a room ground. Summary
// verbatim from content/pages__reviews.md ("Based on 2976 reviews", five-star bar "82% (2446)"); no star average.
// "also available at" with the four marketplaces as text (logos seen on the live page; names in CRO-SPEC §1).
// Phones: a swipe rail with snap; 1024 px +: a 2 × 2 grid. Cards reveal on entry.
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';

const NOTES = [ // content/home.md, verbatim
  { name: 'Rukaiya Kanchwala', ground: 'laundry', text: 'In the past I have refrained from plant-based detergents. I worried that they were not as effective as the normal detergents. With 2 kids, laundry is a big deal in our house. I was pleasantly surprised to find that Born Good works BETTER than my current detergent! I could really see the difference in our whites. All this while being environment friendly really ticks all my boxes!' },
  { name: 'Gayatri Tampi', ground: 'hands', text: 'I have recently fallen in love with the ocean all over again while learning how to scuba dive. I have also been ridden with guilt because my daily detergent harms that very ocean every day. I am so happy to see a local brand that is recognising what I feel for this planet and the urgent need of the hour. I am happy to be given the opportunity to be Born(Again)Good!' },
  { name: 'Nanditha Gopal', ground: 'kitchen', text: 'It’s exciting to have a plant-based alternative to use in something that is literally an everyday routine. We were honestly so pleasantly surprised with the results. After the sample ran out, everyone at home was nagging me to get more :)' },
  { name: 'Arpitha Shetty', ground: 'floors', text: 'It’s been a good experience, I\'m happy with the product, as it’s easy on the fabric and yet removes tough stains. It can be used even for washing kids clothes as it’s free from sulphates, phosphates, and parabens.' },
];
const MARKETS = ['Amazon', 'Flipkart', 'Blinkit', 'Instamart'];
const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2);

export function render() {
  return `<section class="fb section" aria-labelledby="fb-h">
  <div class="container fb__head" data-reveal>
    <h2 class="t-h2" id="fb-h">the good feedback</h2>
    <p class="fb__sum"><b>${escapeHtml(brand.reviewsSummary)}</b> <span aria-hidden="true">·</span> five stars: ${escapeHtml(brand.fiveStar)}</p>
  </div>
  <div class="container">
  <ul class="fb__list" role="list" data-reveal-group="90">${NOTES.map((n) => `<li class="fb__card" data-reveal>
    <figure>
      <blockquote class="fb__q"><p>“${escapeHtml(n.text)}”</p></blockquote>
      <figcaption class="fb__who"><span class="fb__ini" data-ground="${n.ground}" aria-hidden="true">${escapeHtml(initials(n.name))}</span>${escapeHtml(n.name)}</figcaption>
    </figure>
  </li>`).join('')}</ul>
    <p class="fb__markets"><span class="fb__mk-h">also available at</span> ${MARKETS.map((m) => `<span class="fb__mk">${m}</span>`).join('')}</p>
  </div>
</section>`;
}
