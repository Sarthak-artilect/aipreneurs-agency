// Inline 24 px blurred placeholders (scripts/lqip.mjs → lqip.json), for media rendered on the client.
// Kept out of lib/data.js so only the sections that paint placeholders ship the map (§4.10 JS budget);
// vite.config.js trims the map to the files the preview can render first.
import lqipMap from './lqip.json';

/** Placeholder for a public/img file, as a CSS background value. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');
