# Plates for the hero build, from frame 0 of the real hero video (1920x1072 -> 1920x1080):
#   plate-color.jpg  the frame with the three real towers inpainted out (sits behind the 3D towers)
#   plate-edge.png   edge map of that plate (the blueprint lines the scan reveals)
# Usage: python3 -I tools/plates.py <frame0.png> fit.json plates/
import sys, json, numpy as np, cv2
src, fit_json, out = sys.argv[1:4]
img = cv2.imread(src); H, W = img.shape[:2]
fit = json.load(open(fit_json))
mask = np.zeros((H, W), np.uint8)
for t in fit.values():
    poly = np.array([t[k] for k in ('TL', 'TRs', 'apexS', 'BRs', 'BL', 'knee')], np.int32)
    cv2.fillPoly(mask, [poly], 255)
mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
# fill by rows first (sky and cloud bands are horizontal), then let Telea smooth the seams
filled = img.copy()
for y in range(H):
    row = mask[y]
    if not row.any(): continue
    xs = np.where(row > 0)[0]
    # runs of masked pixels
    runs = np.split(xs, np.where(np.diff(xs) > 1)[0] + 1)
    for r in runs:
        x0, x1 = r[0], r[-1]
        a = img[y, max(x0 - 1, 0)].astype(np.float32); b = img[y, min(x1 + 1, W - 1)].astype(np.float32)
        k = np.linspace(0, 1, x1 - x0 + 1)[:, None]
        filled[y, x0:x1 + 1] = (a * (1 - k) + b * k).astype(np.uint8)
blur = cv2.GaussianBlur(filled, (0, 0), 6)
m3 = (cv2.GaussianBlur(mask, (0, 0), 3).astype(np.float32) / 255)[..., None]
plate = (filled * (1 - m3) + blur * m3).astype(np.uint8)
plate = cv2.resize(plate, (1920, 1080), interpolation=cv2.INTER_CUBIC)
cv2.imwrite(f'{out}/plate-color.jpg', plate, [cv2.IMWRITE_JPEG_QUALITY, 94])
g = cv2.cvtColor(plate, cv2.COLOR_BGR2GRAY)
# the plan's lines: clean contours (Canny), a whisper of soft gradient for the clouds; the water's ripples are noise
canny = cv2.Canny(cv2.GaussianBlur(g, (0, 0), 1.6), 55, 140).astype(np.float32) / 255
gs = cv2.GaussianBlur(g, (0, 0), 2.0).astype(np.float32)
sx = cv2.Sobel(gs, cv2.CV_32F, 1, 0, ksize=3); sy = cv2.Sobel(gs, cv2.CV_32F, 0, 1, ksize=3)
mag = np.sqrt(sx * sx + sy * sy); mag = np.clip(mag / np.percentile(mag, 99.7), 0, 1) ** 1.3
edge = np.maximum(canny, mag * 0.22)
H2 = edge.shape[0]; yy = np.linspace(0, 1, H2)[:, None]
att = np.where(yy > 0.56, 0.3, 1.0) * np.where(yy < 0.38, 0.8, 1.0)   # water below the horizon, soft sky above
edge = cv2.GaussianBlur((edge * att).astype(np.float32), (0, 0), 0.7)
edge8 = (np.clip(edge, 0, 1) * 255).astype(np.uint8)
cv2.imwrite(f'{out}/plate-edge.png', edge8)
cv2.imwrite(f'{out}/plate-edge.jpg', edge8, [cv2.IMWRITE_JPEG_QUALITY, 88])
# review sheet: colour plate (towers gone) over the edge map
sheet = np.hstack([cv2.resize(plate, (960, 540)), cv2.cvtColor(cv2.resize((np.clip(edge, 0, 1) * 255).astype(np.uint8), (960, 540)), cv2.COLOR_GRAY2BGR)])
cv2.imwrite(f'{out}/review.png', sheet)
print('ok', plate.shape, mask.sum() // 255, 'px masked')
