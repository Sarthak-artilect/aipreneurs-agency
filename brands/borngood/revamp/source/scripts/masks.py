# Bottle silhouette masks for the desktop Wave Wash hero (DESIGN-DIRECTION §4.1 "Media": derived, never edits a photo).
# For each hero photo: pixels connected to the photo's border that sit close to the flat ground are "ground"; every other
# pixel is the pack. Output: public/img/masks/<photo>.png, 8-bit alpha (opaque = pack), 480 px wide. The "AS SEEN ON TV"
# corner box (x > 77 %, y < 18.5 %) is forced to ground, so it is never treated as part of the pack. Small leaks are
# closed and short gaps inside a row are filled (a pale label can touch the pack's edge).
# The hero's huge job word is masked with  linear-gradient(#000 0 0)  EXCLUDE  this PNG, so the bottle stands in front.
# Run: python3 clients/borngood/preview/scripts/masks.py
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parent
SRC = HERE.parent.parent / 'source' / 'assets' / 'web' / 'products'
OUT = HERE.parent / 'public' / 'img' / 'masks'
OUT.mkdir(parents=True, exist_ok=True)
PHOTOS = ['fragrance-detergents-1', 'disinfecting-floor-cleaner-born-good-1', 'dishwash-gel-born-good-1', 'plant-based-gentle-hand-wash-1']
TOL = 9  # colour distance that still counts as ground (the grounds are flat; a pale label must not count as ground)

for name in PHOTOS:
    im = Image.open(SRC / f'{name}.webp').convert('RGB')
    w = 480
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    W, H = im.size
    px = im.load()
    corner = [px[4, 4], px[4, H - 5], px[W // 2, H - 3]]
    g = tuple(sum(c[i] for c in corner) / len(corner) for i in range(3))
    near = Image.new('L', (W, H), 0)
    npx = near.load()
    for y in range(H):
        for x in range(W):
            r, gg, b = px[x, y]
            if ((r - g[0]) ** 2 + (gg - g[1]) ** 2 + (b - g[2]) ** 2) ** 0.5 < TOL:
                npx[x, y] = 255
    # badge box -> ground
    ImageDraw.Draw(near).rectangle([int(W * 0.77), 0, W, int(H * 0.185)], fill=255)
    # flood the ground from every border pixel that is ground
    for x in range(W):
        for y in (0, H - 1):
            if npx[x, y] == 255:
                ImageDraw.floodfill(near, (x, y), 128)
    for y in range(H):
        for x in (0, W - 1):
            if npx[x, y] == 255:
                ImageDraw.floodfill(near, (x, y), 128)
    solid = near.point(lambda v: 0 if v == 128 else 255)
    # close small leaks (a pale label touching the pack edge) and fill each row between the pack's outer edges
    solid = solid.filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.MinFilter(21))
    spx = solid.load()
    for y in range(H):  # fill short gaps inside a row (two packs side by side keep their wider gap)
        xs = [x for x in range(W) if spx[x, y] > 127]
        for a, b in zip(xs, xs[1:]):
            if 1 < b - a < 28:
                for x in range(a, b):
                    spx[x, y] = 255
    alpha = solid.filter(ImageFilter.GaussianBlur(0.8))
    mask = Image.new('LA', (W, H), (0, 0))
    mask.putalpha(alpha)
    mask.save(OUT / f'{name}.png', optimize=True)
    print(name, (OUT / f'{name}.png').stat().st_size, 'bytes', 'ground', tuple(round(v) for v in g))
