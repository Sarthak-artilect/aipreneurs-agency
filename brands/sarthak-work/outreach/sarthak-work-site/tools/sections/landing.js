// §5.8 row 6, "02 What lands when", and The Landing (§4.2). A stack counts the steps left against one ETA, nothing more:
// steps have no dates of their own, so it never says when a step will finish. The server page is the finished chart.
// Slots are HTML, not <use>: seating only changes opacity, so it never repaints an SVG (§4.8), and CSS sets their size
// per width, which a viewBox could not do with a 12 px label floor and a fixed gap.
import { esc } from './shared.js';

const pct = (n, cols) => +(n / cols * 100).toFixed(3);
const slot = (t) => `<i class="s ${t.state}" data-t="${esc(t.key)}"></i>`;
// The axis is short on purpose: the key directly below carries the full date, so the weekday and "Week of" live there.
const tickText = (label) => esc(label).replace(/^(\w{3}|Week of) /, '');
const up = '<svg class="r-up" aria-hidden="true"><use href="#sym-up"/></svg>';
const columnOf = (d, axis) => (d.edge === 'before' ? 0 : d.edge === 'after' ? axis.cols - 1 : d.col + axis.offset);
const lateClass = (on) => (on ? ' late' : '');
const todayClass = (d, axis) => (d.end === axis.today ? ' td' : '');

function renderStack(d, axis) {
  const at = columnOf(d, axis) + 2, area = `--c:${at};--sp:${d.span}`;
  const blocks = d.blocks.map((b) => `<div class="bl">${b.tiles.map(slot).join('')}</div>`).join('');
  const cls = `c${d.kind === 'week' ? ' week' : ''}${lateClass(d.late)}`;
  return `<div class="${cls}" data-end="${d.end}" style="${area};--b:${d.base};--g:${d.gaps}"><b class="tot">${d.total}</b><div class="st">${blocks}</div></div>`;
}

const renderTick = (d, axis) => `<span class="ax${d.edge === 'after' ? ' ax-end' : ''}${lateClass(d.late)}${todayClass(d, axis)}" data-end="${d.end}" style="--c:${columnOf(d, axis) + 2};--sp:${d.span};--r:${d.base ? 3 : 2}">${up}<span>${tickText(d.label)}</span></span>`;

function renderTable(f) {
  const row = (head, n, names) => `<tr><th scope="row">${head}</th><td>${n}</td><td>${names}</td></tr>`;
  const dates = f.stacks.dates.map((d) => row(esc(d.label), d.total, d.blocks.map((b) => `${esc(b.name)}: ${b.count}`).join(', ')));
  return `<div class="sr"><table><thead><tr><th scope="col">Date</th><th scope="col">Steps</th><th scope="col">Projects</th></tr></thead><tbody>${row('Done', f.stacks.done.count, '')}${dates.join('')}</tbody></table></div>`;
}

// Under its date, in stack order, so the key reads as the stacks do. The ETA stays on the Board row and in the group label.
export function renderKey(f) {
  const groups = new Map();
  for (const r of f.open) groups.set(r.dateLabel, [...(groups.get(r.dateLabel) ?? []), r]);
  const row = (r) => `<li><a href="#${esc(r.id)}"><span class="key-n">${esc(r.name)}</span><span class="key-t">${esc(r.project.etaNote)}</span></a></li>`;
  return `<ul class="key">${[...groups].map(([label, rows]) => `<li class="key-g${lateClass(rows[0].late)}" data-end="${rows[0].eta.end}"><p class="key-d">${esc(label)}</p><ul>${rows.map(row).join('')}</ul></li>`).join('')}</ul>`;
}

// The start of the Landing reads the small viewport, so a collapsing toolbar never changes where it begins.
const probe = '<i id="p-s"></i>';

function renderWall(f) {
  const { done, total } = f.totals;
  return `<section class="when" id="t-when" aria-label="Done">${probe}
<p class="w-done"><b data-metric="done">${done}</b> of <b data-metric="total">${total}</b> done</p>
<div class="bus" id="bus"></div><div class="cal-w"><div class="wall" data-chart aria-hidden="true">${f.stacks.done.tiles.map(slot).join('')}</div></div></section>`;
}

export function renderLanding(f) {
  if (!f.rows.length) return '';
  if (f.allDone) return renderWall(f);
  const { axis, stacks, totals } = f, single = f.density === 'single', { cols, offset } = axis;
  const needle = pct(offset + Math.max(0, axis.days.findIndex((d) => d.isBuild)), cols);
  // §5.7: pre-rendered hatch from the earliest open stack to the needle. Its data-end is that stack's, so the shared late
  // pass shows it the day that stack goes past, and --n keeps its right edge on the needle on any reading day.
  const zone = stacks.dates[0] ? `<i class="lz" data-end="${stacks.dates[0].end}" style="left:${pct(columnOf(stacks.dates[0], axis), cols)}%"></i>` : '';
  const breaks = [axis.edgeBefore && 1, axis.edgeAfter && cols - 1].filter((c) => c !== false)
    .map((c) => `<svg class="brk" style="left:${pct(c, cols)}%" width="8" height="16" aria-hidden="true"><use href="#sym-break"/></svg>`).join('');
  return `<section class="when" id="t-when" aria-labelledby="h-when">${probe}
<div class="w-top"><h2 id="h-when"><span aria-hidden="true">02</span> What lands when</h2>
<p class="w-done">${single ? '' : '<span class="sr">Milestones across all projects: </span>'}<b data-metric="done">${totals.done}</b> of <b data-metric="total">${totals.total}</b> done</p></div>
<div class="bus" id="bus"></div>
<div class="cal-w"><div class="cal" data-chart aria-hidden="true" style="--cols:${cols};--tall:${Math.max(1, stacks.peak)}">
<div class="days" style="--n:${needle}%">${zone}${breaks}<i class="nd"></i></div>
<div class="c c-done" style="--c:1;--sp:1"><b class="tot" data-metric="done">${stacks.done.count}</b><div class="st"><div class="bl">${stacks.done.tiles.map(slot).join('')}</div></div></div>
${stacks.dates.map((d) => renderStack(d, axis)).join('')}
<span class="ax" style="--c:1;--sp:1;--r:2"><span>Done</span></span>${stacks.dates.map((d) => renderTick(d, axis)).join('')}
</div></div>${renderTable(f)}${renderKey(f)}</section>`;
}

const HATCH = (c, w) => `repeating-linear-gradient(135deg,var(${c}) 0 ${w}px,transparent ${w}px 7px)`;

// Everything that dims lives under .fly inside @media screen, so no JS, reduced motion and print are two finished charts.
export const LANDING_CSS = `.when{margin-top:20px}
.w-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
h2{font:700 22px/1.2 var(--display);letter-spacing:-.02em}
h2:not(.b-head) span{color:var(--ink-2);font-size:13px;margin-right:-4px;letter-spacing:0}
.w-done{font:12px/16px var(--mono);color:var(--ink-2);white-space:nowrap}.w-done b{font-weight:400}
.bus{height:24px}
#p-s{position:absolute;top:0;width:0;height:100svh;visibility:hidden}
.cal-w{position:relative;container-type:inline-size}
.cal{--dc:40px;--cap:44px;--dw:calc((100cqw - var(--dc))/var(--cols));--h:max(10px,min(var(--dw) - 2px,420px/var(--tall),var(--cap)));--gap:8px;display:grid;grid-template-columns:var(--dc) repeat(var(--cols),minmax(0,1fr))}
.days{grid-area:1/2/2/-1;position:relative}
.days::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:4px;background:repeating-linear-gradient(90deg,var(--rule) 0 1px,transparent 1px var(--dw))}
.lz{display:none;position:absolute;bottom:0;right:calc(100% - var(--n));height:24px;background:${HATCH('--late', 2)}}.lz.late{display:block}
.nd{position:absolute;left:var(--n);bottom:-7px;width:3px;height:31px;margin-left:-1.5px;background:var(--ink);box-shadow:0 0 0 1px var(--bg)}
.brk{position:absolute;bottom:-12px;margin-left:-4px}
.c{--lift:calc(var(--b,0)*(var(--h) + 1px) + var(--g,0)*var(--gap));grid-column:calc(var(--c)) / span var(--sp);grid-row:1;align-self:end;position:relative;display:flex;flex-direction:column;padding-right:2px;margin-bottom:var(--lift)}
.cal::before{content:"";grid-area:1/1/2/-1;align-self:end;border-bottom:2px solid var(--ink);margin-bottom:-2px}
.week .st::before{content:"";position:absolute;inset:0 0 calc(-1*var(--lift));background:var(--haze);border-top:1px solid var(--rule)}
.tot{position:relative;z-index:2;width:100%;margin-bottom:2px;background:var(--bg);outline:2px solid var(--bg);font:700 22px/26px var(--display);letter-spacing:-.02em}
.st,.bl{display:flex;flex-direction:column-reverse}
.st{gap:var(--gap);position:relative}.bl{gap:1px}
.s,.k,.q{display:block}
.s,.q{position:relative}
.s{width:var(--h);height:var(--h)}
.s.done,.k.done,.q.done{background:var(--ink)}
.s.next,.s.now,.q.next,.q.now{border:1.5px solid var(--rule)}
.s.next,.s.now,.k.next,.k.now{background:var(--bg)}
.s.now,.q.now,.k.now{border-color:var(--now)}
.s.now::before,.k.now::before,.q.now::before{content:"";position:absolute;left:0;top:0;bottom:0;width:50%;background:var(--now)}
.late .s::after{content:"";position:absolute;inset:0;background:${HATCH('--late', 2)}}
.wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:3px}
.wall .s{height:44px}
.ax{grid-column:calc(var(--c)) / span var(--sp);grid-row:var(--r);display:flex;gap:3px;padding-top:9px;font:12px/14px var(--mono);color:var(--ink-2);min-width:0}
.ax .r-up{flex:none;margin-top:1px}.ax.late{color:var(--late)}.ax.late .r-up{display:block}.ax.td{color:var(--ink);font-weight:700}
.ax-end{justify-content:flex-end;text-align:right}
.key{margin-top:16px;display:grid;gap:8px}
.key-d{font:700 13px/20px var(--display);padding-bottom:2px}.late .key-d{color:var(--late)}
.key-g li{border-top:1px solid var(--line)}
.key a{display:grid;align-content:center;min-height:44px;padding:3px 0;text-decoration:none}
.key-n{font-weight:600;line-height:20px}
.key-t{font-size:14px;line-height:18px;color:var(--ink-2)}
@media (hover:hover){.key a:hover .key-n{text-decoration:underline;text-underline-offset:3px}}
#fl{position:absolute;width:0;height:0;pointer-events:none;z-index:1}
.k{position:absolute;left:0;top:0;opacity:0;transform-origin:0 0;will-change:transform}
.k.next,.k.now{border:3.5px solid var(--rule)}
@media screen{.fly .s{opacity:.3}.fly .s.on{opacity:1}.fly .g{opacity:.5}.fly .br.g{animation:none;opacity:0}}
@media screen and (prefers-reduced-motion:no-preference){.s,[data-f]{transition:opacity var(--t-fast) var(--ease-state)}}
@media print{#fl{display:none}}
@media (min-width:900px){.cal{--dc:52px;--cap:52px}h2{font-size:26px}.when{margin-top:96px}.key{grid-template-columns:repeat(auto-fit,minmax(240px,1fr));column-gap:24px}}
@media (min-width:1100px){.bus{height:32px}}`;

// Scroll maps to a pure function, so any position is one exact frame and a flick has no animation debt (§4.2).
// Hand-minified like the rest of the page script, because the JS budget has 2 B of room; §4.2 names every step. L is live,
// K dead, U slow frames, Q the path total, X clear, G frame, I safe arm, w rows, r the pending rAF. P is the path as x,y,size at five points, l its
// four leg lengths. A tile enters at distance T along the shared line. The peel is one fixed length for every tile, so
// each tile joins the rail exactly `pitch` behind the last one, however far along its row it started: that is what makes
// the file a solid line of tiles and not a dotted one. #fl sits inside the chart, so it shares the aria-hidden and a total
// can stack above it; its left and top cancel .cal-w's box, and the tiles keep page coordinates. The frame guard times real consecutive frames, since the
// gap between two scroll events is the reader's pace, not the device's.
export const LANDING_SCRIPT = `(()=>{var F,R,s0=-1,s1,Q,L,r,K,U=0,W=innerWidth,A=Math.abs,v=e=>e.getClientRects().length,
X=()=>{L=0;F&&F.remove();F=0;q('.g,.on').forEach(e=>{C(e,'g',0);C(e,'on',0)})},
end=x=>{X();C(H,'fly',!1);K||=x},
arm=()=>{X();var B=bx($('#t-all')),c=$('[data-chart]'),O=bx(c),u=bx($('#bus')),S=B.x>99?22:12,h=u.y+(u.h-S)/2,x=B.x-(S>12?35:14),w=q('.r').filter(v),n=M(3,40/w.length|0),o=0,y=-1,m=0;
s0=M(B.y+B.h-$('#p-s').offsetHeight,0)+24;s1=Math.min(O.y-40,H.scrollHeight-innerHeight-8);
if(s1-s0<120)return end(1);
F=D.createElement('div');F.id='fl';F.style.cssText='left:'+-O.x+'px;top:'+-O.y+'px';
q('[data-t]').forEach(e=>C(e,'on',1));
R=q('[data-f]').filter(v).map(e=>{var k=J(e,'f'),d=$('[data-t="'+k+'"]'),a=bx(e),b,l=[120],t=120,i,g;
if(!d)return;b=bx(d);var P=[a.x,a.y,a.w,x,a.y,S,x,h,S,b.x,h,S,b.x,b.y,Math.min(b.w,b.h)];
if(a.y!=y&&y>=0){o+=a.y-y+w[0].offsetHeight*.2;m=0}y=a.y;
for(i=1;i<4;i++)t+=l[i]=A(P[i*3+3]-P[i*3])+A(P[i*3+4]-P[i*3+1]);
if(m++<n){g=D.createElement('b');g.className='k '+d.classList[1];g.style.width=g.style.height=a.w+'px';F.appendChild(g)}
C(d,'on');i={e,b:$('[data-b="'+k+'"]'),d,g,P,l,t,T:o,s:0};if(g)o+=S+(S>12?4:3);return i}).filter(i=>i);
Q=M(...R.map(i=>i.T+i.t));
if(!R[0]||Q/(s1-s0)>10)return end(1);
c.appendChild(F);L=1;G(0)},
G=t=>{r=0;var y=scrollY,p,n,i,d,s,P,l,j,f;
if(!L){if(!K&&y<=s0){C(H,'fly',1);I()}return}
requestAnimationFrame(u=>{u-=t;U=u>50&&u<120?U+1:0;U>2&&L&&end(1)});
p=(y-s0)/(s1-s0);if(p>=1)return end();
p=M(p,0)*Q;
for(n=R.length;n--;){i=R[n];d=p-i.T;s=d<=0?0:d>=i.t?2:1;
if(s!=i.s){i.s=s;C(i.e,'g',s);i.b&&C(i.b,'g',s);C(i.d,'on',s>1);if(i.g)i.g.style.opacity=+(s==1)}
if(s==1&&i.g){P=i.P;l=i.l;for(j=0;j<3&&d>l[j];j++)d-=l[j];
f=l[j]?d/l[j]:1;j*=3;
i.g.style.transform='translate3d('+(P[j]+(P[j+3]-P[j])*f)+'px,'+(P[j+1]+(P[j+4]-P[j+1])*f)+'px,0) scale('+(P[j+2]+(P[j+5]-P[j+2])*f**(j>6?l[3]/40:1))/P[2]+')'}}},
I=()=>{try{arm()}catch(e){end(1)}};
if(H.className){E('scroll',()=>{r||=requestAnimationFrame(G)});
E('resize',()=>{if(innerWidth!=W){W=innerWidth;L&&I()}});
E('toggle',e=>{if(L&&!(e.target.open&&e.target.closest('.single')))end(1)},!0);
(self.requestIdleCallback||setTimeout)(I)}})();`;
