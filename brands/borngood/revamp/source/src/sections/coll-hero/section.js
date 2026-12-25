// Shopify port: sections/main-collection-banner.liquid (collection.title lower-cased, collection.products_count of
// available products, a richtext "one line" setting, the room ground select).
// Collection §5 row 1 (CRO-SPEC C1, C4). The laundry room's compact header, ≤ 170 px on phones: breadcrumb
// Home / Clothing Care, H1 "clothing care", "10 products" (in stock and priced, lib/curation.js), and one line
// verbatim from the live page text (content/collections__clothing-care-laundry-products.md). No banner image.
// Motion (§4.6 opening, the same on every screen size): the label wave at the header's foot rises to rest once after
// first paint (maskWipe y 100 % → 0, 1100 ms, --ease-wave). Decorative only: the H1, count and line never move.
// The kinetic word "laundry" (the room's job word, as in the home hero, Bricolage) sits on the wave foot at the right and
// stretches wdth 75 → 100 once on load (900 ms, --ease-out), within the 170 px phone budget. Same on every screen.
// Reduced motion: the wave sits at rest and the word at wdth 100 from the start.
import { escapeHtml, route, ROOT } from '../../lib/data.js';
import { ROOM_MENU } from '../../lib/curation.js';
import { waveSvg } from '../../lib/wave.js';
import { maskWipe, gsap, prefersReduced, EASE_OUT } from '../../lib/motion.js';

// Verbatim from the live page text (collections__clothing-care-laundry-products.md).
const LINE = 'Our laundry detergents, fabric conditioners and stain removers are lab tested and proven for their cleaning and stain removal efficacy.';

export function render() {
  const room = ROOM_MENU.find((r) => r.key === 'laundry');
  const home = route('/') ?? ROOT;
  return `<section class="ch" data-ground="laundry" aria-labelledby="ch-h" data-ch>
  <div class="container ch__in">
    <nav class="ch__crumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${home}">Home</a></li><li aria-current="page">${escapeHtml(room.label)}</li></ol></nav>
    <div class="ch__title">
      <h1 class="ch__h" id="ch-h">clothing care</h1>
      <p class="ch__count"><span data-ch-count>${room.count}</span> products</p>
    </div>
    <p class="ch__line" data-ch-line>${escapeHtml(LINE)}</p>
  </div>
  <p class="ch__word" aria-hidden="true"><span class="ch__word-t" data-ch-word>laundry</span></p>
  <div class="ch__foot wipe" aria-hidden="true" data-ch-foot><div class="wipe__in">${waveSvg({ cls: 'ch__wave', fill: 'var(--paper)', band: 'var(--metal)', strokeWidth: 4 })}</div></div>
</section>`;
}

/** Phones: the clamped line ends at a whole word ("… for their cleaning …"), never mid-word. The full line stays for
 *  screen readers; the cut copy is aria-hidden. One layout pass at mount (and on a width change). */
function wholeWordClamp(p) {
  const full = LINE;
  let w = 0;
  const run = () => {
    if (innerWidth === w) return; w = innerWidth;
    p.textContent = full;
    if (p.scrollHeight <= p.clientHeight + 1) return;
    const words = full.split(' ');
    let lo = 1, hi = words.length - 1, best = 1;
    const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
    const sr = document.createElement('span'); sr.className = 'visually-hidden'; sr.textContent = full;
    p.replaceChildren(sr, vis);
    while (lo <= hi) { // the most words that still fit inside the clamp, with "…"
      const mid = (lo + hi) >> 1;
      vis.textContent = `${words.slice(0, mid).join(' ').replace(/[,;:]$/, '')}…`;
      if (p.scrollHeight <= p.clientHeight + 1) { best = mid; lo = mid + 1; } else hi = mid - 1;
    }
    vis.textContent = `${words.slice(0, best).join(' ').replace(/[,;:]$/, '')}…`;
  };
  run();
  addEventListener('resize', run, { passive: true });
}

export function mount(el) {
  wholeWordClamp(el.querySelector('[data-ch-line]'));
  const foot = el.querySelector('[data-ch-foot]');
  // After first paint, never a gate: the foot rises to its rest line once. Same build on phones and desktop.
  requestAnimationFrame(() => maskWipe(foot, { from: 1, to: 0, duration: 1.1, delay: 0.05 }));
  const word = el.querySelector('[data-ch-word]');
  if (!word || prefersReduced()) return;
  const ax = { wdth: 75, wght: 300 };
  const write = () => { word.style.fontVariationSettings = `"wdth" ${ax.wdth.toFixed(1)}, "wght" ${Math.round(ax.wght)}, "opsz" 96`; };
  write();
  gsap.to(ax, { wdth: 100, wght: 800, duration: 0.9, delay: 0.25, ease: EASE_OUT, onUpdate: write });
}
