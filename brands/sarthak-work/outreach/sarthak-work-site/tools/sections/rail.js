// §5.8 row 3. The whole time window on one line: a day ETA is one column wide, a week ETA is a flat band seven columns
// wide, so width shows precision. No viewBox: x is in percent and text stays 12 px at any width.
import { esc } from './shared.js';

const CHAR = 7.3, GAP = 8; // 12 px mono advance, and the least space between two labels
const WIDTH_PHONE = 358, WIDTH_DESKTOP = 418; // narrowest width each label set must hold: 390 px, and 1100 px two-column

// Labels stay on their pin unless the one before needs the room. A label that would sit too far from its pin is dropped
// from the picture; the .sr text and the calendar still carry it.
function fitLabels(marks, cols, width) {
  const colW = width / cols;
  let end = -Infinity;
  return marks.map((m) => {
    const pin = m.column * colW, w = m.label.length * CHAR;
    const at = Math.min(Math.max(pin, end + GAP), width - w);
    if (at < end + GAP || at - pin > colW * 3) return null;
    end = at + w;
    return Math.round(at - pin);
  });
}

export function renderRail(axis) {
  if (!axis.marks.length) return '';
  const { cols, offset } = axis;
  const pct = (n) => +(n / cols * 100).toFixed(3);
  // The weekday is dropped here for room. The .sr text and the calendar keep the full date.
  const marks = axis.marks.map((m) => ({ ...m, full: m.label, label: m.label.replace(/^\w{3} /, ''), column: m.edge === 'before' ? 0 : m.edge === 'after' ? cols - 1 : m.col + offset }));
  const phone = fitLabels(marks, cols, WIDTH_PHONE), desk = fitLabels(marks, cols, WIDTH_DESKTOP);
  const ticks = Array.from({ length: cols + 1 }, (_, i) => `<rect x="${pct(i)}%" y="18" width="1" height="4"/>`).join('');
  // A day fills its column and a week fills seven, so width shows precision. The week is flat haze under a rule: hatch means late, only.
  const pins = marks.map((m) => (m.kind === 'week'
    ? `<rect class="pin band" data-end="${m.end}" x="${pct(m.column)}%" y="8" width="${pct(m.span)}%" height="10"/><rect class="pin edge" data-end="${m.end}" x="${pct(m.column)}%" y="8" width="${pct(m.span)}%" height="1"/>`
    : `<rect class="pin" data-end="${m.end}" x="${pct(m.column)}%" y="6" width="${pct(1)}%" height="12"/>`)).join('');
  const breaks = [axis.edgeBefore && 1, axis.edgeAfter && cols - 1].filter((c) => c !== false).map((c) => `<use href="#sym-break" x="${pct(c)}%" y="4" width="8" height="16" transform="translate(-4 0)"/>`).join('');
  const labels = marks.map((m, i) => {
    const a = phone[i], b = desk[i];
    return `<text class="${a === null ? 'no-a' : ''}${b === null ? ' no-b' : ''}${m.end === axis.today ? ' td' : ''}" data-end="${m.end}" x="${pct(m.column)}%" y="36" style="--a:${a ?? 0}px;--b:${b ?? 0}px">${esc(m.label)}</text>`;
  }).join('');
  const needle = axis.days.findIndex((d) => d.isBuild);
  const at = pct(offset + (needle < 0 ? 0 : needle));
  return `<div class="rail"><svg width="100%" height="40" role="img" aria-labelledby="rail-sr" data-rail data-from="${axis.from}" data-cols="${cols}" data-off="${offset}">
<g class="ticks">${ticks}<rect y="18" width="100%" height="1"/></g>${pins}${breaks}${labels}<rect class="needle" x="${at}%" y="0" width="3" height="24"/></svg>
<p class="sr" id="rail-sr">${marks.map((m) => esc(m.full)).join(', ')}</p></div>`;
}

// Moves only when the reading day differs from the build day. `fly` is the head script's "motion is fine here".
export const RAIL_SCRIPT = `var N=$('.needle');
if(N&&a){var G=N.parentNode,cs=+J(G,'cols'),o=+J(G,'off'),f=iso(J(G,'from')),p=t=>Math.min(M(o+(t-f)/day,0),cs-1)/cs*100,x=p(today),y=p(today-a*day),K=$('.nd');N.setAttribute('x',x+'%');
K&&K.parentNode.style.setProperty('--n',x+'%');
if(!Z&&x!=y)[N,K].forEach(e=>{e&&e.animate({transform:['translateX('+(y-x)/100*e.parentNode.clientWidth+'px)','none']},{duration:420,easing:'ease-out'})})}`;

export const RAIL_CSS = `.rail{margin-top:2px;height:40px}
.rail svg{display:block;overflow:hidden}
.ticks{fill:var(--rule)}
.pin{fill:var(--ink);stroke:var(--bg)}
.band{fill:var(--haze);stroke:none}.edge{fill:var(--rule);stroke:none}
.pin.late{fill:var(--late)}
.band.late{fill:url(#sym-hatch-late)}
.needle{fill:var(--ink);stroke:var(--bg);stroke-width:1;translate:-1.5px 0}
.rail text{font:12px var(--mono);fill:var(--ink-2);transform:translateX(var(--a))}.rail .td{font-weight:700;fill:var(--ink)}
.rail .no-a{display:none}
@media (min-width:1100px){.rail text{transform:translateX(var(--b))}.rail .no-a{display:inline}.rail .no-b{display:none}}`;
