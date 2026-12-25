// Product page facts for Orion, verbatim from source/content/products__orion.md (the product page HTML; products.json
// body_html is empty) and products.json description_text. Live-site wording, spacing and typos are kept as source.
// Shopify port: product.description + metafields custom.faqs (list of question/answer), custom.how_to_use,
// custom.legal (richtext), custom.notes_top/heart/base; gallery = product.media in live order.
import { getProduct, img } from './data.js';
import { PIECES } from './pieces.js';

export const PIECE = PIECES.orion;
export const PRODUCT = getProduct('orion');

/** "Product Description" body (products.json description_text, after the "--mood--" marker). */
export const description = [
  'A burst of bright citrus gives Orion its energetic opening. Geranium introduces an aromatic touch, while musk and sandalwood bring everything together with a clean, balanced finish.',
  "Orion by Sarkar is a fresh citrus unisex perfume from Bhuvan Bam's fragrance collection, designed for those who embrace every day with purpose and natural confidence.",
];

/** "How To Use" (Legal Information block on the page). */
export const howToUse = 'For best results, spray the perfume 15-20 cm away from your body, targeting pulse points such as the neck and wrists.';

/** FAQs, numbered as on the page. */
export const faqs = [
  { q: '1. How long does Orion last?', a: 'Orion is a parfum at 25% oil concentration so it stays close and lasts long up to 8 hours depending on your skin, the weather and how much you apply.' },
  { q: '2. What does Orion smell like?', a: 'Fresh and clean. It opens with lemon and lavender then softens with geranium and rose before settling into sandalwood and musk. The kind of scent that keeps up with you.' },
  { q: '3. Can I wear Orion every day?', a: 'Yes. This is the everyday one fresh and easy and it carries you from work to travel and everything in between.' },
  { q: '4. Summer or winter?', a: 'Both. Orion is at its best on warm days. Its citrus opening feels light and cooling and it wears well all year.' },
  { q: '5. When should I wear Orion?', a: 'Any day you want to feel fresh and ahead. Mornings, work, travel or just the everyday.' },
];

/** Legal Information, line by line as on the page (the crawl flattened the line breaks; words verbatim). */
export const legal = [
  'SARKAR The One & Only: Parfum',
  'Alcohol Content: Ethyl Alcohol Content: [95% v/v] Content: 75% w/w denatured with t-Butyl Alcohol and Denatonium Benzoate.',
  'INGREDIENTS: Alcohol Denat., Fragrance',
  'Caution: For external use only. Avoid contact with eyes and irritated skin. Keep away from heat and flame. Store in a cool, dry place away from direct sunlight. Keep out of reach of children.',
  'Best before 3 years from the manufacturing date, specified on the pack.',
  'Manufactured by: Stella Indusstries Limited, Old Khandsa Road, Sector 37, HSIIDC, Gurugram 122 004, Haryana, India. M. L. No.: M.123-Cos-(H). Permit No.: L-42-A.',
  'Marketed and Distributed by: Brix Lifestyle Pvt. Ltd., Ground Floor, 241, Westend Marg, Saidulajab, New Delhi, Delhi- 110030, India,',
  'Net Content: e100 ml / 3.38 fl.oz',
  'Country of origin: Made in India',
  'MRP: ₹ 1,499.00',
  'For Feedback: Customer Care: +91 92177 55755 Email: support@sarkar.store Website: www.sarkar.store',
];

/** Spec squares (§5 product #4): each value is a phrase from the page; label = interface copy. */
export const specs = [
  { label: 'Concentration', value: '25% oil concentration', src: 'FAQ 1' },
  { label: 'Wear', value: 'up to 8 hours', note: 'depending on your skin, the weather and how much you apply', src: 'FAQ 1' },
  { label: 'Volume', value: '100 ml', src: 'title; Net Content' },
  { label: 'Origin', value: 'Made in India', src: 'Legal Information' },
  { label: 'Shelf life', value: 'Best before 3 years from the manufacturing date', src: 'Legal Information' },
];

/** Review texts as printed by the page's review widget (reviewer name as shown). "No review provided." entries
 *  are rating-only and left out of the text list (text-first). Order as on the page (crawl 26 Nov, first page of the widget); critical ones kept. */
export const reviewTexts = [
  { name: 'Anonymous', text: 'Excellent packaging and fragrance.' },
  { name: 'Kartik bhagwan mane', text: 'I just love it ❤️🥰' },
  { name: 'Anonymous', text: 'Greaaaaaattttttt' },
  { name: 'Anonymous', text: 'Smells good, fresh smells and long lasting' },
  { name: 'Madhav vyws', text: 'Very fresh and refreshing and very clean and smooth vibe but I have 1 problem with bottle it slips from hand while applying otherwise it’s very good' },
  { name: 'Ajeet Singh', text: 'Product bottle is broken from top' },
  { name: 'Hishaan .', text: 'Smells good but doesn’t last long' },
  { name: 'Anonymous', text: 'The fragrance is alright , but after some while i am not able to sense the tones and the quantity is too less felt very over priced' },
  { name: 'Anonymous', text: 'Honestly, this perfume is just SO GOOD! The fragrance is beautiful, fresh and feels so classy. ❤️' },
  { name: 'Mansi Verma', text: 'Nice' },
  { name: 'Anonymous', text: 'Worst product ever I received' },
  { name: 'Kamalesh pattanaik', text: 'I liked Orion and Noble. Both are smooth, long lasting and very good.' },
  { name: 'Anish .', text: 'Black one' },
];
/** Star shares exactly as printed beside the counts ("5 stars: 666 (56%)" …). */
export const STAR_PCT = [56, 18, 9, 5, 12];

/** Gallery: orion-1…9 in the live order. Alt text = product name + what each photo shows (colour name: pitch note). */
const ALTS = [
  'Orion (100ml) bottle, shaped like a chess king, on a white studio background',
  'Orion (100ml) bottle between two Orion boxes, set in a block of ice',
  'A man holding Orion (100ml) beside his face, in a pale-blue striped shirt with a sweater over his shoulders',
  'Close-up of the Orion (100ml) crown beside a printed list of product claims',
  'Orion (100ml) bottle with its notes: Lavender, Lemon; Geranium, Rose, Cherry; Patchouli, Sandalwood, Musk',
  'Orion (100ml) bottle standing in rippling blue water',
  'A hand holding Orion (100ml) out of a car window',
  'The four SARKAR parfum bottles side by side',
  'Orion (100ml) bottle in a wire basket of blue tennis balls on a court line',
];
export const gallery = ALTS.map((alt, i) => {
  const file = `orion-${i + 1}.webp`;
  return { file, src: img(file), width: i === 2 ? 1080 : 1000, height: i === 2 ? 1080 : 1000, alt };
});
