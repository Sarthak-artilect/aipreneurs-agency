// The painted room: image size, the things you can click (image pixels), and where the pictures hang.
// Coordinates were measured on the painting (5504 × 3072). A quad is [TL, TR, BR, BL].
export const W = 5504, H = 3072;

// Where the camera rests: a point of the painting kept near the middle of the screen.
export const focus = { x: 0.52 * W, y: 0.5 * H, phone: { x: 1900, y: 1500 } };

// Doors: clickable objects. `box` = [x, y, w, h]; `to` = what opens; `fit` = how much of the screen the box fills after the zoom.
export const doors = [
  { id: 'monitor', label: 'Open the desktop', box: [1156, 1242, 848, 676], quad: [[1156, 1256], [2004, 1242], [2004, 1892], [1156, 1918]], to: { os: 'projects' }, fit: 0.9 },
  { id: 'laptop', label: 'Message Sarthak', box: [588, 1775, 444, 375], to: { card: 'lap' }, fit: 0.6 },
  { id: 'pegboard', label: 'On the desk right now', box: [2121, 419, 545, 802], to: { card: 'board' }, fit: 0.62 },
  { id: 'frames', label: 'Work on the wall', box: [2790, 505, 395, 690], to: { card: 'gallery' }, fit: 0.6 },
  { id: 'tv', label: 'The lab', box: [3982, 640, 1261, 874], quad: [[3982, 702], [5243, 640], [5243, 1514], [3982, 1488]], to: { card: 'lab' }, fit: 0.9 },
  { id: 'console', label: 'The lab', box: [3705, 1290, 526, 500], to: { card: 'lab' }, fit: 0.55 },
  { id: 'beanbag', label: 'Off the clock', box: [4231, 2133, 1273, 939], to: { card: 'lab' }, fit: 0.7 },
  { id: 'phone', label: 'Say hi', box: [1410, 2191, 241, 86], to: { card: 'phone' }, fit: 0.3 },
  { id: 'notebooks', label: 'About me', box: [1032, 2236, 447, 138], to: { os: 'about' }, fit: 0.4 },
];

// Picture frames on the wall: the inner opening of each frame, as a quad, and the gallery item hung in it.
export const frames = [
  { gallery: 'aipreneurs', quad: [[2814, 526], [2927, 538], [2927, 815], [2814, 808]] },
  { gallery: 'stop-02', quad: [[3034, 544], [3124, 554], [3124, 688], [3034, 681]] },
  { gallery: 'opus', quad: [[3041, 832], [3165, 846], [3165, 1111], [3041, 1102]] },
  { gallery: 'stop-04', quad: [[2810, 998], [2927, 1006], [2927, 1170], [2810, 1164]] },
];

// Pinned cards on the pegboard: a quad each, in the order of `board.pins`.
export const pins = [
  [[2178, 533], [2298, 548], [2298, 750], [2178, 740]],
  [[2339, 568], [2466, 584], [2466, 750], [2339, 740]],
  [[2501, 602], [2638, 618], [2638, 733], [2501, 722]],
  [[2178, 901], [2339, 915], [2339, 1111], [2178, 1100]],
  [[2449, 819], [2535, 827], [2535, 905], [2449, 897]],
  [[2546, 832], [2632, 840], [2632, 918], [2546, 910]],
];
