# quét frame "lộ bản cắt thô": phần lớn khung gần đen (cat_tho = khung nhỏ trên nền đen)
import subprocess, sys
import numpy as np
f = sys.argv[1]
W, H = 54, 96
p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", f, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
n = 0
rows = []
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H:
        break
    a = np.frombuffer(b, np.uint8).reshape(H, W)
    dark = (a < 18).mean()
    # viền ngoài (2 cột trái/phải + 4 hàng trên/dưới) có đen không
    edge = np.concatenate([a[:, :3].ravel(), a[:, -3:].ravel(), a[:5].ravel(), a[-5:].ravel()])
    edark = (edge < 18).mean()
    rows.append((n, dark, edark))
    n += 1
print("frames", n)
for n, d, e in rows:
    if d > 0.45 or e > 0.6:
        print(f"f{n} t={n/30:.3f} dark={d:.2f} edge={e:.2f}")
