// home page: sections in order (DESIGN-DIRECTION §5 Home). Each entry is a section module or { section, data },
// mirroring a Shopify template JSON (templates/index.json). Rows 1–2 (announcement, header) and 11 (footer) are the
// shared header/footer sections mounted by main.js.
import * as hero from '../sections/home-hero/section.js';
import * as trust from '../sections/trust-strip/section.js';
import * as need from '../sections/shop-by-need/section.js';
import * as hour from '../sections/hour-picks/section.js';
import * as airflow from '../sections/airflow/section.js';
import * as night from '../sections/day-to-night/section.js';
import * as founder from '../sections/founder/section.js';
import * as promise from '../sections/brand-promise/section.js';
import '../sections/home-hero/section.css';
import '../sections/trust-strip/section.css';
import '../sections/shop-by-need/section.css';
import '../sections/hour-picks/section.css';
import '../sections/airflow/section.css';
import '../sections/day-to-night/section.css';
import '../sections/founder/section.css';
import '../sections/brand-promise/section.css';
import { preloadNear } from '../lib/motion.js';

export const sections = [hero, trust, need, hour, airflow, night, founder, promise];

export function mount(app) {
  preloadNear(app);
}
