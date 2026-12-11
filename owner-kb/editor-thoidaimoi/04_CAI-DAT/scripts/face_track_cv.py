# Bám mặt bằng OpenCV (Haar cascade, không cần MediaPipe — Smart App Control chặn mediapipe) → toạ độ tâm mặt + cỡ mặt từng frame, lọc mượt → JSON để ghi keyframe vào Null trong AE.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I face_track_cv.py <thư mục jpg> <file json ra> [scale_ve_comp=1.0]
#   JSON: {"fps":30,"pts":[[x,y,w],...]} toạ độ theo khung gốc nhân scale_ve_comp (vd ảnh 1080×1920 → comp 1080 thì 1.0)
import sys, os, json
import numpy as np
import cv2
sys.stdout.reconfigure(encoding='utf-8')
src, out = sys.argv[1], sys.argv[2]
k = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
cas = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
files = sorted(f for f in os.listdir(src) if f.lower().endswith(('.jpg', '.png')))
raw = []
for fn in files:
    img = cv2.imdecode(np.fromfile(os.path.join(src, fn), np.uint8), cv2.IMREAD_GRAYSCALE)
    s = 0.5; sm = cv2.resize(img, None, fx=s, fy=s)
    faces = cas.detectMultiScale(sm, scaleFactor=1.1, minNeighbors=6, minSize=(60, 60))
    if len(faces):
        x, y, w, h = max(faces, key=lambda f: f[2] * f[3]); raw.append([(x + w / 2) / s, (y + h / 2) / s, w / s])
    else:
        raw.append(None)
# lấp frame trượt bằng nội suy, rồi lọc mượt (trung bình trượt 2 phía, cửa sổ 9 frame) — tránh rung giật của detector
idx = [i for i, r in enumerate(raw) if r]
if not idx: raise SystemExit('khong thay mat')
arr = np.array([raw[i] if raw[i] else [np.nan] * 3 for i in range(len(raw))], float)
for c in range(3):
    col = arr[:, c]; good = ~np.isnan(col); arr[:, c] = np.interp(np.arange(len(col)), np.where(good)[0], col[good])
win = 9; ker = np.ones(win) / win; pad = win // 2
sm = np.vstack([np.convolve(np.pad(arr[:, c], pad, mode='edge'), ker, mode='valid') for c in range(3)]).T * k
json.dump({'fps': 30, 'detected': len(idx), 'n': len(raw), 'pts': sm.round(2).tolist()}, open(out, 'w'))
print(f'{len(idx)}/{len(raw)} frame thay mat · x {sm[:,0].min():.0f}–{sm[:,0].max():.0f} · y {sm[:,1].min():.0f}–{sm[:,1].max():.0f} · w {sm[:,2].mean():.0f}')
