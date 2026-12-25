// Be the outlier (the owner's V13.5.1 manifest band, navy): his headline and lead, then the three plain definitions
// (views, outlier, engagement) and the product's own sort on three captured Reels: by outlier (default), by views, by
// engagement. The rows FLIP; the caption under the list explains the order.
import './section.css';
import { byId, times, fmtX, fmtK, fmtPct, engagement, coverImg, playTag, esc, CTA } from '../../lib/samples.js';
import { flipReflow, prefersReduced, onceInView } from '../../lib/motion.js';
import { spark } from '../header/section.js';

export const name = 'baseline';
const set = ['fin-0', 'bty-0', 'biz-0'].map(byId);
const star = set[0], rival = byId('biz-0'), big = byId('bty-0');
const rank = {
  usual: [...set].sort((a, b) => times(b) - times(a)),
  views: [...set].sort((a, b) => b.views - a.views),
  eng: [...set].sort((a, b) => engagement(b) - engagement(a)),
};
const notes = {
  usual: `${fmtK(star.views)} ranks above ${fmtK(rival.views)}: its creator normally gets ${fmtK(star.usual)}, the other ${fmtK(rival.usual)}. The Reel that beat its creator’s normal by more ranks first.`,
  views: `By views alone, the ${fmtX(star)} Reel drops to the bottom. Views mostly measure the size of the audience.`,
  eng: `By engagement, ${fmtK(big.views)} leads: ${fmtPct(engagement(big))} of its views came with a like or a comment. Did it land, not only did it reach.`,
};
const row = (v) => `
  <li class="rk" data-id="${v.id}">
    <span class="rk__n" data-rank></span>
    <span class="rk__cv">${coverImg(v, { sizes: '44px' })}${playTag(v, false)}</span>
    <span class="rk__t"><b>${esc(v.title)}</b><span><b>${fmtK(v.views)} views</b> · normally ${fmtK(v.usual)}</span><span>${fmtPct(engagement(v))} engaged · @${esc(v.handle)}</span></span>
    <span class="x x--big">${fmtX(v)}</span>
  </li>`;
export const render = () => `
<section class="bl" data-ground="stage" aria-labelledby="bl-title">
  <div class="glow" aria-hidden="true"></div>
  <div class="container bl__in">
    <div class="bl__copy">
      <p class="eyebrow">Be the outlier.</p>
      <h2 class="h2" id="bl-title">Don’t follow the feed. <b>Stand out in it.</b></h2>
      <p class="lead">The biggest creators aren’t always your best inspiration. Find exceptional content by comparing videos with a creator’s usual results, not just the view count.</p>
      <dl class="defs">
        <div><dt>Views</dt><dd>How many people saw it. Mostly the size of the account.</dd></div>
        <div><dt>Outlier</dt><dd>This Reel’s views ÷ what the creator normally gets. The idea beat the creator’s own average.</dd></div>
        <div><dt>Engagement</dt><dd>Likes and comments per view. A million views with few likes did not land.</dd></div>
      </dl>
      <div class="bl__act"><button class="btn btn--solid" type="button" data-signup data-solid data-track="cta_outlier">${CTA}</button><a class="btn btn--ghost" href="#demo" data-track="cta_demo">See the demo</a></div>
    </div>
    <div class="bl__tool card">
      <div class="chrome">${spark()}<span class="bl__label">Sort by</span>
        <div class="seg" role="group" aria-label="Sort the Reels by">
          <button type="button" data-sort="usual" data-track="demo_rank" data-track-value="usual" aria-pressed="true">Outlier</button>
          <button type="button" data-sort="views" data-track="demo_rank" data-track-value="views" aria-pressed="false">Views</button>
          <button type="button" data-sort="eng" data-track="demo_rank" data-track-value="eng" aria-pressed="false">Engagement</button>
        </div>
      </div>
      <ol class="rk__list" role="list" data-list>${rank.usual.map(row).join('')}</ol>
      <p class="bl__note" aria-live="polite" data-note>${notes.usual}</p>
      <p class="bl__fine">Creative observations suggest hypotheses, not proven causes of virality.</p>
    </div>
  </div>
</section>`;

export function mount(el) {
  const list = el.querySelector('[data-list]');
  const apply = (mode, tween) => {
    el.querySelectorAll('button[data-sort]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sort === mode));
    el.querySelector('[data-note]').textContent = notes[mode];
    const items = [...list.children];
    const mutate = () => rank[mode].forEach((v, i) => { const li = items.find((x) => x.dataset.id === v.id); li.querySelector('[data-rank]').textContent = i + 1; list.append(li); });
    if (tween && !prefersReduced()) flipReflow(items, mutate, { duration: 0.55 }); else mutate();
  };
  apply('usual', false);
  el.querySelectorAll('button[data-sort]').forEach((b) => b.addEventListener('click', () => { if (b.getAttribute('aria-pressed') !== 'true') apply(b.dataset.sort, true); }));
  if (!prefersReduced()) onceInView(list, () => { apply('views', false); setTimeout(() => apply('usual', true), 900); }, 0.6);
}
