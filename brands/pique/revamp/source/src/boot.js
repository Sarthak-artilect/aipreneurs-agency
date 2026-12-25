// Entry: global styles first, then the app. Vite hoists main.js's eager import.meta.glob imports above its own
// imports, so importing tokens/base here keeps the cascade tokens -> base -> sections (section rules win ties).
import './styles/tokens.css';
import './styles/base.css';
import './main.js';
