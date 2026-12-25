# The tower still as a line drawing (Artilect v5 "Line to Room" recipe, adapted for a photo: bilateral smoothing first,
# then Canny contours plus a little Sobel shading). Ember ink on band-0 paper, and a night version (cream ink on near-black).
# Run: python3 -I tools/sketch.py ../../preview/public/media/hero-f1-2400.webp media
import cv2, numpy as np, sys
src, out = sys.argv[1], sys.argv[2]
img = cv2.imread(src); g8 = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY); g = g8.astype(np.float32) / 255
gb = cv2.GaussianBlur(g, (0, 0), 1.0)
mag = np.hypot(cv2.Sobel(gb, cv2.CV_32F, 1, 0, ksize=3), cv2.Sobel(gb, cv2.CV_32F, 0, 1, ksize=3))
lo, hi = np.percentile(mag, 70), np.percentile(mag, 98.5); shade = np.clip((mag - lo) / (hi - lo), 0, 1)
bl = cv2.bilateralFilter(g8, 9, 60, 7)
can = cv2.Canny(bl, 40, 120).astype(np.float32) / 255
can = cv2.dilate(can, np.ones((2, 2), np.uint8)); can = cv2.GaussianBlur(can, (0, 0), 0.6)
ink = np.clip(can + shade * 0.3, 0, 1)[..., None]
PAPER = np.array([0xe8, 0xf3, 0xff], np.float32); EMBER = np.array([0x06, 0x2a, 0xc4], np.float32)  # BGR: #fff3e8, #c42a06
NIGHT = np.array([8, 8, 8], np.float32); CREAM = np.array([0xd8, 0xe6, 0xf2], np.float32)
cv2.imwrite(f"{out}/sketch-paper-2400.webp", (PAPER + (EMBER - PAPER) * ink).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
cv2.imwrite(f"{out}/sketch-night-2400.webp", (NIGHT + (CREAM - NIGHT) * ink * 0.92).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
print("ok", img.shape[1], img.shape[0])
