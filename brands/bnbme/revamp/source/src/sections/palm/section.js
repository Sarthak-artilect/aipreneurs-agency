// Shopify port: sections/home-chapter-palm.liquid. Plan row `palm` (sells, 0.7 screen): "Palm Jumeirah: 12 homes, all priced", a rail of 6 Palm homes not in the
// favourites, each price line the home's own page prints (3 nights and a start date), "See all 12 on the Palm". The head is "The view widens" (§4.2).
import { chapter, mountChapter } from '../../lib/chapter.js';

export function render({ home: h }) {
  return chapter({
    id: 'palm', section: 'palm', file: 'studio-palm-jumeirah-dubai-e8b42-1', alt: 'Burj Al Arab & Yacht Bay Views | Palm Studio',
    lines: ['PALM JUMEIRAH'], count: `${h.palm.count} homes, all priced`,
    tags: ['Burj Al Arab & Palm Views', 'Private Beach Access', 'Ain Dubai & Marina Views'], railLabel: 'homes on the Palm', track: 'home_card_open', rows: h.palm.rows,
    links: [{ label: `See all ${h.palm.count} on the Palm`, path: '/stays/dubai?area=palm-jumeirah', value: 'palm-jumeirah' }],
  });
}
export const mount = mountChapter;
