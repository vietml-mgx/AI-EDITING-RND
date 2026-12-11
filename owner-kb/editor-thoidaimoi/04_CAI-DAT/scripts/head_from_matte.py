# Bám đầu từ matte người (RVM / SAM2 / BiRefNet): đỉnh đầu + tâm & bề rộng dải đầu từng frame, lọc mượt → JSON để ghi keyframe vào Null trong AE.
# Thay cho detector mặt (OpenCV 5 trong venv-vision không kèm Haar cascade; MediaPipe bị Smart App Control chặn).
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I head_from_matte.py <thư mục alpha png> <json ra> [ti_le_dai_dau=0.11]
#   JSON: {"fps":30,"pts":[[cx, cy, w, top],...]} — cx/cy tâm đầu, w bề rộng đầu, top đỉnh đầu (px khung gốc)
import sys, os, json
import numpy as np
import cv2
sys.stdout.reconfigure(encoding='utf-8')
src, out = sys.argv[1], sys.argv[2]
band = float(sys.argv[3]) if len(sys.argv) > 3 else 0.11
files = sorted(f for f in os.listdir(src) if f.lower().endswith('.png'))
rows = []
for fn in files:
    a = cv2.imdecode(np.fromfile(os.path.join(src, fn), np.uint8), cv2.IMREAD_GRAYSCALE)
    H, W = a.shape; m = a > 128
    cnt = m.sum(1); ys = np.where(cnt > W * 0.02)[0]
    if not len(ys): rows.append([np.nan] * 4); continue
    top = ys[0]; b = m[top: top + int(H * band)]
    yy, xx = np.nonzero(b)
    cx = xx.mean(); cy = top + yy.mean(); w = np.percentile(xx, 95) - np.percentile(xx, 5)
    rows.append([cx, cy, w, top])
arr = np.array(rows, float)
for c in range(4):
    col = arr[:, c]; g = ~np.isnan(col); arr[:, c] = np.interp(np.arange(len(col)), np.where(g)[0], col[g])
win = 7; ker = np.ones(win) / win; pad = win // 2
sm = np.vstack([np.convolve(np.pad(arr[:, c], pad, mode='edge'), ker, mode='valid') for c in range(4)]).T
json.dump({'fps': 30, 'n': len(rows), 'pts': sm.round(2).tolist()}, open(out, 'w'))
print(f'{len(rows)} frame · cx {sm[:,0].min():.0f}–{sm[:,0].max():.0f} · cy {sm[:,1].min():.0f}–{sm[:,1].max():.0f} · w {sm[:,2].mean():.0f} · top {sm[:,3].min():.0f}–{sm[:,3].max():.0f}')
