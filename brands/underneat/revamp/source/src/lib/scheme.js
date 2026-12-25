// Nine to Nine scheme engine (DESIGN-DIRECTION §4.1, §7).
// The colour scheme is one attribute on <html>: data-scheme="day" | "evening". Every section uses only the surface
// tokens in styles/tokens.css, so the whole page flips for free. The CSS transition (--t-slow) does the easing;
// under prefers-reduced-motion the transition is removed and the switch is instant (the scheme carries meaning,
// so it still changes).
// Shopify port: a section setting "colour scheme: day / evening" + this snippet in assets/scheme.js.
import { ScrollTrigger } from './motion.js';

const html = document.documentElement;
const THEME = { day: '#fff9ee', evening: '#4a2419' }; // --cream / --night, for the mobile browser chrome

export const getScheme = () => (html.dataset.scheme === 'evening' ? 'evening' : 'day');

/** Set the page scheme. Fires `scheme:change` on window with { scheme }. */
export function setScheme(scheme) {
  const next = scheme === 'evening' ? 'evening' : 'day';
  if (getScheme() === next && html.dataset.scheme) return next;
  html.dataset.scheme = next;
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) { meta = Object.assign(document.createElement('meta'), { name: 'theme-color' }); document.head.append(meta); }
  meta.content = THEME[next];
  window.dispatchEvent(new CustomEvent('scheme:change', { detail: { scheme: next } }));
  return next;
}

/**
 * The day -> evening hinge. When `trigger` reaches `start` (default: its top hits the top third of the viewport)
 * the page turns evening; scrolling back above it returns to day. Optional `until` element: the page returns to
 * day after that element's bottom passes `end` (not used on home, the evening runs to the footer).
 * Returns the ScrollTrigger, or null if the element is missing.
 */
export function schemeTrigger(trigger, { start = 'top 33%', until = null, end = 'bottom top' } = {}) {
  if (!trigger) return null;
  setScheme(getScheme());
  const st = ScrollTrigger.create({
    trigger,
    start,
    endTrigger: until || 'html',
    end: until ? end : 'bottom bottom',
    onEnter: () => setScheme('evening'),
    onLeaveBack: () => setScheme('day'),
    onLeave: () => until && setScheme('day'),
    onEnterBack: () => setScheme('evening'),
  });
  // Deep links / reloads mid-page: apply the right state at once.
  if (st.isActive) setScheme('evening');
  return st;
}

/** Subscribe to scheme changes. Returns an unsubscribe function. */
export function onScheme(fn) {
  const h = (e) => fn(e.detail.scheme);
  window.addEventListener('scheme:change', h);
  return () => window.removeEventListener('scheme:change', h);
}
