# Phase 1 · catalog shot: tách shot theo vết cắt (scdet) và vẽ tờ catalog mỗi clip (3 khung / shot)
# chạy: venv-depth python -I p1_catalog.py <src_dir> <cuts_dir> <out_dir>
import sys, os, json, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

src, cuts_dir, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
F = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 18)
Fs = ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", 15)

def clips():
    names = [f[:-4] for f in os.listdir(src) if f.lower().endswith('.mp4')]
    key = lambda n: (int(''.join(c for c in n if c.isdigit())), n)
    return sorted(names, key=key)

def grab(cap, fps, t):
    cap.set(cv2.CAP_PROP_POS_FRAMES, max(0, int(round(t * fps))))
    ok, fr = cap.read()
    return cv2.cvtColor(fr, cv2.COLOR_BGR2RGB) if ok else None

all_shots = {}
for n in clips():
    cap = cv2.VideoCapture(os.path.join(src, n + '.mp4'))
    fps = cap.get(cv2.CAP_PROP_FPS); nf = cap.get(cv2.CAP_PROP_FRAME_COUNT); dur = nf / fps
    W, H = cap.get(cv2.CAP_PROP_FRAME_WIDTH), cap.get(cv2.CAP_PROP_FRAME_HEIGHT)
    vert = H > W
    p = os.path.join(cuts_dir, f'cuts_{n}.txt')
    cs = []
    if os.path.exists(p):
        for line in open(p, encoding='utf-8-sig'):
            line = line.strip()
            if line: cs.append(float(line))
    edges = [0.0] + sorted(cs) + [dur]
    shots = []
    for i in range(len(edges) - 1):
        a, b = edges[i], edges[i + 1]
        if b - a < 0.12: continue
        shots.append({'id': f'{n}.{len(shots)+1:02d}', 'clip': n, 'a': round(a, 3), 'b': round(b, 3), 'dur': round(b - a, 2)})
    all_shots[n] = shots
    # tờ catalog
    tw, th = (108, 192) if vert else (240, 135)
    cell_w, cell_h = tw * 3 + 8, th + 28
    cols = 6 if vert else 3
    rows = (len(shots) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * cell_w + 8, rows * cell_h + 8), (18, 18, 18))
    d = ImageDraw.Draw(sheet)
    for k, s in enumerate(shots):
        x0 = 8 + (k % cols) * cell_w; y0 = 8 + (k // cols) * cell_h
        a, b = s['a'], s['b']; L = b - a
        for j, f in enumerate((0.12, 0.5, 0.88)):
            fr = grab(cap, fps, a + L * f)
            if fr is None: continue
            im = Image.fromarray(fr).resize((tw, th), Image.BILINEAR)
            sheet.paste(im, (x0 + j * tw, y0 + 24))
        d.text((x0, y0 + 2), s['id'], font=F, fill=(255, 220, 0))
        d.text((x0 + 70, y0 + 4), f"{a:.1f}–{b:.1f}s ({s['dur']:.1f})", font=Fs, fill=(200, 200, 200))
    sheet.save(os.path.join(out, f'cat_{n}.jpg'), quality=88)
    cap.release()
    print(n, len(shots), 'shots', f'{dur:.1f}s', 'vert' if vert else '')
json.dump(all_shots, open(os.path.join(out, 'shots.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
