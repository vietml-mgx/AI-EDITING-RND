# V2 · vẽ phổ + năng lượng sub/bass + downbeat từ nl.npz (venv có PIL)
# chạy: python -I -X utf8 v2_ve_nl.py <nl.npz> <out.png> [row_seconds=45] [marks "t:nhãn,…"]
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

z = np.load(sys.argv[1]); out = sys.argv[2]
RS = float(sys.argv[3]) if len(sys.argv) > 3 else 45.0
marks = []
if len(sys.argv) > 4 and sys.argv[4]:
    for it in sys.argv[4].split(','):
        t, lab = it.split(':', 1); marks.append((float(t), lab))
mel, dt = z['mel'], float(z['dt']); sub, bass = z['sub'], z['bass']; dbs = z['dbs']; beats = z['beats']
T = mel.shape[1] * dt
F = ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", 13)
W, H = 1900, 290
lo, hi = np.percentile(mel, 30), np.percentile(mel, 99.5)
rows = []
t0 = 0.0
while t0 < T:
    t1 = t0 + RS
    a, b = int(t0 / dt), min(mel.shape[1], int(t1 / dt))
    img = np.clip((mel[:, a:b] - lo) / (hi - lo), 0, 1)[::-1]
    g = Image.fromarray((img * 255).astype(np.uint8)).resize((max(1, int(W * (b - a) * dt / RS)), 160))
    im = Image.merge('RGB', [g, g.point(lambda v: int(v * 0.8)), g.point(lambda v: int(v * 0.5))])
    cv = Image.new('RGB', (W, H), (10, 10, 10)); cv.paste(im, (0, 0)); d = ImageDraw.Draw(cv)
    X = lambda t: (t - t0) / RS * W
    for arr, col in ((sub, (255, 80, 80)), (bass, (255, 200, 60))):
        v = arr[a:b] / (np.percentile(arr, 99) + 1e-9)
        d.line([(X(t0 + k * dt), 282 - min(float(v[k]), 1.15) * 100) for k in range(0, len(v), 2)], fill=col, width=1)
    for t in beats[(beats >= t0) & (beats < t1)]: d.line([(X(t), 160), (X(t), 168)], fill=(150, 150, 150))
    for i, t in enumerate(dbs):
        if t0 <= t < t1:
            d.line([(X(t), 0), (X(t), 290)], fill=(0, 247, 169)); d.text((X(t) + 2, 162), f'{i+1}·{t:.1f}', font=F, fill=(0, 247, 169))
    for t, lab in marks:
        if t0 <= t < t1: d.line([(X(t), 0), (X(t), 290)], fill=(255, 230, 0), width=2); d.text((X(t) + 3, 4), lab, font=F, fill=(255, 230, 0))
    d.text((4, 4), f'{t0:.0f}–{t1:.0f}s · mint = downbeat (bar·giây) · đỏ = sub 25–70 Hz · vàng = bass 70–200 Hz', font=F, fill=(255, 255, 255))
    rows.append(cv); t0 = t1
sh = Image.new('RGB', (W, H * len(rows)), (0, 0, 0))
for k, r in enumerate(rows): sh.paste(r, (0, k * H))
sh.save(out); print('ok', len(rows))
