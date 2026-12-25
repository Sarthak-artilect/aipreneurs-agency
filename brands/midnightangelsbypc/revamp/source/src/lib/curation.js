// Home photo curation (home fix round 3, critic MED "photo reuse"): one scroll should read as 77 sets, not a thin
// catalogue, so no photo appears twice on the home page. Store cards keep their collection picks (curation.json); the
// home swaps in another real photo of the same product where a chapter already shows the card's first photo.
// Shopify port: a per-section "image override" setting on the product block (image picker), falling back to the
// product's featured image.
import { getProduct, productImages } from './data.js';
import { cardData } from './catalogue.js';

const cardImg = (m) => m && { file: m.file, small: `c/${m.file}`, thumb: `t/${m.file}`, width: m.width, height: m.height };

/** Card data with other photos of the same product (manifest index, 1-based). Alt text and facts are unchanged. */
export function withPhoto(handle, index, index2) {
  const c = cardData(handle);
  const p = getProduct(handle);
  if (!c || !p) return c;
  const imgs = productImages(p);
  const a = imgs.find((m) => m.index === index);
  const b = index2 ? imgs.find((m) => m.index === index2) : null;
  return { ...c, img: a ? { ...cardImg(a), alt: c.img.alt } : c.img, img2: b ? cardImg(b) : c.img2 };
}

/** Home picks (curation.json stays the collection's pick). Hero worn photos: PG 9, BE HOT 4, Sardines 1; SLAY look:
 *  Amalfi 1; print studio: PG 5. The SLAY rail and the MATCH chapter use the other daylight photos. */
export const HOME_PHOTOS = {
  slay: {
    'pretty-gangsta-tshirt-pjs-by-pc': [10, 4], // blue hour, in the rail's tail (13th of 16), never a chapter lead
    'amalfi-tshirt-pjs-by-pc': [10, 9],
    'sardines-tshirt-pjs-by-pc': [6, 10],
  },
  match: {
    'pretty-gangsta-tshirt-pjs-by-pc': [8], // daylight: MATCH's lead card
    'amalfi-tshirt-pjs-by-pc': [2],
    'sardines-tshirt-pjs-by-pc': [4],
  },
};
export const homeCard = (chapter, handle) => {
  const pick = HOME_PHOTOS[chapter]?.[handle];
  return pick ? withPhoto(handle, ...pick) : cardData(handle);
};

/**
 * The check: every photo visible on the page (img src, plus the hero's worn photo that loads after first paint) is used
 * once. Hover second images and hidden states (the mini column before "+ Mini") are not counted. Throws in dev and in
 * the build's snap/probe runs (console error in production) so a new section cannot quietly repeat a photo.
 */
export function assertUniquePhotos(root = document) {
  const seen = new Map();
  const dup = [];
  root.querySelectorAll('img[src], img[data-worn]').forEach((im) => {
    if (im.closest('[hidden]') || im.classList.contains('card__img--alt') || im.closest('.site-header, .site-footer, .bag, [role="dialog"]')) return;
    const src = im.getAttribute('src') || im.dataset.src || '';
    if (!src || src.startsWith('data:')) return;
    const file = src.split('/').pop().split('?')[0];
    if (/^(logo|favicon)/.test(file)) return;
    if (seen.has(file)) dup.push(`${file} (${seen.get(file)} and ${im.closest('[data-section]')?.dataset.section || '?'})`);
    else seen.set(file, im.closest('[data-section]')?.dataset.section || '?');
  });
  if (!dup.length) return true;
  const msg = `[curation] photo used twice on the home page: ${dup.join('; ')}`;
  if (import.meta.env?.DEV) throw new Error(msg);
  console.error(msg);
  return false;
}
