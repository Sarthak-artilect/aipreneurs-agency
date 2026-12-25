import sys
from PIL import Image, ImageDraw, ImageFont
src, out, x0, y0, x1, y1 = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7])
Z = 2
im = Image.open(src).convert('RGB').crop((x0, y0, x1, y1)).resize(((x1-x0)*Z, (y1-y0)*Z), Image.LANCZOS)
d = ImageDraw.Draw(im, 'RGBA')
try: f = ImageFont.truetype('/System/Library/Fonts/Menlo.ttc', 14)
except Exception: f = ImageFont.load_default()
for x in range((x0//20)*20, x1+1, 20):
    X = (x-x0)*Z
    major = x % 100 == 0
    d.line([(X,0),(X,im.height)], fill=(255,255,0,150 if major else 60), width=1)
    if major: d.text((X+2, 2), str(x), fill=(255,255,0,255), font=f)
for y in range((y0//20)*20, y1+1, 20):
    Y = (y-y0)*Z
    major = y % 100 == 0
    d.line([(0,Y),(im.width,Y)], fill=(255,255,0,150 if major else 60), width=1)
    if major: d.text((2, Y+2), str(y), fill=(255,255,0,255), font=f)
im.save(out)
