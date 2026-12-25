// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <HowItWorks/> / Framer section.
// #5 Engage / Capture / Convert (PAGE-PLAN §2b #5, New Leaf; 6b fix round 1: M2, M3, L7, L9). Eyebrow "How It Works"
// (brief heading), the brand.json solution line as lead text ("creator conversion platform" gets one fern underline,
// drawn once), and the three brand.json steps as tabs, each with its two brand.json features (grouping = ledger #18).
// The stage is the second signature moment, built from the HERO'S OWN PIECES at hero scale (hero-demo phoneScreen,
// ph3Card, dashCard: one source, no fork), walking one SAMPLE viewer through the FREE keyword (the hero's rule: a lead
// only moves on FREE): 01 the comment posts on the viewer's phone · 02 the phone pushes to the DM (Pique asks for the
// email, the viewer replies, "✓ Lead captured by Pique") · 03 the creator's dashboard: the viewer's row lands, Comments
// Triggered, DMs Sent and Leads Captured tick +1 (312 → 313). Like the hero, the screen not in the step dims to 45 %.
// Phone: the cropped phone; at 03 the hero's dark dashboard card rises over the crop. The stage is illustration only
// (inert); the tabs carry the words. All step changes are CSS transitions on [data-step] (transform / opacity only).
// Motion (phone = desktop, same timing): autoTabs advances ~5 s a step only while >= 50 % in view, ONE cycle, then rests
// on 03; a progress line fills on the active tab; a tab tap or Pause hands control to the visitor (Play resumes; after
// the rest it plays the cycle again). Keyboard: arrow keys / Home / End. Desktop: vertical tabs + Pause left, phone +
// dashboard right. Phone: a 3-segment tab row (48 px) with Pause at its end, the active step's body + features, the
// stage below. Reduced motion: no auto-advance, 01 shown, taps swap at once (03 shows 313).
import { escapeHtml } from '../../lib/data.js';
import { brand, HEADINGS, PAGE, KEYWORDS, STORY } from '../../lib/brand.js';
import { tickSm, arrow } from '../../lib/icons.js';
import { autoTabs, playInView, prefersReduced, gsap } from '../../lib/motion.js';
import { phoneScreen, ph3Card, dashCard, PP_ICONS } from '../hero-demo/section.js';

const H = PAGE.how;
const S = brand.steps;
const F = KEYWORDS.free;
const feats = (i) => H.groups[i].map((f) => brand.features[f]);
const tag = '<span class="tag-sample">Sample</span>';

function lead(text) {
  const i = text.indexOf(H.phrase);
  if (i < 0) return escapeHtml(text);
  return `${escapeHtml(text.slice(0, i))}<span class="hw__ul">${H.phrase}</span>${escapeHtml(text.slice(i + H.phrase.length))}`;
}
const featList = (i) => `<span class="hw__fs">${feats(i).map((f) => `<span class="hw__f"><span class="hw__f-ic" aria-hidden="true">${tickSm}</span>${escapeHtml(f)}</span>`).join('')}</span>`;

export function render() {
  return `
<section class="sec hw" id="how-it-works" data-section="how-it-works" data-step="1" aria-labelledby="hw-title">
  <div class="sec__in">
    <div class="hw__head">
      <h2 class="sec__eyebrow" id="hw-title">${HEADINGS.how}</h2>
      <p class="hw__lead">${lead(brand.solution)}</p>
    </div>
    <div class="hw__stage">
      <div class="hw__nav">
        <div class="hw__tabs" role="tablist" aria-label="${HEADINGS.how}">
          ${S.map((s, i) => `<button class="hw__tab" role="tab" type="button" id="hw-tab-${i}" aria-controls="hw-panel" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-i="${i}" data-track="tab_step" data-track-step="${s.title.toLowerCase()}">
            <span class="hw__n num">0${s.step}</span><span class="hw__t">${escapeHtml(s.title)}</span>
            <span class="hw__b">${escapeHtml(s.body)}</span>${featList(i)}
            <span class="hw__prog" aria-hidden="true"><i></i></span>
          </button>`).join('')}
        </div>
        <button class="pp hw__pause" type="button" aria-label="${H.pause}" data-state="pause" data-track="tab_step_pause" data-track-state="pause">${PP_ICONS}<span class="hw__pl">${H.pause}</span></button>
      </div>
      <div class="hw__panel" id="hw-panel" role="tabpanel" aria-labelledby="hw-tab-0">
        <div class="hw__info">${S.map((s, i) => `<div class="hw__inf${i ? '' : ' is-on'}" data-i="${i}"><p class="hw__ib">${escapeHtml(s.body)}</p>${featList(i)}</div>`).join('')}</div>
        <div class="hw__mockwrap" inert aria-hidden="true">
          <div class="hw__sc hw__sc--ph">
            <p class="hw__lab">${STORY.phoneLabel} ${tag}</p>
            <div class="ph-wrap">${phoneScreen({ kw: 'free', post: H.comment, postCls: 'hw__post is-hit', idp: 'hw', me: H.comment[1].charAt(1).toUpperCase() })}${ph3Card(2)}</div>
            <p class="hw__trig"><span class="hw__kw">${F.word}</span>${arrow.replace('btn__arrow', 'hw__arr')}<span class="hw__to">${H.trigger}</span></p>
          </div>
          <div class="hw__sc hw__sc--db">
            <p class="hw__lab">${STORY.dashLabel} ${tag}</p>
            ${dashCard({ post: H.comment, postCls: 'hw__new is-hit', moves: [0, 1, 2] })}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const q = (s) => el.querySelector(s);
  const qa = (s) => [...el.querySelectorAll(s)];
  const tabs = qa('.hw__tab');
  const bars = tabs.map((t) => t.querySelector('.hw__prog i'));
  const infos = qa('.hw__inf');
  const panel = q('.hw__panel');
  const pause = q('.hw__pause');
  const post = q('.hw__post');
  const rm = prefersReduced();
  let cur = 0;

  function select(i) {
    if (i === cur) return;
    cur = i;
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `hw-tab-${i}`);
    bars.forEach((b, j) => { if (j !== i) b.style.setProperty('--p', '0'); });
    infos.forEach((s, j) => s.classList.toggle('is-on', j === i));
    el.dataset.step = String(i + 1);
    // 01: the comment posts again (its sprout bar regrows).
    if (i === 0 && !rm) { post.classList.remove('is-hit'); requestAnimationFrame(() => requestAnimationFrame(() => post.classList.add('is-hit'))); }
  }

  let label = '';
  const setPause = (running) => {
    const want = running ? 'pause' : 'play';
    if (want === label) return;
    label = want;
    pause.dataset.state = pause.dataset.trackState = want;
    const t = running ? H.pause : H.play;
    pause.setAttribute('aria-label', t);
    pause.querySelector('.hw__pl').textContent = t;
  };

  let lastP = -1;
  const ctl = autoTabs(tabs.length, {
    root: q('.hw__stage'), dwell: 5000,
    onStep: (i) => select(i),
    onProgress: (i, p) => { const r = Math.round(p * 200) / 200; if (r === lastP && i === cur) return; lastP = r; bars[i].style.setProperty('--p', String(r)); },
    onState: ({ running }) => setPause(running),
  });
  setPause(!rm);

  tabs.forEach((t, i) => t.addEventListener('click', () => ctl.go(i, { user: true })));
  q('.hw__tabs').addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d ? (cur + d + tabs.length) % tabs.length : -1;
    if (n < 0) return;
    e.preventDefault();
    ctl.go(n, { user: true });
    tabs[n].focus();
  });
  pause.addEventListener('click', () => ctl.toggle());

  // The fern underline under "creator conversion platform" draws once as the line enters; 01's comment posts on entry.
  const ul = q('.hw__ul');
  if (rm) { ul.classList.add('is-in'); return; }
  el.classList.add('is-armed');
  post.classList.remove('is-hit');
  playInView(q('.hw__lead'), () => gsap.timeline().call(() => ul.classList.add('is-in'), null, 0.05).to({}, { duration: 0.7 }), { threshold: 0.6 });
  playInView(q('.hw__mockwrap'), () => gsap.timeline().call(() => { if (cur === 0) post.classList.add('is-hit'); }, null, 0.15).to({}, { duration: 0.5 }), { threshold: 0.4 });
}
