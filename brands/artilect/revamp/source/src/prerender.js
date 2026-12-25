// Build-time render of the whole page into index.html (vite.config.js), so links, names and text exist with no JS and
// the poster is in the server HTML. main.js adopts these nodes instead of rendering them again.
import * as header from './sections/header/section.js';
import * as footer from './sections/footer/section.js';
import { sections } from './pages/home.js';

const one = (entry) => (entry.section || entry).render({ page: 'home', ...(entry.data || {}) }).trim();
export const renderPage = () => ({ header: one(header), main: sections.map(one).join('\n'), footer: one(footer) });
