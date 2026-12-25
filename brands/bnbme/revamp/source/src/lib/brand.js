// Brand facts used by shared sections, verbatim from source/content (the source file is named on each entry).
// design/CRO-SPEC.md §1 lists the same facts with their quotes. Anything not in source/ is a needsInput() placeholder or
// null (the element hides). Never write "total", "all-inclusive", London, a rounded rating or a payment method here.
// Port: lib/brand.ts.
import { needsInput } from './data.js';

export const brand = {
  name: 'bnbme',
  /** Legal line, source/content/terms.md */
  legal: 'B N B Holiday Homes Rental LLC, a DTCM licensed holiday home operator in Dubai, United Arab Emirates.',
  /** Announcement bar (S1): two lines, each a promise printed on the live site. */
  announcement: [
    { text: 'Best price booked direct, no platform fee', source: 'content/home.md', href: '/' },
    { text: 'Free to cancel until five days before check-in', note: 'on the refundable rate', source: 'content/cancellation-policy.md', href: '/cancellation-policy' },
  ],
  /** The real logo: live https://bnbmehomes.com/logo_gold.webp, RGBA 256 x 85, copied to public/brand/ (never redrawn). */
  logo: { file: 'brand/logo_gold.webp', width: 256, height: 85, alt: 'bnbme, holiday homes by hoteliers' },
  contact: { // source/navigation.json, content/pages.json. The second contact in the home descriptions is an open question.
    phone: '+971 521 792 212', email: 'sales@bnbme.me',
  },
  /** WhatsApp, with the live site's own prefilled message (source/navigation.json). */
  whatsapp: 'https://wa.me/971521792212?text=Hello%20bnbme%2C%20I%20have%20a%20question%20about%20a%20stay.',
  whatsappBare: 'https://wa.me/971521792212',
  whatsappLine: 'A person on WhatsApp, any hour', // content/home.md
  instagram: null, // no social link in source/ (missing.md); the footer shows none
  social: [],
  rating: { score: '4.8', count: '1,272', line: '4.8 from 1,272 guest reviews', long: '4.8 out of 5 across 1,272 reviews on Airbnb and Booking.com' }, // content/home.md
  story: 'bnbme started in Dubai in 2018 with a simple idea: a holiday home should feel as cared for as a good hotel room.', // content/about.md
  /** Trust strip lines under the home hero and under the collection filters (gold band): verbatim, with the source file. */
  trust: [
    { text: '4.8 from 1,272 guest reviews', source: 'content/home.md' },
    { text: 'DTCM licensed, every home registered', source: 'content/home.md' },
    { text: 'Free to cancel until five days before check-in', note: 'on the refundable rate', source: 'content/cancellation-policy.md' },
    { text: 'A person on WhatsApp, any hour', source: 'content/home.md' },
  ],
  /** Collection trust band (CRO-SPEC §5 collection row 5). */
  /** The proof line in the collection's dates pill: the trust band's own figures, short (content/home.md: 4.8 out of 5 across 1,272 reviews on Airbnb and Booking.com; DTCM licensed). */
  proofShort: '4.8 across all homes · DTCM licensed', // the 1,272 count covers every city (Dubai alone sums to 1,265), so the Dubai pill drops it
  trustCollection: [
    { text: 'Free to cancel until five days before check-in', note: 'refundable rate', source: 'content/cancellation-policy.md' },
    { text: '25% is paid when you book', note: 'refundable rate', source: 'content/cancellation-policy.md' },
    { text: 'No platform fee', source: 'content/home.md' },
    { text: '4.8 out of 5 across 1,272 reviews on Airbnb and Booking.com', source: 'content/home.md' },
    { text: 'DTCM licensed', source: 'content/home.md' },
  ],
  /** The one policy line shown in the booking drawer above Reserve, and under the Reserve button on the product page
   *  (CRO-SPEC P10, short form printed on the home's own page: content/properties__*.md "Cancellation"). Includes the
   *  non-refundable rule (the final-sale line). */
  bagNote: 'Free to cancel until five days before check-in on the refundable rate. The non-refundable rate is not refunded.',
  /** The currency line, shown in the booking drawer (content/terms.md). */
  currencyLine: "Prices are shown in your chosen currency for convenience; the amount charged is stated in the home's currency above the payment button.",
  /** Payment methods: none stated on any crawled page (CRO-SPEC §1). */
  payment: null,
  paymentMarks: () => needsInput('Payment marks'),
  priceBasis: 'Prices are the rental for 3 nights. Cleaning, VAT and the tourism fee are added before you pay.', // content/stays__dubai.md
  datesChosenLine: 'Dates chosen. Each price is for the nights on its card', // true whether or not the nights match the guest's dates (the data has no price for other dates)
  noDatesLine: 'No dates chosen, so prices show the next three available nights', // content/stays__dubai.md
};

/** Policies, every line verbatim with its source page. */
export const policies = {
  cancellation: {
    refundable: 'Free to cancel until five days before check-in. 25% is paid when you book; the balance is charged automatically on the day the booking stops being refundable.',
    nonRefundable: 'Paid in full when you book. It is not refunded if you cancel, but you may change the dates subject to availability and any difference in price.',
    extras: 'Extras are refunded in full if cancelled before the day they apply to.',
    source: 'content/cancellation-policy.md',
  },
  payAtBooking: '25% is paid when you book', // refundable rate, content/cancellation-policy.md
  payAtBookingRefundable: '25% is paid when you book on the refundable rate', // the stay page's own line (PM sign-off §3): the rate is named, and the line hides when check-in is inside 6 days
  checkIn: { times: 'In from 16:00, out by 11:00', self: 'Self check-in with a code', address: 'Exact address is sent once the booking is paid', source: 'content/properties__1-bedroom-apartment-palm-jumeirah-dubai-c6fbb.md' },
  damageHold: 'A refundable hold is placed on your card before arrival and released after check-out. It is not a charge.', // content/faq.md
  account: 'No. You book as a guest with your name, email and phone.', // content/faq.md
  earlyCheckIn: 'Often, yes. Early check-in and late check-out are offered as extras after you book, subject to the night before and after.', // content/faq.md
  houseRules: 'No parties or events. No smoking indoors. Quiet after 11pm.', // content/terms.md
  source: 'content/',
};

/** Footer groups from source/navigation.json (labels and live paths verbatim). */
export const footerGroups = [
  { id: 'guests', label: 'Guests', links: [
    { label: 'Homes in Dubai', href: '/stays/dubai' }, { label: 'Homes in Riyadh', href: '/stays/riyadh' }, { label: 'Homes in Munich', href: '/stays/munich' },
    { label: 'Manage my booking', href: '/booking' }, { label: 'Help centre', href: '/help' }, { label: 'FAQ', href: '/faq' }, { label: 'Cancellation policy', href: '/cancellation-policy' },
  ] },
  { id: 'owners', label: 'Owners', links: [
    { label: 'List your property', href: '/list-your-property' }, { label: 'How the fee works', href: '/list-your-property#fee' },
    { label: 'Owner login', href: 'https://nerve.bnbmehomes.com/portal' },
  ] },
  { id: 'company', label: 'Company', links: [
    { label: 'About us', href: '/about' }, { label: 'Careers', href: '/careers' }, { label: 'Terms', href: '/terms' }, { label: 'Privacy', href: '/privacy' }, { label: 'Blog', href: '/blog' },
  ] },
];

/** Main menu: 6 items (CRO-SPEC S2: at most 7; Help and FAQ merged), then Manage my booking. Labels from source/navigation.json and the area pages. */
export const menu = [
  { label: 'Dubai', href: '/stays/dubai' }, { label: 'Riyadh', href: '/stays/riyadh' }, { label: 'Munich', href: '/stays/munich' },
  { label: 'Help and FAQ', href: '/help' }, { label: 'List your property', href: '/list-your-property' }, { label: 'About', href: '/about' },
];
export const manageBooking = { label: 'Manage my booking', href: '/booking' }; // content/booking.md

/** The footer's open-questions block (CRO-SPEC §2 and SELL-PLAN openQuestions): what the preview cannot state yet. */
export const openQuestions = [
  'What the 3-night price includes (the FAQ, the Dubai footnote and the house rules disagree on cleaning, VAT and the AED 15 a night tourism fee).',
  'Why a home’s 3-night price is above three nights at its nightly rate.',
  'The damage-hold amount, and when the hold is placed.',
  'Whether the refundable rate is offered inside five days of check-in.',
  'Which rate the shown 3-night price is for (refundable or non-refundable).',
  'Whether the site may name Laya, and whether Laya answers WhatsApp.',
  'Payment methods accepted (for the payment marks).',
  'London: the live title promises it, and it has 0 homes.',
  'How the 51 unpriced homes are booked (Request to book: WhatsApp, a form or the booking engine).',
  'Which contact is right: WhatsApp +971 521 792 212 and sales@bnbme.me, or +97180026263 and reservations@bnbme.me.',
  'Whether the pet fee (5 homes) and the tourism fee (2 homes) apply to every Dubai home.',
  'The extras (early check-in, late check-out, airport pick-up, housekeeping, laundry) and their prices.',
  'Whether every home has a "bnbme layout" sheet, and 1 or 1.5 bathrooms on the Palm home.',
  'Whether the new site may quote Airbnb and Booking.com reviews with the platform named.',
  '7c2b8: the page calls it a studio and lists one bedroom.',
];

export { needsInput };
