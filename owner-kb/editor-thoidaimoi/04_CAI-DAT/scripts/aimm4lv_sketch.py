# AIMM 4 LEVEL · STORYBOARD VẼ PHÁC (sketch thô): khung mockup → nét chì + bút dạ mint/đỏ + mũi tên chuyển động vẽ tay + ghi chú tay
# chạy (venv-depth: cv2 + PIL + numpy): python -I -X utf8 aimm4lv_sketch.py <dir khung 16:9 (f0000.jpg…)> <dir khung 9:16> <out_dir>
import sys, os, math, random
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

SRC, SRCV, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
FD = r'C:\Users\ceomg\viet-work\aimm4lv\pub\fonts'  # font viết tay trên máy (Segoe Print, Ink Free…) thiếu dấu tiếng Việt → Bricolage (đủ dấu)
HAND = lambda s: ImageFont.truetype(os.path.join(FD, 'BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF'), s)
HANDB = lambda s: ImageFont.truetype(os.path.join(FD, 'BRICOLAGEGROTESQUE_24PT-EXTRABOLD.TTF'), s)
PAPER, PEN, MINT, RED, BLUE = (244, 240, 231), (38, 38, 42), (0, 190, 130), (226, 40, 80), (40, 90, 200)

def sketch(path, w, h):
    im = cv2.cvtColor(cv2.imread(path), cv2.COLOR_BGR2RGB)
    im = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA)
    g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY).astype(np.float32)
    blur = cv2.GaussianBlur(255 - g, (0, 0), 6)
    dodge = np.clip(g * 255.0 / np.maximum(1, 255 - blur), 0, 255)
    ed = cv2.Canny(cv2.GaussianBlur(g.astype(np.uint8), (0, 0), 1.2), 35, 100)
    sk = np.clip((dodge - 70) * 1.25, 0, 255)
    sk = np.minimum(sk, 255 - (255 - g) * 0.28)            # than chì nhạt theo độ tối
    sk[ed > 0] *= 0.45                                     # nét viền
    rng = np.random.default_rng(7)
    sk = np.clip(sk - rng.normal(0, 4, sk.shape), 0, 255)  # hạt giấy
    out = np.dstack([sk * PAPER[i] / 255.0 for i in range(3)])
    # bút dạ: chỉ vùng mint / đỏ đậm của bản màu
    hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV)
    H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    mint = (H >= 68) & (H <= 86) & (S > 110) & (V > 90)
    red = ((H <= 6) | (H >= 168)) & (S > 130) & (V > 110)
    for m, c in ((mint, MINT), (red, RED)):
        m = cv2.dilate(m.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        for i in range(3): out[..., i][m] = out[..., i][m] * 0.45 + c[i] * 0.55
    return Image.fromarray(out.astype(np.uint8))

def jit(pts, a, seed):
    r = random.Random(seed)
    return [(x + r.uniform(-a, a), y + r.uniform(-a, a)) for x, y in pts]

def pline(d, pts, col=PEN, w=3, seed=1):
    for k in range(2):
        d.line(jit(pts, 1.6, seed * 10 + k), fill=col, width=w if k == 0 else max(1, w - 1), joint='curve')

def curve(p0, p1, bend=0.2, n=24):
    (x0, y0), (x1, y1) = p0, p1
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    cx, cy = mx - (y1 - y0) * bend, my + (x1 - x0) * bend
    return [((1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1) for t in [i / n for i in range(n + 1)]]

def arrow(d, p0, p1, col=BLUE, w=4, bend=0.0, seed=1):
    pts = curve(p0, p1, bend)
    pline(d, pts, col, w, seed)
    (xa, ya), (xb, yb) = pts[-3], pts[-1]
    ang = math.atan2(yb - ya, xb - xa); L = 16
    for s in (-1, 1):
        a = ang + math.pi + s * 0.45
        pline(d, [(xb, yb), (xb + L * math.cos(a), yb + L * math.sin(a))], col, w, seed + s + 5)

def orbit(d, cx, cy, rx, ry, col=BLUE, w=4, seed=1):
    pts = [(cx + rx * math.cos(t), cy + ry * math.sin(t)) for t in [i / 40 * 2 * math.pi * 0.85 for i in range(41)]]
    pline(d, pts, col, w, seed)
    arrow(d, pts[-3], pts[-1], col, w, 0, seed + 3)

def ring(d, cx, cy, r, col=RED, w=4, seed=1):
    pts = [(cx + r * math.cos(t), cy + r * math.sin(t)) for t in [i / 30 * 2 * math.pi * 1.08 for i in range(31)]]
    pline(d, pts, col, w, seed)

def burst(d, cx, cy, r0, r1, n=14, col=PEN, w=3, seed=1):
    for i in range(n):
        a = i / n * 2 * math.pi + 0.2
        pline(d, [(cx + r0 * math.cos(a), cy + r0 * math.sin(a)), (cx + r1 * math.cos(a), cy + r1 * math.sin(a))], col, w, seed + i)

def note(d, txt, x, y, s=20, col=BLUE, bold=False, box=True):
    f = (HANDB if bold else HAND)(s)
    lines = txt.split('\n')
    if box:  # mẩu giấy nhớ cho dễ đọc trên nền phác
        w = max(d.textlength(l, font=f) for l in lines)
        dark = sum(col) > 600
        d.rounded_rectangle((x - 6, y - 2, x + w + 6, y + len(lines) * (s + 6) + 2), 5, fill=(30, 34, 40) if dark else (250, 247, 238), outline=col, width=1)
    for i, line in enumerate(lines):
        d.text((x, y + i * (s + 6)), line, font=f, fill=col)

# chú thích từng khung: (tọa độ theo khung 1920×1080 → tự co)
def ann(d, k, S):
    P = lambda x, y: (x * S, y * S)
    if k == 1:
        burst(d, *P(960, 520), 380 * S, 560 * S, 18, PEN, 2)
        note(d, '3 shot cắt theo phách', *P(40, 40), 22); note(d, 'lao về phía máy!', *P(1250, 940), 22, RED, True)
    elif k == 2:
        for a, b in (((20, 20), (215, 125)), ((1900, 20), (1705, 125)), ((20, 1060), (215, 955)), ((1900, 1060), (1705, 955))): arrow(d, P(*a), P(*b), BLUE, 4)
        arrow(d, P(1900, 1060), P(1660, 800), RED, 4, 0.25)
        note(d, 'máy lùi: cảnh thu vào cửa sổ', *P(560, 30), 22); note(d, 'X 3D bay vào', *P(1480, 960), 20, RED)
    elif k == 3:
        burst(d, *P(960, 540), 420 * S, 520 * S, 20, RED, 3)
        note(d, 'DROP! kính vỡ ô pixel', *P(40, 40), 24, RED, True)
    elif k == 4:
        arrow(d, P(80, 960), P(760, 960), BLUE, 5)
        for y in (930, 990): pline(d, [P(60, y), P(300, y)], BLUE, 2)
        note(d, 'slide whip vào', *P(80, 880), 22)
        for x, y in ((1180, 90), (1520, 150), (1560, 440)): arrow(d, P(x, y), P(x + 40, y - 30), PEN, 2)
        note(d, 'thẻ trôi nhẹ', *P(1640, 30), 18, PEN)
    elif k == 5:
        arrow(d, P(1700, 40), P(1420, 220), BLUE, 4, -0.2); note(d, 'thẻ collage bay\nthành khung ngắm', *P(1480, 30), 18)
        ring(d, *P(540, 790), 120 * S, RED, 4); note(d, 'click!', *P(600, 860), 22, RED, True)
    elif k == 6:
        orbit(d, *P(960, 600), 470 * S, 140 * S, BLUE, 4); note(d, 'máy xoay quanh', *P(1330, 470), 22)
        for i in range(4):
            x0, y0 = 60 + i * 150, 60
            pline(d, [P(x0, y0), P(x0 + 130, y0), P(x0 + 130, y0 + 75), P(x0, y0 + 75), P(x0, y0)], PEN, 2, i)
        note(d, 'trước đó: 4 góc máy, cắt 0,5 s', *P(60, 150), 20)
    elif k == 7:
        orbit(d, *P(260, 170), 110 * S, 110 * S, BLUE, 4); note(d, 'spin vào', *P(390, 120), 22)
        arrow(d, P(330, 1040), P(1550, 1040), RED, 4); note(d, 'chọn tuyến → cảnh đổi', *P(700, 960), 20, RED)
    elif k == 8:
        for a, b in (((10, 10), (1010, 210)), ((1910, 10), (1790, 210)), ((1910, 1070), (1790, 660))): arrow(d, P(*a), P(*b), BLUE, 4, 0.1)
        note(d, 'khung thu thành thẻ', *P(1150, 760), 22)
    elif k == 9:
        ring(d, *P(1530, 670), 90 * S, RED, 4); note(d, 'click Generate → gợn', *P(1300, 790), 20, RED)
        note(d, 'gõ từng chữ |', *P(380, 520), 20)
        arrow(d, P(10, 60), P(330, 200), (230, 150, 30), 5, 0.2); note(d, 'light leak', *P(40, 20), 20, (200, 120, 20))
    elif k == 10:
        arrow(d, P(960, 600), P(470, 600), BLUE, 4); arrow(d, P(960, 600), P(1460, 600), BLUE, 4)
        note(d, 'xoè ra', *P(860, 880), 24, BLUE, True); note(d, 'video trong thẻ cắt theo phách', *P(560, 960), 20)
    elif k == 11:
        for a, b in (((300, 0), (520, 260)), ((520, 260), (430, 520)), ((520, 260), (800, 330)), ((800, 330), (980, 120))): pline(d, [P(*a), P(*b)], (250, 250, 250), 3)
        note(d, 'kính vỡ → vào cảnh', *P(1000, 30), 22, (255, 255, 255), True)
        note(d, 'ánh sáng đổi 3 lần:\nteal → trung tính → vàng ấm', *P(1000, 130), 18, (255, 255, 255))
    elif k == 12:
        for a, b in (((1220, 40), (1220, 200)), ((1700, 520), (1540, 520)), ((1220, 1040), (1220, 840))): arrow(d, P(*a), P(*b), (255, 255, 255), 4)
        orbit(d, *P(1220, 520), 350 * S, 350 * S, RED, 4); note(d, 'xoay chọn skill', *P(1330, 950), 22, (255, 255, 255), True)
    elif k == 13:
        for i in range(3):
            pts = [(960 + (60 + i * 70) * math.cos(t) * S / S, 540 + (60 + i * 70) * math.sin(t)) for t in [j / 20 * 2 * math.pi * 0.8 + i for j in range(21)]]
            pline(d, [P(x, y) for x, y in pts], (150, 150, 150), 2, i)
        for i, x in enumerate((345, 765, 1185, 1605)): note(d, str(i + 1), *P(x - 10, 300), 30, RED, True)
        note(d, 'suck-in → bảng giá, thẻ bật theo phách', *P(40, 40), 20)
    elif k == 14:
        for x in (300, 900, 1500): arrow(d, P(x, 1050), P(560, 420), BLUE, 3, 0.15)
        burst(d, *P(560, 330), 330 * S, 420 * S, 14, RED, 3); note(d, 'ĐẬP!', *P(820, 120), 34, RED, True)
        note(d, 'L1 + L2 + L3 gộp lại', *P(1100, 960), 20)
    elif k == 15:
        for a in range(8):
            t = a / 8 * 2 * math.pi + 0.3
            arrow(d, P(960 + 300 * math.cos(t), 420 + 220 * math.sin(t)), P(960 + 620 * math.cos(t), 420 + 420 * math.sin(t)), BLUE, 3)
        note(d, 'thumbnail bay quanh rồi tan', *P(40, 40), 20)
        for i in range(3): pline(d, [P(1320 + i * 22, 640), P(1335 + i * 22, 700)], RED, 3, i)
        note(d, 'shake end', *P(1400, 640), 20, RED)


B = [
 ('01', '0:00–0:03', 'HOOK', 'Anh Hiếu giữa phố đêm, đám đông ngước nhìn → lao về phía máy', 'cắt cứng theo phách + 1 khung loé trắng'),
 ('02', '0:03–0:04', '"100% AI"', 'Cảnh hook nằm trong cửa sổ dựng · X MagentX 3D bay vào', 'máy lùi lộ khung (ref)'),
 ('03', '0:04–0:05', 'DROP · logo', 'Cả khung vỡ ô kính mờ → logo AI Media Mastery', 'kính mờ vỡ ô pixel (ref) — đúng drop'),
 ('04', '0:05–0:08', 'Tiêu đề', 'AI Media Mastery · 4 Level. 1 lộ trình. + collage bài học viên', 'slide whip (YouTube #1)'),
 ('05', '0:08–0:10', 'LEVEL 1 · hero', 'Thành viên A trong khung ngắm · "Dành cho: người mới…"', 'thẻ collage bay thành khung ngắm (match)'),
 ('06', '0:10–0:14', 'LEVEL 1 · chứng minh', '4 góc máy cắt nhanh → diorama khối sàn nổi', 'xuyên khung ngắm bằng camera 3D (#7)'),
 ('07', '0:14–0:17', 'LEVEL 2 · 1 sản phẩm', 'Thành viên B + sản phẩm nhãn MagentX, đổi 5 tuyến content', 'spin nối chuyển động xoay (#3)'),
 ('08', '0:17–0:20', 'LEVEL 2 · hero', 'Mọi tuyến content. Ra đơn mỗi ngày. + số Feaer', 'khung thu thành thẻ (ref)'),
 ('09', '0:20–0:23', 'LEVEL 3 · brief', 'Thanh prompt kính gõ chữ, bấm Generate', 'light leak (#4)'),
 ('10', '0:23–0:28', 'LEVEL 3 · 3 bản', 'Catalog / Product film / TVC = bài LV3 thật', 'Generate → kính → thẻ xoè (ref)'),
 ('11', '0:28–0:31', 'LEVEL 4 · ánh sáng', 'LÀM CHỦ ÁNH SÁNG. — cùng 1 cảnh, 3 kiểu sáng', 'kính vỡ shatter (#8)'),
 ('12', '0:31–0:35', 'LEVEL 4 · 5 skill', 'Bánh xe 5 skill, chọn ô nào cảnh đổi theo', 'zoom in vào mặt (#2)'),
 ('13', '0:35–0:38', 'Giá 4 level', '999K · 5.900K · 14.900K · 29.900K', 'suck-in fisheye (#10)'),
 ('14', '0:38–0:42', 'CHỐT COMBO 3', 'Mua lẻ 21.799K gạch → 13.900K', '3 thẻ gộp lại + đập số'),
 ('15', '0:42–0:46', 'Logo + CTA', 'Combo 3 Level · 13.900K · Nhắn Zalo', 'thumbnail bay 3D (ref) → shake end (#9)'),
]

def page(items, n, title, vert=False):
    W, H = 1920, 1180
    im = Image.new('RGB', (W, H), PAPER); d = ImageDraw.Draw(im)
    note(d, title, 40, 18, 34, PEN, True, box=False)
    note(d, 'storyboard vẽ phác để hình dung chuyển động · mũi tên XANH = máy / vật chuyển động · ĐỎ = cú click / đập / nhấn · màu nhấn = bộ C (mint + đỏ MagentX)', 40, 70, 18, (110, 110, 110), box=False)
    PW, PH, GX, top = 600, 338, 30, 115
    S = PW / 1920
    for k, b in enumerate(items):
        col, row = k % 3, k // 3
        x, y = 40 + col * (PW + GX), top + row * (PH + 185)
        sk = sketch(os.path.join(SRC, f'f{int(b[0]) - 1:04d}.jpg'), PW, PH)
        da = ImageDraw.Draw(sk); ann(da, int(b[0]), S)
        im.paste(sk, (x, y))
        pline(d, [(x - 3, y - 3), (x + PW + 3, y - 3), (x + PW + 3, y + PH + 3), (x - 3, y + PH + 3), (x - 3, y - 3)], PEN, 3, k)
        note(d, f'{b[0]}  ·  {b[1]}  ·  {b[2]}', x, y + PH + 10, 22, PEN, True, box=False)
        note(d, b[3], x, y + PH + 46, 18, (60, 60, 70), box=False)
        note(d, 'chuyển: ' + b[4], x, y + PH + 74, 18, BLUE, box=False)
    if vert:
        y2 = top + PH + 185
        note(d, 'BẢN 9:16 — hình trên, chữ dưới', 40, y2 - 4, 22, PEN, True, box=False)
        for i in range(3):
            v = sketch(os.path.join(SRCV, f'f{i:04d}.jpg'), 270, 480)
            im.paste(v, (40 + i * 290, y2 + 36))
            pline(d, [(37 + i * 290, y2 + 33), (313 + i * 290, y2 + 33), (313 + i * 290, y2 + 519), (37 + i * 290, y2 + 519), (37 + i * 290, y2 + 33)], PEN, 3, 50 + i)
        im = im.crop((0, 0, W, min(H + 120, y2 + 540))) if y2 + 540 > H else im
    im.save(os.path.join(OUT, f'AIMM4LV_SKETCH_trang{n}.jpg'), quality=90)

page(B[0:6], 1, 'AIMM · 4 LEVEL — storyboard phác (1/3) · hook → tiêu đề → LEVEL 1')
page(B[6:12], 2, 'AIMM · 4 LEVEL — storyboard phác (2/3) · LEVEL 2 → LEVEL 3 → LEVEL 4')
page(B[12:15], 3, 'AIMM · 4 LEVEL — storyboard phác (3/3) · giá → combo → logo', vert=True)
print('xong →', OUT)
