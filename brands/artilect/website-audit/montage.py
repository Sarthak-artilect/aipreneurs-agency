# python3 montage.py <prefix> <cols> <thumb-width> <out>: labelled sheet of scrub captures.
import sys, glob, os
from PIL import Image, ImageDraw
prefix, cols, tw, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
here = os.path.dirname(os.path.abspath(__file__))
run = os.environ.get('RUN', 'latest')
fs = sorted(glob.glob(f'{here}/scrub/{run}/{prefix}-*.jpg'))
ims = [Image.open(f) for f in fs]
th = int(tw * ims[0].height / ims[0].width)
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (tw + 4), rows * (th + 4)), (70, 0, 70))
d = ImageDraw.Draw(sheet)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * (tw + 4), (i // cols) * (th + 4)
    sheet.paste(im.resize((tw, th)), (x, y))
    d.rectangle((x, y, x + 54, y + 12), fill=(0, 0, 0))
    d.text((x + 2, y + 1), os.path.basename(f).split('-')[1][:-4], fill=(0, 255, 200))
sheet.save(out, quality=80)
