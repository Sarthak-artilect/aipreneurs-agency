// Every section stylesheet, in ONE place imported by main.js after the global styles. (An import.meta.glob written in
// main.js itself is hoisted above main.js's own imports, which put section CSS before base.css and let base rules
// override section rules of equal specificity.) All of it ships in the entry CSS, so prerendered markup is styled at
// first paint; CSS imported from a lazy page module would arrive after first paint.
// PAGE_ONLY: sections that one page alone uses are left out here and inlined into that page's HTML by its head()
// (lib/page-css.js), so other pages never block on them. Collection (2026-11-23): coll-header, box-chooser, coll-grid,
// compare, coll-faq, next-lane (src/pages/collection.js). Product (2026-11-24): pdp-main, pdp-highlights,
// pdp-hand-to-home, pdp-details, pdp-reviews, pdp-faq, pdp-shelf, pdp-bar (src/pages/product.js). Keep this list and the
// pages' head() in step.
import.meta.glob(['../sections/*/section.css', '!../sections/{coll-header,box-chooser,coll-grid,compare,coll-faq,next-lane,pdp-main,pdp-highlights,pdp-hand-to-home,pdp-details,pdp-reviews,pdp-faq,pdp-shelf,pdp-bar}/section.css'], { eager: true });
