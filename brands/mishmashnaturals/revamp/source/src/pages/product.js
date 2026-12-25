// Product page: Natural Radiance Makeup Combo (DESIGN-DIRECTION §5 "Product"; the page in the brief), from the one
// product template (lib/product-page.js), mirroring a Shopify templates/product.json whose sections read the product
// they are given. The other 30 curated products use the same template (src/pages/product-<handle>.js).
import { productPage, productHead } from '../lib/product-page.js';

const page = productPage('natural-radiance-ritual-complete-kids-face-care-combo');
export const head = import.meta.env.SSR ? () => productHead('natural-radiance-ritual-complete-kids-face-care-combo') : null; // build-time only
export const sections = page.sections;
export const mount = page.mount;
