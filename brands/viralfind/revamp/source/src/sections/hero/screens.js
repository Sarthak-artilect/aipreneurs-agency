// The product's screens, rendered from data. Used by the window (desktop sidebar) and by the phone app (mobile tabs).
import { niches, videos, times, fmtX, fmtK, coverImg, playTag, esc, creators, creatorOf, creatorsIn, insights, engagement, fmtPct, fmtN, avatar, bestX, code } from '../../lib/samples.js';

export const byX = (list) => [...list].sort((a, b) => times(b) - times(a));
export const nicheOf = (v) => niches.find((n) => n.niche === v.niche);
export const feedOf = (key) => (key === 'all' ? byX(videos).slice(0, 6) : byX(videos.filter((v) => nicheOf(v).key === key)));
export const nicheName = (key) => (key === 'all' ? 'All niches' : niches.find((n) => n.key === key).niche);
export const beats = (v) => v.structure.replace(/\.$/, '').split('→').map((s) => s.trim()).map((s) => s[0].toUpperCase() + s.slice(1));
export const SIZES = '(min-width: 900px) 150px, 132px';
const ins = (v) => insights.videos[v.id];

export const card = (v, selected, i = 0, eager = false) => `
  <button class="reel" type="button" data-video="${v.id}" aria-pressed="${v.id === selected}" style="--d:${i * 70}ms">
    <span class="reel__cv">${coverImg(v, { eager, sizes: SIZES })}<span class="reel__new">${esc(v.niche)}</span><span class="x reel__xo" aria-hidden="true">${fmtX(v)}</span>${playTag(v)}</span>
    <span class="reel__meta"><span class="reel__t">${esc(v.title)}</span><span class="reel__h">@${esc(v.handle)}</span><span class="reel__row"><i class="x">${fmtX(v)}</i><i>${fmtK(v.views)} views</i></span></span>
    <span class="visually-hidden">${esc(v.title)}, by @${esc(v.handle)}. ${fmtK(v.views)} views; this creator normally gets ${fmtK(v.usual)}.</span>
  </button>`;

export const SCREENS = [
  ['explore', '⌕', 'Explore'], ['inspiration', '✦', 'Inspiration'], ['watchlist', '◉', 'Watchlist'], ['swipe', '▤', 'Swipe Files'],
  ['reel', '▥', 'Reel Intelligence'], ['creator', '◎', 'Creator Intelligence'], ['plan', '▦', 'Plan your week'],
];

const head = (title, aside = '') => `<div class="sc__head"><h2 class="sc__title">${title}</h2>${aside ? `<span class="sc__aside">${aside}</span>` : ''}</div>`;
const chips = (key) => `<div class="filters" role="group" aria-label="Choose your niche">
  <button class="chip" type="button" data-niche="all" data-track="demo_niche" data-track-value="all" aria-pressed="${key === 'all'}">All niches</button>
  ${niches.map((n) => `<button class="chip" type="button" data-niche="${n.key}" data-track="demo_niche" data-track-value="${n.key}" aria-pressed="${n.key === key}">${esc(n.niche)}</button>`).join('')}
</div>`;

export const screens = {
  explore: ({ key, current }) => `
    ${head('Standout Reels', `${nicheName(key)} · Instagram`)}
    <div class="search" aria-hidden="true"><span>⌕&nbsp; Search Reels by topic, hook or caption</span></div>
    ${chips(key)}
    <p class="def"><b>Outlier</b> = this Reel’s views ÷ what the creator normally gets. Tap a Reel to read it.</p>
    <div class="feed" data-feed data-count="${feedOf(key).length}">${feedOf(key).map((v, i) => card(v, current.id, i, i < 3)).join('')}</div>`,

  inspiration: ({ key, watched }) => `
    ${head(`Top picks in ${nicheName(key)}`, 'Creators worth studying')}
    ${chips(key)}
    <div class="picks">${creatorsIn(key).map((c) => `
      <div class="pick">
        ${avatar(c, 44)}
        <div class="pick__t"><b>${esc(c.name)}</b><span>@${esc(c.handle)} · ${esc(c.followers)} followers</span><span>Normally ${fmtK(c.usual)} views · best ${bestX(c).toFixed(1)}× in the last ${c.sampled}</span></div>
        <button class="chip chip--act" type="button" data-watch="${esc(c.handle)}" aria-pressed="${watched.has(c.handle)}">${watched.has(c.handle) ? 'Watching' : 'Watch'}</button>
      </div>`).join('')}</div>`,

  watchlist: ({ watched }) => {
    const list = creators.filter((c) => watched.has(c.handle));
    return `
    ${head('Your watchlist', `${list.length} creators`)}
    <p class="def">Their recent Reels, measured against what they normally get. Blue bars beat their normal.</p>
    <div class="wl">${list.map((c) => `
      <div class="wl__row">
        ${avatar(c, 40)}
        <div class="wl__t"><b>${esc(c.name)}</b><span>@${esc(c.handle)} · normally ${fmtK(c.usual)}</span></div>
        <span class="strip" aria-hidden="true">${c.strip.slice(0, 24).map((x) => `<i style="--h:${Math.min(x, 4) / 4}" class="${x >= 1 ? 'up' : ''}"></i>`).join('')}</span>
        <span class="wl__n"><b>${c.above2x}</b> outliers<small>in ${c.sampled} Reels</small></span>
      </div>`).join('')}</div>
    ${list.length ? '' : '<p class="def">Add creators from Inspiration.</p>'}`;
  },

  swipe: () => {
    const hooks = videos.filter((v) => ins(v).scores.hook >= 5).slice(0, 4);
    const formats = ['Tool comparison', 'Story', 'Split-face compare', 'Listicle'].map((f) => videos.find((v) => v.format === f || v.hook === f)).filter(Boolean).slice(0, 4);
    const ideas = byX(videos).slice(0, 4);
    const item = (v, line) => `<li>${coverImg(v, { sizes: '40px' })}<span><b>${esc(v.title)}</b><span>${esc(line)}</span></span></li>`;
    return `
    ${head('Swipe Files', 'Your saved references')}
    <p class="def">Save what you want to study. Folders keep hooks, formats and ideas apart, so nothing lives in a camera roll again.</p>
    <div class="folders">
      <div class="folder"><h4>Hooks worth studying <span>${hooks.length}</span></h4><ul role="list">${hooks.map((v) => item(v, `${v.hook} · @${v.handle}`)).join('')}</ul></div>
      <div class="folder"><h4>Formats to try <span>${formats.length}</span></h4><ul role="list">${formats.map((v) => item(v, `${v.format} · ${fmtX(v)}`)).join('')}</ul></div>
      <div class="folder"><h4>Next content ideas <span>${ideas.length}</span></h4><ul role="list">${ideas.map((v) => item(v, v.adapt)).join('')}</ul></div>
    </div>`;
  },

  reel: ({ current: v }) => {
    const c = creatorOf(v), s = ins(v);
    const bar = (label, n) => `<div><span>${label}</span><i><b style="--w:${n / 5}"></b></i><span>${n}/5</span></div>`;
    return `
    ${head('Reel Intelligence', 'Paste any Reel link')}
    <div class="link" aria-hidden="true"><span>instagram.com/reel/${esc(code(v))}</span><b>Analyze</b></div>
    <div class="ri">
      <div class="ri__who">${avatar(c, 36)}<span><b>${esc(c.name)}</b><span>@${esc(c.handle)} · ${esc(c.followers)} followers</span></span></div>
      <div class="ri__top"><span class="ri__cv">${coverImg(v, { sizes: '84px' })}${playTag(v)}</span>
        <div class="ri__sum"><b>${esc(v.title)}</b>
          <p><b class="ri__x">${fmtX(v)} outlier</b><span>${fmtK(v.views)} views. ${esc(c.name.split(' ')[0])} normally gets ${fmtK(v.usual)}, so this Reel did ${fmtX(v)} the usual.</span></p>
          <p>${fmtPct(engagement(v))} of views came with a like or a comment (${fmtN(v.likes)} likes, ${fmtN(v.comments)} comments).</p>
        </div></div>
      <div class="ri__scores" aria-label="What carried it">${bar('Hook', s.scores.hook)}${bar('Story', s.scores.story)}${bar('CTA', s.scores.cta)}</div>
      <dl class="ri__rows">
        <div><dt>Why it works</dt><dd><b>${esc(v.hook)}.</b> ${esc(v.why)}</dd></div>
        <div><dt>Script structure</dt><dd><ol class="beats" role="list">${beats(v).map((b, i) => `<li><i>${i + 1}</i>${esc(b)}</li>`).join('')}</ol></dd></div>
        <div><dt>Transcript</dt><dd>${v.transcript ? `<q>${esc(v.transcript)}…</q><span class="chip chip--act">Download transcript</span>` : `No speech: a visual-led Reel. Caption: <q>${esc(v.caption)}</q>`}</dd></div>
        <div><dt>Hook options for your version</dt><dd><ol class="opts" role="list">${s.hooks.map((h) => `<li>${esc(h)}</li>`).join('')}</ol></dd></div>
        <div><dt>Recreate it as</dt><dd class="tags">${s.recreate.map((r) => `<span class="tag">${esc(r)}</span>`).join('')}</dd></div>
      </dl>
      <button class="btn btn--solid ri__cta" type="button" data-signup="${esc(`${v.niche} · ${v.title}`)}" data-track="cta_niche" data-track-value="${nicheOf(v).key}">Make your version</button>
    </div>`;
  },

  creator: ({ current: v }) => {
    const c = creatorOf(v), s = insights.creators[c.handle];
    return `
    ${head('Creator Intelligence', 'Strategy, decoded')}
    <div class="ci">
      <div class="ci__who">${avatar(c, 52)}<div><b>${esc(c.name)}</b><span>@${esc(c.handle)} · ${esc(c.followers)} followers · normally ${fmtK(c.usual)} views</span></div></div>
      <div class="ci__stats"><div><b>${c.above2x}</b><span>outliers (2× or more) in ${c.sampled} Reels</span></div><div><b>${c.belowHalf}</b><span>Reels below half the normal</span></div><div><b>${bestX(c).toFixed(1)}×</b><span>best Reel in the sample</span></div></div>
      <dl class="ri__rows">
        <div><dt>Strategy</dt><dd>${esc(s.strategy)}</dd></div>
        <div><dt>What is working</dt><dd>${esc(s.works)}<ul class="ci__top" role="list">${c.reels.slice(0, 3).map((r) => `<li><span>${esc(r.title)}</span><i class="x">${r.x}×</i><small>${fmtN(r.views)} views</small></li>`).join('')}</ul></dd></div>
        <div><dt>What is not</dt><dd>${esc(s.notWorking)}</dd></div>
        <div><dt>Formats</dt><dd class="tags">${s.formats.map((f) => `<span class="tag">${esc(f)}</span>`).join('')}</dd></div>
        <div><dt>Last ${Math.min(24, c.sampled)} Reels vs normal</dt><dd><span class="strip strip--big" aria-hidden="true">${c.strip.slice(0, 24).map((x) => `<i style="--h:${Math.min(x, 4) / 4}" class="${x >= 1 ? 'up' : ''}"></i>`).join('')}</span></dd></div>
      </dl>
    </div>`;
  },

  plan: ({ key, watched }) => {
    const k = key === 'all' ? 'ai' : key;
    const days = insights.plans[k];
    const who = creators.filter((c) => watched.has(c.handle) && c.nicheKey === k).slice(0, 4);
    return `
    ${head('Plan your content week', `${nicheName(k)}`)}
    <p class="def">Built from the outliers in your niche and the creators you watch. Each idea keeps the pattern, not the content.</p>
    <div class="plan__who">${who.map((c) => avatar(c, 28)).join('')}<span>${who.length ? `Watching ${who.map((c) => c.name.split(' ')[0]).join(', ')}` : 'Add creators to your watchlist'}</span></div>
    <ol class="week" role="list">${days.map(([d, task, id]) => { const v = id && videos.find((x) => x.id === id); return `
      <li class="${task === 'Film' ? 'day--film' : ''}"><b>${d}</b><span class="week__task">${task}</span>${v ? (task === 'Film' ? `<span class="week__idea"><i>From “${esc(v.title)}” (${fmtX(v)})</i>${esc(v.adapt)}<em>Hook: ${esc(ins(v).hooks[0])}</em></span>` : `<span class="week__idea">${esc(v.title)} · your version</span>`) : '<span class="week__idea">Pick next week’s outliers</span>'}</li>`; }).join('')}</ol>`;
  },
};
