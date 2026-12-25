// §5.8 renderRecord and its parts: the row drawer. Diagrams first, then every per-project string, verbatim (§5.6).
// The native <details> opens instantly; only the ladder markers move (Stand-up, §4.4), and labels show from frame 0.
import { esc, STATE_NAME, shortDate, istDay } from './shared.js';

// The row's second line. The drawer keeps whichever form the row does not show, so no state word is lost.
export function planLine(r) {
  const s = r.subline;
  if (!s) return '';
  const names = s.labels.map(esc).join(' · ') + (s.more ? ` +${s.more}` : '');
  return s.kind === 'now' ? names : s.kind === 'next' ? `Next: ${names}` : `Queued${names ? ` · Next: ${names}` : ''}`;
}
export const waitLine = (r) => (r.waitingOn ? `Waiting on ${esc(r.waitingOn)}` : '');

const mark = (state) => `<svg class="lm" aria-hidden="true"><use href="#sym-${state}"/></svg>`;

export const renderLadder = (steps) => `<ol class="lad">${steps.map((s) => `<li class="${s.state}">${mark(s.state)}<span>${esc(s.label)}</span><span class="sr">(${STATE_NAME[s.state]})</span></li>`).join('')}</ol>`;

const list = (head, items) => (items?.length ? `<div><h3>${head}</h3><ul class="bul">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '');
export const renderLists = (p) => `<div class="lists">${list('Last done', p.lastDone)}${list('Pending', p.pending)}</div>`;

// Every input joins one spine into the title. No arrowheads and no numbers: the data gives these items no order.
export function renderGate(after) {
  const n = after.items.length, ys = after.items.map((_, i) => i + 0.5);
  const d = `${ys.map((y) => `M0 ${y}H16`).join('')}M16 ${ys[0]}V${ys.at(-1)}M16 ${n / 2}H32`;
  return `<div class="gate"><h3>${esc(after.title)}</h3><svg class="gt-l" viewBox="0 0 32 ${n}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg><ul>${after.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
}

const pad = (i) => String(i + 1).padStart(2, '0');
export const renderIndex = (block) => `<div class="ix"><h3>${esc(block.title)}</h3><ol>${block.items.map((it, i) => `<li><span class="ix-n" aria-hidden="true">${pad(i)}</span><b>${esc(it.head)}</b><span class="ix-t">${esc(it.text)}</span></li>`).join('')}</ol></div>`;

// Absolute with no JS. The script makes it relative under 7 days on the day it is read. null is a bare mark, no phrase (§5.7).
const activityMark = (r) => (r.lastActivity ? `<span data-ago="${istDay(r.lastActivity)}">last activity ${esc(shortDate(r.lastActivity))}</span>` : '—');

export function renderRecord(r, { compact } = {}) {
  const p = r.project;
  const moved = [compact && waitLine(r), (compact || r.waitingOn) && planLine(r)].filter(Boolean);
  return `<div class="rec">
<p class="rc-meta">${esc(p.kind)} · ${activityMark(r)}</p>
<p class="rc-eta"><b>${esc(r.dateLabel)}</b> <span>${esc(p.etaNote)}</span></p>
${r.etaReason ? `<p class="rc-why">${esc(r.etaReason)}</p>` : ''}
<p class="rc-sum">${esc(p.summary)}</p>
${p.tags?.length ? `<p class="rc-tags">${p.tags.map(esc).join(' · ')}</p>` : ''}
${moved.map((t) => `<p class="rc-sub">${t}</p>`).join('')}
<div class="rc-body">${renderLadder(r.steps)}<div class="rc-text">${renderLists(p)}${p.after ? renderGate(p.after) : ''}</div></div>
${p.plan ? renderIndex(p.plan) : ''}${p.pillars ? renderIndex(p.pillars) : ''}
</div>`;
}

// Stand-up: a marker starts on its row tile and runs to its rung. Print opens every drawer: `beforeprint` is for browsers
// without ::details-content, which the CSS print rule below uses, and that rule also covers no JS.
export const RECORD_SCRIPT = `E('toggle',e=>{var r=e.target,a;if(Z||!r.open||!r.matches('.r')||r.closest('.single'))return;a=q('[data-tile]',r);
q('.lm',r).forEach((m,i)=>{var b=bx(m),c=bx(a[i]);
m.animate([{transform:'translate('+(c.x-b.x)+'px,'+(c.y-b.y)+'px) rotate(-90deg)'},{transform:'none'}],{duration:200,delay:Math.min(i*20,140),easing:'ease-out',fill:'backwards'})})},!0);
E('beforeprint',()=>q('details').forEach(e=>e.open=!0));`;

export const RECORD_CSS = `.rec{container-type:inline-size;background:var(--haze);padding:12px;margin-bottom:8px}
.rec>*+*{margin-top:8px}
.rec h3{font:700 13px/18px var(--display);letter-spacing:-.02em;margin-bottom:6px}
.rc-meta{font:12px/16px var(--mono);color:var(--ink-2)}
.rc-eta{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 8px;font-size:14px;line-height:20px;color:var(--ink-2)}
.rc-eta b{font:700 13px/20px var(--display);color:var(--ink)}.late .rc-eta b{color:var(--late)}
.rc-why{border-left:2px solid var(--rule);padding-left:8px}.late .rc-why{border-color:var(--late)}
.rec>.rc-sum{font-size:17px;line-height:1.35;max-width:36em;margin-top:12px}
.rc-tags,.rc-sub{font-size:14px;line-height:18px;color:var(--ink-2)}
.rc-body{display:grid;gap:16px}.rec>.rc-body{margin-top:16px}
.lad{display:grid;gap:3px;align-content:start}
.lad li{display:grid;grid-template-columns:22px minmax(0,1fr);column-gap:8px;font-size:14px;line-height:22px;color:var(--ink-2)}
.lad li.done{color:var(--ink)}.lad li.now{color:var(--ink);font-weight:600}
.lm{display:block;width:22px;height:22px}
.lists,.rc-text{display:grid;gap:16px;align-content:start;min-width:0}
.bul{display:grid;gap:4px}
.bul li{position:relative;padding-left:14px;font-size:14px;line-height:20px}
.bul li::before{content:"";position:absolute;left:0;top:8px;width:4px;height:4px;background:var(--rule)}
.gate{display:grid;grid-template-columns:minmax(0,1fr) 28px minmax(0,8.5em);align-items:stretch;margin-top:0}
.gate h3{grid-area:1/3;align-self:center;margin:0;padding:8px;border:1.5px solid var(--ink)}
.gt-l{grid-area:1/2;display:block;width:100%;height:100%}
.gt-l path{fill:none;stroke:var(--rule);stroke-width:1.5;vector-effect:non-scaling-stroke}
.gate ul{grid-area:1/1;display:grid;grid-auto-rows:1fr}
.gate li{display:flex;align-items:center;min-height:36px;font-size:14px;line-height:18px}
.ix{padding-top:12px;border-top:1px solid var(--line)}
.ix li{display:grid;grid-template-columns:22px minmax(0,1fr);column-gap:8px;padding:4px 0;font-size:14px;line-height:20px}
.ix-n{font:12px/20px var(--mono);color:var(--ink-2)}
.ix b{font-weight:600}.ix-t{grid-column:2;color:var(--ink-2)}
@container (min-width:560px){
 .rc-body{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px}
 .lists{grid-template-columns:repeat(2,minmax(0,1fr))}
 .ix li{grid-template-columns:22px minmax(0,2fr) minmax(0,5fr)}.ix-t{grid-column:3}
}
@media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact}details::details-content{display:block;content-visibility:visible}.r-tog,}`;
