// product page (pretty-gangsta-tshirt-pjs-by-pc): sections in order (DESIGN-DIRECTION §5 "Product"), mirroring
// templates/product.json. Slay mode (body[data-mode="slay"]). First phone screen per CRO-SPEC §5: breadcrumb → gallery →
// name, rating, price, sizes, quantity, Add to bag, Buy it now, the policy lines (pdp-main). Make it a Match (§4.4, the
// page's hero moment) is a block of pdp-main: beside the buy block on desktop, under it on phones. Ends on a next step
// (More Slay sets + "Shop all sleepwear for her") and the phone buy bar (S7, P18).
import '../styles/chapter.css'; // rail look (.hrail) shared with the home chapters
import '../sections/home-faq/section.css'; // the FAQ / accordion row look
import '../sections/col-recent/section.css';
import * as main from '../sections/pdp-main/section.js';
import '../sections/pdp-main/section.css';
import '../sections/pdp-match/section.css';
import * as highlights from '../sections/pdp-highlights/section.js';
import '../sections/pdp-highlights/section.css';
import * as details from '../sections/pdp-details/section.js';
import '../sections/pdp-details/section.css';
import * as delivery from '../sections/pdp-delivery/section.js';
import '../sections/pdp-delivery/section.css';
import * as reviews from '../sections/pdp-reviews/section.js';
import '../sections/pdp-reviews/section.css';
import * as faq from '../sections/pdp-faq/section.js';
import '../sections/pdp-faq/section.css';
import * as more from '../sections/pdp-more/section.js';
import '../sections/pdp-more/section.css';
import * as recent from '../sections/pdp-recent/section.js';
import '../sections/pdp-recent/section.css';
import * as bar from '../sections/pdp-bar/section.js';
import '../sections/pdp-bar/section.css';

export const sections = [main, highlights, details, delivery, reviews, faq, more, recent, bar];
