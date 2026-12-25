// Shopify port: sections/home-chapter-downtown.liquid. Plan row `downtown` (sells, 0.7 screen): "Downtown: 23 homes", a rail of 6 of its priced homes whose own page
// prints a 3-night price and a start date (3-bedroom-apartment-downtown-dubai-f937f prints only a nightly figure and stays off), "See all Downtown".
import { chapter, mountChapter } from '../../lib/chapter.js';

export function render({ home: h }) {
  return chapter({
    id: 'downtown', section: 'downtown', file: '2-bedroom-apartment-downtown-dubai-9bceb-1', alt: 'Modern High-Rise Apartment with Burj Khalifa views',
    lines: ['DOWNTOWN'], count: `${h.downtown.count} homes`,
    tags: ['Burj Khalifa & Dubai Fountain View', 'Walk to Dubai Mall', 'Skyline Balcony'], railLabel: 'homes in Downtown', track: 'home_card_open', rows: h.downtown.rows,
    links: [{ label: 'See all Downtown', path: '/stays/dubai?area=downtown', value: 'downtown' }],
  });
}
export const mount = mountChapter;
