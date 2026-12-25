// Home entry: the page module is imported statically so its section CSS ships as a <link> in the HTML head
// (no unstyled flash over the prerendered markup).
import { boot } from './main.js';
import * as page from './pages/home.js';
boot(page);
