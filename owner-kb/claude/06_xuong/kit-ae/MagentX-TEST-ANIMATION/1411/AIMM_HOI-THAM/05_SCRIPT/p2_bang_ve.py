# Phase 2 · tờ QC nhịp: dòng thời gian (năng lượng nhạc + bar + tin nhắn + vết cắt) + storyboard 33 slot showcase
# chạy (venv có PIL + cv2): python -I -X utf8 p2_bang_ve.py <bang.json> <luoi.json> <env.npz> <src_dir> <out.jpg>
import sys, json, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

B = json.load(open(sys.argv[1], encoding='utf-8')); L = json.load(open(sys.argv[2], encoding='utf-8'))
E = np.load(sys.argv[3]); src, out = sys.argv[4], sys.argv[5]
FB = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", s)
FR = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", s)
BG, MINT, W_, GREY, ORG, PINK, YEL = (8, 24, 28), (0, 247, 169), (240, 240, 240), (140, 160, 162), (255, 170, 60), (240, 48, 112), (255, 220, 0)
W = 2000; PAD = 30; TW = W - 2 * PAD; dur = B['dai_video']
X = lambda t: PAD + t / dur * TW

# ---- dòng thời gian ----
TH = 630
tl = Image.new('RGB', (W, TH), BG); d = ImageDraw.Draw(tl)
d.text((PAD, 14), 'PHASE 2 · NHẠC + BẢNG NHỊP · lần 2 (bỏ nhịp câm) — bài "nu-disco 124 A" (đo thật ≈ 126,6 BPM, 1 bar ≈ 1,90 s) · ghép còn 34,8 s', font=FB(26), fill=W_)
d.text((PAD, 50), 'mint = downbeat (số bar) · vạch trắng nhỏ = phách · vạch hồng = vết cắt showcase · chữ vàng = tin nhắn / camera', font=FR(17), fill=GREY)
# vùng đoạn
segc = {'intro': (30, 60, 66), 'don': (40, 70, 60), 'lang': (0, 0, 0), 'drop': (20, 50, 40), 'ket': (50, 40, 30)}
segn = {'intro': 'INTRO filter mở dần (4 bar)', 'don': 'DỒN (2 bar)', 'lang': 'CÂM', 'drop': 'DROP · SHOWCASE (10 bar)', 'ket': 'KẾT · END CARD'}
y0, y1 = 90, 330
for s in L['doan']:
    a = s['video_a']; b = a + s['dai']
    d.rectangle([X(a), y0, X(b), y1], fill=segc[s['ten']])
    d.text((X(a) + 4, y0 + 4), segn[s['ten']], font=FB(15), fill=W_)
# năng lượng
rms, low, dt = E['rms'], E['low'], float(E['dt'])
for arr, col in ((rms, (120, 210, 240)), (low, (255, 100, 100))):
    v = arr / (np.percentile(arr, 99) + 1e-9); n = len(v)
    pts = [(X(k * dt), y1 - 8 - min(v[k], 1.1) * 150) for k in range(0, n, 2)]
    d.line(pts, fill=col, width=1)
# phách + downbeat
for p in L['phach']:
    if p.get('cam'): continue
    t = max(0, p['t'])
    if p.get('down'):
        d.line([(X(t), y0), (X(t), y1 + 10)], fill=MINT, width=1); d.text((X(t) + 2, y1 + 10), str(p['bar']), font=FB(14), fill=MINT)
    else:
        d.line([(X(t), y1 - 10), (X(t), y1)], fill=(200, 200, 200), width=1)
# vết cắt showcase
for s in B['show']:
    d.line([(X(s['t0']), y1 - 60), (X(s['t0']), y1)], fill=PINK, width=2)
# mốc lớn
for t, lab, col in [m for m in ((B['drop'], 'DROP', YEL), (B.get('lang'), 'câm', W_), (B['ket'], 'END CARD', YEL), (B['cta'], 'CTA', YEL)) if m[0] is not None]:
    d.line([(X(t), y0 - 6), (X(t), y1 + 30)], fill=col, width=3)
# tin nhắn: số trên dòng thời gian + bảng 2 cột bên dưới
for k, e in enumerate(B['chat']):
    t = max(0, e['t']); yy = 362 + (k % 2) * 22
    d.line([(X(t), y1), (X(t), yy)], fill=YEL, width=1)
    d.text((X(t) - 4, yy), str(k + 1), font=FB(15), fill=YEL)
for k, e in enumerate(B['chat']):
    who = {'mx': 'MagentX: ', 'hv': 'học viên: ', 'cam': '', 'drop': ''}[e['ai']]
    txt = f"{k + 1:>2}. {max(0, e['t']):5.2f} s · bar {e['bar']} phách {e['beat']} · {who}{e['noi_dung']}".replace('🔥', '🔥').replace('▶', '►')
    cx = PAD + (k // 8) * (TW // 2); cy = 410 + (k % 8) * 26
    d.text((cx, cy), txt[:95], font=FR(16), fill=YEL if e['ai'] in ('mx', 'hv') else W_)
d.text((X(B['drop']) + 4, y0 - 24), 'DROP 11,42 s', font=FB(16), fill=YEL)
d.text((X(B['ket']) + 4, y0 - 24), 'END CARD 30,27 s', font=FB(16), fill=YEL)
d.text((X(B['cta']) + 4, y0 + 22), 'CTA 32,12 s', font=FB(15), fill=YEL)

# ---- storyboard ----
caps = {}
def frame(clip, t):
    if clip not in caps: caps[clip] = cv2.VideoCapture(os.path.join(src, clip + '.mp4'))
    c = caps[clip]; c.set(cv2.CAP_PROP_POS_FRAMES, int(round(t * c.get(cv2.CAP_PROP_FPS)))); ok, f = c.read()
    return Image.fromarray(cv2.cvtColor(f, cv2.COLOR_BGR2RGB))
cols = 8; cw = (W - 2 * PAD - (cols - 1) * 10) // cols; ch = int(cw * 9 / 16)
rows = (len(B['show']) + cols - 1) // cols
SB = Image.new('RGB', (W, 60 + rows * (ch + 62)), BG); d2 = ImageDraw.Draw(SB)
d2.text((PAD, 16), 'SHOWCASE · 33 shot theo phách (1 phách = 0,47 s) — đổi thứ tự / thay mã thì ghi "#07 → S44" ...', font=FB(22), fill=W_)
for k, s in enumerate(B['show']):
    x = PAD + (k % cols) * (cw + 10); y = 60 + (k // cols) * (ch + 62)
    im = frame(s['clip'], (s['src_in'] + s['src_out']) / 2)
    if im.width < im.height:
        c = Image.new('RGB', (cw, ch)); r = im.resize((int(im.width * ch / im.height), ch)); c.paste(r, ((cw - r.width) // 2, 0)); im = c
    else: im = im.resize((cw, ch))
    SB.paste(im, (x, y))
    col = YEL if s['phach'] >= 2 else (ORG if s['phach'] < 1 else MINT)
    d2.rectangle([x, y, x + cw, y + ch], outline=col, width=3 if s['phach'] >= 2 else 1)
    d2.text((x, y + ch + 4), f"#{s['n']:02d} {s['ma']}", font=FB(17), fill=col)
    ph = {0.5: '½ phách', 1: '1 phách', 2: '2 phách'}.get(s['phach'], f"{s['phach']} ph")
    d2.text((x + 92, y + ch + 6), f"{s['t0']:.2f}s · {ph}", font=FR(14), fill=W_)
    d2.text((x, y + ch + 26), s['canh'][:30], font=FR(13), fill=GREY)
sheet = Image.new('RGB', (W, TH + SB.height), BG); sheet.paste(tl, (0, 0)); sheet.paste(SB, (0, TH))
sheet.save(out, quality=90); print('ok', sheet.size)
