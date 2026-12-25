// Media paths, formatting and links. Copy lives in brand.js; facts come from source/ and site/src/data/.
import client from '@client';
import lqipMap from './lqip.json';

export { client };
export const LIVE_ORIGIN = client.liveOrigin;
export const ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Public image path. */
export const img = (file) => `${ROOT}img/${file}`;
export const video = (file) => `${ROOT}video/${file}`;
/** Link to the live site: every door and CTA is a real anchor to a real page. */
export const live = (path) => `${LIVE_ORIGIN}${path}`;
/** CSS background value with the blurred stand-in of an image in public/img/. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
export function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
