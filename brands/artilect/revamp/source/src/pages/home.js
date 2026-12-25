// home page: sections in order (DESIGN-DIRECTION v5 §5, Pressed Open). Each entry is a section module or { section, data }.
import * as heroPress from '../sections/hero-press/section.js';
import * as philosophy from '../sections/philosophy/section.js';
import * as service from '../sections/service/section.js';
import * as deliver from '../sections/deliver/section.js';
import * as work from '../sections/work/section.js';
import * as films from '../sections/films/section.js';
import * as trust from '../sections/trust/section.js';
import * as enquiry from '../sections/enquiry/section.js';

export const sections = [
  heroPress, philosophy,
  { section: service, data: { i: 0 } }, { section: service, data: { i: 1 } }, { section: service, data: { i: 2 } },
  deliver, work, films, trust, enquiry,
];
