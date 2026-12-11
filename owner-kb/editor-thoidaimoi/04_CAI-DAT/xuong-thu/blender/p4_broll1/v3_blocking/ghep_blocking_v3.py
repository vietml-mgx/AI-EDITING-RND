# Ghép previs B-roll 1: HUD + MP4 có giọng/nhạc, sơ đồ mặt bằng, tờ duyệt.
# python -I ghep_previs.py <work_dir> <frames_dir> <mix.wav> <out_dir> <tag>
import sys, os, json, math, subprocess
from PIL import Image, ImageDraw, ImageFont
W, FR, MIX, OUT, TAG = sys.argv[1:6]
os.makedirs(OUT, exist_ok=True)
FONT = r"G:\Duc Viet\setup\CLAUDE\xuong-thu\public\fonts\SFUFuturaRegular.TTF"
f = lambda s: ImageFont.truetype(FONT, s)
T0, CUT_E, N = 11.20, 45, 102
WORDS = [(0.08, 'dùng'), (0.24, 'khi'), (0.48, 'chuyển'), (0.78, 'từ'), (0.88, 'cảnh'), (1.06, 'này'), (1.32, 'qua'),
         (1.50, 'cảnh'), (1.70, 'khác'), (2.08, 'mà'), (2.26, 'không'), (2.52, 'cần'), (2.66, 'hiệu'), (2.80, 'ứng'),
         (2.90, 'nào'), (3.04, 'hết.')]

def hud(im, e):
    im = im.resize((1440, 1080), Image.LANCZOS).convert('RGB')
    d = ImageDraw.Draw(im, 'RGBA')
    goc = 'góc 1 · toàn cảnh 35mm · dolly ngang trái' if e < CUT_E else 'góc 2 · thấp ¾ phải 24mm · đẩy nhẹ + nâng'
    d.rectangle([0, 0, 1440, 46], fill=(0, 0, 0, 150))
    d.text((18, 9), f'blocking b-roll 1 · {goc}', font=f(24), fill=(255, 255, 255))
    t = T0 + e / 30
    d.text((1422, 9), f'{t:05.2f}s · f{e:03d}', font=f(24), fill=(255, 255, 255), anchor='ra')
    # lời đang nói
    cur = [w for (s, w) in WORDS if s <= e / 30 + 1e-6]
    line = ' '.join(cur[-5:])
    d.rectangle([0, 1034, 1440, 1080], fill=(0, 0, 0, 150))
    d.text((720, 1044), line, font=f(26), fill=(255, 255, 255), anchor='ma')
    # thanh thời gian + mốc cắt
    x0, x1, y = 18, 1422, 1028
    d.line([x0, y, x1, y], fill=(255, 255, 255, 90), width=2)
    xc = x0 + (x1 - x0) * CUT_E / (N - 1)
    d.line([xc, y - 8, xc, y + 4], fill=(43, 211, 120, 255), width=3)
    xp = x0 + (x1 - x0) * e / (N - 1)
    d.ellipse([xp - 5, y - 5, xp + 5, y + 5], fill=(255, 255, 255))
    if CUT_E <= e < CUT_E + 6:
        d.text((720, 60), 'CẮT · "cảnh khác" 12.70s', font=f(30), fill=(43, 211, 120), anchor='ma')
    return im

tmp = os.path.join(W, f'_hud_{TAG}'); os.makedirs(tmp, exist_ok=True)
frames = []
for e in range(N):
    im = Image.open(os.path.join(FR, f'edit_{e:03d}.png'))
    frames.append(im.copy())
    hud(im, e).save(os.path.join(tmp, f'h{e:03d}.png'))
mp4 = os.path.join(OUT, f'B1_blocking_{TAG}_11.20-14.60_rung-thong_2-goc_xem-duyet.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', os.path.join(tmp, 'h%03d.png'),
                '-ss', f'{T0}', '-t', f'{N / 30}', '-i', MIX, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow',
                '-crf', '16', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', mp4], check=True)

# ---------- sơ đồ mặt bằng ----------
L = json.load(open(os.path.join(W, 'layout_30.json'), encoding='utf-8'))
xmin, xmax, ymin, ymax, S = -6.5, 5.5, -11.0, 7.0, 46
PW, PH = int((xmax - xmin) * S), int((ymax - ymin) * S)
pl = Image.new('RGB', (PW, PH + 70), (14, 22, 18))
d = ImageDraw.Draw(pl, 'RGBA')
P = lambda x, y: ((x - xmin) * S, (ymax - y) * S)
for gx in range(-6, 6):
    d.line([P(gx, ymin), P(gx, ymax)], fill=(255, 255, 255, 14))
for gy in range(-11, 8):
    d.line([P(xmin, gy), P(xmax, gy)], fill=(255, 255, 255, 14))
# nắng
sf = L['sun_from']; sh = math.hypot(sf[0], sf[1]); ux, uy = sf[0] / sh, sf[1] / sh
for k in range(-3, 4):
    bx, by = 1.0 + k * 1.3 * uy, 4.5 - k * 1.3 * (-ux)
    d.line([P(bx + ux * 2.2, by + uy * 2.2), P(bx, by)], fill=(255, 214, 150, 70), width=3)
d.text(P(-3.0, 6.6), 'nắng xiên (từ sau lưng Việt)', font=f(20), fill=(255, 214, 150))
for (x, y, r, n) in L['trees']:
    if xmin - 1 < x < xmax + 1 and ymin - 1 < y < ymax + 1:
        rr = max(r * S, 5)
        col = (150, 120, 90, 255) if n.startswith('HERO') else (95, 80, 65, 255)
        d.ellipse([P(x, y)[0] - rr, P(x, y)[1] - rr, P(x, y)[0] + rr, P(x, y)[1] + rr], fill=col)
def cam(pos, dirv, fov, col, label, ln=6.0, left=True):
    px, py = pos; dx, dy = dirv; h = math.hypot(dx, dy); dx, dy = dx / h, dy / h
    a = math.atan2(dy, dx)
    for s in (-1, 1):
        aa = a + s * math.radians(fov / 2)
        d.line([P(px, py), P(px + math.cos(aa) * ln, py + math.sin(aa) * ln)], fill=(*col, 150), width=2)
    d.rectangle([P(px, py)[0] - 9, P(px, py)[1] - 7, P(px, py)[0] + 9, P(px, py)[1] + 7], fill=(*col, 255))
    d.multiline_text((P(px, py)[0], P(px, py)[1] + 14), label, font=f(20), fill=(*col,), anchor='ma', align='center')
# máy A: cả đường dolly + đoạn dùng trong bản dựng
(a0, a1) = L['camA_full']; (e0, e1) = L['camA']
d.line([P(*a0), P(*a1)], fill=(120, 200, 255, 90), width=3)
d.line([P(*e0), P(*e1)], fill=(120, 200, 255, 255), width=6)
cam(((e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2), L['camA_dir'], 2 * math.degrees(math.atan(18 / L['lensA'])), (120, 200, 255),
    'máy A · góc 1 · 11.20–12.70\ndolly ngang sang trái 0.5 m', ln=10)
(b0, b1) = L['camB']
cam(((b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2), L['camB_dir'][:2], 2 * math.degrees(math.atan(18 / L['lensB'])), (43, 211, 120),
    'máy B · góc 2\n12.70–14.60 · cao 0.75 m', ln=3.2)
if 'viet_path' in L:
    (px0, py0), (px1, py1) = L['viet_path']
    for k in range(12):
        a0, a1 = k / 12, (k + 0.55) / 12
        d.line([P(px0 + (px1 - px0) * a0, py0 + (py1 - py0) * a0), P(px0 + (px1 - px0) * a1, py0 + (py1 - py0) * a1)], fill=(230, 190, 160), width=3)
    d.text((P(px0, py0)[0] + 10, P(px0, py0)[1] - 10), 'Việt bước vào (2.4 m)', font=f(18), fill=(230, 190, 160))
# Việt
vx, vy = P(0, 0)
d.ellipse([vx - 12, vy - 12, vx + 12, vy + 12], fill=(230, 190, 160))
fa = math.radians(L['viet'][2]); fx, fy = math.sin(fa), -math.cos(fa)
d.line([P(0, 0), P(fx * 0.9, fy * 0.9)], fill=(230, 190, 160), width=4)
d.text((vx + 16, vy - 30), 'Việt', font=f(24), fill=(230, 190, 160))
# chữ
t1 = L['txt1']; d.rectangle([P(t1[0] - 0.55, t1[1])[0], P(0, t1[1])[1] - 3, P(t1[0] + 0.55, t1[1])[0], P(0, t1[1])[1] + 3], fill=(255, 255, 255))
d.text((P(t1[0] - 0.6, t1[1])[0], P(0, t1[1])[1] + 8), '"cảnh này" (cao 1.8 m)', font=f(18), fill=(255, 255, 255))
t2 = L['txt2']; d.ellipse([P(t2[0], t2[1])[0] - 6, P(t2[0], t2[1])[1] - 6, P(t2[0], t2[1])[0] + 6, P(t2[0], t2[1])[1] + 6], fill=(43, 211, 120))
d.text((P(t2[0], t2[1])[0] + 10, P(t2[0], t2[1])[1] - 30), f'"cảnh khác"\n(cao {t2[2]:.1f} m)', font=f(18), fill=(43, 211, 120))
d.text((16, PH + 18), 'sơ đồ mặt bằng (nhìn từ trên) · 1 ô = 1 m', font=f(24), fill=(255, 255, 255))
pl.save(os.path.join(OUT, f'B1_blocking_{TAG}_so-do-goc-may.png'))

# ---------- tờ duyệt ----------
picks = [(0, 'đang bước vào nắng'), (16, 'bước'), (27, 'dừng · cảnh'), (32, 'này · ngước nhìn'), (38, 'nâng máy ảnh'), (44, 'frame cuối góc 1'),
         (45, 'CẮT · đang nâng máy'), (54, 'máy lên mắt'), (66, 'ngắm tán thông'), (80, 'BẤM CHỤP · hiệu'), (89, 'gạt lên phim'), (101, 'hết. · hạ máy nhẹ')]
tw, th = 480, 360
sheet = Image.new('RGB', (tw * 4 + PW * th * 3 // (PH + 70) + 20, th * 3 + 90), (10, 12, 11))
d = ImageDraw.Draw(sheet, 'RGBA')
d.text((16, 22), 'B-roll 1 · blocking v3 · Việt săn cảnh bằng máy ảnh · cắt giữa lúc nâng máy (12.70) · đỏ = mặt · cam = balo · xanh ngọc = máy ảnh', font=f(30), fill=(255, 255, 255))
for i, (e, lab) in enumerate(picks):
    x, y = (i % 4) * tw, 80 + (i // 4) * th
    sheet.paste(frames[e].resize((tw, th), Image.LANCZOS), (x, y))
    d.rectangle([x, y, x + tw, y + 34], fill=(0, 0, 0, 140))
    col = (120, 200, 255) if e < CUT_E else (43, 211, 120)
    d.text((x + 10, y + 6), f'{"G1" if e < CUT_E else "G2"} · {T0 + e / 30:.2f}s · {lab}', font=f(20), fill=col)
    if e == CUT_E:
        d.rectangle([x, y, x + 5, y + th], fill=(43, 211, 120))
pls = pl.resize((PW * th * 3 // (PH + 70), th * 3), Image.LANCZOS)
sheet.paste(pls, (tw * 4 + 20, 80))
sheet.save(os.path.join(OUT, f'B1_blocking_{TAG}_to-duyet.jpg'), quality=92)
print('OK', mp4)
