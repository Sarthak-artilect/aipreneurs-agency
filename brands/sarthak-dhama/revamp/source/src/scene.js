// The painted room (V3, SD-003): one scene for wide screens and one for phones, each with its own image size, the
// things you can click (image pixels), where the pictures hang, and where the idle motion sits.
// A quad is [TL, TR, BR, BL]; a box is [x, y, w, h]. Every number was measured on the painting itself
// (design/sd-003/GEOMETRY.md: flood-filled screen and aperture bounds, gridded crops for the rest). Nothing is reused from V2.
import { narrow } from './lib.js';

// ----- Desktop painting: intake/room-v3/room-final-3frames.png, 5468 × 3072 (room-final.png with the lower-left frame,
// which his head crossed, taken off the wall; three frames hang on the desktop, four on the phone) -----
const desk = {
  id: 'desk', W: 5468, H: 3072,
  src: { main: '/img/room-v4/room.webp', srcset: '/img/room-v4/room-1920.webp 1920w, /img/room-v4/room.webp 3840w' }, // round 6: the same painting with the PS5 added under the TV (intake/room-v3/round6/PS5.md); every other pixel identical
  alt: 'An illustration of Sarthak sitting in his room, facing you from a black and red gaming chair: a monitor and an open laptop on the desk beside him, a steaming coffee mug, a pegboard of pinned cards, four picture frames on the wall, and a large TV on the right with a PlayStation on the sideboard beneath it.',
  focus: { x: 2734, y: 1536 },
  doors: [
    { id: 'monitor', label: 'My Work', aria: 'My work: open the desktop', box: [1620, 1010, 905, 690], quad: [[1651, 1047], [2461, 1047], [2461, 1499], [1651, 1499]], to: { os: 'projects' }, fit: 0.9 },
    { id: 'laptop', label: 'Creative Lab', aria: 'Creative Lab: reels, tools and builds', box: [600, 1355, 590, 380], quad: [[625, 1382], [996, 1372], [1028, 1617], [655, 1637]], to: { lab: true }, fit: 0.7 },
    { id: 'pegboard', label: 'Currently Building', aria: 'Currently building: the board', box: [520, 475, 800, 715], to: { card: 'board' }, fit: 0.64 },
    { id: 'frames', label: 'Explore', aria: 'Explore the pictures on the wall', box: [2800, 370, 860, 890], to: { card: 'gallery' }, fit: 0.62 },
    { id: 'frame4', label: 'The Agency', aria: 'The AiPreneurs agency', box: [1835, 510, 480, 370], to: { card: 'gallery', arg: 'agency' }, fit: 0.5 }, // the centre frame above the monitor (outer 1845,520–2300,867): The AiPreneurs
    { id: 'lamp', label: 'Lights', box: [1300, 1040, 300, 280], to: { lights: true }, still: true }, // the desk lamp: switches the room's lights, no camera move
    { id: 'tv', label: 'Play', aria: 'Play: turn on the television', box: [3995, 595, 1140, 780], to: { tv: true }, fit: 0.93 },
    { id: 'me', label: 'About Me', aria: 'About me', box: [2980, 990, 480, 900], to: { os: 'about' }, fit: 0.6 },
    { id: 'mug', label: 'Story Time', aria: 'Story Time: a silent short film', box: [2460, 1540, 170, 160], to: { story: true }, fit: 0.35 },
    { id: 'phone', label: 'Say Hi', aria: 'Say hi', box: [1225, 1660, 180, 80], to: { card: 'phone' }, fit: 0.3 },
    { id: 'notebooks', label: 'My Path', aria: 'My path', box: [1460, 1640, 290, 100], to: { os: 'path' }, fit: 0.4 },
    { id: 'ps5', label: 'Play', aria: 'Play: turn on the console', box: [4495, 1480, 300, 345], cam: [3995, 595, 1140, 780], to: { tv: true }, fit: 0.93 }, // the PS5 on the sideboard under the TV (round 6; console 4518,1503–4644,1801, controller to 4767)
    { id: 'beanbag', label: 'Off the Clock', aria: 'Off the clock: the personal side of the room', box: [4140, 2216, 1245, 856], to: { lounge: true }, fit: 0.72 }, // round 7: the beanbag opens the lounge, not the TV
  ],
  tv: { quad: [[4036, 622], [5107, 622], [5107, 1351], [4036, 1351]] },
  monitor: { quad: [[1651, 1047], [2461, 1047], [2461, 1499], [1651, 1499]] },
  // Mat apertures, measured. Tall ≈ 0.65, landscape ≈ 1.44; the frame assets are cut to those shapes.
  frames: [
    { gallery: 'agency', quad: [[1933, 597], [2218, 597], [2218, 793], [1933, 793]] }, // centre, above the monitor: aperture 285×196 · The AiPreneurs agency (round 7: a scrolling recording of the live site plays in the aperture)
    { gallery: 'burj', quad: [[2883, 454], [3082, 454], [3082, 761], [2883, 761]] },
    { gallery: 'opus', quad: [[3294, 443], [3579, 443], [3579, 639], [3294, 639]] }, // top right: Opus Edge (was the School store)
    { gallery: 'rohit-page', quad: [[3386, 851], [3591, 851], [3591, 1168], [3386, 1168]] },
  ],
  // The light switch: a plate on the bare wall between the frames and the TV, at switch height. Same coordinates in both lighting states.
  lightSwitch: [3790, 1330, 78, 122],
  night: { src: { main: '/img/room-v4/room-night.webp', srcset: '/img/room-v4/room-night-1920.webp 1920w, /img/room-v4/room-night.webp 3840w' }, character: '/img/room-v4/character-night.webp' }, // derived from the SAME painting: light map only (design/sd-003/LIGHTING.md)
  pins: [
    [[600, 592], [744, 592], [744, 787], [600, 787]],
    [[850, 592], [994, 592], [994, 791], [850, 791]],
    [[1075, 587], [1223, 587], [1223, 784], [1075, 784]],
    [[602, 918], [751, 918], [751, 1118], [602, 1118]],
    [[849, 908], [991, 908], [991, 1101], [849, 1101]],
    [[1081, 920], [1223, 920], [1223, 1111], [1081, 1111]],
  ],
  steam: [2500, 1370, 110, 190],
  character: { box: [2315, 914, 1333, 1931], src: '/img/room-v3/character.webp' }, // intake/room-v3/character-cutout.png, registered to the painting
  eyes: null, // eyes-closed frame not produced (budget); see GENERATION.md §8
};

// ----- Phone painting: intake/room-v3/room-phone-final.png, 3072 × 5504 -----
const phone = {
  id: 'phone', W: 3072, H: 6650,
  src: { main: '/img/room-v4/room-phone.webp', srcset: '/img/room-v4/room-phone-720.webp 720w, /img/room-v4/room-phone.webp 1440w' },
  alt: 'An illustration of Sarthak sitting in his room, facing you from a black and red gaming chair beside his desk: a large TV above with a PlayStation on a shelf beneath it, four picture frames and a pegboard on the wall, a monitor, an open laptop and a steaming mug on the desk.',
  focus: { x: 1536, y: 3300 }, // a little above centre so an upright tablet (768 × 1024) keeps the TV in view
  doors: [
    { id: 'monitor', label: 'My Work', aria: 'My work: open the desktop', box: [1075, 3941, 930, 665], quad: [[1110, 3973], [1951, 3973], [1951, 4444], [1110, 4444]], to: { os: 'projects' }, fit: 0.9 },
    { id: 'laptop', label: 'Creative Lab', aria: 'Creative Lab: reels, tools and builds', box: [110, 4286, 610, 400], quad: [[132, 4306], [540, 4299], [599, 4590], [163, 4615]], to: { lab: true }, fit: 0.7 },
    { id: 'pegboard', label: 'Currently Building', aria: 'Currently building: the board', box: [137, 2974, 895, 802], to: { card: 'board' }, fit: 0.64 },
    { id: 'frames', label: 'Explore', aria: 'Explore the pictures on the wall', box: [1960, 2846, 945, 995], to: { card: 'gallery' }, fit: 0.62 },
    { id: 'tv', label: 'Play', aria: 'Play: turn on the television', box: [740, 1622, 1595, 1010], to: { tv: true }, fit: 0.93 },
    { id: 'me', label: 'About Me', aria: 'About me', box: [2350, 3966, 650, 1000], to: { os: 'about' }, fit: 0.6 },
    { id: 'mug', label: 'Story Time', aria: 'Story Time: a silent short film', box: [1960, 4506, 175, 145], to: { story: true }, fit: 0.35 },
    { id: 'lamp', label: 'Lights', box: [740, 3960, 300, 300], to: { lights: true }, still: true }, // the desk lamp: switches the room's lights, no camera move
    { id: 'phone', label: 'Say Hi', aria: 'Say hi', box: [755, 4616, 170, 70], to: { card: 'phone' }, fit: 0.3 },
    { id: 'notebooks', label: 'My Path', aria: 'My path', box: [980, 4576, 335, 115], to: { os: 'path' }, fit: 0.4 },
    { id: 'ps5', label: 'Play', aria: 'Play: turn on the console', box: [1185, 3420, 675, 235], cam: [740, 1622, 1595, 1010], to: { tv: true }, fit: 0.93 }, // the PS5 on its wall shelf under the TV (round 6; console 1305,3444–1729,3573, shelf 1200,3561–1839,3612)
    { id: 'beanbag', label: 'Off the Clock', aria: 'Off the clock: the personal side of the room', box: [1741, 5758, 1331, 892], to: { lounge: true }, fit: 0.72 },
  ],
  tv: { quad: [[753, 1636], [2321, 1636], [2321, 2617], [753, 2617]] },
  monitor: { quad: [[1110, 3973], [1951, 3973], [1951, 4444], [1110, 4444]] },
  frames: [
    { gallery: 'burj', quad: [[2045, 2939], [2272, 2939], [2272, 3291], [2045, 3291]] },
    { gallery: 'agency', quad: [[2501, 2927], [2824, 2927], [2824, 3150], [2501, 3150]] }, // The AiPreneurs agency (was the School store)
    { gallery: 'opus', quad: [[2057, 3529], [2375, 3529], [2375, 3754], [2057, 3754]] },
    { gallery: 'rohit-page', quad: [[2608, 3391], [2831, 3391], [2831, 3738], [2608, 3738]] },
  ],
  pins: [
    [[236, 3106], [393, 3106], [393, 3320], [236, 3320]],
    [[509, 3107], [667, 3107], [667, 3324], [509, 3324]],
    [[758, 3102], [916, 3102], [916, 3316], [758, 3316]],
    [[236, 3463], [403, 3463], [403, 3682], [236, 3682]],
    [[508, 3452], [664, 3452], [664, 3665], [508, 3665]],
    [[764, 3465], [917, 3465], [917, 3674], [764, 3674]],
  ],
  steam: [1995, 4336, 110, 180],
  lightSwitch: [1480, 3240, 84, 132],
  night: { src: { main: '/img/room-v4/room-phone-night.webp', srcset: '/img/room-v4/room-phone-night-720.webp 720w, /img/room-v4/room-phone-night.webp 1440w' }, character: '/img/room-v4/character-phone-night.webp' },
  character: { box: [1790, 3896, 1282, 1930], src: '/img/room-v3/character-phone.webp' }, // intake/room-v3/character-phone-cutout.png, registered to the painting (tall painting: y + 1146)
  eyes: null,
};

export const scenes = { desk, phone };
export const sceneFor = (isNarrow) => (isNarrow && phone ? phone : desk);
export const scene = () => sceneFor(narrow());
