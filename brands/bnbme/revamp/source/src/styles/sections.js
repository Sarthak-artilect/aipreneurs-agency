// Every section stylesheet, in ONE place imported by main.js after the global styles (an import.meta.glob written in
// main.js itself is hoisted above main.js's own imports, which would put section CSS before base.css). All of it ships
// in the entry CSS, so prerendered markup is styled at first paint.
import.meta.glob('../sections/*/section.css', { eager: true });
