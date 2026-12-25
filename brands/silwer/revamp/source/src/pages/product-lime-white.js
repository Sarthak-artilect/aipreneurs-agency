// Product page: silwer-active-lime-white (DESIGN-DIRECTION §5 "Product"), from the one product template (lib/product-page.js), mirroring
// a Shopify templates/product.json whose sections read the product they are given.
import { productPage } from '../lib/product-page.js';

const page = productPage('silwer-active-lime-white');
export const head = page.head;
export const sections = page.sections;
export const mount = page.mount;
