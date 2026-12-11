import sys, subprocess, numpy as np
from PIL import Image, ImageDraw
mov, out = sys.argv[1], sys.argv[2]
W, H = 216, 384
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", mov, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
n = len(fr); d = [0.0] + [float(np.abs(fr[i].astype(np.int16) - fr[i - 1].astype(np.int16)).mean()) for i in range(1, n)]
print("frames", n)
print("dung im (diff < 0.25):", [i + 120 for i in range(1, n) if d[i] < 0.25])
print("dinh (diff > 20):", [(i + 120, round(d[i], 1)) for i in range(1, n) if d[i] > 20])
import statistics
for a, b, name in ((0, 40, "ho phach 120-160"), (50, 80, "bat den 170-200"), (80, 120, "kinh vao 200-240"), (120, 160, "can canh 240-280"), (160, 192, "tach lop 280-312")):
    seg = d[max(1, a):b]; print(f"{name}: tb {statistics.mean(seg):.2f} · min {min(seg):.2f} · max {max(seg):.1f}")
def sheet(idx, cols, path):
    tw, th = 150, 267; rows = (len(idx) + cols - 1) // cols
    sh = Image.new("RGB", (cols * tw, rows * th)); dr = ImageDraw.Draw(sh)
    for k, i in enumerate(idx):
        im = Image.fromarray(fr[i]).resize((tw, th), Image.LANCZOS); x, y = (k % cols) * tw, (k // cols) * th; sh.paste(im, (x, y))
        dr.rectangle([x, y, x + 34, y + 13], fill=(0, 0, 0)); dr.text((x + 3, y + 1), str(i + 120), fill=(255, 255, 0))
    sh.save(path, quality=88); print(path, sh.size)
sheet(list(range(26, 98, 2)), 12, out + "_A.jpg")
sheet(list(range(110, 190, 2)), 12, out + "_B.jpg")
# đồ thị năng lượng chuyển động
G = Image.new("RGB", (192 * 6, 220), (10, 20, 24)); dr = ImageDraw.Draw(G); mx = max(d)
for i in range(1, n):
    h = int(200 * min(1.0, (d[i] / 40.0) ** 0.6)); dr.rectangle([i * 6, 210 - h, i * 6 + 4, 210], fill=(61, 245, 192) if d[i] >= 0.25 else (255, 60, 60))
for f in (130, 140, 150, 160, 170, 200, 240, 280): dr.line([(f - 120) * 6, 0, (f - 120) * 6, 14], fill=(255, 220, 0)); dr.text(((f - 120) * 6 + 3, 2), str(f), fill=(255, 220, 0))
G.save(out + "_nang-luong.png"); print("graph ok")
