// Every section stylesheet ships in the entry CSS (one render-blocking file), so prerendered markup is styled at first
// paint. It lives in its own module, imported by main.js AFTER tokens/type/base/components: an eager glob is hoisted to
// the top of the module that holds it, so in main.js it would put every section's CSS before base.css and lose ties.
import.meta.glob('../sections/*/section.css', { eager: true });
