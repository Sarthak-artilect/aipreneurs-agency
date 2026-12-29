import sys, numpy as np
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(float)
def harmonic(a, x0, y0, x1, y1, grain_box, iters=400):
    """Fill [x0,x1)×[y0,y1) by solving Laplace from the border, then add the wall's own grain (tiled from grain_box, mean removed)."""
    reg = a[y0:y1, x0:x1].copy(); h, w = reg.shape[:2]
    f = reg.copy()
    for _ in range(iters):
        f[1:-1, 1:-1] = 0.25 * (f[:-2, 1:-1] + f[2:, 1:-1] + f[1:-1, :-2] + f[1:-1, 2:])
    gx0, gy0, gx1, gy1 = grain_box; g = a[gy0:gy1, gx0:gx1]; g = g - g.mean(axis=(0, 1))
    reps = (h // g.shape[0] + 2, w // g.shape[1] + 2, 1); tile = np.tile(g, reps)[:h, :w]
    a[y0:y1, x0:x1] = f + tile * 0.9
    # keep a 1-px seam soft
    return a
a = harmonic(a, 2478, 1085, 2618, 1548, (2660, 1000, 2860, 1300))   # the hard-edged light panel right of the monitor (and the painted steam; CSS steam animates there)
a = harmonic(a, 1150, 1138, 1182, 1178, (1190, 1136, 1222, 1176), iters=200)  # the stray grey sticker on the pegboard, bottom-right
Image.fromarray(a.clip(0, 255).astype('uint8')).save(dst)
Image.fromarray(a.clip(0, 255).astype('uint8')).crop((2380, 900, 2900, 1750)).save('/private/tmp/claude-501/s/372780786684/scratchpad/qa/ghost-after.jpg', quality=90)
Image.fromarray(a.clip(0, 255).astype('uint8')).crop((1100, 1080, 1300, 1230)).resize((400, 300)).save('/private/tmp/claude-501/s/372780786684/scratchpad/qa/stray-after.jpg', quality=90)
print('ok')
