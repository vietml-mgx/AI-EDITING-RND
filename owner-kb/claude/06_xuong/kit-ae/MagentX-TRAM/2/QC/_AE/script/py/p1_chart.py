# Biểu đồ mức âm Phase 1: giọng (trắng) + nhạc (mint) theo thời gian (LUFS ngắn hạn ~0,4 s), vạch drop + vạch cắt hình + vạch đầu bar.
# python p1_chart.py <giọng/video> <nhạc đã đặt mức.wav> <out.png> <drop_s> <bar_s> <cuts: f1,f2,...>
import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

voice, music, out, drop, bar = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
cuts = [int(c) / 30 for c in sys.argv[6].split(",")] if len(sys.argv) > 6 else []
SR = 16000


def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)


def env(x, hop=0.05, win=0.4):
    h, w = int(SR * hop), int(SR * win)
    return np.array([20 * np.log10(np.sqrt(np.mean(x[max(0, i - w // 2):i + w // 2] ** 2) + 1e-10)) for i in range(0, len(x), h)])


v, m = env(load(voice)), env(load(music))
n = min(len(v), len(m)); dur = n * 0.05
W, H, L, T, B = 2400, 900, 90, 70, 80
img = Image.new("RGB", (W, H), (8, 20, 24)); d = ImageDraw.Draw(img)
f = ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", 22); fb = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 26)
X = lambda t: L + (W - L - 30) * t / dur
Y = lambda db: T + (H - T - B) * (0 - db) / 60
for db in range(0, -61, -10):
    d.line([(L, Y(db)), (W - 30, Y(db))], fill=(30, 55, 60)); d.text((10, Y(db) - 12), f"{db} dB", font=f, fill=(140, 170, 170))
t = drop
while t < dur:
    d.line([(X(t), T), (X(t), H - B)], fill=(22, 60, 58)); t += bar
for c in cuts:
    d.line([(X(c), H - B), (X(c), H - B + 22)], fill=(255, 210, 60), width=3)
for s in range(0, int(dur) + 1, 5):
    d.text((X(s) - 12, H - B + 28), f"{s}s", font=f, fill=(170, 190, 190))
d.line([(X(drop), T - 10), (X(drop), H - B)], fill=(255, 90, 90), width=3); d.text((X(drop) + 8, T - 2), f"DROP {drop:.2f}s", font=f, fill=(255, 120, 120))
d.line([(X(i * 0.05), Y(max(-60, m[i]))) for i in range(n)], fill=(0, 247, 169), width=2)
d.line([(X(i * 0.05), Y(max(-60, v[i]))) for i in range(n)], fill=(240, 240, 235), width=2)
sp = v > (np.percentile(v, 60))
d.text((L, 16), f"PHASE 1 · mức âm theo thời gian — giọng (trắng) / nhạc (xanh mint) · vạch vàng = điểm cắt hình · lưới mờ = đầu bar · lúc nói: giọng {np.mean(v[:n][sp[:n]]):.1f} dB, nhạc {np.mean(m[:n][sp[:n]]):.1f} dB", font=fb, fill=(255, 255, 255))
img.save(out)
print("lúc nói: giọng", round(float(np.mean(v[:n][sp[:n]])), 1), "dB · nhạc", round(float(np.mean(m[:n][sp[:n]])), 1), "dB")
