// §5.8 row 7, "03 Brand by brand". One grid per project that has a matrix. A cell is the same three-state mark as a tile.
// Column totals count done cells out of cells, the same form as `3/6`, and never join the step counts (§5.6). They sit
// behind "Column names" with each column's full name: the cells already show them, and the page holds to 205 words (§5.5).
// Rows are CSS grids so a phone can set the name above its cells. That drops a <table>'s native roles in Safari, so the
// roles are stated.
import { esc, STATE_NAME } from './shared.js';

const of = (t) => `${t.done}/${t.total}`;
const cell = (state) => `<td role="cell"><i class="q ${state}"></i><span class="sr">${STATE_NAME[state]}</span></td>`;

function brandName(row) {
  if (!row.link) return esc(row.name);
  return `<a href="${esc(row.link)}" target="_blank" rel="noreferrer noopener">${esc(row.name)} ↗</a>`;
}

// With several grids each is named, and a title other than the section's stays with its own grid.
const gridHead = (m, lead) => `<h3>${esc(m.name)}</h3>${m.title === lead ? '' : `<p class="sq-title">${esc(m.title)}</p>`}`;

export function renderSequencer(m, { lead } = {}) {
  const n = m.columns.length;
  const head = `<tr role="row"><th role="columnheader"><span class="sr">Brand</span></th>${m.columns.map((c) => `<th role="columnheader">${esc(c)}</th>`).join('')}</tr>`;
  const rows = m.rows.map((r) => `<tr role="row"><th role="rowheader">${brandName(r)}</th>${r.cells.map(cell).join('')}</tr>`).join('');
  const names = m.columns.map((c, i) => `<div><dt>${esc(c)}</dt><dd>${esc(m.columnNames[i])}</dd><dd class="cn-n">Done ${of(m.totals[i])}</dd></div>`).join('');
  return `<div class="sq">${lead ? gridHead(m, lead) : ''}
<table class="sq-t" role="table" style="--q:${n}"><caption class="sr">${esc(m.name)}</caption><thead role="rowgroup">${head}</thead><tbody role="rowgroup">${rows}</tbody></table>
<details class="cn"><summary>Column names</summary><dl>${names}</dl></details></div>`;
}

export function renderBrands(f) {
  const [first] = f.matrices;
  if (!first) return '';
  const lead = f.matrices.length > 1 ? first.title : null;
  return `<section class="brand" id="t-brand" aria-labelledby="h-brand"><h2 id="h-brand"><span aria-hidden="true">03</span> ${esc(first.title)}</h2>
<div class="sq-all">${f.matrices.map((m) => renderSequencer(m, { lead })).join('')}</div></section>`;
}

export const SEQUENCER_CSS = `.brand{margin-top:40px}
.sq-all{display:grid;gap:32px;margin-top:8px;max-width:760px}
.sq{container-type:inline-size}
.sq h3{font-size:15px;font-weight:600;margin-bottom:8px}
.sq-title{font-size:14px;color:var(--ink-2);margin:-8px 0 8px}
.sq-t,.sq-t thead,.sq-t tbody{display:block}
.sq-t tr{display:grid;grid-template-columns:repeat(var(--q),minmax(0,1fr));gap:3px;padding:2px 0 6px}
.sq-t tbody tr{border-top:1px solid var(--line)}
.sq-t th,.sq-t td{display:block;padding:0;min-width:0;text-align:left;font:12px/16px var(--mono);color:var(--ink-2)}
.sq-t thead tr{padding:0 0 4px}
.sq-t thead th:first-child{position:absolute}
.sq-t tbody th{grid-column:1/-1;font:600 15px/24px var(--body);color:var(--ink)}
.sq-t a{display:inline-flex;align-items:center;min-height:44px;margin:-10px 0}
.q{height:44px}
.cn{border-top:1px solid var(--line);color:var(--ink-2)}
.cn dl{display:grid;gap:4px;padding-bottom:12px}
.cn dl div{display:grid;grid-template-columns:7ch minmax(0,1fr) auto;column-gap:12px;font-size:14px;line-height:20px}
.cn dt,.cn .cn-n{font:12px/20px var(--mono);color:var(--ink-2)}.cn dd{color:var(--ink)}
@container (min-width:560px){
 .sq-t tr{grid-template-columns:minmax(0,12em) repeat(var(--q),minmax(0,1fr));align-items:center;padding:3px 0}
 .sq-t thead th:first-child{position:static}
 .sq-t tbody th{grid-column:auto}
}
@media (min-width:900px){.brand{margin-top:96px}}`;
