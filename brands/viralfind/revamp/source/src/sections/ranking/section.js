// Ranking: "Don't follow the feed. Stand out in it." One navy band for the idea (the three terms, the product's own three-mode
// sort over the 18 real Reels, the worked example told once). Replaces v5's two ranking sections (SELL-PLAN D5).
// Shopify port: sections/ranking.liquid.
import './section.css';
import { videos, times, topBy, byId, fmtK, fmtX, engagement, fmtPct, esc, coverImg } from '../../lib/samples.js';
import { btn } from '../../lib/btn.js';
import { flipReflow, onceInView, prefersReduced } from '../../lib/motion.js';

export const name = 'ranking';
const key = { outlier: times, views: (v) => v.views, eng: engagement };
// The card's rows are the real top four of each measure over the 18 Reels (topBy), never a hand-picked list. The card renders the union,
// so a change of sort slides rows in and out. No worked example or fine print under the card (owner, 2026-12-01 night): the three
// definitions and the list carry the idea; 'our read' sits on the demo's intelligence screens, 'no guarantee' in the FAQ.
const tops = { outlier: topBy('outlier', 4, videos), views: topBy('views', 4, videos), eng: [...videos].sort((a, b) => engagement(b) - engagement(a)).slice(0, 4) };
const rank = (m, v) => tops[m].indexOf(v) + 1;
const all = [...new Set([...tops.outlier, ...tops.views, ...tops.eng])];
const row = (v) => `
  <li class="rk" data-id="${v.id}" data-ro="${rank('outlier', v)}" data-rv="${rank('views', v)}" data-re="${rank('eng', v)}" style="--ro:${rank('outlier', v)};--rv:${rank('views', v)};--re:${rank('eng', v)}">
    <span class="rk__n" aria-hidden="true"></span>
    <span class="rk__cv">${coverImg(v, { sizes: '36px' })}</span>
    <span class="rk__t"><b>${esc(v.title)}</b><span>${esc(v.niche)} · @${esc(v.handle)}</span><span><em>${fmtK(v.views)} views</em> · usually ${fmtK(v.usual)}<span class="rk__e"> · ${fmtPct(engagement(v))} likes + comments</span></span></span>
    <i class="x">${fmtX(v)}</i>
  </li>`;

const star = byId('fin-0'), big = byId('bty-0'); // the definitions' examples: 555K at 5.7× (Finance) and 3.3M with the highest share of likes and comments (Beauty)
export const render = () => `
<section class="rank" id="ranking" data-ground="navy" aria-labelledby="rk-title">
  <div class="glow" aria-hidden="true"></div><div class="shaft" aria-hidden="true"></div>
  <div class="container rank__in">
    <div class="rank__copy">
      <p class="chapter"><span class="lean">02</span>Be the outlier</p>
      <h2 class="h2" id="rk-title" data-lit-type>Don’t follow the feed. <b>Stand out in it.</b></h2>
      <dl class="defs">
        <div><dt>Views</dt><dd>How many people watched it. Big accounts get big numbers, so views say more about the account than the idea.</dd></div>
        <div><dt>Outlier</dt><dd>How many times a Reel beat its creator’s usual. ${fmtK(star.views)} from a creator who usually gets ${fmtK(star.usual)} is ${fmtX(star)}: the idea worked, whatever the account size.</dd></div>
        <div><dt>Engagement</dt><dd>Likes and comments as a share of views. On the ${fmtK(big.views)} Reel they add up to ${fmtPct(engagement(big))}: it landed, not only reached.</dd></div>
      </dl>
    </div>
    <div class="rank__tool card">
      <div class="rank__bar"><div><h3 class="rank__t">Find the top 1% Reels in every niche.</h3><p class="rank__s">Ranked from these 18 Reels across 6 niches</p></div>
        <div class="seg rank__sw" role="group" aria-label="Sort the Reels by" data-sw data-on="outlier">
          ${[['outlier', 'Outlier'], ['views', 'Views'], ['eng', 'Engagement']].map(([k, t]) => `<button type="button" data-sort="${k}" data-track="home_ranking_sort" data-track-value="${k}" aria-pressed="${k === 'outlier'}">${t}</button>`).join('')}
        </div></div>
      <ol class="rk__list" role="list" data-list data-mode="outlier">${all.map(row).join('')}</ol>
      <p class="visually-hidden" aria-live="polite" data-live></p>
    </div>
    <div class="rank__foot">
      ${btn('Get early access', { track: 'home_ranking_cta' })}
    </div>
  </div>
</section>`;

export function mount(el) {
  const list = el.querySelector('[data-list]');
  const sw = el.querySelector('[data-sw]');
  const label = { outlier: 'outlier', views: 'views', eng: 'engagement' };
  const attr = { outlier: 'ro', views: 'rv', eng: 're' };
  const apply = (mode, tween = true) => {
    if (list.dataset.mode === mode) return;
    sw.dataset.on = mode; sw.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sort === mode));
    const items = [...list.children].filter((r) => +r.dataset[attr[list.dataset.mode]]);
    const mutate = () => {
      list.dataset.mode = mode;
      [...list.children].filter((r) => +r.dataset[attr[mode]]).sort((a, b) => a.dataset[attr[mode]] - b.dataset[attr[mode]]).forEach((r) => list.append(r));
    };
    if (tween) {
      const anims = flipReflow(items.filter((r) => +r.dataset[attr[mode]]), mutate, { duration: 0.55 });
      if (!prefersReduced()) [...list.children].filter((r) => !items.includes(r) && +r.dataset[attr[mode]]).forEach((r) => r.animate([{ opacity: 0.7, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.16,1,.3,1)' }));
      void anims;
    } else mutate();
    const first = list.querySelector(`.rk[data-${attr[mode]}="1"]`);
    el.querySelector('[data-live]').textContent = `Sorted by ${label[mode]}: 1, ${first.querySelector('b').textContent}`;
  };
  // The tool opens in outlier order (the page's argument); the first element is already first in the DOM
  [...list.children].sort((a, b) => a.dataset.ro - b.dataset.ro).forEach((r) => list.append(r));
  el.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => apply(b.dataset.sort)));
  // Out of line (4.4) and light in the lens (4.6): one beat, once, when the list is half in view
  onceInView(list, () => { el.classList.add('is-in'); el.querySelector('.shaft')?.classList.add('is-in'); el.querySelector('.rk[data-ro="1"]')?.classList.add('is-out'); }, 0.5);
  onceInView(el.querySelector('[data-lit-type]'), () => el.querySelector('[data-lit-type]').classList.add('is-lit'), 0.5);
}
