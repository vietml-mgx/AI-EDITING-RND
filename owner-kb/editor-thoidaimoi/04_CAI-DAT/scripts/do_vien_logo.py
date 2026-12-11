# Dò viền logo PNG (nền trong suốt) → polygon chính xác (JSON) để dựng 3D / SVG.
# python do_vien_logo.py <logo.png> <out.json> [eps_ratio=0.0025]
import json, sys
import cv2
import numpy as np

src, out = sys.argv[1], sys.argv[2]
eps_ratio = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0025
img = cv2.imread(src, cv2.IMREAD_UNCHANGED)
alpha = img[:, :, 3] if img.shape[2] == 4 else cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
_, m = cv2.threshold(alpha, 127, 255, cv2.THRESH_BINARY)
cnts, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
H, W = m.shape
polys = []
for i, c in enumerate(cnts):
    area = cv2.contourArea(c)
    if area < 0.0005 * W * H:
        continue
    peri = cv2.arcLength(c, True)
    ap = cv2.approxPolyDP(c, eps_ratio * peri, True).reshape(-1, 2)
    is_hole = hier[0][i][3] != -1
    polys.append({'hole': bool(is_hole), 'area': float(area), 'pts': ap.tolist()})
allp = np.concatenate([np.array(p['pts']) for p in polys])
x0, y0 = allp.min(0); x1, y1 = allp.max(0)
cx, cy, s = (x0 + x1) / 2, (y0 + y1) / 2, max(x1 - x0, y1 - y0)
# chuẩn hoá: tâm (0,0), cạnh lớn nhất = 1, trục y hướng LÊN (cho 3D)
for p in polys:
    p['norm'] = [[round((x - cx) / s, 5), round(-(y - cy) / s, 5)] for x, y in p['pts']]
res = {'src': src, 'size': [W, H], 'bbox': [int(x0), int(y0), int(x1), int(y1)], 'polys': polys}
json.dump(res, open(out, 'w'), indent=1)
for p in sorted(polys, key=lambda p: -p['area']):
    print(('HOLE ' if p['hole'] else 'POLY ') + f"{len(p['pts'])} pts area {p['area']:.0f}: " + ' '.join(f"({x},{y})" for x, y in p['pts']))
