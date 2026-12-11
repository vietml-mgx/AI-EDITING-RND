# Phase 2 · vẽ tờ phổ từ .npz của p2_phantich.py (venv có PIL)
# chạy: python -I -X utf8 p2_ve.py <in.npz> <beats_bt.json> <out.png> [marks "t:nhãn,t:nhãn"]
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont

z = np.load(sys.argv[1]); bt = json.load(open(sys.argv[2])); out = sys.argv[3]
marks = []
if len(sys.argv) > 4 and sys.argv[4]:
    for it in sys.argv[4].split(','):
        t, lab = it.split(':', 1); marks.append((float(t), lab))
beats = np.array(bt['beats']); dbs = np.array(bt['downbeats'])
F = ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", 13)
W, H = 1900, 300
rows = []
for n, (a, b) in enumerate(z['spans']):
    D = z[f'mel{n}']; img = np.clip((D + 70) / 70, 0, 1)[::-1]
    g = Image.fromarray((img * 255).astype(np.uint8)).resize((W, 170))
    im = Image.merge('RGB', [g, g.point(lambda v: int(v * 0.8)), g.point(lambda v: int(v * 0.5))])
    cv = Image.new('RGB', (W, H), (10, 10, 10)); cv.paste(im, (0, 0)); d = ImageDraw.Draw(cv)
    for key, col in (('rms', (120, 220, 255)), ('low', (255, 90, 90))):
        v = z[f'{key}{n}']; v = v / (np.percentile(v, 99) + 1e-9); xs = np.linspace(0, W - 1, len(v))
        d.line([(float(x), 292 - float(min(v[k], 1.15)) * 105) for k, x in enumerate(xs)], fill=col, width=1)
    X = lambda t: (t - a) / (b - a) * W
    for t in beats[(beats >= a) & (beats <= b)]: d.line([(X(t), 170), (X(t), 178)], fill=(170, 170, 170))
    for t in dbs[(dbs >= a) & (dbs <= b)]:
        d.line([(X(t), 0), (X(t), 300)], fill=(0, 247, 169), width=1); d.text((X(t) + 2, 172), f'{t:.2f}', font=F, fill=(0, 247, 169))
    for t, lab in marks:
        if a <= t <= b:
            d.line([(X(t), 0), (X(t), 300)], fill=(255, 220, 0), width=2); d.text((X(t) + 3, 20), lab, font=F, fill=(255, 220, 0))
    d.text((4, 4), f'{a:.1f}–{b:.1f}s   mint = downbeat · đỏ = trầm 30–150 Hz (kick/bass) · xanh = RMS', font=F, fill=(255, 255, 255))
    rows.append(cv)
sh = Image.new('RGB', (W, H * len(rows)), (0, 0, 0))
for k, r in enumerate(rows): sh.paste(r, (0, k * H))
sh.save(out); print('ok')
