// Shopify port: sections/home-chapter-groups.liquid. Plan row `groups` (sells, 0.7 screen): "Room for the whole group", a rail of 6 priced Dubai homes that sleep 6 or more
// (bedrooms and sleeps lead the card line), each price line the home's own page prints. The strip is a living room of a home in the rail.
import { chapter, mountChapter } from '../../lib/chapter.js';

export function render({ home: h }) {
  const g = h.groups;
  return chapter({
    id: 'groups', section: 'groups', file: g.photo.file, alt: g.photo.alt,
    lines: ['ROOM FOR', 'THE WHOLE GROUP'], count: `Sleeps ${g.minSleeps} to ${g.maxSleeps} · up to ${g.maxBedrooms} bedrooms`,
    tags: [], railLabel: 'homes for groups', track: 'home_card_open', rows: g.rows,
    links: [{ label: `See all ${g.n} that sleep 6 or more`, path: '/stays/dubai?guests=6', value: 'sleeps-6' }],
  });
}
export const mount = mountChapter;
