# Hybrid hook: chọn frame nguyên liệu NÉT NHẤT (ít chuyển động nhất) trong mỗi shot cầm đồ vật.
# python -I hh_pick.py <qa_dir>   (đọc qa_dir/mat/m####.jpg, ghi qa_dir/pose/<ten>.png)
import sys, os, shutil
import numpy as np
import cv2

qa = sys.argv[1]
M = os.path.join(qa, 'mat')
SHOTS = [('chuot', 82, 114), ('tai-nghe', 120, 157), ('ban-phim', 161, 200), ('keo', 206, 245)]


def rd(p, f=cv2.IMREAD_GRAYSCALE):
    return cv2.imdecode(np.fromfile(p, np.uint8), f)


os.makedirs(os.path.join(qa, 'pose'), exist_ok=True)
for name, a, b in SHOTS:
    best = None
    prev = None
    sc = []
    for n in range(a, b + 1):
        g = cv2.resize(rd(os.path.join(M, f'm{n:04d}.jpg')), (416, 312)).astype(np.float32)
        lap = cv2.Laplacian(g, cv2.CV_32F).var()
        mot = float(np.mean(np.abs(g - prev))) if prev is not None else 99
        prev = g
        sc.append((n, mot, lap))
    # điểm = chuyển động trung bình 2 phía nhỏ + độ nét cao
    for k in range(1, len(sc) - 1):
        n, mot, lap = sc[k]
        m2 = (mot + sc[k + 1][1]) / 2
        s = m2 - 0.002 * lap
        if best is None or s < best[0]:
            best = (s, n, m2, lap)
    print(name, 'frame', best[1], 'motion', round(best[2], 2), 'sharp', round(best[3], 1))
    src = os.path.join(M, f'm{best[1]:04d}.jpg')
    img = cv2.imdecode(np.fromfile(src, np.uint8), cv2.IMREAD_COLOR)
    cv2.imencode('.png', img)[1].tofile(os.path.join(qa, 'pose', f'{name}_{best[1]}.png'))
