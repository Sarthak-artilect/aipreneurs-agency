// Collection page "Breathe · Sleep · Recover" (frontpage): sections in order (DESIGN-DIRECTION §5 Collection rows 1–8;
// the footer is the shell's). Mirrors a Shopify templates/collection.json. The head and the grid are prerendered into
// collections/frontpage/index.html at build time (vite.config.js); main.js mounts motion on them.
// mount() adds the page-level piece: the sticky phone bar (S7), on once the head has scrolled out, quiet while another
// solid ask (the combo button, the next-step button) is on screen.
import * as head from '../sections/collection-head/section.js';
import * as grid from '../sections/collection-grid/section.js';
import * as bundles from '../sections/bundles/section.js';
import * as next from '../sections/next-step/section.js';
import * as recent from '../sections/recently-viewed/section.js';
import '../sections/collection-head/section.css';
import '../sections/collection-grid/section.css';
import '../sections/line-up/section.css';
import '../sections/offers/section.css';
import '../sections/bundles/section.css';
import '../sections/chapter-band/section.css';
import '../sections/next-step/section.css';
import '../sections/range-rail/section.css'; // .rail-nav buttons
import '../sections/recently-viewed/section.css';
import './collection.css';
import { shopBar } from '../lib/shell.js';
import { mountBar } from '../lib/sticky-bar.js';

export const sections = [head, grid, bundles, next, recent];

export function mount(app) {
  const tpl = document.createElement('template');
  tpl.innerHTML = shopBar('collection').trim();
  const bar = tpl.content.firstElementChild;
  document.body.append(bar);
  mountBar(bar, app.querySelector('.chead'), { quiet: '.offer__btn.btn--solid, .cnext__btn' });
}
