// The creator workflow in four steps (the owner's V13.5.1 headline and lead), the competitor's shape with our own data:
// customize your feed, find the outliers, understand why they went viral, write the script. Four numbered tabs and one
// changing screen on every size (auto-advances until a tab is tapped or a mouse arrives; phones show the step's title under
// the numbers; panes and captions each share one grid cell, so nothing jumps).
// The old way and the new way sit side by side above, no strike-throughs. A call-to-action band closes the section.
import './section.css';
import { videos, times, fmtX, fmtK, coverImg, playTag, esc, creators, insights, avatar, CTA } from '../../lib/samples.js';
import { onceInView, prefersReduced } from '../../lib/motion.js';
import { spark } from '../header/section.js';

export const name = 'how';
const byX = (l) => [...l].sort((a, b) => times(b) - times(a));
const ai = byX(videos.filter((v) => v.niche === 'AI & Tech'));
const v = ai[0], s = insights.videos[v.id];
const beats = v.structure.replace(/\.$/, '').split('→').map((x) => x.trim()).map((x) => x[0].toUpperCase() + x.slice(1));
const picks = creators.filter((c) => c.nicheKey === 'ai').concat(creators.filter((c) => ['hormozi', 'rajshamani', 'ankurwarikoo'].includes(c.handle)));
const win = (title, body, aside = '') => `<div class="card st__win"><div class="chrome">${spark()}<span class="st__crumb">${title}</span>${aside}</div>${body}</div>`;
const steps = [
  ['Customize your feed', 'Pick your niche and the creators you want to learn from. Your feed is built from them, not from the algorithm.',
    win('Your feed · AI & Tech', `<div class="st__pick"><div class="filters"><span class="chip" data-on="true">AI & Tech</span><span class="chip">Business</span><span class="chip">Finance</span></div><ul class="st__cre" role="list">${picks.map((c, i) => `<li data-on="${i < 3}">${avatar(c, 32)}<b>${esc(c.name)}</b><span>@${esc(c.handle)} · ${esc(c.followers)}</span><i></i></li>`).join('')}</ul></div>`, `<span class="tag">${picks.length} creators</span>`)],
  ['Find outlier videos', 'See which of their Reels beat what they normally get. The outliers come first, with the multiple on each.',
    win('Outliers in your feed', `<div class="st__feed">${ai.map((x) => `<span class="reel" aria-hidden="true"><span class="reel__cv">${coverImg(x, { sizes: '(min-width: 900px) 150px, 100px' })}<span class="x reel__xo">${fmtX(x)}</span>${playTag(x)}</span><span class="reel__meta"><span class="reel__t">${esc(x.title)}</span><span class="reel__h">@${esc(x.handle)}</span><span class="reel__row"><i>${fmtK(x.views)} views</i><i>normally ${fmtK(x.usual)}</i></span></span></span>`).join('')}</div>`, `<span class="tag">${ai.length} Reels</span>`)],
  ['Understand why they went viral', 'Each outlier is read for you: what carried it, the hook, the script structure, the transcript.',
    win('Reel Intelligence', `<div class="st__read-in"><span class="st__cv">${coverImg(v, { sizes: '96px' })}${playTag(v, false)}</span><div><p class="st__name"><b>${esc(v.title)}</b> @${esc(v.handle)}</p><p class="st__num"><b class="ri__x">${fmtX(v)} outlier</b> · ${fmtK(v.views)} views, normally ${fmtK(v.usual)}</p></div></div><div class="ri__scores">${[['Hook', s.scores.hook], ['Story', s.scores.story], ['CTA', s.scores.cta]].map(([k, n]) => `<div><span>${k}</span><i><b style="--w:${n / 5}"></b></i><span>${n}/5</span></div>`).join('')}</div><dl class="st__rows"><div><dt>Why it works</dt><dd><b>${esc(v.hook)}.</b> ${esc(v.why)}</dd></div><div><dt>Structure</dt><dd><ol class="st__beats" role="list">${beats.map((b) => `<li>${esc(b)}</li>`).join('')}</ol></dd></div></dl>`, `<span class="x">${fmtX(v)}</span>`)],
  ['Write winning scripts', 'Turn the pattern into your own script: a hook option, the beats to hit, your angle. Download it, film it.',
    win('Script · your version', `<div class="st__script"><p class="st__brief-k">Hook</p><p class="st__line">${esc(s.hooks[0])}</p><p class="st__brief-k">Beats</p><ol class="st__lines" role="list">${beats.map((b, i) => `<li><i>${i + 1}</i>${esc(b)}</li>`).join('')}</ol><p class="st__brief-k">Your angle</p><p class="st__line">${esc(v.adapt)}</p><div class="st__act"><span class="chip chip--act" data-on="true">Copy script</span><span class="chip">Download transcript</span><span class="chip">More hooks</span></div></div>`, '<span class="chip chip--dashed">Draft</span>')],
];
export const render = () => `
<section class="how" id="how" aria-labelledby="how-title">
  <div class="container">
    <div class="how__head">
      <p class="eyebrow">The creator workflow</p>
      <h2 class="h2" id="how-title">Better ideas. <b>Stronger videos.</b></h2>
      <p class="lead how__lead">From “What should I post?” to a creative direction you can actually use. Discover, decode and build on what you learn.</p>
    </div>
    <div class="ways pane" aria-label="The old way and the new way">
      <div class="ways__col ways__col--old"><span class="ways__k">The old way</span><ul role="list"><li>Endless scrolling</li><li>Scattered bookmarks</li><li>Guessing what works</li></ul></div>
      <span class="ways__arrow" aria-hidden="true">→</span>
      <div class="ways__col ways__col--new"><span class="ways__k">With Viralfind</span><ul role="list"><li>A feed of outliers from your creators</li><li>One place for every reference</li><li>Scripts from patterns that worked</li></ul></div>
    </div>
    <div class="wf">
      <ol class="wf__tabs" role="list">${steps.map(([t, p], i) => `<li><button type="button" data-step="${i}" aria-pressed="${i === 0}"><span class="num">${i + 1}</span><span class="wf__txt"><b>${t}</b><p>${p}</p></span><i class="wf__bar"></i></button></li>`).join('')}</ol>
      <div class="wf__cap" aria-live="polite">${steps.map(([t, p], i) => `<div class="wf__capi${i ? '' : ' is-on'}" data-cap="${i}"><b>${t}</b><p>${p}</p></div>`).join('')}</div>
      <div class="wf__screen" data-screen>${steps.map(([t, p, body], i) => `<div class="wf__pane${i ? '' : ' is-on'}" data-pane="${i}" aria-hidden="${i !== 0}">${body}</div>`).join('')}</div>
    </div>
    <div class="band card how__band">
      <div class="band__t"><b>Try the product before you subscribe.</b><p>Explore the demo above, or register your interest in a plan.</p></div>
      <div class="band__act"><a class="btn btn--ghost" href="#demo" data-track="cta_demo">See the demo</a><button class="btn btn--solid" type="button" data-signup data-solid data-track="cta_how">${CTA}</button></div>
    </div>
  </div>
</section>`;

export function mount(el) {
  // Tabs: click to switch; desktop auto-advances every 4.5 s once in view, until the visitor touches it.
  const tabs = [...el.querySelectorAll('[data-step]')], panes = [...el.querySelectorAll('[data-pane]')], caps = [...el.querySelectorAll('[data-cap]')];
  let k = 0, timer, touched = false;
  const show = (i, tween = true) => {
    k = i; tabs.forEach((t, j) => t.setAttribute('aria-pressed', j === i)); caps.forEach((c, j) => c.classList.toggle('is-on', j === i));
    panes.forEach((p, j) => { const on = j === i; if (on && !p.classList.contains('is-on') && tween && !prefersReduced()) p.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' }); p.classList.toggle('is-on', on); p.setAttribute('aria-hidden', String(!on)); });
    el.querySelector('.wf').classList.toggle('is-auto', !touched);
  };
  tabs.forEach((t) => t.addEventListener('click', () => { touched = true; clearInterval(timer); show(+t.dataset.step); }));
  onceInView(el.querySelector('.wf'), () => { if (prefersReduced()) return; timer = setInterval(() => { if (touched) return clearInterval(timer); show((k + 1) % tabs.length); }, 4500); }, 0.5);
  const stop = () => { touched = true; clearInterval(timer); el.querySelector('.wf').classList.remove('is-auto'); };
  el.querySelector('.wf').addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') stop(); }, { once: true });
}
