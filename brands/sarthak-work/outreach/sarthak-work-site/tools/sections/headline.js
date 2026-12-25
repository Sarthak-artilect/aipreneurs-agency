// §5.8 row 4. The headline is frozen text, so it always carries its date. From the next day it folds to one line (H-1).
// With no JS it stays open under its dateline, so it stays true.
import { esc, shortDate } from './shared.js';

export function renderHeadline(viewer, updatedAt) {
  const on = esc(shortDate(updatedAt)), text = esc(viewer.headline);
  return `<p class="note"><time class="note-date" data-headline-date datetime="${esc(updatedAt)}">${on}</time>${text}</p>
<details class="note-fold" hidden><summary>Note, ${on}</summary><p>${text}</p></details>`;
}

export const HEADLINE_SCRIPT = `if(a>0){$('.note').hidden=!0;$('.note-fold').hidden=!1}`;

export const HEADLINE_CSS = `.note{margin-top:4px;color:var(--ink-2);line-height:1.35}
.note-date{font:12px/1 var(--mono);margin-right:8px}
.note-fold{margin-top:4px;color:var(--ink-2)}
.note-fold p{padding-bottom:8px}
@media (min-width:1100px){.note{margin-top:24px;font-size:22px;line-height:1.3;letter-spacing:-.01em;color:var(--ink)}.note-date{display:block;margin-bottom:8px;letter-spacing:0;color:var(--ink-2)}.note-fold p{font-size:22px;line-height:1.3;letter-spacing:-.01em;color:var(--ink)}}`;
