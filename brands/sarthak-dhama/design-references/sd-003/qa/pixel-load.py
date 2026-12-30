"""Judges the frames of pixel-load.cjs. After the page has gone blank: (1) the TV may not be visible while the wall behind it is still blank, (2) a dark room may not
show a wall brighter than its final one, (3) once something is drawn, it may not go blank again. A fade scales wall and TV together, so it passes."""
import sys, os, numpy as np
from PIL import Image
root = sys.argv[1]; BG = np.array([26, 22, 32.]); bad = 0
for case in sorted(os.listdir(root)):
    phone = case.startswith('phone'); TV = (.32, .27, .68, .38) if phone else (.79, .22, .95, .42); WALL = (.05, .06, .6, .13) if phone else (.45, .05, .62, .11)
    tot = {'overlay first': 0, 'wrong light': 0, 'blank again': 0}; runs = 0; where = ''
    for r in sorted(os.listdir(f'{root}/{case}')):
        d = f'{root}/{case}/{r}'; fs = sorted(os.listdir(d)); runs += 1
        def patch(im, b): w, h = im.size; return np.asarray(im.crop((int(b[0]*w), int(b[1]*h), int(b[2]*w), int(b[3]*h))), float)
        ims = [Image.open(f'{d}/{f}').convert('RGB') for f in fs]; fin = ims[-1]; fw = patch(fin, WALL).mean((0, 1)); ft = patch(fin, TV)
        amt = lambda im: np.abs(patch(im, WALL).mean((0, 1)) - BG).mean() / max(6, np.abs(fw - BG).mean()); tv = lambda im: np.abs(patch(im, TV) - BG).mean() / np.abs(ft - BG).mean()
        a = [amt(i) for i in ims]; t = [tv(i) for i in ims]; start = next((i for i, x in enumerate(a) if x < .12 and t[i] < .5), None)
        if start is None: start = 0
        seen = False; f = {k: 0 for k in tot}
        for i in range(start, len(ims)):
            if t[i] > .55 and a[i] < .3: f['overlay first'] += 1; where = where or f'{r}/{fs[i]}'
            if 'dark' in case and patch(ims[i], WALL).mean() > fw.mean() + 14: f['wrong light'] += 1; where = where or f'{r}/{fs[i]}'
            if a[i] > .5: seen = True
            elif seen and a[i] < .12: f['blank again'] += 1; where = where or f'{r}/{fs[i]}'
        for k in tot: tot[k] += f[k] > 0
    ok = not any(tot.values()); bad += not ok
    print(('PASS ' if ok else 'FAIL ') + f'{case}: {runs} reloads · ' + ' · '.join(f'{k} in {v}' for k, v in tot.items()) + (f' · e.g. {where}' if where else ''))
sys.exit(bad > 0)
