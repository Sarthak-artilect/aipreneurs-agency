# Gridded crops of a painting so coordinates can be read by eye. usage: grid.py image out_dir [x y w h name]...
import sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size
specs = sys.argv[3:]
regions = []
if specs:
    for i in range(0, len(specs), 5):
        x, y, w, h, name = int(specs[i]), int(specs[i+1]), int(specs[i+2]), int(specs[i+3]), specs[i+4]
        regions.append((x, y, w, h, name))
else:
    regions = [(0, 0, W, H, 'full')]
try: font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 28)
except Exception: font = ImageFont.load_default()
for (x, y, w, h, name) in regions:
    crop = im.crop((x, y, x + w, y + h))
    step = 100 if w <= 2000 else 250
    scale = min(1.0, 1800 / w)
    d = ImageDraw.Draw(crop)
    for gx in range((x // step) * step, x + w + 1, step):
        if gx < x: continue
        major = gx % (step * 5) == 0
        d.line([(gx - x, 0), (gx - x, h)], fill=(255, 0, 0) if major else (255, 200, 0), width=3 if major else 1)
        if major: d.text((gx - x + 4, 4), str(gx), fill=(255, 0, 0), font=font)
    for gy in range((y // step) * step, y + h + 1, step):
        if gy < y: continue
        major = gy % (step * 5) == 0
        d.line([(0, gy - y), (w, gy - y)], fill=(255, 0, 0) if major else (255, 200, 0), width=3 if major else 1)
        if major: d.text((4, gy - y + 4), str(gy), fill=(255, 0, 0), font=font)
    if scale < 1: crop = crop.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
    crop.save(f'{out}/grid-{name}.jpg', quality=82)
    print(name, crop.size)
