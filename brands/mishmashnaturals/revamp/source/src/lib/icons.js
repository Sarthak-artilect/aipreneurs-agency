// Line icons for the shell: 2 px round strokes on a 24 grid, soft like the pouch's stitching. UI icons, not brand marks.
// The sparkle is the four-point star printed on the pouch (personalized-pouch-1), used as the trust stickers' bullet.
// Shopify port: snippets/icon-*.liquid.
const svg = (d, { size = 24, fill = false, sw = 2 } = {}) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false" fill="${fill ? 'currentColor' : 'none'}" stroke="${fill ? 'none' : 'currentColor'}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export const icon = {
  menu: () => svg('<path d="M4 7h16M4 12h16M4 17h11"/>'),
  close: () => svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  search: () => svg('<circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2l4.8 4.8"/>'),
  // a soft zip pouch: the bag is "the pouch" (§5 Shell)
  bag: () => svg('<path d="M4.5 9.5c0-1.4 1.1-2.5 2.5-2.5h10c1.4 0 2.5 1.1 2.5 2.5v7.5c0 1.7-1.3 3-3 3H7.5c-1.7 0-3-1.3-3-3z"/><path d="M4.8 10.5h14.4"/><path d="M15.5 10.5v2.6"/>'),
  account: () => svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>'),
  plus: () => svg('<path d="M12 5.5v13M5.5 12h13"/>', { size: 22, sw: 2.6 }),
  minus: () => svg('<path d="M5.5 12h13"/>', { size: 20, sw: 2.6 }),
  chevron: () => svg('<path d="M9 6l6 6-6 6"/>', { size: 18, sw: 2.4 }),
  down: () => svg('<path d="M6 9l6 6 6-6"/>', { size: 20, sw: 2.4 }),
  arrow: () => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { size: 20, sw: 2.4 }),
  phone: () => svg('<path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>', { size: 20 }),
  mail: () => svg('<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M4 7.5l8 5.5 8-5.5"/>', { size: 20 }),
  instagram: () => svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>', { size: 20 }),
  facebook: () => svg('<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.7 1.4-3.7 3.9v2.2H8.5v3H11V21"/>', { size: 20 }),
  youtube: () => svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/>', { size: 20 }),
  star: () => svg('<path d="M12 3.6l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.3 6.9 19l1.1-5.6-4.2-3.9 5.7-.7z"/>', { size: 16, fill: true }),
  sparkle: () => svg('<path d="M12 2.5c.5 5.3 2.9 7.8 8.5 9.5-5.6 1.7-8 4.2-8.5 9.5-.5-5.3-2.9-7.8-8.5-9.5 5.6-1.7 8-4.2 8.5-9.5z"/>', { size: 18, fill: true }),
  gift: () => svg('<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M3.5 12.5h17M12 9v11"/><path d="M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9z"/>', { size: 20 }),
};
