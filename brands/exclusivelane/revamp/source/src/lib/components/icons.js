// Inline SVG icons (24 px grid, 1.7 px strokes, currentColor). DOM-free strings; decorative (aria-hidden): every
// button that uses one carries its own visible or visually-hidden label. Shopify port: snippets/icon-*.liquid.
const svg = (d, { size = 24, fill = 'none', sw = 1.7 } = {}) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;

export const icon = {
  menu: () => svg('<path d="M4 7h16M4 12h16M4 17h10"/>'),
  close: () => svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  search: () => svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  account: () => svg('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/>'),
  // A shop bag with the lane's dashed handle.
  bag: () => svg('<path d="M5 8.5h14l-1.1 11.2a1.5 1.5 0 0 1-1.5 1.3H7.6a1.5 1.5 0 0 1-1.5-1.3L5 8.5z"/><path d="M8.8 10.5V7a3.2 3.2 0 0 1 6.4 0v3.5" stroke-dasharray="2.2 1.8"/>'),
  whatsapp: () => svg('<path d="M4.6 19.4l1-3.6A8 8 0 1 1 8.7 19z"/><path d="M9.3 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c.6 1.2 1.5 2.1 2.7 2.7l.6-.5c.2-.2.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.5.3-1.4.5-2.6 0a8.4 8.4 0 0 1-4.5-4.5c-.5-1.2-.3-2.1 0-2.6z" stroke-width="1.2"/>'),
  chevron: () => svg('<path d="M9 6l6 6-6 6"/>', { size: 20 }),
  down: () => svg('<path d="M6 9l6 6 6-6"/>', { size: 20 }),
  arrow: () => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { size: 20 }),
  plus: () => svg('<path d="M12 5v14M5 12h14"/>', { size: 18, sw: 2 }),
  // Filter & sort: three lane lines with their stops (collection chooser, sheet, bar).
  filter: () => svg('<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>', { size: 20 }),
};
