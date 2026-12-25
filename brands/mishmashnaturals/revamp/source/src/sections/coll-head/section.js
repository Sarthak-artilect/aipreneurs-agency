// Shopify port: sections/main-collection-banner.liquid (collection.title, collection.description, the curated
// collection.products_count; the breadcrumb from snippets/breadcrumbs.liquid; the puff word as a setting).
// Collection 1 · Header (DESIGN-DIRECTION §5 Collection row 1, §4.3 Puff type) · CRO C1, S8 · first phone screen CRO-SPEC §5.
//   Breadcrumb "Home / Shop all"; H1 "Safe Kids Makeup & Care" (collections.json title, verbatim); "31 products ·
//   makeup and body care" (the curated count, lib/data.js); the description's verbatim second sentence "Explore
//   toxin-free lip gloss, blush, eyeshadow, and makeup kits specially designed for children aged 3–14."
//   (collections.json shop-all description_text). The page's only age (3–14, §5 "Age rule"): never on cards, never 3–12.
//   The sentence is clamped (html.js only) with a "more" button that shows only when the clamp actually cuts it.
// Motion (§4.3, the page's one opening, "calm until touched"): "Shop all" puffs once behind the H1, Nunito 300 → 1000,
//   letters staggered 60 ms, 600 ms each, after the font loads; if it has not loaded within 1.5 s the word shows at 1000
//   with no animation. CSS keyframes started by an inline script (pages/collection.js head(), PUFF_SCRIPT), so the
//   opening never waits for the page's JS or GSAP. Same on phones. Reduced motion: the word at 1000, no animation.
//   The word is decorative (aria-hidden); the H1 is the heading.
import { escapeHtml, keep, getCollection, route, SHOP_ALL, CURATED_COUNT } from '../../lib/data.js';
import { icon } from '../../lib/icons.js';

/** The puff word, prerendered final (like lib/motion-core lettersHtml) but with each word in its own box, so phones can
 *  stand "Shop" and "all" on two lines beside the H1 (close-out) while desktop keeps one line. Decorative: the whole
 *  <p> is aria-hidden. */
const puffWord = (w) => `<span class="chead__pw">${[...w].map((ch) => `<span class="pl__c">${escapeHtml(ch)}</span>`).join('')}</span>`;
const PUFF = `<span class="pl">${puffWord('Shop')}<span class="pl__c pl__sp">&nbsp;</span>${puffWord('all')}</span>`;

export function render() {
  const c = getCollection(SHOP_ALL);
  // "Discover safe and natural kids makeup products from Mishmash Naturals. Explore toxin-free lip gloss, blush,
  // eyeshadow, and makeup kits specially designed for children aged 3–14." → its second sentence.
  const second = (c.description_text || '').split(/(?<=\.)\s+/)[1] || '';
  return `<section class="chead" data-section="coll-head" aria-labelledby="coll-h">
  <div class="container chead__in">
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol class="crumbs__l" role="list">
        <li><a class="crumbs__a" href="${route('/') || './'}">Home</a><span class="crumbs__sep" aria-hidden="true">/</span></li>
        <li><span aria-current="page">Shop all</span></li>
      </ol>
    </nav>
    <div class="chead__title">
      <p class="chead__puff" aria-hidden="true" data-coll-puff data-print="wait">${PUFF}</p>
      <h1 class="t-h1 chead__h1" id="coll-h">${escapeHtml(c.title)}</h1>
    </div>
    <p class="chead__count"><span class="num">${CURATED_COUNT}</span> products · makeup and body care<span class="chead__age"> ${keep('·\u00a0ages\u00a03–14')}</span></p>
    <div class="chead__desc">
      <p class="chead__d" id="coll-desc" data-desc>${keep(second)}</p>
      <button class="chead__more" type="button" aria-expanded="false" aria-controls="coll-desc" data-desc-more hidden>more<span class="visually-hidden"> about this collection</span>${icon.down()}</button>
    </div>
  </div>
</section>`;
}

/** The "more" button appears only when the clamp cuts the sentence (3 lines on phones, 1 on phones ≤ 700 px tall, 2 from
 *  768 px); a tap opens it in place. Written once at mount and on a size change, never at rest. */
export function mount(el) {
  const p = el.querySelector('[data-desc]');
  const btn = el.querySelector('[data-desc-more]');
  if (!p || !btn) return;
  let open = false, w = 0, h = 0;
  const check = () => {
    if (open || (innerWidth === w && innerHeight === h)) return;
    w = innerWidth; h = innerHeight;
    const cut = p.scrollHeight > p.clientHeight + 1;
    if (btn.hidden === cut) btn.hidden = !cut;
  };
  btn.addEventListener('click', () => {
    open = true;
    p.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    btn.hidden = true;
    p.setAttribute('tabindex', '-1');
    p.focus({ preventScroll: true });
  });
  check();
  addEventListener('resize', check, { passive: true });
}

/** The opening (§4.3): inline in <head> (pages/collection.js), so it runs before the page's JS. Locks each letter's
 *  width at weight 1000 (em), then starts the CSS puff; after 1.5 s without the font, the word stays at 1000, unmoved. */
export const PUFF_SCRIPT = `(()=>{const d=document,go=()=>{const n=d.querySelector('[data-coll-puff]');if(!n)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){n.dataset.print='done';return}let done=0;const t=setTimeout(()=>{if(!done){done=1;n.dataset.print='done'}},1500);(d.fonts?d.fonts.load('1000 1em Nunito'):Promise.resolve()).then(()=>{if(done)return;done=1;clearTimeout(t);n.querySelectorAll('.pl__c').forEach((c,i)=>{c.style.width=(c.getBoundingClientRect().width/parseFloat(getComputedStyle(c).fontSize)).toFixed(3)+'em';c.style.setProperty('--i',i)});n.dataset.print='go'}).catch(()=>{n.dataset.print='done'})};d.readyState==='loading'?d.addEventListener('DOMContentLoaded',go):go()})();`;
