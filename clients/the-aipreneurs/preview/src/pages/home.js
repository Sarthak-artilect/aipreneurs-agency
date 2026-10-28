// Home page: sections in order (DESIGN-DIRECTION §5), mirroring a Shopify template JSON. Header and footer mount
// automatically (main.js). hero and three-lanes are prerendered into index.html by vite.config.js (law 1) and only
// mounted here. Order note: the credential strip follows the Three Lanes because the lanes stage must sit directly
// under the hero text at first paint (DD §1.6, §4.2); it lands right after the audit CTA, next to the ask.
import * as hero from '../sections/hero/section.js';
import * as threeLanes from '../sections/three-lanes/section.js';
import * as credentialStrip from '../sections/credential-strip/section.js';
import * as howItWorks from '../sections/how-it-works/section.js';
import * as pillarChapters from '../sections/pillar-chapters/section.js';
import * as sealedSlots from '../sections/sealed-slots/section.js';
import * as team from '../sections/team/section.js';
import * as humanNode from '../sections/human-node/section.js';
import * as faq from '../sections/faq/section.js';
import * as finalReturn from '../sections/final-return/section.js';
import * as stickyAsk from '../sections/sticky-ask/section.js';

export const sections = [
  hero, // 2  prerendered
  threeLanes, // 4  prerendered, #audit (M1)
  credentialStrip, // 3
  howItWorks, // 5  (M2)
  pillarChapters, // 6  #services (M3 + M4)
  sealedSlots, // 7  (M6)
  team, // 8  #team, Paper
  humanNode, // 9  (M5)
  faq, // 10 #faq, Paper
  finalReturn, // 11 (M7)
  stickyAsk, // —  phones (M8)
];
