// The painted room (V3, SD-003): one scene for wide screens and one for phones, each with its own image size, the
// things you can click (image pixels), where the pictures hang, and where the idle motion sits.
// A quad is [TL, TR, BR, BL]; a box is [x, y, w, h]. Every number was measured on the painting itself
// (design/sd-003/GEOMETRY.md: flood-filled screen and aperture bounds, gridded crops for the rest). Nothing is reused from V2.
import { narrow } from './lib.js';

// ----- Desktop painting: intake/room-v3/room-final-3frames.png, 5468 × 3072 (room-final.png with the lower-left frame,
// which his head crossed, taken off the wall; three frames hang on the desktop, four on the phone) -----
const desk = {
  id: 'desk', W: 5468, H: 3072,
  src: { main: '/img/room/room.webp', srcset: '/img/room/room-1920.webp 1920w, /img/room/room.webp 3840w' },
  alt: 'An illustration of Sarthak sitting in his room, facing you from a black and red gaming chair: a monitor and an open laptop on the desk beside him, a steaming coffee mug, a pegboard of pinned cards, four picture frames on the wall and a large TV on the right.',
  focus: { x: 2734, y: 1536 },
  doors: [
    { id: 'monitor', label: 'Open the desktop', box: [1620, 1010, 905, 690], quad: [[1651, 1047], [2461, 1047], [2461, 1499], [1651, 1499]], to: { os: 'projects' }, fit: 0.9 },
    { id: 'laptop', label: 'Creative Lab', box: [600, 1355, 590, 380], quad: [[625, 1382], [996, 1372], [1028, 1617], [655, 1637]], to: { lab: true }, fit: 0.7 },
    { id: 'pegboard', label: 'On the desk right now', box: [520, 475, 800, 715], to: { card: 'board' }, fit: 0.64 },
    { id: 'frames', label: 'Work on the wall', box: [2800, 370, 860, 890], to: { card: 'gallery' }, fit: 0.62 },
    { id: 'tv', label: 'About my work · film', box: [3995, 595, 1140, 780], to: { tv: true }, fit: 0.93 },
    { id: 'me', label: 'Hi, I am Sarthak', box: [2980, 990, 480, 900], to: { os: 'about' }, fit: 0.6 },
    { id: 'mug', label: 'Story Time', box: [2460, 1540, 170, 160], to: { story: true }, fit: 0.35 },
    { id: 'phone', label: 'Say hi', box: [1225, 1660, 180, 80], to: { card: 'phone' }, fit: 0.3 },
    { id: 'notebooks', label: 'My path', box: [1460, 1640, 290, 100], to: { os: 'path' }, fit: 0.4 },
    { id: 'beanbag', label: 'About my work · film', box: [4140, 2216, 1245, 856], to: { tv: true }, fit: 0.93 },
  ],
  tv: { quad: [[4036, 622], [5107, 622], [5107, 1351], [4036, 1351]] },
  monitor: { quad: [[1651, 1047], [2461, 1047], [2461, 1499], [1651, 1499]] },
  // Mat apertures, measured. Tall ≈ 0.65, landscape ≈ 1.44; the frame assets are cut to those shapes.
  frames: [
    { gallery: 'burj', quad: [[2883, 454], [3082, 454], [3082, 761], [2883, 761]] },
    { gallery: 'aipreneurs', quad: [[3294, 443], [3579, 443], [3579, 639], [3294, 639]] },
    { gallery: 'rohit-page', quad: [[3386, 851], [3591, 851], [3591, 1168], [3386, 1168]] },
  ],
  pins: [
    [[600, 592], [744, 592], [744, 787], [600, 787]],
    [[850, 592], [994, 592], [994, 791], [850, 791]],
    [[1075, 587], [1223, 587], [1223, 784], [1075, 784]],
    [[602, 918], [751, 918], [751, 1118], [602, 1118]],
    [[849, 908], [991, 908], [991, 1101], [849, 1101]],
    [[1081, 920], [1223, 920], [1223, 1111], [1081, 1111]],
  ],
  steam: [2500, 1370, 110, 190],
  character: { box: [2315, 914, 1333, 1931], src: '/img/room/character.webp' }, // intake/room-v3/character-cutout.png, registered to the painting
  eyes: null, // eyes-closed frame not produced (budget); see GENERATION.md §8
};

// ----- Phone painting: intake/room-v3/room-phone-final.png, 3072 × 5504 -----
const phone = {
  id: 'phone', W: 3072, H: 5504,
  src: { main: '/img/room/room-phone.webp', srcset: '/img/room/room-phone-720.webp 720w, /img/room/room-phone.webp 1440w' },
  alt: 'An illustration of Sarthak sitting in his room, facing you from a black and red gaming chair beside his desk: a large TV above, four picture frames and a pegboard on the wall, a monitor, an open laptop and a steaming mug on the desk.',
  focus: { x: 1536, y: 2900 },
  doors: [
    { id: 'monitor', label: 'Open the desktop', box: [1075, 2795, 930, 665], quad: [[1095, 2812], [1990, 2812], [1990, 3297], [1095, 3297]], to: { os: 'projects' }, fit: 0.9 },
    { id: 'laptop', label: 'Creative Lab', box: [110, 3140, 610, 400], quad: [[132, 3160], [540, 3153], [599, 3444], [163, 3469]], to: { lab: true }, fit: 0.7 },
    { id: 'pegboard', label: 'On the desk right now', box: [137, 1828, 895, 802], to: { card: 'board' }, fit: 0.64 },
    { id: 'frames', label: 'Work on the wall', box: [1960, 1700, 945, 995], to: { card: 'gallery' }, fit: 0.62 },
    { id: 'tv', label: 'About my work · film', box: [740, 476, 1595, 1010], to: { tv: true }, fit: 0.93 },
    { id: 'me', label: 'Hi, I am Sarthak', box: [2350, 2820, 650, 1000], to: { os: 'about' }, fit: 0.6 },
    { id: 'mug', label: 'Story Time', box: [1960, 3360, 175, 145], to: { story: true }, fit: 0.35 },
    { id: 'phone', label: 'Say hi', box: [755, 3470, 170, 70], to: { card: 'phone' }, fit: 0.3 },
    { id: 'notebooks', label: 'My path', box: [980, 3430, 335, 115], to: { os: 'path' }, fit: 0.4 },
    { id: 'beanbag', label: 'About my work · film', box: [1741, 4612, 1331, 892], to: { tv: true }, fit: 0.93 },
  ],
  tv: { quad: [[753, 490], [2321, 490], [2321, 1471], [753, 1471]] },
  monitor: { quad: [[1095, 2812], [1990, 2812], [1990, 3297], [1095, 3297]] },
  frames: [
    { gallery: 'burj', quad: [[2045, 1793], [2272, 1793], [2272, 2145], [2045, 2145]] },
    { gallery: 'aipreneurs', quad: [[2501, 1781], [2824, 1781], [2824, 2004], [2501, 2004]] },
    { gallery: 'opus', quad: [[2057, 2383], [2375, 2383], [2375, 2608], [2057, 2608]] },
    { gallery: 'rohit-page', quad: [[2608, 2245], [2831, 2245], [2831, 2592], [2608, 2592]] },
  ],
  pins: [
    [[236, 1960], [393, 1960], [393, 2174], [236, 2174]],
    [[509, 1961], [667, 1961], [667, 2178], [509, 2178]],
    [[758, 1956], [916, 1956], [916, 2170], [758, 2170]],
    [[236, 2317], [403, 2317], [403, 2536], [236, 2536]],
    [[508, 2306], [664, 2306], [664, 2519], [508, 2519]],
    [[764, 2319], [917, 2319], [917, 2528], [764, 2528]],
  ],
  steam: [1995, 3190, 110, 180],
  character: { box: [1790, 2750, 1282, 1930], src: '/img/room/character-phone.webp' }, // intake/room-v3/character-phone-cutout.png, registered to the painting
  eyes: null,
};

export const scenes = { desk, phone };
export const sceneFor = (isNarrow) => (isNarrow && phone ? phone : desk);
export const scene = () => sceneFor(narrow());
