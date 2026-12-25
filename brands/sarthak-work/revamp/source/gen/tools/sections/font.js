// B612 Mono Bold, inlined because a font file would fail the expected-files check in test-isolation.js. Subset to the
// words this face sets on every page: wordmark, ETA words, all dates, digits, the H2s (§2). A glyph outside it, such as one
// in a future drawer title, falls back to ui-monospace for that letter, so nothing breaks.
// Licence: font/OFL.txt (SIL OFL 1.1, no Reserved Font Name). The copyright stays in the font's name table.
// Drop rule (§2): if mobile LCP passes 1.3 s or CLS leaves 0, set FONT_FACE to ''. The stack falls back to ui-monospace.
// Rebuilt with (needs fonttools and brotli). The source drops to 1000 units per em and loses its hint tables first; the
// font has no tnum or kern, and is mono anyway:
//   from fontTools.ttLib import TTFont; from fontTools.ttLib.scaleUpem import scale_upem
//   f = TTFont('B612Mono-Bold.ttf'); [f.__delitem__(t) for t in ('fpgm','prep','cvt ','LTSH','VDMX','hdmx','DSIG','gasp')]
//   scale_upem(f, 1000); f.save('u1000.ttf')
//   pyftsubset u1000.ttf --layout-features='' --no-hinting --desubroutinize --name-IDs=0,1,2,13,14 --flavor=woff2 \
//     --output-file=B612Mono-Bold.subset.woff2 --text='Sarthak.Work Today Tomorrow Next week This week Past ETA Done Queued Week of Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec Mon Tue Wed Thu Fri Sat Sun 0123456789 All projects What lands when Brand by brand'
import fs from 'node:fs';

const woff2 = fs.readFileSync(new URL('./font/B612Mono-Bold.subset.woff2', import.meta.url));
// block, not swap: the data is already in the page, and a swap from the narrower fallback would be a layout shift.
export const FONT_FACE = `@font-face{font-family:"B612M";src:url(data:font/woff2;base64,${woff2.toString('base64')}) format("woff2");font-weight:700;font-style:normal;font-display:block}`;
