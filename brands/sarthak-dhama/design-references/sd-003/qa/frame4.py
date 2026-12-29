# Fourth frame: copy the top-right frame (moulding + mat + shadow) to the wall above the monitor, same image coordinate system.
import sys, numpy as np
from PIL import Image, ImageFilter
P = sys.argv[1]
im = Image.open(f'{P}/intake/room-v3/room-final-3frames.png').convert('RGB'); a = np.asarray(im).astype(float)
SX0, SY0, SX1, SY1 = 3206, 366, 3661, 713          # measured outer edge of the TR frame
PAD = 22                                           # the soft shadow to the right and below
DX0, DY0 = 1845, 520                               # destination: centred on the monitor (x 2072), bottom 143 px above the monitor top (1010)
patch = a[SY0:SY1+PAD, SX0:SX1+PAD].copy()         # frame + shadow band
h, w = patch.shape[:2]
# wall reference around the source (median of a ring 30..40 px outside the frame on the right/bottom) → shadow factor
ring = np.concatenate([a[SY0:SY1, SX1+32:SX1+42].reshape(-1,3), a[SY1+32:SY1+42, SX0:SX1].reshape(-1,3)])
wall = np.median(ring, axis=0)
dst = a[DY0:DY0+h, DX0:DX0+w]
out = dst.copy()
fh, fw = SY1-SY0, SX1-SX0
out[:fh, :fw] = patch[:fh, :fw]                    # the frame itself, opaque
# shadow band: carry the darkening ratio onto the destination wall
for (ys, xs) in [(slice(0, h), slice(fw, w)), (slice(fh, h), slice(0, fw))]:
    ratio = np.clip(patch[ys, xs] / wall, 0.55, 1.0)
    out[ys, xs] = dst[ys, xs] * ratio
# feather the band's outer edge so nothing cuts
mask = np.zeros((h, w)); mask[:fh, :fw] = 1
band = np.ones((h, w)); band[:, -6:] = np.linspace(1, 0, 6)[None, :]; band[-6:, :] *= np.linspace(1, 0, 6)[:, None]
alpha = np.maximum(mask, band * (1 - mask) * 1.0)
alpha[:fh, :fw] = 1
res = dst * (1 - alpha[..., None]) + out * alpha[..., None]
a[DY0:DY0+h, DX0:DX0+w] = res
Image.fromarray(a.clip(0, 255).astype('uint8')).save(f'{P}/intake/room-v3/room-final-4frames.png')
ap = (DX0 + (3294-SX0), DY0 + (443-SY0), 285, 196)
print('placed outer', (DX0, DY0, DX0+fw, DY0+fh), 'aperture x,y,w,h', ap, 'wall', wall.round(0))
