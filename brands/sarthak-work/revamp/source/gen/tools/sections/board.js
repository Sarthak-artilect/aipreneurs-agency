// §5.8 row 5, "01 All projects". One row per project, each a native <details> that opens in place. One tile is one step,
// at one size, so a longer project looks longer and rows are never stretched into a percentage (§5.6).
import { esc, STATE_NAME } from './shared.js';
import { renderRecord, planLine, waitLine } from './record.js';

const CELL = 47; // viewBox: a 44 tile plus the 3 gap

export function renderTiles(steps) {
  const n = steps.length, width = n * CELL - 3;
  const uses = steps.map((s, i) => `<use href="#sym-${s.state}" x="${i * CELL}" width="44" height="44" data-tile data-f="${esc(s.key)}"/>`).join('');
  // The breath is an HTML overlay in percent of the row, so it holds at any tile size and never repaints the SVG (§4.4).
  const breaths = steps.map((s, i) => (s.state === 'now' ? `<i class="br" data-b="${esc(s.key)}" style="left:${+(i * CELL / width * 100).toFixed(3)}%;width:${+(44 / width * 100).toFixed(3)}%"></i>` : '')).join('');
  return `<span class="ts-w" style="--c:${n}"><svg class="ts" viewBox="0 0 ${width} 44" aria-hidden="true">${uses}</svg>${breaths}</span>`;
}

const count = (r, key) => `<b data-metric="${key}" data-project="${esc(r.id)}">${r.counts[key]}</b>`;
const stateText = (r) => ['done', 'now', 'next'].filter((k) => r.counts[k]).map((k) => `${STATE_NAME[k]} ${count(r, k)}`).join(', ');

// The first row names its own tiles, in v1's words, instead of a legend (§2). Runs follow step order.
function brackets(steps) {
  const runs = [];
  steps.forEach((s, i) => { if (runs.at(-1)?.state === s.state) runs.at(-1).n++; else runs.push({ state: s.state, n: 1, i }); });
  // Labels flow and may overhang; each rule is placed by tile index, so it starts and ends on its own tiles.
  return `<span class="r-key" aria-hidden="true">${runs.map((b) => `<span style="--c:${b.n}">${STATE_NAME[b.state]}</span><i style="--c:${b.n};--i:${b.i}"></i>`).join('')}</span>`;
}

// The owner's `waitingOn` takes this line when set; the plan line it replaces stays in the drawer.
function subline(r) {
  const text = waitLine(r) || planLine(r);
  return text ? `<span class="r-sub">${text}</span>` : '';
}

// Owner fields (§5.4). Taken as written: empty, and nothing renders. Neutral ink, so no shape reads as a RAG colour.
const health = (r) => (r.health ? `<span class="r-hl ${r.health.toLowerCase().replace(' ', '-')}"><i></i>${esc(r.health)}</span>` : '');
const reason = (r) => (r.etaReason ? `<span class="r-why">${esc(r.etaReason)}</span>` : '');

function when(r) {
  if (!r.open) return `<span class="r-when"><span class="r-eta" style="--w:${r.dateLabel.length}">${esc(r.dateLabel)}</span></span>`;
  const past = r.late ? `${r.daysPast} ${r.daysPast > 1 ? 'days' : 'day'} past` : '';
  return `<span class="r-when"><svg class="r-up" aria-hidden="true"><use href="#sym-up"/></svg><span class="r-eta" data-eta="${esc(r.eta.raw)}" style="--w:${r.dateLabel.length}">${esc(r.dateLabel)}</span><span class="r-past">${past}</span></span>`;
}

export function renderRow(r, { first, compact, single }) {
  const data = r.open ? ` data-row data-start="${r.eta.start}" data-end="${r.eta.end}"` : '';
  return `<details class="r${r.late ? ' late' : ''}" id="${esc(r.id)}"${data}${single ? ' open' : ''}><summary>
<span class="r-l1"><span class="r-name">${esc(r.name)}</span>${health(r)}${when(r)}</span>
${first ? brackets(r.steps) : ''}${renderTiles(r.steps)}<span class="r-count">${count(r, 'done')}/${count(r, 'total')}</span><span class="sr">${stateText(r)}</span>
${compact ? '' : subline(r)}${reason(r)}<span class="r-tog"><span class="sr">Project detail</span></span>
</summary>${renderRecord(r, { compact })}</details>`;
}

const fold = (label, rows) => (rows.length ? `<details class="fold"><summary>${label} ${rows.length}</summary>${rows.join('')}</details>` : '');

export function renderBoard(f) {
  const single = f.density === 'single', compact = f.density === 'compact' || f.density === 'fold';
  const row = (r, i) => renderRow(r, { first: i === 0, compact, single });
  const rows = (kind) => f.rows.filter((r) => r.fold === kind).map((r) => row(r, f.rows.indexOf(r)));
  const head = single ? '' : '<h2 class="b-head" id="h-all"><span aria-hidden="true">01</span> All projects</h2>';
  const name = single ? `aria-label="${esc(f.rows[0].name)}"` : 'aria-labelledby="h-all"';
  return `<section class="bd ${f.density}" id="t-all" ${name} style="--n:${Math.max(7, f.tile.longest)}">${head}
<div class="rows"><p class="r-group"${f.late.count ? '' : ' hidden'}>Past ETA</p>${rows(null).join('')}${fold('Queued', rows('queued'))}${fold('Done', rows('done'))}</div></section>`;
}

// Reads the page for the day it is opened. `nx` is the next open row and `late` the count; the verdict reads both.
export const BOARD_SCRIPT = `var late=0,nx;q('[data-end]').forEach(e=>{var s=J(e,'end');C(e,'late',s<T);C(e,'td',s==T)});
q('[data-row]').forEach(r=>{var s=J(r,'end');r.querySelector('.r-past').textContent=s<T?ago(-ds(s),'past'):'';if(s<T)late++;else if(!nx||J(r,'start')<J(nx,'start'))nx=r});
$('.r-group').hidden=!late;`;

// .r-eta is sized in the mono advance, not by its text: an inlined font still decodes after first layout, and this column
// is right-aligned, so without a fixed box the words would shift when the font arrives.
export const BOARD_CSS = `.bd{container-type:inline-size;margin-top:6px;--cap:44px}
.single{--cap:64px}.compact,.bd.fold{--cap:24px}
.rows{--t:max(24px,min(var(--cap),(100cqw - 29px)/var(--n) - 3px))}
.b-head{font:700 13px/18px var(--display);letter-spacing:-.02em;padding-bottom:2px}
.b-head span{color:var(--ink-2);margin-right:4px}
.r,.r-group{border-top:1px solid var(--line)}
.r.late+.r:not(.late),.r.late+.fold{border-top:2px solid var(--late)}
.r-group{display:flex;align-items:center;min-height:24px;font:700 13px/18px var(--display);color:var(--late)}
.r>summary{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:8px;row-gap:2px;padding:5px 0 6px;min-height:44px;cursor:pointer}
.r>summary:focus-visible,.fold>summary:focus-visible{outline-offset:-2px}
.r-l1{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:space-between;column-gap:12px}
.r-name{font-weight:600;line-height:20px;min-width:0}
.r-when{display:inline-flex;align-items:baseline;column-gap:6px;margin-left:auto;font:700 13px/20px var(--display);white-space:nowrap}
.r-up{display:none;width:12px;height:12px;align-self:center}.late .r-up{display:block}
.r-eta{display:inline-block;width:calc(var(--w)*.65em)}
.late .r-eta{color:var(--late)}
.r-past{font:12px/20px var(--mono);color:var(--ink-2)}.r-past:empty{display:none}
.r-key{grid-column:1/-1;position:relative;display:flex;gap:3px;font:12px/16px var(--mono);color:var(--ink-2)}
.r-key span{width:calc(var(--c)*(var(--t) + 3px) - 3px);min-width:max-content;padding:0 6px 1px 0;white-space:nowrap}
.r-key i{position:absolute;bottom:0;left:calc(var(--i)*(var(--t) + 3px));height:1px;width:calc(var(--c)*(var(--t) + 3px) - 3px);background:var(--rule)}
.ts-w{position:relative;display:block;width:calc(var(--c)*(var(--t) + 3px) - 3px);max-width:100%;line-height:0}
.ts{display:block;width:100%;height:auto;overflow:visible}
.br{position:absolute;top:0;bottom:0;background:var(--bg);opacity:0;pointer-events:none}
.r-count{font:12px/16px var(--mono);color:var(--ink-2);text-align:right}
.r-count b{font-weight:400}
.r-sub{font-size:14px;line-height:18px;color:var(--ink-2);min-width:0}
.r-hl{display:inline-flex;align-items:center;gap:6px;font:12px/20px var(--mono);white-space:nowrap}
.r-hl i{width:8px;height:8px;transform:rotate(45deg);border:1.5px solid currentColor}
.at-risk i{box-shadow:inset 3px 3px currentColor}.off-track i{background:currentColor}
.r-why{display:none;grid-column:1/-1;order:5;font-size:14px;line-height:18px;color:var(--ink-2)}.late .r-why{display:block}
.r-tog{grid-column:2;position:relative;width:12px;height:12px;justify-self:end;align-self:center;color:var(--ink-2)}
.r-tog::before,.r-tog::after{content:"";position:absolute;background:currentColor}
.r-tog::before{left:0;right:0;top:5px;height:2px}.r-tog::after{top:0;bottom:0;left:5px;width:2px}
.r[open]>summary .r-tog::after{display:none}
.fold{border-top:1px solid var(--line)}
@media (max-width:1099px){.compact .r>summary,.bd.fold .r>summary{grid-template-columns:minmax(0,1fr) auto 12px;row-gap:0;padding:4px 0}.compact .r-l1,.bd.fold .r-l1{margin-bottom:2px}.compact .r-tog,.bd.fold .r-tog{grid-column:3}}
.fold>summary{display:flex;align-items:center;min-height:44px;cursor:pointer;font:700 13px/18px var(--display)}
@media (hover:hover){.r>summary:hover .r-name{text-decoration:underline;text-underline-offset:3px}}
@media (prefers-reduced-motion:no-preference){.br{animation:br 2.4s var(--ease-state) 2.5s infinite alternate}@keyframes br{to{opacity:.22}}}
@media (min-width:900px){.bd{--cap:52px}.single{--cap:64px}.compact,.bd.fold{--cap:24px}}
@media (min-width:1100px){
 .page{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-rows:auto 1fr;column-gap:48px}
 main{display:contents}
 .mast{grid-column:1;grid-row:1}.lead-col{grid-column:1;grid-row:2}
 .bd{grid-column:2;grid-row:1/3;margin-top:12px}
 main>:not(.lead-col):not(.bd),.foot{grid-column:1/-1}
 .rows{--t:min(var(--cap),(100cqw - 240px)/var(--n) - 3px)}
 .r>summary{grid-template-columns:calc(var(--n)*(var(--t) + 3px)) minmax(0,1fr) auto 12px;column-gap:12px;row-gap:4px;padding:8px 0}
 .ts-w{grid-column:1;order:1}.r-sub{grid-column:2;order:2;align-self:center}.r-count{grid-column:3;order:3}
 .r-tog{grid-column:4;order:4;align-self:end;margin-bottom:2px}
}`;
