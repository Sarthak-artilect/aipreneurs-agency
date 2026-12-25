// The six app screens behind Explore (Inspiration, Watchlist, Swipe Files, Reel Intelligence, Creator Intelligence, Plan your week),
// loaded on first use so the first screen's JavaScript stays small. Shopify port: part of sections/demo.liquid (static markup).
import { videos, times, fmtX, fmtK, esc, creators, creatorOf, creatorsIn, insights, engagement, fmtPct, fmtN, avatar, bestX, coverImg, playTag } from '../../lib/samples.js';
import { btn } from '../../lib/btn.js';
import { nicheName, beats, head, chips, strip } from './screens.js';
const ins = (v) => insights.videos[v.id];
export const more = {
  inspiration: ({ key = 'all', watched }) => `
    ${head(`Top picks in ${nicheName(key)}`, 'Creators worth studying')}
    <div class="picks">${creatorsIn(key).slice(0, 5).map((c) => `
      <div class="pick">${avatar(c, 40)}
        <div class="pick__t"><b>${esc(c.name)}</b><span>@${esc(c.handle)} · ${esc(c.followers)} followers</span><span>Normally ${fmtK(c.usual)} · best ${bestX(c).toFixed(1)}× in the last ${c.sampled}</span></div>
        <button class="chip chip--act" type="button" data-watch="${esc(c.handle)}" data-track="home_demo_watch" aria-pressed="${watched.has(c.handle)}">${watched.has(c.handle) ? 'Watching' : 'Watch'}</button>
      </div>`).join('')}</div>
    ${chips(key)}`,

  watchlist: ({ watched }) => {
    const all = creators.filter((c) => watched.has(c.handle)), list = all.slice(0, 4);
    return `
    ${head('Your watchlist', all.length > list.length ? `Showing ${list.length} of ${all.length} you watch` : `${list.length} creators`)}
    <p class="def">Their latest Reels. A blue bar is a Reel that beat the creator’s usual views.</p>
    <div class="wl">${list.map((c) => `
      <div class="wl__row">${avatar(c, 36)}
        <div class="wl__t"><b>${esc(c.name)}</b><span>@${esc(c.handle)} · usually ${fmtK(c.usual)}</span></div>
        <span class="wl__n"><b>${c.above2x}</b> outliers<small>in ${c.sampled} Reels</small></span>${strip(c)}
      </div>`).join('')}</div>`;
  },

  swipe: () => {
    const hooks = videos.filter((v) => ins(v).scores.hook >= 5).slice(0, 2);
    const formats = ['Tool comparison', 'Story'].map((f) => videos.find((v) => v.format === f || v.hook === f)).filter(Boolean);
    const ideas = [...videos].sort((a, b) => times(b) - times(a)).slice(0, 2);
    const item = (v, line) => `<li>${coverImg(v, { sizes: '30px' })}<span><b>${esc(v.title)}</b><span>${esc(line)}</span></span></li>`;
    return `
    ${head('Swipe Files', 'Your saved references')}
    <p class="def">Save what you want to study. Folders keep hooks, formats and ideas apart.</p>
    <div class="folders">
      <div class="folder"><h3>Hooks worth studying <span>${hooks.length}</span></h3><ul role="list">${hooks.map((v) => item(v, `${v.hook} · @${v.handle}`)).join('')}</ul></div>
      <div class="folder"><h3>Formats to try <span>${formats.length}</span></h3><ul role="list">${formats.map((v) => item(v, `${v.format} · ${fmtX(v)}`)).join('')}</ul></div>
      <div class="folder"><h3>Next content ideas <span>${ideas.length}</span></h3><ul role="list">${ideas.map((v) => item(v, v.adapt)).join('')}</ul></div>
    </div>`;
  },

  reel: ({ current: v, tab = 0, cta = true }) => {
    const c = creatorOf(v), s = ins(v);
    const bar = (label, n) => `<div><span>${label}</span><i><b style="--w:${n / 5}"></b></i><span>${n}/5</span></div>`;
    const panes = [
      `<b>${esc(v.hook)}.</b> ${esc(v.why)}`,
      `<ol class="beats" role="list">${beats(v).map((b, i) => `<li><i>${i + 1}</i>${esc(b)}</li>`).join('')}</ol>`,
      `<ol class="opts" role="list">${s.hooks.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>`,
    ];
    return `
    ${head('Reel Intelligence', `@${esc(c.handle)} · ${esc(c.followers)} followers · our read of the Reel`)}
    <div class="ri" data-ri>
      <div class="ri__top"><span class="ri__cv">${coverImg(v, { sizes: '72px' })}${playTag(v, false)}</span>
        <div class="ri__sum"><b>${esc(v.title)}</b>
          <b class="ri__x">${fmtX(v)} their usual views</b>
          <span>${fmtK(v.views)} views. ${esc(c.name.split(' ')[0])} usually gets ${fmtK(v.usual)}, so this Reel did ${fmtX(v)} the normal. Likes and comments add up to ${fmtPct(engagement(v))} of its views (${fmtN(v.likes)} likes, ${fmtN(v.comments)} comments).</span></div></div>
      <div class="ri__scores" aria-label="What carried it">${bar('Hook', s.scores.hook)}${bar('Story', s.scores.story)}${bar('CTA', s.scores.cta)}</div>
      <div class="seg ri__tabs" role="group" aria-label="Read the Reel">${['Why it works', 'Structure', 'Hook options'].map((t, i) => `<button type="button" data-ri-tab="${i}" data-track="home_demo_ri_tab" data-track-value="${i + 1}" aria-pressed="${i === tab}">${t}</button>`).join('')}</div>
      <div class="ri__panel" data-ri-panel>${panes[tab]}</div>
      ${cta ? btn('Make your version', { track: 'home_demo_make', ask: `Make your version · ${v.title}`, cover: v.id, block: true }) : ''}
    </div>`;
  },

  creator: ({ current: v }) => {
    const c = creatorOf(v), s = insights.creators[c.handle];
    return `
    ${head('Creator Intelligence', 'Our read of the account')}
    <div class="ci">
      <div class="ci__who">${avatar(c, 44)}<div><b>${esc(c.name)}</b><span>@${esc(c.handle)} · ${esc(c.followers)} followers · usually ${fmtK(c.usual)} views</span></div></div>
      <div class="ci__stats"><div><b>${c.above2x}</b><span>outliers (2× or more) in ${c.sampled} Reels</span></div><div><b>${c.belowHalf}</b><span>Reels below half the normal</span></div><div><b>${bestX(c).toFixed(1)}×</b><span>best Reel in the sample</span></div></div>
      <dl class="ri__rows"><div><dt>Strategy</dt><dd>${esc(s.strategy)}</dd></div><div><dt>What is working</dt><dd>${esc(s.works)}</dd></div></dl>
      <div class="ci__top">${c.reels.slice(0, 3).map((r) => `<span><i class="x">${r.x}×</i>${fmtN(r.views)} views</span>`).join('')}</div>
      ${strip(c)}
    </div>`;
  },

  plan: ({ key = 'all', watched }) => {
    const k = key === 'all' ? 'ai' : key;
    const days = insights.plans[k];
    const who = creators.filter((c) => watched.has(c.handle) && c.nicheKey === k).slice(0, 4);
    return `
    ${head('Plan your content week', nicheName(k))}
    <div class="plan__who">${who.map((c) => avatar(c, 28)).join('')}<span>${who.length ? `Watching ${who.map((c) => c.name.split(' ')[0]).join(', ')}` : 'Add creators to your watchlist'}</span></div>
    <ol class="week" role="list">${days.map(([d, task, id]) => { const v = id && videos.find((x) => x.id === id); return `
      <li class="${task === 'Film' ? 'day--film' : ''}"><b>${d}</b><span class="week__task">${task}</span>${v ? `<span class="week__idea">${task === 'Film' ? `${esc(v.title)} (${fmtX(v)}) · ${esc(ins(v).hooks[0])}` : `${esc(v.title)} · your version`}</span>` : '<span class="week__idea">Pick next week’s outliers</span>'}</li>`; }).join('')}</ol>
    ${chips(key)}`;
  },
};
