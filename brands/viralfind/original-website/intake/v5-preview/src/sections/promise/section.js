// Find the top 1%: the competitor's shape (a dashboard on desktop and on a phone) with our data: every captured Reel
// ranked by how far it beat its creator's normal, so a small account's 555K outranks a big account's 3.3M. Three plain
// points beside it. The three doubts now live in the FAQ.
import './section.css';
import { videos, times, fmtX, fmtK, coverImg, esc, creatorOf, avatar } from '../../lib/samples.js';
import { onceInView } from '../../lib/motion.js';
import { spark } from '../header/section.js';

export const name = 'promise';
const ranked = [...videos].sort((a, b) => times(b) - times(a));
const row = (v, i) => `<li><span class="t1__n">${i + 1}</span>${coverImg(v, { sizes: '32px' })}<span class="t1__t"><b>${esc(v.title)}</b><span>${avatar(creatorOf(v), 16)}<i><em class="t1__h">@${esc(v.handle)} · </em>${fmtK(v.views)} views · normally ${fmtK(v.usual)}</i></span></span><i class="x">${fmtX(v)}</i></li>`;
export const render = () => `
<section class="t1" aria-labelledby="t1-title">
  <div class="container t1__in">
    <div class="t1__copy">
      <p class="eyebrow">Ranked by outlier</p>
      <h2 class="h2" id="t1-title">Find the top 1% Reels <b>in every niche.</b></h2>
      <ul class="check t1__pts" role="list">
        <li><span><b>Ranked by how far a Reel beat its creator’s normal</b>, not by raw views. A 555K Reel from a creator who normally gets 97K outranks 3.3M from one who normally gets 636K.</span></li>
        <li><span><b>Every niche, every creator you watch,</b> in one ranked list.</span></li>
        <li><span><b>Each one read for you:</b> the hook, the structure, what to borrow. The pattern, never the content.</span></li>
      </ul>
    </div>
    <div class="t1__vis">
      <div class="card t1__desk"><div class="chrome">${spark()}<span class="t1__crumb">Top outliers · all niches</span><span class="tag">${ranked.length} Reels</span></div><ol class="t1__list" role="list">${ranked.slice(0, 7).map(row).join('')}</ol></div>
      <div class="phone t1__phone" aria-hidden="true"><div class="phone__screen"><div class="chrome">${spark()}<span class="t1__crumb">Top outliers</span></div><ol class="t1__list" role="list">${ranked.slice(0, 4).map(row).join('')}</ol></div></div>
    </div>
  </div>
</section>`;

export function mount(el) {
  onceInView(el.querySelector('.t1__vis'), () => el.querySelector('.t1__vis').classList.add('is-on'), 0.4);
}
