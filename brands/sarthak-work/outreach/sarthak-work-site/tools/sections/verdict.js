// §5.8 row 2. With no JS the zero is only true on the build day, so it carries that date under a <noscript>.
// §5.8 row 2. What lands next and whether anything is late, read in one glance. The big word is the LCP element and is
// never animated. Server text is the absolute date, so the page stays true with no JS; the script swaps in the relative
// word once. The box height is fixed and the size comes from --w (characters, the §2 fit rule), so a swap cannot shift.
import { esc, shortDate } from './shared.js';

export function renderVerdict(f) {
  const { next, late, waiting } = f;
  if (next.kind === 'none') return '';
  const word = next.kind === 'eta' ? next.label : next.word;
  const cls = ['verdict', next.kind !== 'eta' && 'past', late.count && 'has-late', waiting.count && 'has-wait'].filter(Boolean).join(' ');
  // From the day the headline folds, the big word alone no longer says what lands. Pre-rendered per ETA, one is revealed.
  const names = new Map();
  for (const r of f.open) names.set(r.eta.raw, [...(names.get(r.eta.raw) ?? []), r]);
  const what = [...names].map(([raw, rows]) => `<span data-nx="${esc(raw)}" hidden>${esc(rows[0].name)}${rows.length > 1 ? ` +${rows.length - 1}` : ''}</span>`).join('');
  return `<section class="${cls}" aria-label="Next delivery">
<p class="v-label">Next delivery</p>
<p class="v-word" style="--w:${word.length}">${esc(word)}</p>
<div class="v-nums">${waiting.count ? `<p class="v-late v-wait"><b>${waiting.count}</b><span>Waiting on ${esc(waiting.label)}</span></p>` : ''}<p class="v-late"><b data-late>${late.count}</b><span>Past ETA</span><noscript><span>${esc(shortDate(f.today))}</span></noscript></p></div>
${what ? `<p class="v-what">${what}</p>` : ''}
</section>`;
}

// `nx` and `late` come from BOARD_SCRIPT, which runs first. No open row: the server's word ("Done") stands.
export const VERDICT_SCRIPT = `if(nx||late){var V=$('.verdict'),e=nx&&nx.querySelector('[data-eta]');Y($('.v-word'),e?e.textContent:'Past ETA');C(V,'past',!nx);C(V,'has-late',late);$('[data-late]').textContent=late;a>0&&e&&($('[data-nx="'+J(e,'eta')+'"]').hidden=!1)}`;

// The label keeps its space when hidden: with no future ETA, "Next delivery" would be a false heading for the big word.
export const VERDICT_CSS = `.verdict{container-type:inline-size;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:8px;align-items:end;--cap:60px;--room:64px;--box:67px}
.v-label{grid-column:1/-1;font-size:13px;line-height:18px;color:var(--ink-2)}
.past .v-label{visibility:hidden}
.v-word{height:var(--box);display:flex;align-items:flex-end;white-space:nowrap;font-family:var(--display);font-weight:700;line-height:1.12;letter-spacing:-.05em;font-size:min(var(--cap),calc((100cqw - var(--room))/(.6*var(--w))))}
.has-wait{--room:150px}
.v-what{grid-column:1/-1;height:18px;font-size:13px;line-height:18px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.v-nums{display:flex;align-items:flex-end;gap:12px}
.v-wait{max-width:10ch;text-align:right}
.v-late{display:grid;justify-items:end;font-size:12px;line-height:16px;color:var(--ink-2)}
.v-late b{font:700 26px/1.1 var(--display);color:var(--ink)}
.has-late .v-late:not(.v-wait) b{color:var(--late)}
@media (min-width:900px){.verdict{--cap:112px;--room:110px;--box:125px}.has-wait{--room:200px}.v-late b{font-size:32px}}`;
