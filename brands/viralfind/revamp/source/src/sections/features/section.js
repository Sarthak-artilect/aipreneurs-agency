// Everything you need to create winning short-form videos: eight features, each with a small real visual built from
// the same data (the owner's list of 2026-11-30, in the shape of the competitor's grid). A grid on every size: four cards on
// phones, then one tap shows all eight. Nothing scrolls sideways.
import './section.css';
import { videos, times, fmtX, fmtK, coverImg, esc, creators, insights, avatar } from '../../lib/samples.js';
import { onceInView } from '../../lib/motion.js';

export const name = 'features';
const byX = (l) => [...l].sort((a, b) => times(b) - times(a));
const ai = byX(videos.filter((v) => v.niche === 'AI & Tech'));
const v0 = ai[0], s0 = insights.videos[v0.id];
const famous = ['hormozi', 'thevarunmayya', 'hudabeauty', 'rajshamani', 'ankurwarikoo', 'chrisheria'].map((h) => creators.find((c) => c.handle === h));
const beats = v0.structure.replace(/\.$/, '').split('→').map((s) => s.trim());
const v1 = ai[1], s1 = insights.videos[v1.id];
// The example read: the AI Reel whose middle or ending scored lowest, so every note is the score it carries (insights.json)
const v2 = [...ai].sort((a, b) => { const x = insights.videos[a.id].scores, y = insights.videos[b.id].scores; return (x.story + x.cta) - (y.story + y.cta); })[0], s2 = insights.videos[v2.id];
const read = [['Hook', s2.scores.hook, (n) => (n >= 4 ? 'strong' : n === 3 ? 'fair' : 'weak')], ['Middle', s2.scores.story, (n) => (n >= 4 ? 'holds' : 'no reason to stay')], ['End', s2.scores.cta, (n) => (n >= 4 ? 'asks' : 'no ask')]];
const mark = (t, k) => `<mark class="hl hl--${k}">${esc(t)}</mark>`;
// The marks are cut from the Reel's own transcript (samples.json): the first sentence is the hook, the last clause the call to action
const tx = v1.transcript || '', cut = Math.max(tx.lastIndexOf('Comment'), 0), hookEnd = tx.indexOf('. ') + 1, storyEnd = tx.indexOf('. ', hookEnd + 1) + 1;
const story = tx.slice(hookEnd, storyEnd > hookEnd ? storyEnd : cut).trim();
const annotated = `${mark(tx.slice(0, hookEnd), 'hook')} ${mark(story, 'story')}${storyEnd < cut ? ' …' : ''} ${mark(`${tx.slice(cut).trim()}…`, 'cta')}`;
// No status chips on the features: the owner's call (2026-11-30, 'A'); this is a private review version of the product.
const DEMO = '', PLAN = '';
const items = [
  ['Discover successful creators in your niche', 'See who is winning, what they post and what they normally get, so you learn from the right people.', DEMO,
    `<div class="fv fv--faces">${famous.map((c) => `<span>${avatar(c, 40)}<b>${esc(c.name.split(' ')[0])}</b><small>${esc(c.followers)}</small></span>`).join('')}</div>`],
  ['Find winning videos from your top creators', 'Every Reel measured against the creator’s normal. The outliers rise to the top of your feed.', DEMO,
    `<div class="fv fv--feed">${ai.map((v) => `<span class="fv__t"><span class="fv__tile">${coverImg(v, { sizes: '72px' })}<i class="x">${fmtX(v)}</i></span><small>${esc(v.title)}</small></span>`).join('')}</div>`],
  ['Get dozens of options to recreate a Reel', 'A Reel becomes a timeline, a take or a demo in your voice, plus hook options to open it.', DEMO,
    `<div class="fv fv--dark fv--remix"><span class="fv__phone">${coverImg(v0, { sizes: '64px' })}<i>Original</i></span><span class="fv__bar">Recreate as</span><div class="fv__stack"><span><i>⏱</i><b>Timeline · 60 s</b></span><span><i>💬</i><b>A take</b></span><span><i>▶</i><b>Voice demo</b></span><em>+ ${s0.hooks.length} hook options</em></div></div>`],
  ['Keep an eye on your competitors', 'Their top performers, why each one went viral and the strategy behind the account, in one place.', PLAN,
    `<div class="fv fv--wl">${famous.slice(0, 4).map((c) => `<div>${avatar(c, 28)}<b>${esc(c.name.split(' ')[0])}</b><span class="strip" aria-hidden="true">${c.strip.slice(0, 16).map((x) => `<i style="--h:${Math.min(x, 4) / 4}" class="${x >= 1 ? 'up' : ''}"></i>`).join('')}</span><i class="x">${c.above2x} outliers</i></div>`).join('')}</div>`],
  ['Instantly create scripts', 'Recreate a Reel with script options in your own angle, and download its transcript.', DEMO,
    `<div class="fv fv--dark fv--doc"><span class="fv__ghostcard"></span><div class="fv__card"><b>✎ Script · your version</b><p class="fv__hook">${esc(s0.hooks[0])}</p><ol role="list">${beats.map((b, i) => `<li><i>${i + 1}</i>${esc(b)}</li>`).join('')}</ol><span class="fv__acts"><i>Copy</i><i>Download</i></span></div><span class="fv__pin">${coverImg(v0, { sizes: '44px' })}</span></div>`],
  ['Watch viral video scripts', 'Read the script and see what carried it: the hook, the story or the call to action.', DEMO,
    `<div class="fv fv--dark fv--tx"><div class="fv__card fv__card--dark"><b>🎙 Transcript · @${esc(v1.handle)}</b><p class="fv__lines">${annotated}</p><span class="fv__legend"><i class="hl--hook">Hook ${s1.scores.hook}/5</i><i class="hl--story">Story ${s1.scores.story}/5</i><i class="hl--cta">CTA ${s1.scores.cta}/5</i></span></div></div>`],
  ['Understand how to get your video viral', 'A read of your own Reel and page: what is not working and what to change first.', PLAN,
    `<div class="fv fv--dark fv--scan"><span class="fv__phone fv__phone--big">${coverImg(v2, { sizes: '80px' })}</span><div class="fv__notes">${read.map(([k, n, word], i) => `<span style="--y:${6 + i * 32}%"><i class="${n >= 4 ? 'ok' : 'no'}"></i>${k}: ${word(n)} · ${n}/5</span>`).join('')}</div><em class="fv__tag">Example read</em></div>`],
  ['Plan your content week', 'Ideas and a calendar for the week, built from the outliers you picked.', DEMO,
    `<div class="fv fv--dark fv--cal"><div class="fv__days">${insights.plans.ai.map(([d, t, id]) => { const v = id && videos.find((x) => x.id === id); return `<span class="${t === 'Film' ? 'film' : ''}"><b>${d}</b>${t === 'Film' && v ? coverImg(v, { sizes: '36px' }) : `<small>${t === 'Edit + post' ? 'Edit' : 'Plan'}</small>`}</span>`; }).join('')}</div><div class="fv__proj"><span>Save to</span><b>AI & Tech · week 49 ▾</b></div></div>`],
];
export const render = () => `
<section class="fe" id="features" aria-labelledby="fe-title">
  <div class="container">
    <div class="fe__head"><p class="eyebrow">Features</p><h2 class="h2" id="fe-title">Everything you need to create <b>winning short-form videos.</b></h2></div>
    <ol class="fe__grid" role="list" data-grid>${items.map(([t, p, chip, vis]) => `<li class="card fe__item"><div class="fe__vis">${vis}${chip}</div><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
    <button class="btn btn--ghost fe__more" type="button" data-more data-track="features_more">Show all ${items.length} features</button>
  </div>
</section>`;

export function mount(el) {
  el.querySelectorAll('.fe__item').forEach((s, i) => onceInView(s, () => { s.style.setProperty('--i', i % 4); s.classList.add('is-on'); }, 0.3));
  const more = el.querySelector('[data-more]');
  more.addEventListener('click', () => { el.querySelector('[data-grid]').classList.add('is-all'); more.hidden = true; });
}
