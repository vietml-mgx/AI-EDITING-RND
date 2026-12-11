# so từng frame 2 bản (lan2 vs lan3) ở 108x192 → liệt kê frame chênh > ngưỡng
import subprocess, sys
import numpy as np
a, b = sys.argv[1], sys.argv[2]
W, H = 108, 192
def pipe(f):
    return subprocess.Popen(["ffmpeg", "-v", "error", "-i", f, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
pa, pb = pipe(a), pipe(b)
n = 0; out = []
while True:
    x = pa.stdout.read(W * H * 3); y = pb.stdout.read(W * H * 3)
    if len(x) < W * H * 3 or len(y) < W * H * 3:
        break
    d = np.abs(np.frombuffer(x, np.uint8).astype(np.int16) - np.frombuffer(y, np.uint8).astype(np.int16)).mean()
    if d > 1.0:
        out.append((n, d))
    n += 1
print("frames", n, "khac", len(out))
for f, d in out:
    print(f"f{f} t={f/30:.3f} diff={d:.2f}")
