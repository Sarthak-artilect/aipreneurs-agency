"""Lights proof, measured: day vs night stills of the same view. Side-by-side, 50% blend, edge overlay, and the alignment peak of the edge maps.
usage: python3 lights-compare.py <dir with day.png night.png> [prefix]"""
import sys, numpy as np
from PIL import Image, ImageFilter, ImageOps, ImageChops
d = sys.argv[1]; pre = (sys.argv[2] + '-') if len(sys.argv) > 2 else ''
def load(n): return Image.open(f'{d}/{pre}{n}.png').convert('RGB')
day, night = load('day'), load('night')
def edges(im):
    g = ImageOps.autocontrast(im.convert('L'), cutoff=1).filter(ImageFilter.GaussianBlur(0.8))
    a = np.asarray(g, dtype=np.float32)
    gx = np.abs(np.diff(a, axis=1, prepend=a[:, :1])); gy = np.abs(np.diff(a, axis=0, prepend=a[:1]))
    m = np.hypot(gx, gy); return m
ed, en = edges(day), edges(night)
td, tn = np.percentile(ed, 94), np.percentile(en, 94)
bd, bn = ed > td, en > tn
def iou(a, b): return (a & b).sum() / max(1, (a | b).sum())
best = None
for dy in range(-3, 4):
    for dx in range(-3, 4):
        s = np.roll(np.roll(bn, dy, 0), dx, 1); v = iou(bd, s)
        if best is None or v > best[0]: best = (v, dx, dy)
base = iou(bd, bn)
# images
W, H = day.size
side = Image.new('RGB', (W * 2 + 8, H), (20, 20, 24)); side.paste(day, (0, 0)); side.paste(night, (W + 8, 0)); side.save(f'{d}/{pre}side-by-side.jpg', quality=88)
Image.blend(day, night, 0.5).save(f'{d}/{pre}blend-50.jpg', quality=88)
ov = np.zeros((H, W, 3), dtype=np.uint8); ov[bd] = [255, 70, 70]; ov[bn] = [60, 220, 255]; ov[bd & bn] = [255, 255, 255]
Image.fromarray(ov).save(f'{d}/{pre}edges-overlay.png')
print(f'{pre or "desk"} edge IoU at (0,0): {base:.3f} · best over ±3 px: {best[0]:.3f} at dx={best[1]} dy={best[2]} · day edge px {bd.sum()} night {bn.sum()} shared {(bd & bn).sum()}')
