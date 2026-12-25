// Shopify port: sections/home-chapter-marina-bay.liquid. Plan row `marina-bay` (sells, 0.7 screen): "Dubai Marina and Business Bay", a rail of 6 priced homes from the
// two areas, none from the favourites and never the home whose page prints only a nightly figure (8f022), "All 6 in Dubai Marina" and "All 5 in Business Bay".
import { chapter, mountChapter } from '../../lib/chapter.js';

export function render({ home: h }) {
  const m = h.marinaBay;
  return chapter({
    id: 'marina-bay', section: 'marina-bay', file: '2-bedroom-apartment-marina-dubai-236a1-5', alt: 'Dubai Marina Bliss: 2BR Apt with Private Jacuzzi',
    lines: ['DUBAI MARINA ·', 'BUSINESS BAY'], count: `${m.marina} homes in Dubai Marina · ${m.bay} in Business Bay`,
    tags: ['Sea View from 54th Floor', 'Canal View & Pool', 'Burj Khalifa View'], railLabel: 'homes in Dubai Marina and Business Bay', track: 'home_card_open', rows: m.rows,
    links: [
      { label: `All ${m.marina} in Dubai Marina`, path: '/stays/dubai?area=dubai-marina', value: 'dubai-marina' },
      { label: `All ${m.bay} in Business Bay`, path: '/stays/dubai?area=business-bay', value: 'business-bay' },
    ],
  });
}
export const mount = mountChapter;
