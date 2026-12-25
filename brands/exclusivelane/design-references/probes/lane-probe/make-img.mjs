import { createRequire } from 'node:module'; const sharp = createRequire(process.cwd() + '/package.json')('sharp');
const S = 'clients/exclusivelane/source/assets/web/';
const out = process.argv[2];
const street = [
 'products/exclusivelane-masala-blends-handcrafted-spice-box-with-spoon-in-sheesham-wood-6-large-containers-120-ml-1-w1200.webp',
 'products/hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753-1-w1200.webp',
 'products/indigo-baagh-wooden-spice-box-with-spoon-7-containers-130-ml-each-hand-enamaled-el-005-2515-1-w1200.webp',
 'products/exclusivelane-tree-of-life-handcrafted-spice-box-with-spoon-in-teak-wood-12-containers-55-ml-1-w1200.webp',
 'products/art-of-warli-ceramic-tea-coffee-mugs-with-wooden-tray-set-of-2-300-ml-handcrafted-el-005-2059-1-w1200.webp',
 'products/art-of-warli-multi-purpose-ceramic-pickle-chutney-jar-set-with-wooden-holder-non-air-tight-set-of-3-280-ml-handcrafted-el-005-2026-1-w1200.webp',
 'products/8-warli-handpainted-1.webp',
 'products/badamwari-bagheecha-hand-painted-ceramic-dinner-bowls-katoris-set-of-6-220-ml-microwave-safe-el-005-1433-1-w1200.webp',
 'products/abstract-mosaic-hand-painted-decorative-table-lamp-in-mango-wood-12-8-inches-el-003-493-1-w1200.webp',
 'products/arabian-nights-hand-painted-ceramic-tea-coffee-mug-240-ml-microwave-safe-el-005-1824-1-w1200.webp',
 'products/amber-teal-hand-glazed-studio-pottery-dinner-plates-in-ceramic-set-of-2-microwave-safe-el-005-836-1-w1200.webp',
 'products/exclusivelane-floral-hand-etched-spice-box-with-spoon-in-stainless-steel-7-containers-100-ml-1-w1200.webp',
];
let tot = 0;
for (const [i, f] of street.entries()) { const b = await sharp(S + f).resize(480).webp({ quality: 68 }).toFile(`${out}/s${i}.webp`); tot += b.size; }
console.log('street 12 @480 KB', Math.round(tot / 1024));
const h = await sharp(S + 'products/sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058-2.webp').resize(960).webp({ quality: 68 }).toFile(`${out}/hero.webp`);
console.log('hero 960 KB', Math.round(h.size / 1024));
