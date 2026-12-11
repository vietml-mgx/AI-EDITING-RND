# V2 · đo độ MƯỢT keyframe trên chuỗi JPEG đã render (Việt 14/11: "keyframe chưa mượt")
# chênh lệch khung liên tiếp D[i]; trong từng cảnh UI: nhảy ×3,5 trong 1 khung = khởi động / dừng đột ngột · D < 0,45 = gần đứng hình
# chạy (venv có PIL + numpy): python -I -X utf8 v2_muot.py <dir jpeg element-0000.jpeg>
import sys, os
import numpy as np
from PIL import Image

d = sys.argv[1]
fs = sorted(f for f in os.listdir(d) if f.endswith('.jpeg'))
def L(i):
    im = Image.open(os.path.join(d, fs[i])); im.draft('L', (240, 135))
    return np.asarray(im.convert('L').resize((240, 135)), dtype=np.float32)
p = L(0); D = [0.0]
for i in range(1, len(fs)):
    c = L(i); D.append(float(np.abs(c - p).mean())); p = c
D = np.array(D)
# khung cảnh UI của V2Full (24 fps) — cập nhật nếu đổi nhịp
SC = {'chat': (0, 294), 'vong-the': (294, 411), '3-cap': (588, 706), 'tuong-the': (764, 823), 'so-lieu': (823, 881), 'end': (940, 1116)}
tong = 0
for k, (a, b) in SC.items():
    ev = []
    for i in range(a + 2, min(b, len(D)) - 1):
        lo, hi = min(D[i - 1], D[i]), max(D[i - 1], D[i])
        if D[i] > 30 or D[i - 1] > 30: continue   # vết cắt / chuyển cảnh mạnh
        if hi > 2.0 and hi > 3.5 * max(lo, 0.3): ev.append(f"{i}({i / 24:.2f}s){'↑' if D[i] > D[i - 1] else '↓'}{D[i - 1]:.1f}→{D[i]:.1f}")
    dead = [i for i in range(a + 1, min(b, len(D))) if D[i] < 0.45]
    tong += len(ev) + len(dead)
    print(f'{k:10s} đột ngột {len(ev):2d}: ' + ' '.join(ev[:20]))
    print(f'{"":10s} gần đứng {len(dead):2d}: {dead[:30]}')
print('TỔNG điểm chưa mượt:', tong)
