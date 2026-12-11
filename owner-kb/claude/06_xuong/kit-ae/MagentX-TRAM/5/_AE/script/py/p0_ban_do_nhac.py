# TRAM 5 · Phase 0 · bản đồ nhạc: đoạn hình bản cắt thô × câu thoại × dạng sóng nhạc đã ghép + lưới ô nhịp + mốc
# chạy: venv-vision python -I -X utf8 p0_ban_do_nhac.py <nhac_ghep.wav 48k> <giong_16k.json> <out.png>
import sys, json, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
wv, gj, out = sys.argv[1:4]
w = wave.open(wv); sr = w.getframerate(); ch = w.getnchannels(); y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, ch).astype(np.float32).mean(1) / 32768; w.close()
D = len(y) / sr
G = json.load(open(gj, encoding="utf-8")); G = G if isinstance(G, dict) else {"segments": G}
FT = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf"
try: F = ImageFont.truetype(FT, 17); Fs = ImageFont.truetype(FT, 14); Fb = ImageFont.truetype(FT, 22)
except Exception: F = Fs = Fb = ImageFont.load_default()
Wd, Hd = 2200, 800; L, R = 60, 40
im = Image.new("RGB", (Wd, Hd), (10, 18, 20)); d = ImageDraw.Draw(im)
X = lambda t: L + (Wd - L - R) * t / D
# đoạn hình (từ do_doan.py)
VID = [(0, 7.97, "A-roll · hook"), (7.97, 10.47, "TRÒN Trâm"), (10.47, 17.53, "MG1"), (17.53, 18.40, "A"), (18.40, 23.20, "MG2"),
       (23.20, 25.03, "TRÒN"), (25.03, 27.47, "A-roll"), (27.47, 34.90, "MG3"), (34.90, 38.80, "A-roll"), (38.80, 43.00, "MG4"),
       (43.00, 44.27, "A"), (44.27, 47.07, "MG5"), (47.07, 56.31, "A-roll · CTA")]
COL = {"A": (70, 90, 96), "T": (0, 150, 120), "M": (60, 70, 140)}
d.text((L, 14), "TRAM 5 · PHASE 0 · bản đồ nhạc — \"TRAM 5 - hiphop 92 B\" (93,75 BPM · 1 ô nhịp = 2,59 s) ghép theo bản cắt thô 56,31 s", font=Fb, fill=(0, 247, 169))
for a, b, n in VID:
    c = COL["T"] if n.startswith("TRÒN") else COL["M"] if n.startswith("MG") else COL["A"]
    d.rectangle([X(a) + 1, 60, X(b) - 1, 104], fill=c); d.text((X(a) + 5, 72), n, font=Fs, fill=(240, 240, 235))
d.text((4, 74), "hình", font=Fs, fill=(150, 170, 170))
# câu thoại
row = 0
for s in G["segments"]:
    a, b = s["start"], s["end"]; yy = 118 + 26 * (row % 3); row += 1
    d.rectangle([X(a), yy, X(b), yy + 20], fill=(34, 46, 50)); d.text((X(a) + 3, yy + 2), s["text"].strip()[:int((X(b) - X(a)) / 7.2)], font=Fs, fill=(220, 225, 220))
d.text((4, 140), "lời", font=Fs, fill=(150, 170, 170))
# dạng sóng (RMS 20 ms)
hop = int(sr * 0.02); n = len(y) // hop; r = np.sqrt((y[:n * hop].reshape(n, hop) ** 2).mean(1)); r = r / (r.max() or 1)
base = 520
for i in range(n):
    t = i * 0.02; h = 230 * r[i]; d.line([X(t), base - h, X(t), base + h * 0.25], fill=(0, 170, 130))
d.text((4, 420), "nhạc", font=Fs, fill=(150, 170, 170))
# lưới ô nhịp: drop 7,97 + k·2,593 (đoạn 1), sau nối giữ nguyên lưới
for k in range(-3, 19):
    t = 7.97 + k * 2.593
    if 0 <= t <= D: d.line([X(t), 220, X(t), 600], fill=(40, 60, 62), width=1)
MOC = [(7.97, "DROP · vào thẻ Trâm", (238, 37, 79)), (42.99, "break tắt bass · \"Khác hẳn nhau…\"", (255, 190, 60)),
       (44.27, "808 dội lại · cắt MG5", (238, 37, 79)), (49.47, "trống đầy · \"combo 1, 2, 3\"", (0, 247, 169)),
       (51.0, "hạ −3 dB · CTA", (255, 190, 60)), (54.65, "cú ngân kết", (244, 241, 234)), (2.79, "808 · \"AI Media Mastery\"", (160, 160, 255))]
MOC.sort(key=lambda m: m[0])
for i, (t, s, c) in enumerate(MOC):
    tx = min(X(t) + 4, Wd - 330)
    d.line([X(t), 210, X(t), 572 + 24 * i], fill=c, width=3); d.text((tx, 560 + 24 * i), f"{t:.2f}s  {s}", font=F, fill=c)
for t in range(0, int(D) + 1, 2): d.text((X(t) - 6, 760), f"{t}", font=Fs, fill=(150, 170, 170))
SEGS = [(0, 42.99, "bài 12,91→55,90 (build → drop → groove)"), (42.99, 52.06, "bài 87,04→96,12 (break→808→trống)"), (52.06, 54.65, "bài 83,14→"), (54.65, 56.31, "kết")]
for a, b, s in SEGS: d.rectangle([X(a) + 1, 228, X(b) - 1, 250], outline=(90, 110, 110)); d.text((X(a) + 4, 231), s, font=Fs, fill=(170, 190, 190))
im.save(out); print("ok", out)
