# Gộp matte: alpha RVM (tóc mềm) × cổng SAM 2.1 đã nới (chỉ đúng người được chọn) → lớp người RGBA để đặt chữ phía sau.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I matte_combine.py <jpg dir> <sam2 dir> <rvm dir> <out dir> [nới px=31]
#   Ra: <out>/p#####.png (RGBA, RGB gốc không đổi màu) + <out>/../matte_qc.jpg (tờ so 5 frame: SAM2 | RVM | gộp).
import sys, os
import numpy as np
import cv2

sys.stdout.reconfigure(encoding='utf-8')
src, sd, rd, out = sys.argv[1:5]
grow = int(sys.argv[5]) if len(sys.argv) > 5 else 31
os.makedirs(out, exist_ok=True)
rdimg = lambda p, f=cv2.IMREAD_GRAYSCALE: cv2.imdecode(np.fromfile(p, np.uint8), f)
files = sorted(f for f in os.listdir(src) if f.endswith('.jpg'))
qc = []
for i, fn in enumerate(files):
    img = rdimg(os.path.join(src, fn), cv2.IMREAD_COLOR)
    s = rdimg(os.path.join(sd, f'm{i:05d}.png')) / 255.0
    r = rdimg(os.path.join(rd, f'a{i:05d}.png')) / 255.0
    g = cv2.dilate((s > 0.5).astype(np.uint8), np.ones((grow, grow), np.uint8)).astype(np.float32)
    g = cv2.GaussianBlur(g, (0, 0), grow / 5)
    a = np.clip(r * g, 0, 1)
    rgba = np.dstack([img, (a * 255).astype(np.uint8)])
    cv2.imencode('.png', rgba)[1].tofile(os.path.join(out, f'p{i:05d}.png'))
    if i in (0, len(files) // 4, len(files) // 2, 3 * len(files) // 4, len(files) - 1):
        row = [cv2.resize((x * 255).astype(np.uint8), (416, 312)) for x in (s, r, a)]
        qc.append(np.hstack(row))
cv2.imencode('.jpg', np.vstack(qc))[1].tofile(os.path.join(os.path.dirname(out.rstrip('\\/')), 'matte_qc.jpg'))
print(f'xong {len(files)} frame RGBA')
