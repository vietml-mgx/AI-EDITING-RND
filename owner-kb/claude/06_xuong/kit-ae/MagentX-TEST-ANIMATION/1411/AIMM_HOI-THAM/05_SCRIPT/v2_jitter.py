# V2 · đo giật (khung lặp / nhảy khung) trên chuỗi JPEG đã render: khung có chênh lệch với khung trước
# thấp bất thường so với 2 bên (< 35 % trung vị cửa sổ 7 khung) giữa đoạn đang chuyển động → nghi lặp khung
# chạy (venv có PIL + numpy): python -I -X utf8 v2_jitter.py <dir jpeg> [<dir jpeg 2> …]
import sys, os
import numpy as np
from PIL import Image

def diffs(d):
    fs = sorted(f for f in os.listdir(d) if f.endswith('.jpeg'))
    prev = None; out = []
    for f in fs:
        im = Image.open(os.path.join(d, f)); im.draft('L', (240, 135))
        a = np.asarray(im.convert('L').resize((240, 135)), dtype=np.float32)
        out.append(0.0 if prev is None else float(np.abs(a - prev).mean())); prev = a
    return np.array(out)

for d in sys.argv[1:]:
    x = diffs(d); n = len(x); bad = []
    for i in range(3, n - 3):
        win = np.r_[x[i - 3:i], x[i + 1:i + 4]]
        med = np.median(win)
        if med > 1.2 and x[i] < 0.35 * med: bad.append(i)
    print(os.path.basename(d), '· nghi lặp khung:', len(bad))
    fps = 24 if n < 1200 else 30
    print('   ', ' '.join(f'{i}({i/fps:.1f}s)' for i in bad[:60]))
    fps = 24 if n < 1200 else 30; a = int(12.6 * fps); b = int(14.2 * fps)
    print(f'    12,6–14,2 s (khung {a}-{b}):', ' '.join(f'{v:.1f}' for v in x[a:b]))
