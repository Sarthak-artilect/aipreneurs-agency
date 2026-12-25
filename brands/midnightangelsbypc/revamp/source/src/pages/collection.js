// collection page (all-sleepwear-women): sections in order (DESIGN-DIRECTION §5 "Collection"), mirroring
// templates/collection.json. First phone screen per CRO-SPEC §5: header → breadcrumb + H1 + count + line → the
// Wardrobe Switch chips → Filter · Sort → trust line → the first two cards. Ends on a next step (C8) + the phone bar (S7).
import * as head from '../sections/col-head/section.js';
import '../sections/col-head/section.css';
import * as shop from '../sections/col-shop/section.js';
import '../sections/col-shop/section.css';
import '../sections/home-match/section.css'; // the Make it a Match pair look (.pairs / .pair), shared with the home chapter
import * as next from '../sections/col-next/section.js';
import '../sections/col-next/section.css';
import * as recent from '../sections/col-recent/section.js';
import '../sections/col-recent/section.css';
import * as bar from '../sections/col-bar/section.js';

export const sections = [head, shop, next, recent, bar];
