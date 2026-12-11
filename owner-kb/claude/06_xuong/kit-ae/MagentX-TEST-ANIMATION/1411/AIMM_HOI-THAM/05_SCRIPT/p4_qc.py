# Phase 4 · tờ QC từ file render MASTER: cú cắt dive→showcase (từng frame), 33 shot showcase (giữa mỗi shot), end card
# chạy (venv có cv2 + PIL): python -I -X utf8 p4_qc.py <master.mov> <bang.json> <out_dir> <lần>
import sys, os, json
import cv2
from PIL import Image, ImageDraw, ImageFont

src, bj, out, lan = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
B = json.load(open(bj, encoding='utf-8'))
FB = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", s)
FR = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", s)
BG, MINT, W_, YEL, GREY = (8, 24, 28), (0, 247, 169), (240, 240, 240), (255, 220, 0), (150, 170, 172)
cap = cv2.VideoCapture(src)
NF = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
def grab(n):
    cap.set(cv2.CAP_PROP_POS_FRAMES, n); ok, f = cap.read()
    return Image.fromarray(cv2.cvtColor(f, cv2.COLOR_BGR2RGB)) if ok else Image.new('RGB', (1920, 1080))
fr = lambda t: int(t * 30 + 0.5)
TW, TH = 480, 270
rows = []
# 1) cú cắt
cut = [336, 339, 341, 342, 343, 346]
# 2) showcase: giữa mỗi shot
ins = [342] + [fr(s['t0']) for s in B['show'][1:]]
outs = ins[1:] + [908]
show = [((a + b) // 2, s) for a, b, s in zip(ins, outs, B['show'])]
# 3) end card
endc = [908, 912, 922, 930, 940, 956, 963, 968, 990, 1036]
H1 = 60
def section(title, items, cols):
    r = (len(items) + cols - 1) // cols
    im = Image.new('RGB', (cols * (TW + 6) + 6, H1 + r * (TH + 30)), BG); d = ImageDraw.Draw(im)
    d.text((8, 16), title, font=FB(24), fill=W_)
    for k, (n, lab) in enumerate(items):
        x = 6 + (k % cols) * (TW + 6); y = H1 + (k // cols) * (TH + 30)
        im.paste(grab(n).resize((TW, TH), Image.LANCZOS), (x, y))
        d.text((x + 2, y + TH + 4), lab, font=FB(16), fill=YEL)
    return im
cols = 6
s1 = section(f'PHASE 4 · lần {lan} — 1) cú dive → cắt sang showcase đúng drop (frame 342 = 11,40 s)', [(n, f'frame {n} · {n/30:.2f}s'.replace('.', ',')) for n in cut], cols)
s2 = section('2) showcase 33 shot (khung giữa mỗi shot) — số · mã · giây vào', [(n, f"#{s['n']:02d} {s['ma']} · {s['t0']:.2f}s".replace('.', ',')) for n, s in show], cols)
s3 = section('3) end card: logo AIMM 30,27 s → LV3 → ô comment gõ "MASTERY" → bấm gửi đúng cú dừng nhạc 32,12 s', [(n, f'frame {n} · {n/30:.2f}s'.replace('.', ',')) for n in endc], 5 if len(endc) == 10 else cols)
W = max(s.width for s in (s1, s2, s3))
sheet = Image.new('RGB', (W, s1.height + s2.height + s3.height), BG)
y = 0
for s in (s1, s2, s3): sheet.paste(s, (0, y)); y += s.height
sheet.save(os.path.join(out, f'P4v{lan}_DEMO-SHEET.jpg'), quality=88)
print('ok', NF, 'frame')
