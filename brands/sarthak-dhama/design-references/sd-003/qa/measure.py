# Flood-fill measurement of screens / frame apertures / cards from a seed point. usage: measure.py image out.jpg name:x,y,mode ...
# mode: screen (lum 18..175, stays inside the black bezel line), pic (lum < 190: picture inside a light mat), card (lum > 150 inside a dark outline)
import sys, json
from PIL import Image, ImageDraw
import numpy as np
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(np.int32)
lum = (a[...,0]*299 + a[...,1]*587 + a[...,2]*114)//1000
H, W = lum.shape
res = {}
for spec in sys.argv[3:]:
    name, rest = spec.split(':'); parts = rest.split(','); x, y, mode = int(parts[0]), int(parts[1]), parts[2]
    clamp = [int(v) for v in parts[3:7]] if len(parts) >= 7 else None
    if mode == 'screen': ok = (lum >= 18) & (lum <= 175)
    elif mode == 'pic': ok = lum < 190
    elif mode == 'card': ok = lum > 150
    elif mode == 'dark': ok = lum < 60
    elif mode == 'tol': ok = np.abs(lum - lum[y, x]) <= 28
    if clamp:
        m = np.zeros_like(ok); m[clamp[1]:clamp[3], clamp[0]:clamp[2]] = True; ok = ok & m
    if not ok[y, x]: res[name] = f'seed not in mask (lum {lum[y,x]})'; continue
    seen = np.zeros_like(ok, bool); stack = [(y, x)]; seen[y, x] = True
    minx=maxx=x; miny=maxy=y; n=0
    while stack:
        cy, cx = stack.pop(); n += 1
        if cx<minx: minx=cx
        if cx>maxx: maxx=cx
        if cy<miny: miny=cy
        if cy>maxy: maxy=cy
        for ny, nx in ((cy-1,cx),(cy+1,cx),(cy,cx-1),(cy,cx+1)):
            if 0<=ny<H and 0<=nx<W and ok[ny,nx] and not seen[ny,nx]:
                seen[ny,nx]=True; stack.append((ny,nx))
        if n > 4_000_000: break
    res[name] = dict(x=int(minx), y=int(miny), w=int(maxx-minx+1), h=int(maxy-miny+1), px=n, fill=round(n/((maxx-minx+1)*(maxy-miny+1)),2))
print(json.dumps(res, indent=1))
d = ImageDraw.Draw(im)
for name, r in res.items():
    if isinstance(r, dict):
        d.rectangle([r['x'], r['y'], r['x']+r['w'], r['y']+r['h']], outline=(255,0,0), width=6); d.text((r['x']+8, r['y']+8), name, fill=(255,0,0))
im.resize((W//3, H//3)).save(out, quality=85)
