# Refine rough tower edges against image gradients. Silhouette = back/outer boundary; front = the dark facade polygon
# (its left edge is the inner edge of the bright side faces). Writes corners + a labelled 2x overlay.
import sys, json, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
src, rough_json, out_json, out_png = sys.argv[1:5]
img = cv2.imread(src); gray = cv2.GaussianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), (3,3), 0).astype(np.float32)
gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
H, W = gray.shape
def sample(a, x, y):
    xi, yi = int(round(x)), int(round(y))
    return a[yi, xi] if 0 <= xi < W and 0 <= yi < H else 0.0
def refine(p0, p1, R):
    p0, p1 = np.array(p0, float), np.array(p1, float)
    d = p1 - p0; L = np.linalg.norm(d); d /= L; n = np.array([-d[1], d[0]])
    pts = []
    for s in np.linspace(0.08, 0.92, 48):
        c = p0 + d * s * L; best, bk = -1, 0
        for k in np.arange(-R, R + 0.5, 0.5):
            q = c + n * k; g = abs(sample(gx, *q) * n[0] + sample(gy, *q) * n[1])
            if g > best: best, bk = g, k
        pts.append(c + n * bk)
    pts = np.array(pts); keep = np.ones(len(pts), bool)
    for _ in range(4):
        P = pts[keep]; m = P.mean(0); vt = np.linalg.svd(P - m)[2]; dv = vt[0]; nn = np.array([-dv[1], dv[0]])
        dist = np.abs((pts - m) @ nn); mad = np.median(dist[keep]) + 1e-6; keep = dist < max(2.5 * mad, 1.5)
    P = pts[keep]; m = P.mean(0); dv = np.linalg.svd(P - m)[2][0]
    return (m, dv, int(keep.sum()))
def fixed(p0, p1):
    p0, p1 = np.array(p0, float), np.array(p1, float); d = p1 - p0; return (p0, d / np.linalg.norm(d), 0)
def X(l1, l2):
    (m1, d1), (m2, d2) = l1[:2], l2[:2]; t = np.linalg.solve(np.array([d1, -d2]).T, m2 - m1); return m1 + d1 * t[0]
rough = json.load(open(rough_json)); out = {}
for name, tw in rough.items():
    L = {}
    L['top'] = refine(tw['TL'], tw['TRs'], 10)
    L['ru'] = refine(tw['TRs'], tw['apexS'], 8)      # right upper (outer silhouette)
    L['rl'] = refine(tw['apexS'], tw['BRs'], 8)      # right lower
    L['base'] = refine(tw['BRs'], tw['BL'], 7) if tw.get('baseRefine', True) else fixed(tw['BRs'], tw['BL'])
    L['ll'] = refine(tw['BL'], tw['knee'], 12)       # left lower (silhouette)
    L['lu'] = refine(tw['knee'], tw['TL'], 12)       # left upper (silhouette)
    L['flu'] = refine(tw['TLf'], tw['kneeF'], 9)     # front-left upper (inner edge of the bright strip)
    L['fll'] = refine(tw['kneeF'], tw['BLf'], 12)    # front-left lower
    L['fru'] = refine(tw['TRf'], tw['apexF'], 6)     # the thin bright frame line (upper)
    L['frl'] = refine(tw['apexF'], tw['BRf'], 6)     # frame line (lower)
    c = {'TL': X(L['lu'], L['top']), 'TRs': X(L['top'], L['ru']), 'apexS': X(L['ru'], L['rl']), 'BRs': X(L['rl'], L['base']),
         'BL': X(L['base'], L['ll']), 'knee': X(L['ll'], L['lu']), 'TLf': X(L['flu'], L['top']), 'kneeF': X(L['flu'], L['fll']), 'BLf': X(L['fll'], L['base']),
         'TRf': X(L['fru'], L['top']), 'apexF': X(L['fru'], L['frl']), 'BRf': X(L['frl'], L['base'])}
    out[name] = {k: [round(float(v[0]), 1), round(float(v[1]), 1)] for k, v in c.items()}
    out[name]['_inliers'] = {k: v[2] for k, v in L.items()}
json.dump(out, open(out_json, 'w'), indent=1)
x0, y0, x1, y1 = 1010, 100, 1570, 720; Z = 2
im = Image.open(src).convert('RGB').crop((x0, y0, x1, y1)).resize(((x1-x0)*Z, (y1-y0)*Z), Image.LANCZOS)
d = ImageDraw.Draw(im); f = ImageFont.truetype('/System/Library/Fonts/Menlo.ttc', 13)
T = lambda p: ((p[0]-x0)*Z, (p[1]-y0)*Z)
for name, c in out.items():
    sil = ['TL', 'TRs', 'apexS', 'BRs', 'BL', 'knee']; front = ['TLf', 'TRs', 'apexS', 'BRs', 'BLf', 'kneeF']
    d.line([T(c[k]) for k in sil] + [T(c['TL'])], fill=(255, 60, 0), width=2)
    d.line([T(c[k]) for k in front] + [T(c['TLf'])], fill=(0, 255, 120), width=1)
    d.line([T(c['TRf']), T(c['apexF']), T(c['BRf'])], fill=(80, 160, 255), width=1)
    for k in sil + ['TLf', 'kneeF', 'BLf', 'TRf', 'apexF', 'BRf']:
        x, y = T(c[k]); d.ellipse([x-3, y-3, x+3, y+3], fill=(255, 255, 0)); d.text((x+5, y-14), f'{k} {int(c[k][0])},{int(c[k][1])}', fill=(255,255,0), font=f)
im.save(out_png); print(json.dumps({k: v['_inliers'] for k, v in out.items()}))
