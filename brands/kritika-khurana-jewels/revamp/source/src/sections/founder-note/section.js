// Founder's Note as constellation. Shopify port: sections/founder-note.liquid (richtext + name + role).
// Quote is verbatim. Words brighten in sequence while faint stars connect behind them.
import { brand, escapeHtml, vid } from '../../lib/data.js';
import { gsap, prefersReduced } from '../../lib/motion.js';

function words(text) {
  return text.split(' ').map((w) => `<span class="fn__w">${escapeHtml(w)}</span>`).join(' ');
}

export function render() {
  const f = brand.founder;
  const last = f.paragraphs.length - 1;
  return `
<section class="fn section" data-sky-follow aria-labelledby="fn-title">
  <svg class="fn__sky" aria-hidden="true" focusable="false"><g class="fn__lines"></g><g class="fn__stars"></g></svg>
  <div class="container fn__inner">
    <h2 class="eyebrow fn__title" id="fn-title">Founder’s Note · Founded by Kritika Khurana</h2>
    <div class="fn__body">
    <figure class="fn__film">
      <div class="fn__frame">
        <video class="fn__video" playsinline preload="none" poster="${vid('founder-clip-poster.jpg')}" data-src="${vid('founder-clip.mp4')}"
          aria-label="The brand’s own film, 10 seconds"></video>
        <button class="fn__play" type="button" aria-label="Play the film with sound, 10 seconds">
          <span class="fn__play-disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>
          <span class="fn__play-txt mono">Play · 0:10</span>
        </button>
      </div>
      <figcaption class="fn__film-cap mono">From the brand’s own film</figcaption>
    </figure>
    <blockquote class="fn__quote">
      ${f.paragraphs.map((p, i) => `<p>${i === 0 ? '“' : ''}${words(p)}${i === last ? '”' : ''}</p>`).join('')}
    </blockquote>
    <p class="fn__sign">
      <span class="fn__name">${f.name}</span>
      <span class="fn__role mono">${escapeHtml(f.role)}</span>
    </p>
    </div>
    <p class="fn__ig">
      <a class="fn__ig-link" href="https://www.instagram.com/${escapeHtml(brand.founderHandle)}/" target="_blank" rel="noopener">
        <span class="fn__ig-num">${escapeHtml(brand.founderFollowers)}</span>
        <span class="fn__ig-txt mono">followers on Instagram<br><span class="fn__ig-handle">@${escapeHtml(brand.founderHandle)} ↗</span></span>
      </a>
    </p>
  </div>
</section>`;
}

/**
 * Star map in real px, generated around the text: no star inside the quote's safe column (max 760 px wide,
 * full text height, + 24 px padding) and no line crossing it. Deterministic, so captures are stable.
 */
function drawSky(el) {
  const svg = el.querySelector('.fn__sky');
  const box = el.getBoundingClientRect();
  const W = Math.round(box.width), H = Math.round(box.height);
  const inner = el.querySelector('.fn__inner').getBoundingClientRect();
  const quote = el.querySelector('.fn__quote').getBoundingClientRect();
  const cw = Math.min(760, inner.width - 0) + 48;
  const cx = quote.left - box.left + quote.width / 2;
  const R = { x0: cx - cw / 2, x1: cx + cw / 2, y0: inner.top - box.top - 24, y1: inner.bottom - box.top + 24 };
  const inside = (x, y, m = 0) => x > R.x0 - m && x < R.x1 + m && y > R.y0 - m && y < R.y1 + m;
  // Segment vs safe rect (Liang-Barsky).
  const crosses = (a, b) => {
    let t0 = 0, t1 = 1; const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - R.x0], [dx, R.x1 - a[0]], [-dy, a[1] - R.y0], [dy, R.y1 - a[1]]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const t = q / p;
      if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
  };
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pts = [];
  const target = W < 600 ? 14 : 24;
  for (let i = 0; i < 600 && pts.length < target; i++) {
    const p = [12 + rnd() * (W - 24), 12 + rnd() * (H - 24)];
    if (inside(p[0], p[1], 8)) continue;
    if (pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.min(W, H) * 0.09)) continue;
    pts.push(p);
  }
  // Each star links to its nearest neighbour whose line stays clear of the text.
  const links = new Set();
  pts.forEach((a, i) => {
    const near = pts.map((b, j) => [j, Math.hypot(b[0] - a[0], b[1] - a[1])]).filter(([j]) => j !== i).sort((x, y) => x[1] - y[1]);
    let n = 0;
    for (const [j, d] of near) {
      if (n >= 2 || d > Math.max(W, H) * 0.28) break;
      if (crosses(a, pts[j])) continue;
      links.add(i < j ? `${i}-${j}` : `${j}-${i}`); n++;
    }
  });
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.querySelector('.fn__lines').innerHTML = [...links].map((k) => { const [a, b] = k.split('-').map(Number);
    return `<line x1="${pts[a][0].toFixed(1)}" y1="${pts[a][1].toFixed(1)}" x2="${pts[b][0].toFixed(1)}" y2="${pts[b][1].toFixed(1)}" pathLength="1"/>`; }).join('');
  svg.querySelector('.fn__stars').innerHTML = pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 4 === 0 ? 2.4 : 1.5}"/>`).join('');
}

/** Explicit play, sound on, native controls: the clip never autoplays and never plays sound on its own. */
function filmPlayer(el) {
  const v = el.querySelector('.fn__video'), b = el.querySelector('.fn__play'), f = el.querySelector('.fn__film');
  if (!v || !b) return;
  b.addEventListener('click', () => {
    if (!v.src) { v.src = v.dataset.src; v.load(); }
    v.controls = true; v.muted = false;
    f.classList.add('is-playing'); dispatchEvent(new Event('scroll')); // the phone sticky bar re-syncs and hides while the clip plays
    v.play().then(() => v.focus()).catch(() => { f.classList.remove('is-playing'); dispatchEvent(new Event('scroll')); });
  });
  v.addEventListener('ended', () => { f.classList.remove('is-playing'); v.controls = false; b.focus(); dispatchEvent(new Event('scroll')); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && !v.paused) v.pause(); });
}

export function mount(el) {
  filmPlayer(el);
  drawSky(el);
  let rt = 0, w = innerWidth;
  // Redraw only on width changes (mobile URL-bar height changes do not reflow the text).
  addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(rt); rt = setTimeout(() => { drawSky(el); if (el.classList.contains('is-armed')) el.classList.add('is-drawn'); }, 200); });
  document.fonts?.ready.then(() => drawSky(el));
  if (prefersReduced()) { el.classList.add('is-static'); return; }
  el.classList.add('is-armed');
  const ws = el.querySelectorAll('.fn__w');
  // Words rise first; the stars and lines only appear once the quote has resolved.
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  tl.fromTo(ws, { opacity: 0.35 }, { opacity: 1, duration: 0.6, ease: 'power1.out', stagger: 0.008 }, 0)
    .from(el.querySelector('.fn__sign'), { y: 20, duration: 1.1 }, 0.3)
    .add(() => el.classList.add('is-drawn'), 1.4);
  gsap.timeline({ scrollTrigger: { trigger: el.querySelector('.fn__quote'), start: 'top 85%', once: true, onEnter: () => tl.play() } });
}
