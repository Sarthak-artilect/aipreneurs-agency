// Product page: silwer-ease-kohl-black (DESIGN-DIRECTION §5 "Product"), from the one product template (lib/product-page.js), mirroring
// a Shopify templates/product.json whose sections read the product they are given.
import { productPage } from '../lib/product-page.js';

const page = productPage('silwer-ease-kohl-black');
export const head = page.head;
export const sections = page.sections;
export const mount = page.mount;
