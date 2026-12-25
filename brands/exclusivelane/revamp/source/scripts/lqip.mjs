// Rebuilds src/lib/lqip.json (a 24 px blurred webp per base photo in public/img/) and src/lib/grounds.json (photos
// whose border is near white: the stall card multiplies those onto its jute well). Keys are base names without
// extension or width suffix, so every size of a photo shares one placeholder (computed from the source file).
// The build does this by itself for new photos (scripts/images-plugin.mjs). Run this only to rebuild both files:
//   node clients/<slug>/preview/scripts/lqip.mjs
import path from 'node:path';
import { updatePlaceholders, sourceIndex } from './img-lib.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);
const n = await updatePlaceholders(path.join(here, '../public/img'), path.join(here, '../src/lib'), sourceIndex(path.join(here, '../../source/assets/web')), { rebuild: true });
console.log(`lqip: ${n} images`);
