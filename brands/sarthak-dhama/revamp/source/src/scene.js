// The painted room (V2, 2026-12-29: the desk wall faces the viewer): image size, the things you can click
// (image pixels), and where the pictures hang. Coordinates were measured on the painting (5504 × 3072).
// A quad is [TL, TR, BR, BL]. Measured from gridded crops of intake/room-v2/variant-2.png.
export const W = 5504, H = 3072;

// Where the camera rests: a point of the painting kept near the middle of the screen.
export const focus = { x: 0.5 * W, y: 0.5 * H, phone: { x: 1550, y: 1650 } };

// Doors: clickable objects. `box` = [x, y, w, h]; `to` = what opens; `fit` = how much of the screen the box fills after the zoom.
export const doors = [
  { id: 'monitor', label: 'Open the desktop', box: [1140, 1225, 870, 700], quad: [[1162, 1250], [1996, 1240], [1996, 1878], [1162, 1912]], to: { os: 'projects' }, fit: 0.9 },
  { id: 'laptop', label: 'Message Sarthak', box: [560, 1690, 580, 520], quad: [[600, 1790], [960, 1700], [1040, 2070], [690, 2135]], to: { card: 'lap' }, fit: 0.62 },
  { id: 'pegboard', label: 'On the desk right now', box: [2105, 415, 585, 790], to: { card: 'board' }, fit: 0.64 },
  { id: 'frames', label: 'Work on the wall', box: [2780, 430, 530, 940], to: { card: 'gallery' }, fit: 0.62 },
  { id: 'tv', label: 'About my work · film', box: [3950, 640, 1300, 780], quad: [[3988, 702], [5232, 648], [5232, 1398], [3988, 1384]], to: { film: true }, fit: 0.9 },
  { id: 'console', label: 'Press start', box: [3630, 1300, 560, 480], to: { intro: true }, fit: 0.9 },
  { id: 'beanbag', label: 'Off the clock · the film', box: [4180, 2170, 1324, 902], to: { film: true }, fit: 0.7 },
  { id: 'mug', label: 'Story Time', box: [1950, 1790, 170, 205], to: { story: true }, fit: 0.35 },
  { id: 'phone', label: 'Say hi', box: [1265, 2165, 165, 90], to: { card: 'phone' }, fit: 0.3 },
  { id: 'notebooks', label: 'About me', box: [995, 2195, 270, 170], to: { os: 'about' }, fit: 0.4 },
];

// Picture frames on the wall: the mat inside each wooden frame, as a quad, and the gallery item hung in it.
// Top-left tall, top-right small, bottom-left small, bottom-right tall.
export const frames = [
  { gallery: 'burj', quad: [[2850, 505], [3055, 530], [3055, 935], [2850, 960]] },
  { gallery: 'rohit-page', quad: [[3140, 520], [3250, 540], [3250, 675], [3140, 690]] },
  { gallery: 'opus', quad: [[2860, 1085], [3050, 1095], [3050, 1318], [2860, 1330]] },
  { gallery: 'aipreneurs', quad: [[3150, 800], [3265, 815], [3265, 1290], [3150, 1305]] },
];

// Pinned cards on the pegboard: a quad each, in the order of `board.pins` (three sheets, one sheet, two stickies).
export const pins = [
  [[2178, 532], [2300, 546], [2300, 752], [2178, 742]],
  [[2338, 568], [2468, 582], [2468, 750], [2338, 740]],
  [[2502, 604], [2640, 618], [2640, 733], [2502, 722]],
  [[2178, 902], [2340, 916], [2340, 1112], [2178, 1100]],
  [[2449, 819], [2535, 827], [2535, 905], [2449, 897]],
  [[2546, 832], [2632, 840], [2632, 918], [2546, 910]],
];
