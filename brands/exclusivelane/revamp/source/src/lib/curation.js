// Curation: the lists and per-product choices the build makes, each with the source line it comes from.
// Facts stay in source/ (read through lib/catalog.js); this file only CHOOSES (which photo, which links, which order)
// and records what had to be read by hand from a description. Page builders extend it; the critic and the fact check
// read it. Render-time only (imported by lib/catalog.js), never by browser code.

/* ---------- Review counts, verbatim as the live cards and product pages show them ----------
   [count, content file where it appears]. Parsed from source/content/*.md ("<title> 67 reviews"). Products whose title
   is shared by another listing are left out unless their own product page settles it (Gayatri Mantra). A product not
   listed here shows no count: never a star, an average or a number that is not on the live site. */
export const REVIEWS = {
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058': [67, 'home.md'],
  'the-old-fashioned-hand-glazed-studio-pottery-ceramic-oil-bottle-1000-ml-el-005-489': [49, 'collections__kitchen-storage.md'],
  'moroccan-dining-handpainted-ceramic-dinner-plates-with-katoris-8-pieces-serving-for-4': [41, 'collections__kitchen-new.md'],
  'mughal_el-005-671': [39, 'collections__best-sellers.md'],
  'volta-round-table-lamp-in-mango-wood-14-inch-el-003-191': [39, 'collections__all-lamps.md'],
  'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614': [38, 'collections__best-sellers.md'],
  'warli-white-matkis-hand-painted-vases-combo-in-terracotta-set-of-3-el-018-041': [38, 'collections__best-sellers.md'],
  '14-inch-pyramid-lamp-in-sheesham-wood-el-003-061': [36, 'home.md'],
  'morrocan-flame-hand-etched-pendant-lamp-in-iron-13-inch-matte-finish-el-003-219': [36, 'collections__all-lamps.md'],
  'the-hut-handled-bowls-hand-painted-ceramic-bowls-set-of-2-el-005-467': [36, 'collections__bowls.md'],
  'shades-of-a-leaf-hand-painted-ceramic-multi-purpose-jars-with-lids-holders-set-of-4-220-ml-el-005-1128': [35, 'collections__best-sellers.md'],
  'exclusivelane-peacock-hand-etched-handpainted-spice-box-with-spoon-in-brass-7-containers-110-ml': [33, 'collections__kitchen-storage.md'],
  'hut-dining-handpainted-ceramic-dinner-quarter-plates-with-katoris-12-pieces-serving-for-4': [33, 'collections__kitchen-new.md'],
  'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753': [32, 'collections__best-sellers.md'],
  'the-hut-coffee-hangouts': [31, 'collections__drinkware.md'],
  'combo-of-terracotta-handpainted-vases-set-of-3-el-018-033': [29, 'collections__decor-bestsellers.md'],
  'elegant-peacock-hand-etched-decorative-hanging-bell-in-brass-set-of-2-el-015-144': [29, 'collections__all-garden.md'],
  'starlight-round-table-lamp-in-mango-wood-14-inch-el-003-194': [29, 'collections__all-lamps.md'],
  'inaayat-dhoop-dani-brass-incense-burner-hand-etched-5-inch-0-9kg-el-008-336': [28, 'collections__all-lighting.md'],
  'moroccan-paradise-hand-etched-pendant-lamp-in-iron-8-inch-matte-finish-el-003-248': [28, 'collections__all-lamps.md'],
  'stacked-geometry-decorative-wooden-table-lamp-13-1-inches': [28, 'collections__all-lamps.md'],
  'indigo-vines-hand-painted-table-planter-pots-in-ceramic-set-of-2-el-021-155': [23, 'collections__all-garden.md'],
  'birds-on-planks-warli-hand-painted-key-holder-in-sheesham-wood-6-hooks-el-012-066': [21, 'collections__best-sellers.md'],
  'old-fashioned-martban-ceramic-salt-pepper-shaker-set-with-sheesham-wooden-hand-carved-tray-el-005-402': [21, 'collections__salt-pepper-shakers.md'],
  '8-warli-handpainted': [9, 'home.md'],
  'gayatri-mantra-terracotta-wall-hanging-el-002-019': [8, 'products__gayatri-mantra-terracotta-wall-hanging-el-002-019.md'], // title shared with el-002-045; the count is on el-002-019's own page
  'the-flowy-flora-mughal-hand-painted-ink-blue-decorative-ceramic-oil-bottle-1000-ml-el-005-490': [5, 'collections__kitchen-storage.md'],
  'the-hut-jumbo-cuppas-hand-painted-mugs-in-ceramic-set-of-2-el-005-508': [5, 'collections__best-sellers.md'],
  'hut-dining-handpainted-ceramic-dinner-plates-with-katoris-8-pieces-serving-for-4': [4, 'collections__kitchen-new.md'],
  'kathakali-maquillage-hand-carved-block-wall-decor-in-sheesham-wood-el-002-157': [4, 'collections__all-garden.md'],
  'leaf-sips-hand-painted-handglazed-studio-pottery-coffee-tea-mugs-in-ceramic-set-of-2-el-005-620': [4, 'collections__drinkware.md'],
  'swinging-cottage-handmade-hand-painted-bird-house-in-terracotta-6-inch-el-021-115': [4, 'collections__all-garden.md'],
  'amber-teal-studio-pottery-soup-bowls-with-spoons-in-ceramic-set-of-4-el-005-699': [3, 'collections__bowls.md'],
  'birds-on-branch-handcrafted-wall-sconce-tea-light-holder-in-iron-with-glass-holders-el-008-239': [3, 'collections__all-lighting.md'],
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958': [3, 'home.md'],
  'hut-dining-handpainted-ceramic-dinner-plates-with-katoris-serving-bowls-10-pieces-serving-for-4': [3, 'collections__kitchen-new.md'],
  'moroccan-platter-package-hand-painted-plates-in-ceramic-set-of-6-el-005-506': [3, 'collections__plates-platters.md'],
  'nesting-pot-faces-hand-painted-bird-decorative-hanging-in-terracotta-wood-el-015-060': [3, 'collections__all-garden.md'],
  'swinging-hut-handmade-hand-painted-bird-house-in-terracotta-6-inch-el-021-114': [3, 'collections__all-garden.md'],
  'the-hut-curved-serving-hand-painted-ceramic-bowls-set-of-2-el-005-468': [3, 'collections__best-sellers.md'],
  '10-inch-modern-frosted-glass-lamp-in-sheesham-wood-el-003-076': [2, 'collections__all-lamps.md'],
  'a-mediterranean-high-tea-handpainted-cup-saucer-in-ceramic-set-of-6-el-005-384': [2, 'collections__drinkware.md'],
  'amber-teal-studio-pottery-soup-bowls-with-spoons-in-ceramic-set-of-2-el-005-698': [2, 'collections__bowls.md'],
  'bird-collection-brown-elegant-napkin-holder-in-sheesham-wood-el-005-167': [2, 'collections__bath.md'],
  'brass-people-on-teak-wood-warli-hand-painted-key-holder-with-dhokra-art-4-hooks-el-012-055': [2, 'collections__best-sellers.md'],
  'faraday-round-table-lamp-in-mango-wood-13-inch-el-003-189': [2, 'collections__all-lamps.md'],
  'flower-block-key-holder-in-sheesham-wood-el-012-046': [2, 'collections__best-sellers.md'],
  'hanging-bottle-shaped-handapinted-terracotta-tea-light-holder-el-008-047': [2, 'collections__all-lighting.md'],
  'moroccan-dining-handpainted-ceramic-dinner-plates-with-katoris-serving-bowls-10-pieces-serving-for-4': [2, 'collections__kitchen-new.md'],
  'mughal-drum-duo-floral-hand-painted-multi-utility-storage-jars-containers-in-ceramic-non-airtight-set-of-2-570-ml-6-1-inch-el-005-673': [2, 'collections__kitchen-new.md'],
  'mughal-roots-floral-hand-painted-ceramic-planter-pots-set-of-2-el-021-081': [2, 'collections__all-garden.md'],
  'sheesham-wood-square-spice-box-with-spoon-9-containers-el-005-153': [2, 'home.md'],
  'swinging-dog-handmade-hand-painted-hanging-planter-pot-in-terracotta-5-5-inch-el-021-111': [2, 'collections__all-garden.md'],
  'the-hut-couple-hand-painted-ceramic-dinner-plates-10-inch-set-of-2-el-005-466': [2, 'collections__plates-platters.md'],
  'the-two-morocco-pod-handpainted-planters-set-in-ceramic-el-021-017': [2, 'collections__all-garden.md'],
  'tribal-timing-warli-hand-painted-wall-clock-in-teak-wood-el-001-053': [2, 'collections__decor-bestsellers.md'],
  'amber-teal-hand-glazed-studio-pottery-dinner-plates-in-ceramic-set-of-6-microwave-safe-el-005-837': [1, 'collections__plates-platters.md'],
  'baby-cuckoos-handmade-decorative-garden-table-cum-wall-showpiece-in-terracotta-el-021-032': [1, 'collections__all-garden.md'],
  'californian-sunflowers-hand-painted-ceramic-side-quarter-plates-set-of-6-7-inches-el-005-1229': [1, 'collections__plates-platters.md'],
  'dancing-ganpati-hand-etched-decorative-hanging-bell-in-brass-1279-grams-el-015-125': [1, 'collections__all-garden.md'],
  'earthen-turquoise-hand-glazed-dining-bowl-katoris-in-ceramic-set-of-4-180-ml-microwave-safe-el-005-842': [1, 'collections__bowls.md'],
  'feathered-sparrows-handmade-hand-painted-garden-decorative-wall-hanging-in-terracotta-el-002-138': [1, 'collections__all-garden.md'],
  'fiery-marigold-hand-painted-wall-planter-pots-in-ceramic-set-of-2-el-021-152': [1, 'collections__all-garden.md'],
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-40-ml-el-005-839': [1, 'home.md'],
  'four-mediterranean-bowls-handpainted-serving-bowls-in-ceramic-set-of-4-el-005-401': [1, 'collections__bowls.md'],
  'glowing-vines-handcrafted-wall-sconce-tea-light-holders-in-iron-with-glass-holders-set-of-2-el-008-240': [1, 'collections__all-lighting.md'],
  'hand-painted-fishes-napkin-holder-in-sheesham-wood-el-005-284': [1, 'collections__bath.md'],
  'handcrafted-hexagonal-spice-box-with-spoon-in-sheesham-wood-7-partitions-100-ml-el-005-755': [1, 'collections__kitchen-storage.md'],
  'hut-handpainted-salt-pepper-shaker-set-in-ceramic-el-005-432': [1, 'collections__tableware.md'],
  'indigo-chevron-duck-hand-painted-ceramic-hanging-planter-pot-6-inch-el-021-121': [1, 'collections__all-garden.md'],
  'luminous-lotus-hand-carved-blocks-tea-light-holders-in-sheesham-wood-set-of-2-el-008-207': [1, 'collections__all-lighting.md'],
  'mud-blossom-pair-handmade-hand-painted-planter-pots-in-terracotta-4-inch-set-of-2-el-021-108': [1, 'collections__all-garden.md'],
  'mughal-cuboidal-pair-floral-hand-painted-multi-utility-storage-jars-containers-in-ceramic-airtight-set-of-2-240-ml-3-8-inch-el-005-677': [1, 'collections__kitchen-new.md'],
  'old-fashioned-ceramic-jars-with-hand-carved-tray-el-005-188': [1, 'collections__kitchen-storage.md'],
  'paints-planks-madhubani-hand-painted-nested-trays-in-sheesham-wood-set-of-2-el-005-321': [1, 'collections__best-sellers.md'],
  'planting-moo-handmade-hand-painted-planter-pot-in-terracotta-6-inch-el-021-098': [1, 'collections__all-garden.md'],
  'playful-cow-handmade-hand-painted-planter-pot-in-terracotta-8-inches-el-021-172': [1, 'collections__all-garden.md'],
  'seven-tuskers-in-brown-hand-carved-hand-painted-showpiece-in-fibre-el-025-056': [1, 'collections__decor-bestsellers.md'],
  'sheesham-wood-circular-spice-box-with-floral-work-9-compartments-el-005-199': [1, 'collections__best-sellers.md'],
  'shimmering-moon-hand-carved-blocks-tea-light-holders-in-sheesham-wood-set-of-2-el-008-209': [1, 'collections__all-lighting.md'],
  'shimmering-mughals-floral-hand-painted-tea-light-holders-in-ceramic-set-of-6-el-008-215': [1, 'collections__all-lighting.md'],
  'shimmering-mughals-geometric-hand-painted-tea-light-holders-in-ceramic-set-of-6-el-008-216': [1, 'collections__all-lighting.md'],
  'six-mediterranean-bowls-handpainted-serving-bowls-in-ceramic-set-of-6-el-005-394': [1, 'collections__bowls.md'],
  'swaying-ganesha-hand-etched-decorative-hanging-diya-with-bell-in-brass-9-diyas-bells-1209-grams-el-008-287': [1, 'collections__all-lighting.md'],
  'terracotta-handpainted-bird-feeder-for-garden-el-021-004': [1, 'collections__all-garden.md'],
  'terracotta-warli-handpainted-pots-blue-set-of-3-el-004-012': [1, 'collections__decor-bestsellers.md'],
  'the-bee-collective-hand-painted-ceramic-hanging-planter-pot-el-021-131': [1, 'collections__all-garden.md'],
  'the-hut-family-hand-painted-ceramic-quarter-plates-7-inch-set-of-6-el-005-462': [1, 'collections__best-sellers.md'],
  'the-hut-long-neck-hand-painted-ceramic-vase-12-inch-el-006-086': [1, 'collections__decorative-vases.md'],
  'the-hut-platter-pack-hand-painted-ceramic-plate-with-serving-bowls-set-el-005-465': [1, 'collections__plates-platters.md'],
  'the-sunny-elephants-hand-carved-hand-painted-showpiece-in-eucalyptus-wood-el-025-054': [1, 'collections__decor-bestsellers.md'],
  'tree-of-life-book-end-in-sheesham-el-007-012': [1, 'collections__decor-bestsellers.md'],
  'tribal-rustic-pot-faces-in-terracotta-with-jute-detailing-set-of-2-el-004-016': [1, 'collections__decor-bestsellers.md'],
  'triple-owl-motifs-decorative-hanging-metal-wind-chime-6-bells-el-015-071': [1, 'collections__all-garden.md'],
  'unique-half-ceramic-cup-set-el-005-050': [1, 'collections__drinkware.md'],
  'vintage-ivory-multi-purpose-storage-jar-container-in-ceramic-air-tight-410-ml-hand-glazed-el-005-1906': [1, 'collections__jars-containers.md'],
  'whispers-of-warli-handcrafted-ceramic-dinner-bowls-katoris-set-of-4-180-ml-microwave-safe-el-005-1254': [1, 'collections__bowls.md'],
};
/** "from 1342 reviews" (pages__reviews.md): store-wide count, store proof only, never on a product. */
export const STORE_REVIEWS = 1342;
/** The collection's store-proof row (fix round 2, critic MED 5): one review about a box in the spice-box grid, verbatim
 *  from that product's own reviews (products__sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058.md,
 *  "Customer Reviews Based on 67 reviews … P Preeti Singh The compartments are spacious, and the glass lid makes it easy
 *  to identify spices."; the same review is on pages__reviews.md). Shown with the product it is about. */
export const COLL_REVIEW = {
  handle: 'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058',
  name: 'Preeti Singh',
  text: 'The compartments are spacious, and the glass lid makes it easy to identify spices.',
};

/* ---------- Spec lines read by hand (card "variant line"), the 20 spice boxes ----------
   Material from the MATERIAL line, count and capacity from the title or the NOTE, verbatim words.
   Two listings share SKU EL-005-199_IC and state both "9 interior chambers" and "4 chambered": no count (client Q17).
   'Golden Flower' (EL-005-2147): title "9 Partitions" vs NOTE "7 detachable containers": no count (client Q22). */
export const SPEC = {
  'ebony-mesh-handcrafted-table-lamp-in-mango-wood-iron-15-inches-el-003-245': 'Mango wood & Iron · 38.1 cm', // title "In Mango Wood & Iron"; MATERIAL "BASE: Mango Wood SHADE: Iron Mesh"
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058': 'Sheesham Wood · 9 compartments · Capacity 50 ml', // NOTE "Comes with 9 partitions", "nine in-built compartments"; MORE SPECIFICATIONS "Capacity: 50 ml" (the spec line says no "each": only photo -7's baked-in text does)
  'sheesham-wood-square-spice-box-with-spoon-9-containers-el-005-153': 'Sheesham Wood · 9 removable containers', // NOTE "Comes with a spoon & 9 removable containers"
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958': 'Brass · 7 containers · 100 ML', // title
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-40-ml-el-005-839': 'Brass · 7 containers · 40 ML', // title
  'hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752': 'Sheesham Wood · 9 partitions · 80 ML', // title
  'the-dancing-peacock-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-partitions-120-ml-each-el-005-1117': 'Sheesham Wood · 7 partitions · 120 ml each', // title
  'rainbow-owl-motif-spice-box-with-spoon-in-mango-wood-7-detachable-containers-70-ml-el-005-884': 'Mango Wood · 7 detachable containers · 70 ML', // title
  'mystic-owl-block-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-compartments-80-ml-el-005-886': 'Sheesham Wood · 7 compartments · 80 ML', // title
  'exclusivelane-twin-tones-wooden-spice-box-with-spoon-9-fixed-partitions-beech-wood-80-gm-130-gm-el-005-2539': 'Beech Wood · 9 fixed partitions · 80 gm & 130 gm', // title
  'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614': 'Sheesham Wood · 12 containers', // title; PACKAGE CONTENT "1 Box With 12 Containers & 1 Spoon"
  'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753': 'Sheesham Wood · 12 partitions · 90 ML', // title
  'indigo-baagh-wooden-spice-box-with-spoon-7-containers-130-ml-each-hand-enamaled-el-005-2515': 'Mango Wood & Steel · 7 containers · 130 ml each', // MATERIAL "HOLDER: Mango Wood, CONTAINERS: Steel"; title
  'exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml': 'Stainless Steel · 7 containers · 100 ml', // title
  'mughal-hand-etched-spice-box-with-spoon-in-brass-acacia-wood-7-containers-60-ml-el-005-1679': 'Acacia Wood & Brass · 7 containers · 60 ml', // MATERIAL "CONTAINER: Acacia Wood, LID & SPOON: Brass"; title
  'medley-of-masalas-12-container-spice-box-with-spoon-in-teak-wood-el-005-1218': 'Teak Wood · 12 containers', // title
  // Count left out: the title says "9 Partitions", its own NOTE "Comes with 7 detachable containers and a spoon" (fact
  // check, collection round 0). Never pick a side: no count on the card, in search, in the chips or the ?spices= filter
  // (COMPARTMENTS below), client question 22.
  'golden-flower-wooden-spice-box-9-partitions-acacia-wood-80-60-ml-hand-etched': 'Acacia Wood · 80 & 60 ml', // title
  'exclusivelane-masala-blends-handcrafted-spice-box-with-spoon-in-sheesham-wood-6-large-containers-120-ml': 'Sheesham Wood · 6 large containers · 120 ml', // title
  'exclusivelane-sheesham-wood-spice-box-with-floral-work-el-005-199-ic': 'Sheesham Wood', // MATERIAL; count withheld (Q17)
  'burnt-leaf-handcrafted-spice-box-with-spoon-in-mango-sheesham-wood-7-containers-60-ml-el-005-1686': 'Mango & Sheesham Wood · 7 containers · 60 ml', // title
  'sheesham-wood-circular-spice-box-with-floral-work-9-compartments-el-005-199': 'Sheesham Wood', // MATERIAL; count withheld (Q17)
  // Not a spice box: the Warli best-seller (home Best-Sellers card 3). MATERIAL "SHELF: Sheesham Wood, POTS: Terracotta".
  '8-warli-handpainted': 'Sheesham Wood & Terracotta',
  // Not a spice box: title "… Chapati Box In Brass & Mango Wood"; MATERIAL "CONTAINER: Mango Wood, LID: Brass" (both named).
  'floral-etched-handcrafted-chapati-box-in-brass-mango-wood-el-005-960': 'Brass & Mango Wood',
};

/* ---------- Card photos: [main, hover] as manifest indices (1-based, = the -N in the file name) ----------
   Clean photos only: no "LUXURY" stamp, no baked-in text or gift-box graphic, no dark ground in a first row
   (DESIGN-DIRECTION §5 "Images"). Default for products not listed: [1, 2]. Checked by eye on the gallery sheet. */
export const CARD_IMAGE = {
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058': [2, 4], // -2 = the hero and PDP gallery photo (card → gallery View Transition uses the same file); hover -4 (open box, white ground): -7 carries baked-in text
  '14-inch-pyramid-lamp-in-sheesham-wood-el-003-061': [2, 4], // -1 is the dark-ground shot (DESIGN §6); -2 the lit lamp on a beige wall, -4 white ground
  'gayatri-mantra-terracotta-wall-hanging-el-002-019': [2, 1], // -2 light ground; -1 (on a wooden wall) on hover
  'sheesham-wood-square-spice-box-with-spoon-9-containers-el-005-153': [2, 3], // -1 is the "Comes in a Premium Box" graphic
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-40-ml-el-005-839': [5, 6], // -1..-4 carry LUXURY / logo stamps
  'hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752': [2, 3], // -1 is the illustrated gift box
  'the-dancing-peacock-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-partitions-120-ml-each-el-005-1117': [2, 3], // -1 LUXURY stamp
  'golden-flower-wooden-spice-box-9-partitions-acacia-wood-80-60-ml-hand-etched': [1, 3], // -2 is a collage
  // The two EL-005-199 listings share one gallery: the -ic listing shows -5 (lid ajar) and -6 (spices, close), the other
  // keeps -2 (open box) and -3 (closed), so the grid never shows the same photo twice (critic HIGH 2, collection r0).
  'exclusivelane-sheesham-wood-spice-box-with-floral-work-el-005-199-ic': [5, 6], // -1 dark ground; -4, -7 baked-in text
  'sheesham-wood-circular-spice-box-with-floral-work-9-compartments-el-005-199': [2, 3], // -1 LUXURY stamp, dark ground
};

/* Cut-outs on a light GREY studio ground (not white enough for the automatic white-ground check in scripts/img-lib.mjs):
   the card multiplies them onto the jute well like the white-ground shots, so a cool grey square never sits in the warm
   rail. Base names (no size suffix). */
export const GREY_GROUND = [
  'gayatri-mantra-terracotta-wall-hanging-el-002-019-2', // Best-Sellers card 2
  '8-warli-handpainted-1', // Best-Sellers card 3
  // White studio ground, but the open lid touches the top edge, so the automatic border check misses it: the Kitchen
  // card's hover photo (KITCHEN_PICK) is multiplied like its main photo (-4), never a white square in the haldi lane.
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058-6',
  // The two EL-005-199 listings (collection grid): white studio shots whose open lid or crop touches the edge, so the
  // border check reads them as photos and they showed as pure white tiles on the jute grid.
  'sheesham-wood-circular-spice-box-with-floral-work-9-compartments-el-005-199-2',
  'exclusivelane-sheesham-wood-spice-box-with-floral-work-el-005-199-ic-2',
  'exclusivelane-sheesham-wood-spice-box-with-floral-work-el-005-199-ic-5',
  'exclusivelane-sheesham-wood-spice-box-with-floral-work-el-005-199-ic-6',
];

/* ---------- Stall tags (DESIGN-DIRECTION §5 card): karigar collection → art type → material ---------- */
// Karigars as the home page lists them (content/home.md "Shop By Karigars", live order); names = collection titles.
export const KARIGARS = ['suman-ji', 'pragati-ji', 'geeta-ji', 'azaad-ji', 'abdul-ji', 'anwar-ji'];
// Every collection named for a maker (the six above + "Handmade by Geeta"): a product in two of them gets no karigar
// on its tag (6 in stock sit in both suman-ji and handmade-by-geeta; source/missing.md conflict table, client Q16).
export const MAKER_COLLECTIONS = [...KARIGARS, 'handmade-by-geeta'];
// Art forms as the home page lists them ("Indian Art Forms"), with the label used on tags and in the menu.
export const ART_FORMS = [
  ['warli-art', 'Warli Art'], ['madhubani-art', 'Madhubani Art'], ['dhokra-art', 'Dhokra Art'],
  ['pyrography-art', 'Pyrography Art'], ['hand-carved', 'Hand-Carved'], ['hand-etched', 'Hand-Etched'],
];
// Art types read from a title when the product is in no art-form collection (the live collection filter's names).
// The same list reads the product's own title and ART TYPE line when it sits in an art-form collection whose art its own
// words never name ('The Napkin Jaali' Hand Carved, filed only in pyrography-art: "Hand-Carved", lib/catalog.js stallTag).
export const ART_IN_TITLE = [
  [/hand[- ]?engrav(?:ed|ing)/i, 'Hand-Engraved'], [/hand[- ]?etch(?:ed|ing)/i, 'Hand-Etched'], [/hand[- ]?carv(?:ed|ing)/i, 'Hand-Carved'],
  [/hand[- ]?enam[ae]l/i, 'Hand-Enameled'], [/pyrograph/i, 'Pyrography'], [/warli/i, 'Warli'], [/madhubani/i, 'Madhubani'],
];
// How a product's own words name each art-form collection's art (for the check above).
export const ART_NAMED = {
  'warli-art': /warli/i, 'madhubani-art': /madhubani/i, 'dhokra-art': /dhokra/i,
  'pyrography-art': /pyrograph|\bburnt on\b|\bburned on\b/i, /* "carefully burnt on wood" (EL-005-220) */ 'hand-carved': /hand[- ]?carv/i, 'hand-etched': /hand[- ]?etch/i,
};
// Material words for the tag, matched as whole words in the MATERIAL line's values (lib/catalog.js materialWord; the
// title only when a product has no MATERIAL line). Order breaks ties at the same position: specific before generic
// ("Wooden (Engineered)" is Engineered wood, not Wood; "Mango & Sheesham Wood" is both woods, not Mango wood).
// The optional third entry is how a TITLE names that material: "Glasses" is Glass, and "Wood"/"Wooden" names every wood
// (the title-order tie-break in materialWord: "'Wood Forge' Wooden … Shakers With Iron Holder" → the shakers' wood).
const WOODEN = /\bwood(?:en)?\b/i;
const orWood = (re) => new RegExp(`${re.source}|${WOODEN.source}`, 'i');
export const MATERIAL_WORDS = [
  [/\bwooden\s*\(engineered\)|\bengineered\s+wood/i, 'Engineered wood', /\bengineered\b/i], // "Wooden (Engineered)": 5 coasters and trays
  [/\bmango\s*(?:&|and)\s*sheesham\s+wood/i, 'Mango & Sheesham wood', WOODEN], [/\bsheesham\s*(?:&|and)\s*mango\s+wood/i, 'Sheesham & Mango wood', WOODEN], // "Mango and Sheesham Wood" too
  [/\bsheesham\b/i, 'Sheesham', orWood(/\bsheesham\b/)], [/\bmango\b/i, 'Mango wood', orWood(/\bmango\b/)], [/\bteak\b/i, 'Teak', orWood(/\bteak\b/)],
  [/\bacacia\b/i, 'Acacia', orWood(/\bacacia\b/)], [/\bbeech\b/i, 'Beech', orWood(/\bbeech\b/)],
  [/\bbrass\b/i, 'Brass'], [/\bstainless steel\b|\bsteel\b/i, 'Steel'], [/\biron\b/i, 'Iron'], [/\bporcelain\b/i, 'Porcelain'], [/\bceramic\b/i, 'Ceramic'],
  [/\bterracotta\b/i, 'Terracotta'], [/\bglass\b/i, 'Glass', /\bglass(?:es|ware)?\b/i], [/\bmarble\b/i, 'Marble'], [/\bcopper\b/i, 'Copper'], [/\balumin(?:i?um)\b/i, 'Aluminium'],
  [/\bbamboo\b/i, 'Bamboo'], [/\bjute\b/i, 'Jute'], [/\bcane\b/i, 'Cane'], [/\bresin\b/i, 'Resin'], [/\bmetal\b/i, 'Metal'], [/\bwood(?:en)?\b/i, 'Wood', WOODEN],
];
// Parts of a product that hold, carry or close the piece (MATERIAL "TEA GLASSES: Glass, HOLDER: Iron & Mango Wood"):
// their material names the tag only when no other part names one (lib/catalog.js materialWord).
// Parts that decorate the piece (MATERIAL "HOLDER: Sheesham Wood, DHOKRA FIGURINE: Brass"): their material never names
// the tag, even when the other parts are holders or bases (the holder IS the product there). lib/catalog.js materialWord.
export const DECOR_PARTS = /\b(?:figurines?|motifs?|embellishments?|decals?|ornaments?)\b/i;
// Tags fixed by hand where the art sits on a different part than the tag's material would say (fact check, home r2):
// the etched lid is brass, the carved part is the wooden tray. Product's own description lines.
export const TAG = {
  'floral-etched-handcrafted-chapati-box-in-brass-mango-wood-el-005-960': 'Hand-Etched · Brass & Mango wood', // "hand-etched lid", CONTAINER: Mango Wood, LID: Brass
  'golden-flower-wooden-spice-box-9-partitions-acacia-wood-80-60-ml-hand-etched': 'Hand-Etched', // "hand-etched on the lid", LID: Acrylic Sheet with Brass Handle
  'old-fashioned-martban-ceramic-salt-pepper-shaker-set-with-sheesham-wooden-hand-carved-tray-el-005-402': 'Hand-Carved', // carving on the Sheesham tray; shakers Ceramic
  // lamps whose title names both body materials ("…Table Lamp In Mango Wood & Iron"; MATERIAL "BASE: Mango Wood SHADE: Iron Mesh")
  'ebony-mesh-handcrafted-table-lamp-in-mango-wood-iron-15-inches-el-003-245': 'Mango wood & Iron',
};
export const SECONDARY_PARTS = /^(?:holders?|stands?|trays?|lids?|caps?|bases?|frames?|shel(?:f|ves)|handles?|knobs?|spoons?|corks?|stoppers?|chains?|hooks?|rings?|brackets?|hangers?|clips?|legs?|wires?|strings?|ropes?)$/i;
// Material collections (home "Shop The Best Material Based Crafts", menu): handle, the store's own title.
export const MATERIALS = ['all-wood', 'all-terracotta', 'all-brass', 'all-ceramic'];
// Where a material collection is listed AS a material (header mega menu, phone drawer, home "Or by what it is made of"),
// the store menu's own label wins over a collection title that does not name the material: all-terracotta is titled
// "Choose लोकल" (collections.json) and labelled "Terracotta" under the menu's Materials (navigation.json).
export const MATERIAL_LABEL = { 'all-terracotta': 'Terracotta' };

/* ---------- Header menu (DESIGN-DIRECTION §5 Shell): 7 items, sub-links from navigation.json in its live order ----------
   Labels are navigation.json's; counts are computed in-stock counts (lib/catalog.js). Seasonal stores, sale pages and
   collections that list the whole catalogue (decorative-hangings, red-chevrons: 890 each) are left out. */
export const MENU = [
  { label: 'Dining', handle: 'all-kitchen-dining', groups: [
    ['Drinkware', ['coffee-mugs', 'tea-cups', 'tea-glasses', 'jugs-kettles', 'kullads']],
    ['Kitchen Storage', ['spice-boxes', 'jars-containers', 'oil-bottles', 'tea-boxes', 'kitchen-storage']],
    ['Serveware', ['dinner-sets', 'dinner-plates', 'serving-bowls', 'dining-bowl-katoris', 'quarter-plates', 'serving-platters']],
    ['Tableware', ['pickle-holders', 'salt-pepper-shakers', 'cutlery-holders', 'coasters', 'tableware']],
  ] },
  { label: 'Lighting', handle: 'all-lighting', groups: [
    ['Lamps', ['table-lamps', 'pendant-lamps', 'chandeliers', 'all-lamps']],
    ['Tea Lights & Diffusers', ['tea-lights', 'aroma-diffusers', 'pillar-candles', 'diyas']],
  ] },
  { label: 'Decor', handle: 'all-decor', groups: [
    ['Wall Decor', ['wall-hangings', 'spiritual-hangings', 'key-holders', 'wall-plates', 'wall-decor']],
    ['Showpieces & Idols', ['showpieces', 'ganesha-idols', 'decorative-vases', 'terracotta-vases', 'ceramic-vases']],
    ['More Decor', ['pooja-essentials', 'decorative-bells', 'desk-accessories', 'bathroom-sets']],
  ] },
  { label: 'Garden', handle: 'all-garden', groups: [
    ['Pots & Planters', ['table-planters', 'wall-planters', 'hanging-planters', 'magnetic-planters', 'pots-planters']],
    ['Garden Decor', ['garden-decor', 'hangings', 'bird-house-and-feeder', 'wind-chimes']],
  ] },
  { label: 'Gifting', handle: 'gifting', pages: [
    ['Corporate Gifting', '/pages/corporate-gifting'], ['Wedding Gifts', '/pages/wedding-gifts'], ['Housewarming Gifts', '/pages/housewarming-gifts'],
  ] },
  { label: 'Karigars', handle: 'artisan', list: 'karigars' },
  { label: 'Art forms', handle: 'art-forms', list: 'art-forms' },
];
/** Search suggestions (DESIGN-DIRECTION §5 Shell "Search"). */
export const SEARCH_SUGGESTIONS = ['Spice boxes', 'Warli', 'Table lamps', 'Brass'];


/* =====================================================================================================
   HOME (DESIGN-DIRECTION §5 Home). Every entry is [product handle, photo index] or a handle: the photo is that
   product's own (manifest index = the -N of the file), in stock, bright and clean (no "LUXURY" stamp, no dark ground,
   no baked-in text). Checked by eye on contact sheets of source/assets/web/products, 2026-11-23.
   ===================================================================================================== */
/** The hero product: first in Best-Sellers, "67 reviews" (home.md). Photo -2: spices on jute (the LCP). */
export const HERO = ['sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058', 2];

/* ---------- "Into the Lane" street (§4.1 "What fills the street"). near: the row beside the hero (phone uses the
   first, desktop all 3). rows: the four boards; phone uses the first 2 of each, desktop all 4 (9 / 19 photos). ---------- */
export const LANE_STREET = {
  near: [
    ['twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614', 1], // 'Twelve Blends', top-down on sheesham
    ['hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753', 1],
    ['exclusivelane-masala-blends-handcrafted-spice-box-with-spoon-in-sheesham-wood-6-large-containers-120-ml', 1],
  ],
  rows: [
    { word: 'Kitchen', tint: 'haldi', photos: [ // spice boxes, then jars
      ['hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752', 2],
      ['golden-flower-wooden-spice-box-9-partitions-acacia-wood-80-60-ml-hand-etched', 1],
      ['old-martaban-multi-purpose-ceramic-pickle-chutney-jar-set-holder-non-air-tight-set-of-7-120-ml-hand-painted', 1],
      ['medley-of-masalas-12-container-spice-box-with-spoon-in-teak-wood-el-005-1218', 1],
    ] },
    { word: 'Karigars', tint: 'neel', photos: [ // pieces from four karigar collections, never faces (the six faces appear together in the karigars lane)
      ['shades-of-a-leaf-hand-painted-ceramic-multi-purpose-jars-with-lids-holders-set-of-4-220-ml-el-005-1128', 1], // suman-ji
      ['mughal-roots-floral-hand-painted-ceramic-planter-pots-set-of-2-el-021-081', 1], // abdul-ji
      ['the-warli-tales-hand-painted-terracotta-wall-plates-wall-decor-8-inch-set-of-2-red-el-002-204', 1], // pragati-ji
      ['exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml', 1], // anwar-ji
    ] },
    { word: 'Art forms', tint: 'mitti', photos: [ // Warli, Madhubani, Dhokra, Pyrography (each in that art-form collection)
      ['in-key-geneous-warli-hand-painted-wooden-key-holder-with-dhokra-art-el-012-062', 1], // warli-art
      ['the-madhubani-tales-hand-painted-terracotta-wall-plates-wall-decor-8-inch-set-of-2-white-orange-el-002-210', 1], // madhubani-art
      ['brass-y-on-wood-warli-hand-painted-dhokra-towel-holder-in-sheesham-wood-el-022-010', 1], // dhokra-art
      ['diamond-geometrica-multiutility-tea-box-3-sections-sheesham-wood-pyrographed-el-005-1748', 1], // pyrography-art
    ] },
    { word: 'Gifts', tint: 'patta', photos: [ // all four sit in the `gifting` collection
      ['the-hut-curved-serving-hand-painted-ceramic-bowls-set-of-2-el-005-468', 1],
      ['happy-fish-handmade-garden-decorative-hanging-in-terracotta-set-of-2-el-021-026', 1],
      ['the-flowy-flora-mughal-hand-painted-ink-blue-decorative-ceramic-oil-bottle-1000-ml-el-005-490', 1], // (the woven-mat plates photo is 56 KB at 480 px: kept for the Gifts tile, not the street budget)
      ['the-hut-morning-companions-hand-painted-ceramic-tea-coffee-cups-set-of-6-el-005-459', 1],
    ] },
  ],
};

/* ---------- "Pick a lane": the six home-page category circles (home.md "Shop By Category"), with the photo of an
   in-stock product of that collection. Counts are computed (in-stock) at render. ---------- */
export const PICK_A_LANE = [
  ['spice-boxes', 'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614', 2],
  ['jars-containers', ''], // '' = the collection's first in-stock product, its first photo
  ['coffee-mugs', 'exclusivelane-gaj-bagh-decal-ceramic-tea-coffee-mugs-set-of-4-330-ml-microwave-safe-handcrafted-el-005-2606', 1], // the first two listings show a gift box
  ['table-lamps', 'exclusivelane-natural-blend-decorative-table-lamp-in-mango-wood-40-9-cm-without-bulb-handcrafted-el-003-557', 1], // bright sage wall (the first listing's photo is dim)
  ['pendant-lamps', ''],
  ['dinner-sets', ''],
];
/** The wider lanes under the grid (menu labels; in-stock counts at render). */
export const WIDE_LANES = [
  ['all-kitchen-dining', 'Dining'], ['all-lighting', 'Lighting'], ['all-decor', 'Decor'], ['all-garden', 'Garden'], ['best-sellers', 'Best-Sellers'],
];

/* ---------- Best-Sellers rail: the home page's own order first (home.md "Best-Sellers"), then the collection's order ---------- */
export const HOME_BEST_FIRST = [
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058', // "Spice Box With Spoon In Sheesham Wood 67 reviews"
  'gayatri-mantra-terracotta-wall-hanging-el-002-019', // "Gayatri Mantra Terracotta Wall Hanging 8 reviews"
  '8-warli-handpainted', // "8 Terracotta Warli Handpainted Pots With Sheesham Wooden Frame Wall Hanging 9 reviews"
  '14-inch-pyramid-lamp-in-sheesham-wood-el-003-061', // "35.6 cm Pyramid Table Lamp In Sheesham Wood 36 reviews"
  'old-martaban-multi-purpose-ceramic-pickle-chutney-jar-set-holder-non-air-tight-set-of-7-120-ml-hand-painted', // "'Old Martaban' …"
];
export const HOME_BEST_COUNT = 10;

/* ---------- KITCHEN lane rail: 8 spice boxes (DESIGN §5 Home #6), in this order ----------
   KITCHEN_PICK: the best-seller's photo -2 is already the hero and Best-Sellers card 1, so its Kitchen card shows -4 (the
   open box with spices, white ground) and -6 (empty compartments) on hover. */
export const KITCHEN_PICK = { 'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058': [4, 6] };
export const HOME_KITCHEN = [
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058',
  'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614',
  'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753',
  'hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752',
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958', // 'Mandala-Etched'
  'indigo-baagh-wooden-spice-box-with-spoon-7-containers-130-ml-each-hand-enamaled-el-005-2515',
  'the-dancing-peacock-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-partitions-120-ml-each-el-005-1117',
  'exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml',
];
/* Compartments per spice box, from the title or the NOTE (the same lines as SPEC above). The two EL-005-199 listings
   (client Q17) and 'Golden Flower' (title 9 vs NOTE 7, client Q22) are left out. Home teaser chips ("9 · 4 boxes") and
   the collection's "How many spices?" chips and ?spices= deep links count from this. */
export const COMPARTMENTS = {
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058': 9,
  'sheesham-wood-square-spice-box-with-spoon-9-containers-el-005-153': 9,
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958': 7,
  'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-40-ml-el-005-839': 7,
  'hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752': 9,
  'the-dancing-peacock-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-partitions-120-ml-each-el-005-1117': 7,
  'rainbow-owl-motif-spice-box-with-spoon-in-mango-wood-7-detachable-containers-70-ml-el-005-884': 7,
  'mystic-owl-block-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-compartments-80-ml-el-005-886': 7,
  'exclusivelane-twin-tones-wooden-spice-box-with-spoon-9-fixed-partitions-beech-wood-80-gm-130-gm-el-005-2539': 9,
  'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614': 12,
  'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753': 12,
  'indigo-baagh-wooden-spice-box-with-spoon-7-containers-130-ml-each-hand-enamaled-el-005-2515': 7,
  'exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml': 7,
  'mughal-hand-etched-spice-box-with-spoon-in-brass-acacia-wood-7-containers-60-ml-el-005-1679': 7,
  'medley-of-masalas-12-container-spice-box-with-spoon-in-teak-wood-el-005-1218': 12,
  'exclusivelane-masala-blends-handcrafted-spice-box-with-spoon-in-sheesham-wood-6-large-containers-120-ml': 6,
  'burnt-leaf-handcrafted-spice-box-with-spoon-in-mango-sheesham-wood-7-containers-60-ml-el-005-1686': 7,
};

/* ---------- KARIGARS lane: the collection photo of each karigar (source/assets/web/brand/karigar-<handle>.webp,
   1080 px; Geeta Ji 988 × 1080) and where the face sits, so the 4:5 shopfront crop never cuts it. Names and counts
   come from collections.json; nothing else is known about them (missing.md: no biography, village or quote). ---------- */
export const KARIGAR_PHOTO = {
  'suman-ji': { pos: '60% 20%', w: 1080, h: 1080, alt: 'Suman Ji hand-painting a vase' }, // what the photo shows; no source names her craft
  'pragati-ji': { pos: '55% 15%', w: 1080, h: 1080, alt: 'Pragati Ji painting a pot on a wheel' },
  'geeta-ji': { pos: '40% 10%', w: 988, h: 1080, alt: 'Geeta Ji painting with a brush' },
  'azaad-ji': { pos: '55% 15%', w: 1080, h: 1080, alt: 'Azaad Ji at work' },
  'abdul-ji': { pos: '50% 10%', w: 1080, h: 1080, alt: 'Abdul Ji at work' },
  'anwar-ji': { pos: '100% 10%', w: 1080, h: 1080, alt: 'Anwar Ji at work' },
};

/* ---------- ART FORMS index: one piece per art form (a product in that collection), and the collection's own origin
   words where it states them (collections.json description_text). Only Warli and Madhubani state a place. ---------- */
export const ART_INDEX = [
  { handle: 'warli-art', name: 'Warli', suffix: 'Art', origin: 'North Sahyadri Range in Maharashtra', // "The beautiful tribal art form of Warli coming from the North Sahyadri Range in Maharashtra …"
    piece: ['8-warli-handpainted', 1] }, // the store's Warli best-seller (home.md, 9 reviews), light ground
  { handle: 'madhubani-art', name: 'Madhubani', suffix: 'Art', origin: 'Mithila region', // "Coming from the Mithila region, Madhubani art is a famous art form in India."
    piece: ['the-madhubani-tales-hand-painted-terracotta-wall-plates-wall-decor-8-inch-set-of-2-white-orange-el-002-210', 1] },
  { handle: 'dhokra-art', name: 'Dhokra', suffix: 'Art', origin: '',
    piece: ['brass-people-on-teak-wood-warli-hand-painted-key-holder-with-dhokra-art-4-hooks-el-012-055', 1] },
  { handle: 'pyrography-art', name: 'Pyrography', suffix: 'Art', origin: '',
    piece: ['diamond-geometrica-multiutility-tea-box-3-sections-sheesham-wood-pyrographed-el-005-1748', 1] },
  { handle: 'hand-carved', name: 'Hand-Carved', suffix: '', origin: '',
    piece: ['mystic-owl-block-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-compartments-80-ml-el-005-886', 1] },
  { handle: 'hand-etched', name: 'Hand-Etched', suffix: '', origin: '',
    piece: ['floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958', 1] },
];

/* ---------- "Where's it from?": product pages that carry the largest verbatim review counts (REVIEWS above) ---------- */
export const PROOF_PRODUCTS = [
  'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058', // 67
  'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614', // 38
  '14-inch-pyramid-lamp-in-sheesham-wood-el-003-061', // 36
  'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753', // 32
];

/* ---------- GIFTS lane tiles: label, live path, and a photo of an in-stock product from a category that page itself
   lists (pages__wedding-gifts.md "DINNER SETS", pages__housewarming-gifts.md "WALL PLATES",
   pages__corporate-gifting.md "Bookends"); the Gifting tile shows a product of the `gifting` collection. ---------- */
export const GIFT_TILES = [
  { label: 'Gifting', live: '/collections/gifting', count: 'gifting', piece: ['the-hut-family-hand-painted-ceramic-quarter-plates-7-inch-set-of-6-el-005-462', 1] },
  { label: 'Wedding gifts', live: '/pages/wedding-gifts', piece: ['badamwari-bagheecha-hand-painted-ceramic-dinner-side-quarter-plates-with-dinner-katoris-12-pieces-serving-for-4-microwave-safe-el-005-1443', 1] }, // in dinner-sets
  { label: 'Housewarming gifts', live: '/pages/housewarming-gifts', piece: ['exclusivelane-mughal-heritage-decorative-wall-plates-wall-decor-hanging-30-5-cm-set-of-3-iron-hand-enameled-el-002-349', 1] }, // in wall-plates (the red Warli plates are already a lane stall)
  { label: 'Corporate gifting', live: '/pages/corporate-gifting', piece: ['wooden-engraved-carved-tree-of-life-book-end-el-007-020', 1] }, // in bookends
];

/* =====================================================================================================
   COLLECTION (spice-boxes): DESIGN-DIRECTION §5 Collection, CRO-SPEC C1–C9. Render-time only.
   ===================================================================================================== */
/* "Which box is mine?" (Coll #4): the chip groups. Compartments come from COMPARTMENTS above (the two EL-005-199
   listings have none: client Q17), materials from lib/catalog.js materialsOf (the MATERIAL line), art from artsOf (the
   product's own title / ART TYPE line / art-form collection), prices from price_min. Budget bands as the direction
   sets them (₹999–1,499 · ₹1,500–2,499 · ₹2,500+). */
export const CHOOSER = {
  spices: [6, 7, 9, 12],
  materials: [ // key (materialsOf), label, swatch: a crop of a box's own card photo (-160 file), focus point in %
    ['sheesham', 'Sheesham', 'mystic-owl-block-hand-carved-spice-box-with-spoon-in-sheesham-wood-7-compartments-80-ml-el-005-886-1', '38% 22%'], // the carved sheesham lid
    ['brass', 'Brass', 'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958-1', '28% 50%'], // the etched brass lid
    ['mango', 'Mango', 'rainbow-owl-motif-spice-box-with-spoon-in-mango-wood-7-detachable-containers-70-ml-el-005-884-1', '33% 28%'], // the mango-wood lid
    ['acacia', 'Acacia', 'golden-flower-wooden-spice-box-9-partitions-acacia-wood-80-60-ml-hand-etched-1', '21% 57%'], // the acacia rim
    ['teak', 'Teak', 'medley-of-masalas-12-container-spice-box-with-spoon-in-teak-wood-el-005-1218-1', '13% 50%'], // the teak frame
    ['beech', 'Beech', 'exclusivelane-twin-tones-wooden-spice-box-with-spoon-9-fixed-partitions-beech-wood-80-gm-130-gm-el-005-2539-1', '23% 30%'], // the beech frame
    ['steel', 'Steel', 'exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml-1', '24% 30%'], // the etched steel lid
  ],
  budget: [['low', 999, 1499], ['mid', 1500, 2499], ['high', 2500, Infinity]],
  arts: ['Hand-Carved', 'Hand-Etched', 'Hand-Engraved', 'Hand-Enameled', 'Pyrography'], // the live filter's names (collections__spice-boxes.md)
  // Sort "Best selling": the order of the store's own automated "Best selling products" collection
  // (collections.json `best-selling-collection`, every in-stock product). "Featured" is the spice-boxes collection order.
  // "Newest" is left out: products.json has no creation date (published_at moves when a product is republished).
  bestCollection: 'best-selling-collection',
};

/* "Side by side" (Coll #7): six boxes, every value read from that product's own description (products.json), quoted
   as the description words it. Material: the MATERIAL line (lib/catalog.js materialLine), price and review count from
   their usual places. Capacity is the "Capacity:" line of MORE SPECIFICATIONS ("50 ml", never "50 ml each" where the box's
   words do not say each; "45 ml each" and "100 ml each" where they do: "Each Container: 45 ml", "100 ML each").
   Size: "Dimensions (Max-L x W x H)". Weight: PRODUCT WEIGHT. */
export const COMPARE = [
  { handle: 'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058', name: 'Spice Box With Spoon',
    holds: '9 in-built compartments', // "with nine in-built compartments in the main box"
    capacity: '50 ml', // "Capacity: 50 ml"
    size: '20.3 × 20.3 × 5.1 cm', // "20.3 cm x 20.3 cm x 5.1 cm"
    weight: '721 grams', // "PRODUCT WEIGHT: 721 grams"
    lid: 'Glass', // "Complete with an attached glass lid for easy viewing"
  },
  { handle: 'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614', name: "'Twelve Blends'",
    holds: '12 detachable containers', // "Comes with 12 detachable containers (45 ML)"
    capacity: '45 ml each', // "Capacity: Each Container: 45 ml"; "12 detachable containers (45 ML)"
    size: '25.1 × 19.6 × 5.3 cm', // "25.1 cm x 19.6 cm x 5.3 cm"
    weight: '1186 grams', // "PRODUCT WEIGHT: 1186 grams"
    lid: 'Glass, metallic lock', // "Comes with a see-through lid made of glass." "Comes with a metallic lock on the front."
  },
  { handle: 'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753', name: 'Hand Engraved Rectangular',
    holds: '12 non-detachable compartments', // "comprising of twelve non-detachable compartments"
    capacity: '90 ml each', // "Comes with 12 non-detachable containers of 90 ML each." ("Capacity: 90 ml" is per container)
    size: '26.4 × 20.3 × 6.4 cm', // "26.4 cm x 20.3 cm x 6.4 cm"
    weight: '960 grams', // "PRODUCT WEIGHT: 960 grams"
    lid: 'Glass, metallic lock', // "a non-detachable glass lid with a metallic lock"
  },
  { handle: 'hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752', name: 'Hand Engraved Square',
    holds: '9 non-detachable compartments', // "comprising of nine non-detachable compartments"
    capacity: '80 ml each', // "Comes with 9 non-detachable compartments of 80 ML each." ("Capacity: 80 ml" is per compartment)
    size: '20.3 × 20.3 × 6.4 cm', // "20.3 cm x 20.3 cm x 6.4 cm"
    weight: '710 grams', // "PRODUCT WEIGHT: 710 grams"
    lid: 'Glass, metallic lock', // "a non-detachable glass lid with a metallic lock"
  },
  { handle: 'floral-etched-handcrafted-spice-box-in-brass-with-spoon-7-containers-100-ml-el-005-958', name: "'Mandala-Etched'",
    holds: '7 detachable containers', // "Comes with 7 detachable containers of 100 ML each."
    capacity: '100 ml each', // "Capacity: CONTAINERS: 100 ml"; "7 detachable containers of 100 ML each."
    size: '20.7 × 20.7 × 6.7 cm', // "20.7 cm x 20.7 cm x 6.7 cm"
    weight: '1120 grams', // "PRODUCT WEIGHT: 1120 grams"
    lid: 'Brass, hand-etched', // "handcrafted in pure brass" · "the lid depicts a beautiful hand-etched floral pattern"
  },
  { handle: 'exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml', name: "'Floral Hand-Etched'",
    holds: '7 removable containers', // "Comes with 7 removable containers and a spoon."
    capacity: '100 ml each', // "Comes with 7 removable containers of 100 ml each." ("Capacity: 100 ml" is per container)
    size: '20.5 × 20.5 × 10.4 cm', // "20.5 cm x 20.5 cm x 10.4 cm"
    weight: '960 grams', // "PRODUCT WEIGHT: 960 grams"
    lid: 'Steel, floral-etched', // MATERIAL "Stainless Steel" · "Depicts floral-etched on the lid of the spice box."
  },
];

/* "Next lane" (Coll #9): the sibling shelves the spice boxes sit beside in the Dining menu (navigation.json "Kitchen
   Storage": Spice Boxes, Oil Bottles, Jars & Containers), each with a bright photo of one of its own in-stock pieces. */
export const NEXT_LANES = [
  { handle: 'jars-containers', tint: 'mitti', photo: 'hand-painted-floral-ceramic-storage-jars-and-containers-set-of-4-airtight-410-ml-el-005-1532-1-w1200' },
  { handle: 'oil-bottles', tint: 'neel', photo: 'blue-melody-decorative-ceramic-oil-bottle-230-ml-hand-painted-el-005-2134-1-w1200' },
  { handle: 'kitchen-storage', tint: 'patta', photo: 'old-martaban-multi-purpose-ceramic-pickle-chutney-jar-set-holder-non-air-tight-set-of-7-120-ml-hand-painted-1' },
];

/* Collection FAQ (Coll #8): the collection page's own three questions (collections__spice-boxes.md "FAQS About Indian
   Spice Box"), answers cut to their own sentences: the SEO sentences between them ("Buy the best spice boxes…",
   "ExclusiveLane offers an impressive collection…") are left out, and "…" marks a cut inside a sentence. The cleaning
   question is asked in plain words (the page's "How do you clean a wood masala Dabba online?"). */
export const COLL_FAQ = [
  { q: 'What spices go in an Indian spice box?', // "1. What spices go in an Indian Spice Box?"
    a: ['When deciding what must go inside a masala box wooden, the best way is to fill them with spices that come most handy to you while cooking.',
      'Some of the most popular spices are- turmeric, cumin seeds or powder, salt, red chilli powder, garam masala powder, coriander powder, and mustard seeds.',
      'Still, it is highly recommended that you add the spices you will use more frequently.'] },
  { q: 'How do you clean a wooden spice box?', // "2. How do you clean a wood masala Dabba online?"
    a: ['Since these beautiful spice boxes are by exclusive lane and carefully curated with natural wood, the brown colour visible is actually the natural colour of the wood. On top of it, the significant shine visible on these spice boxes is because of the natural oils.',
      'Therefore, the best way to clean a spice box … is by wiping it with the help of a dry clean cloth.',
      'Although, it is advised that you refrain from cleaning your spice box if you have to, then use a clean wet cloth to clean out all the content gently.'] },
  { q: 'What is the best way to store spices?', // "3. What is the best way to store spices?"
    a: ['Since they are such an essential part of your cooking experience, it is best to store them in neatly organized spice boxes.'] },
];
