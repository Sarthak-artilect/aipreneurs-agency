// Line icons for the shell, drawn to follow the stroke style of the brand's own line icons (brand/home-image-5…8):
// 1.6 px round strokes on a 24 grid. They are UI icons, not brand marks. Shopify port: snippets/icon-*.liquid.
const svg = (d, { size = 24, fill = false } = {}) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false" fill="${fill ? 'currentColor' : 'none'}" stroke="${fill ? 'none' : 'currentColor'}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export const icon = {
  menu: () => svg('<path d="M4 7h16M4 12h16M4 17h10"/>'),
  close: () => svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  search: () => svg('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>'),
  bag: () => svg('<path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>'),
  account: () => svg('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>'),
  plus: () => svg('<path d="M12 5v14M5 12h14"/>', { size: 22 }),
  chevron: () => svg('<path d="M9 6l6 6-6 6"/>', { size: 18 }),
  down: () => svg('<path d="M6 9l6 6 6-6"/>', { size: 20 }),
  arrow: () => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { size: 20 }),
  truck: () => svg('<path d="M3 7h11v9H3zM14 10h3.5l3 3v3H14z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  return: () => svg('<path d="M9 7H5V3"/><path d="M5.6 7.2A8 8 0 1 1 4 12"/><path d="M12 8v4l2.5 2"/>'),
  cash: () => svg('<rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>'),
  shield: () => svg('<path d="M12 3l7 3v5.5c0 4.3-3 7.7-7 9.5-4-1.8-7-5.2-7-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>'),
  phone: () => svg('<path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>'),
  mail: () => svg('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>'),
  ruler: () => svg('<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4"/>'),
  // WhatsApp's own glyph (filled), so the contact path is recognised at a glance
  whatsapp: () => svg('<path d="M12 2.6a9.3 9.3 0 0 0-8 14.1L2.7 21.4l4.8-1.3A9.3 9.3 0 1 0 12 2.6zm0 17a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/>', { fill: true }),
};
