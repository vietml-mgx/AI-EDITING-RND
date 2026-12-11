# AIMM 4 LEVEL · STORYBOARD NGƯỜI QUE — đúng bố cục, góc máy, vị trí chữ + thẻ của ref 120 (toạ độ đo từ frame ref)
# Mỗi khung vẽ ở kích thước thật 1920×1080 (dọc 1080×1920) rồi thu nhỏ → chữ / thẻ đúng tỉ lệ thật.
# Chạy: venv-depth\Scripts\python.exe -I -X utf8 aimm4lv_que.py <out_dir>
import os, sys, math, random, json
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
FD = r'C:\Users\ceomg\viet-work\aimm4lv\pub\fonts'
BR = r'C:\Users\ceomg\viet-work\aimm4lv\pub\brand'
REF = r'G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\refs\120_bohdan-launch-video-sume-director-studio'
LV4 = r'C:\Users\ceomg\viet-work\aimm4lv\giao4'
F = lambda w, s: ImageFont.truetype(os.path.join(FD, f'BRICOLAGEGROTESQUE_24PT-{w}.TTF'), int(s))
PFI = lambda s: ImageFont.truetype(os.path.join(FD, 'PlayfairDisplay-SemiBoldItalic.ttf'), int(s))

PAPER, PEN, GREY, LGREY = (244, 240, 231), (38, 38, 42), (120, 118, 112), (185, 182, 175)
MINT, MINTT, RED, BLUE, WHITE = (0, 230, 160), (0, 122, 85), (232, 37, 79), (40, 90, 200), (255, 255, 255)
SKY, TEAL, AMBER, NAVY, GOLD = (205, 228, 238), (0, 150, 140), (235, 160, 60), (40, 55, 95), (215, 175, 60)
XPOLY = [p['norm'] for p in json.load(open(os.path.join(BR, 'magentx-x.poly.json')))['polys'] if not p['hole']]
LOGO = Image.open(os.path.join(BR, 'aimm_logo_dark.png')).convert('RGBA')

# ---------------- canvas + nét vẽ tay ----------------
class Cv:
    def __init__(s, w=1920, h=1080, bg=PAPER):
        s.w, s.h = w, h; s.im = Image.new('RGBA', (w, h), bg + (255,)); s.d = ImageDraw.Draw(s.im); s.k = 0
    def P(s, x, y): return (x * s.w, y * s.h)
    def seed(s): s.k += 1; return s.k
    def wash(s, box, col, a=90, ell=False):
        ov = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
        b = (box[0] * s.w, box[1] * s.h, box[2] * s.w, box[3] * s.h)
        (od.ellipse if ell else od.rectangle)(b, fill=col + (a,))
        s.im = Image.alpha_composite(s.im, ov); s.d = ImageDraw.Draw(s.im)
    def poly_wash(s, pts, col, a=90):
        ov = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0)); ImageDraw.Draw(ov).polygon([s.P(*p) for p in pts], fill=col + (a,))
        s.im = Image.alpha_composite(s.im, ov); s.d = ImageDraw.Draw(s.im)

def jit(pts, a, seed):
    r = random.Random(seed); return [(x + r.uniform(-a, a), y + r.uniform(-a, a)) for x, y in pts]

def lnp(cv, pts, col=PEN, w=8, j=2.5):
    sd = cv.seed()
    for k in range(2): cv.d.line(jit(pts, j, sd * 10 + k), fill=col, width=w if k == 0 else max(1, w - 3), joint='curve')

def ln(cv, pts, col=PEN, w=8, j=2.5): lnp(cv, [cv.P(*p) for p in pts], col, w, j)

def circ(cv, cx, cy, r, col=PEN, w=8, fill=None, n=40):
    if fill: cv.d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=fill)
    lnp(cv, [(cx + r * math.cos(t), cy + r * math.sin(t)) for t in [i / n * 2 * math.pi * 1.04 for i in range(n + 1)]], col, w)

def arc(cv, cx, cy, rx, ry, a0, a1, col=PEN, w=8, n=24):
    lnp(cv, [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)], col, w)

def curvep(p0, p1, bend=0.2, n=24):
    (x0, y0), (x1, y1) = p0, p1; mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    cx, cy = mx - (y1 - y0) * bend, my + (x1 - x0) * bend
    return [((1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1) for t in [i / n for i in range(n + 1)]]

def arrow(cv, p0, p1, col=BLUE, w=9, bend=0.0, head=34):
    a, b = cv.P(*p0), cv.P(*p1); pts = curvep(a, b, bend); lnp(cv, pts, col, w)
    (xa, ya), (xb, yb) = pts[-3], pts[-1]; ang = math.atan2(yb - ya, xb - xa)
    for sg in (-1, 1):
        q = ang + math.pi + sg * 0.45; lnp(cv, [(xb, yb), (xb + head * math.cos(q), yb + head * math.sin(q))], col, w)

def rect(cv, box, col=PEN, w=7, r=0, fill=None, shadow=False):
    x0, y0, x1, y1 = box[0] * cv.w, box[1] * cv.h, box[2] * cv.w, box[3] * cv.h
    if shadow: cv.d.rounded_rectangle((x0 + 10, y0 + 16, x1 + 10, y1 + 16), r, fill=(205, 200, 190))
    if fill: cv.d.rounded_rectangle((x0, y0, x1, y1), r, fill=fill)
    if r:
        for k, o in enumerate((0, 2)): cv.d.rounded_rectangle((x0 + o, y0 - o, x1 - o, y1 + o), r, outline=col, width=w if k == 0 else max(1, w - 3))
    else: lnp(cv, [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], col, w)

def text(cv, x, y, s, size, wt='EXTRABOLD', col=PEN, font=None, stroke=0, anchor='la'):
    cv.d.text(cv.P(x, y), s, font=font or F(wt, size), fill=col, stroke_width=stroke, stroke_fill=PEN, anchor=anchor)

def note(cv, x, y, s, col=BLUE, size=40):
    f = F('BOLD', size); lines = s.split('\n'); X, Y = cv.P(x, y)
    w = max(cv.d.textlength(l, font=f) for l in lines)
    cv.d.rounded_rectangle((X - 12, Y - 8, X + w + 12, Y + len(lines) * (size + 10) + 4), 10, fill=(255, 252, 228), outline=col, width=4)
    for i, l in enumerate(lines): cv.d.text((X, Y + i * (size + 10)), l, font=f, fill=col)

def tag(cv, x, y, name, col=RED, size=40):
    f = F('EXTRABOLD', size); X, Y = cv.P(x, y); w = cv.d.textlength(name, font=f)
    cv.d.rounded_rectangle((X - w / 2 - 14, Y - 6, X + w / 2 + 14, Y + size + 10), 12, fill=col)
    cv.d.text((X - w / 2, Y), name, font=f, fill=WHITE)

def xlogo(cv, cx, cy, S, col=MINT):
    for poly in XPOLY:
        pts = [(cx * cv.w + nx * S, cy * cv.h + ny * S) for nx, ny in poly]
        cv.d.polygon(pts, fill=col); lnp(cv, pts + [pts[0]], PEN, 6, 1.5)

def logo(cv, cx, cy, wfrac):
    W = int(wfrac * cv.w); im = LOGO.resize((W, int(LOGO.height * W / LOGO.width)), Image.LANCZOS)
    cv.im.alpha_composite(im, (int(cx * cv.w - W / 2), int(cy * cv.h - im.height / 2))); cv.d = ImageDraw.Draw(cv.im)

def pixels(cv, box, n=70, seed=3, a=120):
    r = random.Random(seed); ov = Image.new('RGBA', (cv.w, cv.h), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    for _ in range(n):
        s = r.uniform(0.03, 0.09) * cv.w; x = r.uniform(box[0], box[2]) * cv.w; y = r.uniform(box[1], box[3]) * cv.h
        od.rectangle((x, y, x + s, y + s), fill=r.choice([(255, 255, 255), (170, 210, 235), (225, 240, 248)]) + (a,))
    cv.im = Image.alpha_composite(cv.im, ov); cv.d = ImageDraw.Draw(cv.im)

def cursor(cv, x, y, s=70):
    X, Y = cv.P(x, y); pts = [(X, Y), (X, Y + s), (X + s * 0.28, Y + s * 0.74), (X + s * 0.48, Y + s * 1.08), (X + s * 0.6, Y + s * 1.02), (X + s * 0.42, Y + s * 0.7), (X + s * 0.75, Y + s * 0.7)]
    cv.d.polygon(pts, fill=PEN, outline=WHITE)

def ripple(cv, x, y, rs=(40, 75, 110), col=RED):
    X, Y = cv.P(x, y)
    for r in rs: circ(cv, X, Y, r, col, 5)

def brackets(cv, box, L=0.035, col=PEN, w=7):
    x0, y0, x1, y1 = box; lw = L * cv.h / cv.w
    for (x, y, dx, dy) in ((x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)):
        ln(cv, [(x + dx * lw, y), (x, y), (x, y + dy * L)], col, w)

def chips(cv, x, y, items, sel=0, size=34):
    f = F('BOLD', size); X, Y = cv.P(x, y)
    for i, it in enumerate(items):
        w = cv.d.textlength(it, font=f)
        cv.d.rounded_rectangle((X, Y, X + w + 36, Y + size + 22), (size + 22) / 2, fill=MINT if i == sel else WHITE, outline=PEN, width=4)
        cv.d.text((X + 18, Y + 8), it, font=f, fill=PEN); X += w + 54

def strip(cv, x0, y0, x1, y1, n=5, sel=0, labels=None, cur=False):
    g = 0.008; tw = (x1 - x0 - g * (n - 1)) / n
    for i in range(n):
        a = x0 + i * (tw + g); rect(cv, (a, y0, a + tw, y1), PEN, 12 if i == sel else 5, 14, fill=(250, 250, 250) if i != sel else (235, 255, 245))
        if i == sel: rect(cv, (a - 0.004, y0 - 0.008, a + tw + 0.004, y1 + 0.008), MINTT, 7, 18)
        if labels: text(cv, a + tw / 2, (y0 + y1) / 2 - 0.02, labels[i], 30, 'BOLD', GREY, anchor='ma')
    if cur: cursor(cv, x0 + (sel + 0.5) * (tw + g), y1 - 0.03)

def bigword(cv, s, x, y, size, col=(222, 226, 226)): cv.d.text(cv.P(x, y), s, font=F('EXTRABOLD', size), fill=col)

def label_lv(cv, x, y, lv, who, white=False, size=34):
    text(cv, x, y, lv, size, 'EXTRABOLD', WHITE if white else PEN, stroke=3 if white else 0)
    text(cv, x, y + size * 1.45 / cv.h * 1, '', 1)
    text(cv, x, y + (size * 1.5) / cv.h, who, size * 0.8, 'MEDIUM', WHITE if white else GREY, stroke=2 if white else 0)

# ---------------- người que ----------------
POSE = {  # tay (từ vai) / chân (từ hông), đơn vị = chiều cao người
    'stand': ([(-0.07, 0.17), (-0.10, 0.34)], [(0.07, 0.17), (0.10, 0.34)], [(-0.05, 0.23), (-0.07, 0.46)], [(0.05, 0.23), (0.07, 0.46)]),
    'back': ([(-0.08, 0.15), (-0.02, 0.29)], [(0.08, 0.15), (0.02, 0.29)], [(-0.05, 0.23), (-0.08, 0.46)], [(0.05, 0.23), (0.08, 0.46)]),
    'hold': ([(-0.09, 0.14), (-0.025, 0.11)], [(0.09, 0.14), (0.025, 0.11)], [(-0.05, 0.23), (-0.07, 0.46)], [(0.05, 0.23), (0.07, 0.46)]),
    'hang': ([(-0.17, -0.02), (-0.33, -0.07)], [(0.17, -0.02), (0.33, -0.07)], [(-0.04, 0.24), (-0.06, 0.46)], [(0.06, 0.22), (0.13, 0.42)]),
    'point': ([(-0.07, 0.17), (-0.10, 0.34)], [(0.05, -0.16), (0.09, -0.33)], [(-0.05, 0.23), (-0.07, 0.46)], [(0.05, 0.23), (0.07, 0.46)]),
}

def stick(cv, x, y, h, pose='stand', col=PEN, w=9, name=None, back=False, prop=None, costume=None, ncol=RED):
    X, Y = cv.P(x, y); hr = 0.085 * h
    head = (X, Y - h + hr); neck = (X, Y - h + 2 * hr + 0.01 * h); sh = (X, neck[1] + 0.05 * h); hip = (X, Y - 0.46 * h)
    A1, A2, L1, L2 = POSE[pose]
    if costume == 'dracula':
        cv.d.polygon([(X - 0.12 * h, sh[1]), (X + 0.12 * h, sh[1]), (X + 0.22 * h, Y), (X - 0.22 * h, Y)], fill=(70, 30, 40))
        lnp(cv, [(X - 0.12 * h, sh[1]), (X - 0.22 * h, Y), (X + 0.22 * h, Y), (X + 0.12 * h, sh[1])], col, w)
        for sg in (-1, 1): lnp(cv, [(X + sg * 0.03 * h, neck[1]), (X + sg * 0.13 * h, head[1] - 0.02 * h), (X + sg * 0.10 * h, sh[1])], RED, w)
    if costume == 'viking':
        for sg in (-1, 1): lnp(cv, [(X + sg * 0.12 * h, sh[1] + 0.01 * h), (X + sg * 0.16 * h, Y - 0.2 * h)], (120, 85, 50), w + 6)
        lnp(cv, [(X - 0.13 * h + i * 0.026 * h, sh[1] + (0.02 * h if i % 2 else -0.01 * h)) for i in range(11)], (120, 85, 50), w + 2)
    lnp(cv, [neck, hip], col, w)
    for arm in (A1, A2): lnp(cv, [sh] + [(X + dx * h, sh[1] + dy * h) for dx, dy in arm], col, w)
    for leg in (L1, L2): lnp(cv, [hip] + [(X + dx * h, hip[1] + dy * h) for dx, dy in leg], col, w)
    circ(cv, head[0], head[1], hr, col, w, fill=(70, 60, 55) if back else PAPER)
    if back: text(cv, x, (head[1] - hr - 0.055 * h) / cv.h, '(lưng)', max(22, h * 0.05), 'BOLD', GREY, anchor='ma')
    if costume == 'viking':
        arc(cv, head[0], head[1], hr * 1.15, hr * 1.1, 180, 360, (140, 140, 150), w + 2)
        for sg in (-1, 1): lnp(cv, [(head[0] + sg * hr, head[1] - 0.3 * hr), (head[0] + sg * 1.8 * hr, head[1] - 1.2 * hr), (head[0] + sg * 1.6 * hr, head[1] - 2.0 * hr)], (230, 225, 210), w)
        lnp(cv, [(head[0] - 0.6 * hr, head[1] + 0.5 * hr), (head[0], head[1] + 1.6 * hr), (head[0] + 0.6 * hr, head[1] + 0.5 * hr)], (150, 90, 40), w)
    if costume == 'egypt':
        cv.d.polygon([(head[0] - hr * 1.05, head[1] - hr * 0.6), (head[0] + hr * 1.05, head[1] - hr * 0.6), (head[0] + hr * 1.9, head[1] + hr * 2.0), (head[0] - hr * 1.9, head[1] + hr * 2.0)], fill=GOLD)
        for i in range(-3, 4): lnp(cv, [(head[0] + i * hr * 0.3, head[1] - hr * 0.6), (head[0] + i * hr * 0.55, head[1] + hr * 2.0)], NAVY, 4)
        circ(cv, head[0], head[1] + 0.1 * hr, hr * 0.8, col, w, fill=PAPER)
        arc(cv, X, sh[1] + 0.02 * h, 0.1 * h, 0.06 * h, 0, 180, GOLD, w + 8)
    if prop == 'bottle':
        hx, hy = X, sh[1] + 0.11 * h; bottle(cv, hx, hy, 0.2 * h)
    if prop == 'mint':
        hx, hy = X, sh[1] + 0.29 * h; lnp(cv, [(hx - 0.06 * h, hy), (hx - 0.02 * h, hy + 0.03 * h), (hx + 0.03 * h, hy - 0.01 * h), (hx + 0.07 * h, hy + 0.03 * h)], MINT, w + 8)
    if name: tag(cv, x, (head[1] - hr - 0.13 * h) / cv.h, name, ncol, max(28, h * 0.05))
    return head, hr

def seated(cv, x, y, h, name=None, prop='bottle', ncol=RED):
    X, Y = cv.P(x, y); hr = 0.085 * h
    top = Y - 0.74 * h; head = (X, top + hr); neck = (X, top + 2 * hr); sh = (X, neck[1] + 0.05 * h); hip = (X, Y - 0.28 * h)
    lnp(cv, [neck, hip], PEN, 9)
    for sg in (-1, 1):
        lnp(cv, [sh, (X + sg * 0.09 * h, sh[1] + 0.14 * h), (X + sg * 0.025 * h, sh[1] + 0.11 * h)], PEN, 9)
        lnp(cv, [hip, (X + sg * 0.10 * h, hip[1] + 0.05 * h), (X + sg * 0.11 * h, Y)], PEN, 9)
        circ(cv, X + sg * 0.10 * h, hip[1] + 0.05 * h, 0.018 * h, PEN, 6)
    circ(cv, head[0], head[1], hr, PEN, 9, fill=PAPER)
    if prop == 'bottle': bottle(cv, X, sh[1] + 0.11 * h, 0.2 * h)
    if name: tag(cv, x, (head[1] - hr - 0.12 * h) / cv.h, name, ncol, max(28, h * 0.05))

def bottle(cv, x, y, h):
    bw = 0.36 * h
    cv.d.rounded_rectangle((x - bw / 2, y - 0.36 * h, x + bw / 2, y + 0.5 * h), int(bw * 0.3), fill=(250, 250, 250), outline=PEN, width=6)
    cv.d.rounded_rectangle((x - bw * 0.55, y - 0.52 * h, x + bw * 0.55, y - 0.34 * h), 6, fill=(60, 70, 72), outline=PEN, width=5)
    cv.d.rectangle((x - bw / 2 + 3, y - 0.04 * h, x + bw / 2 - 3, y + 0.22 * h), fill=MINT)
    S = bw * 0.55
    for poly in XPOLY: cv.d.polygon([(x + nx * S, y + 0.09 * h + ny * S) for nx, ny in poly], fill=PEN)

def hand(cv, x, y, s, ang, col=PEN, w=8):
    circ(cv, x, y, s * 0.42, col, w, fill=PAPER)
    for k, da in enumerate((-36, -12, 12, 36, 80)):
        a = math.radians(ang + da); L = s * (0.55 if k < 4 else 0.4)
        lnp(cv, [(x + s * 0.4 * math.cos(a), y + s * 0.4 * math.sin(a)), (x + (s * 0.4 + L) * math.cos(a), y + (s * 0.4 + L) * math.sin(a))], col, w)

def face(cv, x, y, r, expr='neutral', hair='short', glasses=False, ear=False, col=PEN, w=9):
    X, Y = cv.P(x, y)
    if hair == 'bob':
        cv.d.polygon([(X - 1.2 * r, Y + 0.95 * r), (X - 1.15 * r, Y - 0.7 * r), (X, Y - 1.25 * r), (X + 1.15 * r, Y - 0.7 * r), (X + 1.2 * r, Y + 0.95 * r)], fill=(70, 60, 55))
    circ(cv, X, Y, r, col, w, fill=PAPER)
    if hair == 'bob': arc(cv, X, Y - 0.2 * r, 1.0 * r, 0.85 * r, 195, 345, (70, 60, 55), w + 14)
    elif hair == 'short': arc(cv, X, Y - 0.15 * r, 1.0 * r, 0.9 * r, 190, 350, (70, 60, 55), w + 10)
    ey = Y - 0.08 * r; ex = 0.38 * r
    big = expr in ('scream', 'worried')
    for sg in (-1, 1):
        if glasses: continue
        er = 0.13 * r if big else 0.07 * r
        cv.d.ellipse((X + sg * ex - er, ey - er, X + sg * ex + er, ey + er), fill=PEN)
        by = ey - 0.25 * r
        if expr == 'angry': lnp(cv, [(X + sg * 0.6 * r, by - 0.08 * r), (X + sg * 0.15 * r, by + 0.1 * r)], col, w)
        elif expr == 'worried': lnp(cv, [(X + sg * 0.6 * r, by + 0.06 * r), (X + sg * 0.15 * r, by - 0.1 * r)], col, w)
        elif expr == 'disgust': lnp(cv, [(X + sg * 0.6 * r, by + (0.0 if sg < 0 else 0.1) * r), (X + sg * 0.15 * r, by + (0.12 if sg < 0 else -0.02) * r)], col, w)
        else: lnp(cv, [(X + sg * 0.55 * r, by), (X + sg * 0.2 * r, by - 0.03 * r)], col, w)
    if glasses:
        for sg in (-1, 1):
            cv.d.rounded_rectangle((X + sg * ex - 0.3 * r, ey - 0.2 * r, X + sg * ex + 0.3 * r, ey + 0.2 * r), 10, fill=(40, 45, 50), outline=PEN, width=5)
            lnp(cv, [(X + sg * ex - 0.15 * r, ey - 0.1 * r), (X + sg * ex + 0.05 * r, ey + 0.1 * r)], WHITE, 4)
        lnp(cv, [(X - 0.08 * r, ey), (X + 0.08 * r, ey)], PEN, 5)
    lnp(cv, [(X, Y + 0.05 * r), (X - 0.08 * r, Y + 0.25 * r), (X + 0.04 * r, Y + 0.27 * r)], col, max(4, w - 3))
    my = Y + 0.5 * r
    if expr == 'smile': arc(cv, X, my - 0.1 * r, 0.3 * r, 0.2 * r, 10, 170, col, w)
    elif expr == 'scream': cv.d.ellipse((X - 0.25 * r, my - 0.18 * r, X + 0.25 * r, my + 0.3 * r), fill=(110, 40, 45), outline=PEN, width=w)
    elif expr == 'angry': arc(cv, X, my + 0.12 * r, 0.25 * r, 0.14 * r, 200, 340, col, w)
    elif expr == 'disgust': lnp(cv, [(X - 0.3 * r, my + 0.05 * r), (X - 0.1 * r, my - 0.05 * r), (X + 0.1 * r, my + 0.05 * r), (X + 0.3 * r, my - 0.08 * r)], col, w)
    elif expr == 'worried': cv.d.ellipse((X - 0.08 * r, my - 0.06 * r, X + 0.08 * r, my + 0.1 * r), outline=PEN, width=w)
    else: lnp(cv, [(X - 0.2 * r, my), (X + 0.2 * r, my)], col, w)
    if ear:
        for sg in (-1, 1): lnp(cv, [(X + sg * 0.95 * r, Y + 0.1 * r), (X + sg * 0.75 * r, Y + 1.6 * r), (X + sg * 0.3 * r, Y + 2.6 * r)], WHITE, 5)

def bust(cv, x, y, r, expr='neutral', hair='short', glasses=False, chain=False, ear=False, arms=None, name=None, ncol=RED, shirt=None):
    X, Y = cv.P(x, y)
    shL, shR = (X - 2.0 * r, Y + 2.0 * r), (X + 2.0 * r, Y + 2.0 * r)
    if shirt: cv.d.polygon([shL, (X, Y + 1.3 * r), shR, (X + 2.3 * r, cv.h), (X - 2.3 * r, cv.h)], fill=shirt)
    lnp(cv, [(X - 0.35 * r, Y + 0.9 * r), (X - 0.35 * r, Y + 1.4 * r)], PEN, 9); lnp(cv, [(X + 0.35 * r, Y + 0.9 * r), (X + 0.35 * r, Y + 1.4 * r)], PEN, 9)
    lnp(cv, curvep(shL, (X, Y + 1.35 * r), 0.15) + curvep((X, Y + 1.35 * r), shR, 0.15)[1:], PEN, 9)
    lnp(cv, [shL, (X - 2.3 * r, cv.h)], PEN, 9); lnp(cv, [shR, (X + 2.3 * r, cv.h)], PEN, 9)
    if chain: arc(cv, X, Y + 1.35 * r, 0.7 * r, 0.6 * r, 10, 170, (150, 150, 160), 10)
    for a in (arms or []): lnp(cv, [(X + dx * r, Y + dy * r) for dx, dy in a], PEN, 9)
    face(cv, x, y, r, expr, hair, glasses, ear)
    if name: tag(cv, x, (Y - 1.55 * r) / cv.h, name, ncol, 40)

# ---------------- bối cảnh phác ----------------
def city_top(cv):
    for i, (x0, w0, hh) in enumerate([(0.0, 0.14, 0.42), (0.16, 0.12, 0.3), (0.3, 0.1, 0.38), (0.62, 0.13, 0.33), (0.78, 0.22, 0.45)]):
        rect(cv, (x0, -0.02, x0 + w0, hh), LGREY, 5)
        for k in range(4): ln(cv, [(x0 + 0.01, 0.06 + k * hh / 4.5), (x0 + w0 - 0.01, 0.06 + k * hh / 4.5)], LGREY, 3)

def converge(cv, vp, n=10, col=LGREY):
    for i in range(n):
        t = i / (n - 1); e = (t, 1.02) if i % 2 else ((-0.02 if t < 0.5 else 1.02), t)
        ln(cv, [vp, e], col, 4)

def led_wall(cv, top=0.0, bot=0.62):
    cv.wash((0, bot, 1, 1), (60, 170, 90), 70)
    for i in range(14): ln(cv, [(0.5, top + 0.12), (i / 13 * 1.2 - 0.1, bot)], (150, 175, 200), 4)
    arc(cv, 0.5 * cv.w, bot * cv.h - 0.04 * cv.h, 0.62 * cv.w, 0.08 * cv.h, 0, 180, GREY, 6)

def crew(cv, xs, y, s=1.0):
    for x in xs:
        X, Y = cv.P(x, y); r = 38 * s
        cv.d.ellipse((X - r, Y - 2.6 * r, X + r, Y - 0.6 * r), fill=(45, 45, 50)); cv.d.rounded_rectangle((X - 1.8 * r, Y - 0.7 * r, X + 1.8 * r, Y + 1.6 * r), int(r), fill=(45, 45, 50))

def crane(cv, base, head):
    ln(cv, [base, head], PEN, 12); X, Y = cv.P(*head)
    cv.d.rectangle((X - 50, Y - 30, X + 30, Y + 30), fill=(60, 60, 65)); circ(cv, X - 50, Y, 22, PEN, 6, fill=(90, 90, 95))
    ln(cv, [base, (base[0], 1.02)], PEN, 12)

def cyc(cv): arc(cv, 0.5 * cv.w, 0.80 * cv.h, 0.9 * cv.w, 0.06 * cv.h, 190, 350, LGREY, 5)

def sofa(cv, box):
    rect(cv, box, GREY, 7, 30, fill=(225, 220, 212)); x0, y0, x1, y1 = box
    rect(cv, (x0 + 0.01, y0 + (y1 - y0) * 0.45, x1 - 0.01, y1 - 0.02), GREY, 5, 20)

def frame_wall(cv, box): rect(cv, box, GREY, 7, 0, fill=(200, 200, 205)); rect(cv, (box[0] + 0.012, box[1] + 0.02, box[2] - 0.012, box[3] - 0.02), GREY, 4)

def window_light(cv, box):
    rect(cv, box, GREY, 6, 0, fill=(250, 246, 225)); x0, y0, x1, y1 = box
    ln(cv, [((x0 + x1) / 2, y0), ((x0 + x1) / 2, y1)], GREY, 4); ln(cv, [(x0, (y0 + y1) / 2), (x1, (y0 + y1) / 2)], GREY, 4)
    cv.poly_wash([(x1, y0), (x1 + 0.25, y1 + 0.3), (x1 + 0.05, y1 + 0.35), (x0, y1)], (255, 225, 140), 50)

def bus(cv):
    cv.wash((0, 0, 1, 1), NAVY, 60)
    for k in range(3): ln(cv, [(0.0, 0.08 + k * 0.05), (1.0, 0.04 + k * 0.03)], (200, 200, 210), 4)
    for i in range(4):
        x0 = 0.55 + i * 0.12; rect(cv, (x0, 0.18, x0 + 0.1, 0.62), (210, 210, 220), 5, 10, fill=(30, 40, 70))
        r = random.Random(i)
        for _ in range(7):
            X, Y = cv.P(x0 + r.uniform(0.01, 0.09), r.uniform(0.25, 0.58)); cv.d.ellipse((X - 9, Y - 9, X + 9, Y + 9), fill=r.choice([(255, 200, 90), (255, 140, 80), (250, 240, 200)]))
    for i in range(4):
        x0 = 0.05 + i * 0.1; rect(cv, (x0, 0.45 - i * 0.02, x0 + 0.08, 0.7), (180, 180, 195), 5, 16, fill=(60, 75, 110))

def viking_hall(cv):
    cv.wash((0, 0, 1, 1), AMBER, 55)
    for x in (0.12, 0.84): rect(cv, (x, 0.0, x + 0.05, 1.0), (110, 75, 45), 7, 0, fill=(150, 105, 65))
    for x in (0.25, 0.72):
        ln(cv, [(x, 0.32), (x, 0.42)], PEN, 8)
        for k in range(3): ln(cv, [(x - 0.01 + k * 0.01, 0.31), (x + (k - 1) * 0.012, 0.22)], (240, 120, 40), 8)
    for x in (0.33, 0.62): circ(cv, x * cv.w, 0.3 * cv.h, 55, (110, 75, 45), 7, fill=(185, 140, 80))

def egypt_bg(cv):
    cv.wash((0, 0, 1, 1), GOLD, 55)
    for x in (0.1, 0.8): rect(cv, (x, 0.05, x + 0.07, 1.0), (150, 120, 50), 7, 0, fill=(225, 195, 120))

def dracula_bg(cv):
    cv.wash((0, 0, 1, 1), (60, 30, 60), 110)
    ln(cv, [(0.25, 1.0), (0.25, 0.3), (0.5, 0.05), (0.75, 0.3), (0.75, 1.0)], (200, 190, 210), 8)
    circ(cv, 0.82 * cv.w, 0.16 * cv.h, 60, (240, 235, 200), 6, fill=(240, 235, 200))

def film_sketch(path, w, h):
    im = cv2.cvtColor(cv2.imread(path), cv2.COLOR_BGR2RGB); ih, iw = im.shape[:2]; cw = min(iw, int(ih * w / h)); x0 = (iw - cw) // 2
    im = cv2.resize(im[:, x0:x0 + cw], (w, h), interpolation=cv2.INTER_AREA)
    g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY).astype(np.float32); blur = cv2.GaussianBlur(255 - g, (0, 0), 6)
    dodge = np.clip(g * 255.0 / np.maximum(1, 255 - blur), 0, 255); ed = cv2.Canny(cv2.GaussianBlur(g.astype(np.uint8), (0, 0), 1.2), 35, 100)
    sk = np.clip((dodge - 70) * 1.25, 0, 255); sk = np.minimum(sk, 255 - (255 - g) * 0.3); sk[ed > 0] *= 0.45
    out = np.dstack([sk * PAPER[i] / 255.0 for i in range(3)]).astype(np.uint8)
    hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV); fire = ((hsv[..., 0] < 22) & (hsv[..., 1] > 120) & (hsv[..., 2] > 160))
    out[fire] = (out[fire] * 0.4 + np.array([245, 120, 40]) * 0.6).astype(np.uint8)
    return Image.fromarray(out).convert('RGBA')

# ---------------- 32 khung ngang ----------------
def p01(cv):
    city_top(cv)
    r = random.Random(4)
    for row, (yy, rr, n) in enumerate([(0.5, 34, 13), (0.66, 48, 10), (0.86, 70, 7)]):
        for i in range(n):
            x = (i + 0.5 + r.uniform(-0.25, 0.25)) / n; X, Y = cv.P(x, yy)
            arc(cv, X, Y + rr * 2.4, rr * 1.8, rr * 1.2, 180, 360, PEN, 7); circ(cv, X, Y, rr, PEN, 7, fill=PAPER)
            cv.d.ellipse((X - rr * 0.5, Y - rr * 0.6, X - rr * 0.25, Y - rr * 0.35), fill=PEN); cv.d.ellipse((X + rr * 0.25, Y - rr * 0.6, X + rr * 0.5, Y - rr * 0.35), fill=PEN)
            if r.random() < 0.3: ln(cv, [(x + 0.01, yy + 0.05), (x + 0.04, yy - 0.12)], PEN, 7)
    arrow(cv, (0.5, 0.42), (0.5, 0.12), RED, 10); note(cv, 0.53, 0.18, 'cả đám đông ngước nhìn\n+ chỉ tay lên trời', RED)

def p02(cv):
    cv.poly_wash([(0, 0), (0.38, 0.0), (0.46, 1.0), (0, 1)], (150, 150, 150), 90); cv.poly_wash([(1, 0), (0.62, 0.0), (0.55, 1.0), (1, 1)], (150, 150, 150), 90)
    for k in range(9):
        ln(cv, [(0, k * 0.12), (0.38 + k * 0.009, k * 0.12)], (110, 110, 110), 3); ln(cv, [(1, k * 0.12), (0.62 - k * 0.008, k * 0.12)], (110, 110, 110), 3)
    stick(cv, 0.5, 0.36, 80, 'hang', w=5); circ(cv, 0.5 * cv.w, 0.32 * cv.h, 70, RED, 6); tag(cv, 0.5, 0.42, 'AYNI', RED, 34)
    note(cv, 0.56, 0.62, 'Ayni rơi nhỏ xíu\ngiữa 2 toà nhà', RED)

def p03(cv):
    converge(cv, (0.5, -0.15), 12)
    face(cv, 0.5, 0.52, 175, 'scream', 'bob')
    for sg, (hx, hy) in ((-1, (0.2, 0.3)), (1, (0.8, 0.28))):
        ln(cv, [(0.5 + sg * 0.1, 0.84), (hx + sg * 0.02, hy + 0.1)], PEN, 12); hand(cv, hx * cv.w, hy * cv.h, 190, -90 + sg * 25)
    for k in range(5): ln(cv, [(0.4 + k * 0.05, 0.25), (0.38 + k * 0.055, 0.12)], (70, 60, 55), 7)
    tag(cv, 0.5, 0.86, 'AYNI', RED, 40); note(cv, 0.03, 0.82, '2 tay vươn chạm ống kính', RED)

def p04(cv):
    for i in range(16): ln(cv, [(0.5, 0.22), (i / 15 * 1.4 - 0.2, 1.05 if i % 2 else -0.05)], (160, 185, 210), 4)
    cv.wash((0, 0.72, 1, 1), (60, 170, 90), 70)
    stick(cv, 0.5, 0.86, 520, 'hang', name='AYNI')
    for x in (0.33, 0.67): ln(cv, [(x, 0.4), (x, -0.02)], GREY, 3)
    crane(cv, (0.92, 0.9), (0.72, 0.46)); xlogo(cv, 0.86, 0.8, 220); note(cv, 0.03, 0.06, 'đang treo cáp → hoá ra là phim trường', BLUE)
    arrow(cv, (0.72, 0.84), (0.8, 0.76), MINTT, 7)

def p05(cv):
    led_wall(cv, 0.0, 0.62); stick(cv, 0.5, 0.64, 220, 'hang', name='AYNI', ncol=RED)
    for x in (0.465, 0.535): ln(cv, [(x, 0.47), (x, 0.05)], GREY, 3)
    crane(cv, (0.92, 0.8), (0.66, 0.36)); crew(cv, [0.62, 0.7, 0.77], 0.84, 0.9); crew(cv, [0.1], 1.02, 2.6)
    xlogo(cv, 0.38, 0.38, 140); arrow(cv, (0.05, 0.3), (0.32, 0.37), MINTT, 8, -0.1); note(cv, 0.05, 0.16, 'X MagentX 3D bay vào', MINTT, 34)
    for (a, b) in (((0.15, 0.12), (0.03, 0.03)), ((0.85, 0.12), (0.97, 0.03))): arrow(cv, a, b, BLUE, 8)
    note(cv, 0.72, 0.04, 'MÁY LÙI', BLUE, 40)

def p06(cv):
    cv.wash((0, 0, 1, 1), SKY, 160); pixels(cv, (0, 0, 1, 1), 110, 5, 140)
    rect(cv, (0.17, 0.18, 0.83, 0.82), (150, 190, 215), 6, 40, fill=(235, 245, 250)); pixels(cv, (0.17, 0.18, 0.78, 0.76), 40, 9, 120)
    xlogo(cv, 0.28, 0.5, 120); logo(cv, 0.56, 0.5, 0.42); note(cv, 0.03, 0.86, 'cảnh vỡ ô kính mờ → logo  ·  ĐÚNG DROP', RED)

def p07(cv):
    bigword(cv, 'MASTERY', -0.01, -0.06, 330)
    logo(cv, 0.62, 0.2, 0.40)
    text(cv, 0.52, 0.43, 'L1 Foundation   ·   L2 Creator   ·   L3 Brand   ·   L4 Filmmaker', 24, 'MEDIUM', GREY)
    text(cv, 0.52, 0.47, '4 Level.', 112); cv.d.text(cv.P(0.52, 0.6), '1 lộ trình.', font=PFI(112), fill=PEN)
    rect(cv, (0.0, 0.3, 0.47, 0.86), PEN, 6, 18, fill=(220, 235, 225), shadow=True); led_mini = [(0.05, 0.4), (0.23, 0.33), (0.42, 0.4)]
    for i in range(7): ln(cv, [(0.235, 0.34), (0.02 + i * 0.07, 0.62)], (150, 175, 200), 3)
    stick(cv, 0.235, 0.68, 150, 'hang', w=5); crew(cv, [0.08, 0.36], 0.86, 1.0); text(cv, 0.02, 0.31, 'phim trường', 26, 'BOLD', GREY)
    rect(cv, (0.40, 0.74, 0.58, 0.93), PEN, 6, 16, fill=(245, 240, 230), shadow=True); seated(cv, 0.49, 0.92, 120)
    rect(cv, (0.74, 0.8, 0.98, 1.02), PEN, 6, 16, fill=(240, 215, 170), shadow=True); stick(cv, 0.86, 1.0, 150, 'stand', w=5, costume='viking')
    rect(cv, (0.87, -0.02, 0.97, 0.3), PEN, 5, 14, fill=(240, 240, 240)); face(cv, 0.92, 0.12, 50, 'neutral', 'bob', w=5)
    xlogo(cv, 0.915, 0.53, 120); note(cv, 0.03, 0.06, 'collage = still các cảnh trong video\n+ bài học viên thật', BLUE, 32)

def p08(cv):
    text(cv, 0.06, 0.18, 'LEVEL 1 · FOUNDATION', 34, 'BOLD', GREY)
    text(cv, 0.055, 0.25, 'Đặt', 160); text(cv, 0.055, 0.42, 'góc máy.', 160)
    text(cv, 0.06, 0.63, 'Dành cho: người mới, muốn hiểu đúng AI Media · 2 buổi Zoom', 28, 'MEDIUM', GREY)
    chips(cv, 0.06, 0.71, ['Góc máy', 'Ống kính', 'Ánh sáng'], 0, 30); cursor(cv, 0.1, 0.735)
    rect(cv, (0.57, 0.12, 0.95, 0.88), PEN, 6, 26, fill=(250, 252, 252), shadow=True); brackets(cv, (0.60, 0.17, 0.93, 0.82))
    stick(cv, 0.765, 0.86, 640, 'back', back=True, prop='mint', name='AYNI')
    ln(cv, [(0.6, 0.91), (0.93, 0.91)], GREY, 5); circ(cv, 0.84 * cv.w, 0.91 * cv.h, 14, PEN, 5, fill=MINT)
    for b in ((0.39, -0.02, 0.54, 0.17), (0.975, 0.38, 1.05, 0.62), (0.02, 0.8, 0.14, 1.02), (0.44, 0.77, 0.57, 0.95)): rect(cv, b, PEN, 5, 14, fill=(232, 236, 236), shadow=True)
    note(cv, 0.24, 0.84, 'thẻ ảnh nhỏ trôi quanh', BLUE, 30)

def p09(cv):
    cyc(cv); brackets(cv, (0.04, 0.06, 0.96, 0.94), 0.06); stick(cv, 0.5, 0.99, 900, 'back', back=True, prop='mint', name='AYNI')
    note(cv, 0.04, 0.08, 'khung ngắm phóng full · cắt 0,5 s / góc theo phách', BLUE, 34)

def p10(cv):
    cyc(cv); face(cv, 0.55, 0.48, 230, 'neutral', 'bob')
    for sg in (-1, 1): ln(cv, [(0.55 + sg * 0.18, 1.02), (0.55 + sg * 0.15, 0.35)], PEN, 12); hand(cv, (0.55 + sg * 0.135) * cv.w, 0.3 * cv.h, 120, -90 - sg * 10)
    lnp(cv, [(1350, 920), (1420, 860), (1500, 900), (1560, 840)], MINT, 26); tag(cv, 0.55, 0.9, 'AYNI', RED, 40)
    note(cv, 0.03, 0.06, 'cận mặt, 2 tay luồn tóc', BLUE, 34)

def p11(cv):
    cv.wash((0, 0, 1, 1), (120, 120, 120), 120); cv.d.ellipse((0.5 * cv.w - 700, 0.5 * cv.h - 620, 0.5 * cv.w + 700, 0.5 * cv.h + 620), fill=(244, 240, 231, 255))
    for k in range(3): arc(cv, 0.5 * cv.w, 0.75 * cv.h, (0.25 + k * 0.12) * cv.w, (0.06 + k * 0.04) * cv.h, 180, 360, LGREY, 4)
    X, Y = cv.P(0.56, 0.5)
    lnp(cv, [(X, Y + 90), (X + 10, Y + 330)], PEN, 10); lnp(cv, [(X + 10, Y + 330), (X - 40, Y + 420)], PEN, 10); lnp(cv, [(X + 10, Y + 330), (X + 70, Y + 410)], PEN, 10)
    lnp(cv, [(X, Y + 110), (X + 120, Y + 200)], PEN, 10); lnp(cv, [(X, Y + 110), (X - 250, Y - 220)], PEN, 13); hand(cv, X - 280, Y - 260, 150, -130)
    face(cv, 0.56, 0.43, 110, 'neutral', 'bob'); lnp(cv, [(X - 120, Y - 60), (X - 200, Y - 140)], MINT, 22); tag(cv, 0.68, 0.38, 'AYNI', RED, 36)
    note(cv, 0.03, 0.04, 'MÁY TRÊN ĐẦU chúc xuống · ống mắt cá (fisheye)', BLUE, 34)

def p12(cv):
    cv.wash((0, 0, 1, 1), (235, 242, 246), 200)
    top = [(0.2, 0.7), (0.5, 0.6), (0.86, 0.68), (0.56, 0.8)]
    cv.poly_wash([(0.2, 0.7), (0.56, 0.8), (0.56, 0.87), (0.2, 0.77)], (150, 110, 70), 170); cv.poly_wash([(0.56, 0.8), (0.86, 0.68), (0.86, 0.75), (0.56, 0.87)], (130, 95, 60), 170)
    ln(cv, top + [top[0]], PEN, 7); ln(cv, [(0.2, 0.7), (0.2, 0.77), (0.56, 0.87), (0.86, 0.75), (0.86, 0.68)], PEN, 6); ln(cv, [(0.56, 0.8), (0.56, 0.87)], PEN, 6)
    cv.poly_wash([(0.42, 0.66), (0.58, 0.62), (0.58, 0.2), (0.42, 0.24)], (255, 255, 255), 230); ln(cv, [(0.42, 0.66), (0.58, 0.62), (0.58, 0.2), (0.42, 0.24), (0.42, 0.66)], LGREY, 5)
    stick(cv, 0.63, 0.7, 330, 'stand', name='AYNI'); arc(cv, 0.55 * cv.w, 0.72 * cv.h, 0.42 * cv.w, 0.12 * cv.h, 200, 330, BLUE, 8); arrow(cv, (0.86, 0.66), (0.93, 0.74), BLUE, 8)
    rect(cv, (0.22, 0.86, 0.75, 0.97), (150, 190, 215), 6, 30, fill=(225, 238, 245)); text(cv, 0.25, 0.885, 'Lens', 34, 'BOLD', PEN); text(cv, 0.4, 0.885, '35 mm', 34, 'BOLD', MINTT)
    ln(cv, [(0.5, 0.915), (0.72, 0.915)], GREY, 5); cursor(cv, 0.66, 0.9, 60)
    note(cv, 0.03, 0.06, 'diorama: khối sàn nổi, MÁY XOAY QUANH', BLUE, 34)

def lvbox(cv, x, y, lv, who=None, size=34):  # nhãn level: hộp tối, chữ mint + trắng (đọc được trên mọi nền)
    f1, f2 = F('EXTRABOLD', size), F('MEDIUM', size * 0.8); X, Y = cv.P(x, y)
    w = max(cv.d.textlength(lv, font=f1), cv.d.textlength(who, font=f2) if who else 0); hh = size * (2.5 if who else 1.3)
    cv.d.rounded_rectangle((X - 16, Y - 10, X + w + 16, Y + hh + 6), 12, fill=(28, 32, 38))
    cv.d.text((X, Y), lv, font=f1, fill=MINT)
    if who: cv.d.text((X, Y + size * 1.3), who, font=f2, fill=(235, 235, 235))

def scene_label(cv, lv, who): lvbox(cv, 0.035, 0.05, lv, who)

def p13(cv):
    window_light(cv, (0.04, 0.12, 0.22, 0.55)); rect(cv, (0.42, 0.62, 1.0, 0.92), GREY, 6, 20, fill=(235, 228, 215))
    seated(cv, 0.64, 0.99, 1120, 'ANH HIẾU'); text(cv, 0.19, 0.45, 'MỘT SẢN PHẨM.', 64, stroke=4, col=WHITE)
    scene_label(cv, 'LEVEL 2 · CREATOR & COMMERCIAL', 'Dành cho: seller, creator làm content bán hàng mỗi ngày')
    strip(cv, 0.2, 0.69, 0.74, 0.85, 5, 0, ['UGC', 'Unbox', 'Vấn đề', 'Proof', 'Đời sống'])
    note(cv, 0.76, 0.06, 'chữ trắng nằm\nTRONG cảnh', BLUE, 30)

def p14(cv):
    rect(cv, (0.0, 0.74, 1.0, 1.02), GREY, 6, 0, fill=(225, 210, 190)); rect(cv, (0.12, 0.56, 0.32, 0.76), PEN, 6, 0, fill=(240, 230, 210))
    ln(cv, [(0.12, 0.56), (0.08, 0.46)], PEN, 6); ln(cv, [(0.32, 0.56), (0.36, 0.46)], PEN, 6)
    seated(cv, 0.64, 0.99, 1120, 'ANH HIẾU'); text(cv, 0.19, 0.45, 'MỌI TUYẾN CONTENT.', 64, stroke=4, col=WHITE)
    strip(cv, 0.2, 0.69, 0.74, 0.85, 5, 1, ['UGC', 'Unbox', 'Vấn đề', 'Proof', 'Đời sống'], cur=True)
    note(cv, 0.03, 0.06, 'bấm thumbnail → đổi bối cảnh,\nanh Hiếu giữ Y dáng ngồi', BLUE, 30)

def p15(cv):
    cv.wash((0, 0, 1, 1), SKY, 120); bigword(cv, 'PERFORMANCE', -0.02, -0.05, 230, (225, 235, 240)); bigword(cv, 'ADS', 0.62, 0.78, 230, (225, 235, 240))
    rect(cv, (0.2, 0.2, 0.8, 0.75), PEN, 7, 30, fill=(245, 245, 245), shadow=True); rect(cv, (0.27, 0.25, 0.42, 0.6), GREY, 5, 8, fill=(220, 235, 240))
    seated(cv, 0.56, 0.74, 440, 'ANH HIẾU'); xlogo(cv, 0.4, 0.34, 90)
    strip(cv, 0.27, 0.7, 0.79, 0.86, 5, 2, ['UGC', 'Unbox', 'Vấn đề', 'Proof', 'Đời sống'])
    for (a, b) in (((0.1, 0.08), (0.19, 0.19)), ((0.9, 0.9), (0.81, 0.77))): arrow(cv, a, b, BLUE, 8)
    note(cv, 0.03, 0.82, 'khung thu thành THẺ · cảnh trong thẻ\nđổi liên tục: gương → studio proof', BLUE, 30)

def p16(cv):
    cv.wash((0, 0, 1, 1), (250, 225, 170), 90); rect(cv, (0.05, 0.62, 0.3, 0.66), GREY, 5, 0)
    ln(cv, [(0.15, 0.66), (0.15, 0.95)], GREY, 6); arc(cv, 0.17 * cv.w, 0.2 * cv.h, 0.16 * cv.w, 0.08 * cv.h, 180, 360, GREY, 7)
    seated(cv, 0.6, 0.99, 1120, 'ANH HIẾU'); strip(cv, 0.2, 0.69, 0.74, 0.85, 5, 4, ['UGC', 'Unbox', 'Vấn đề', 'Proof', 'Đời sống'])
    for (a, b) in (((0.3, 0.3), (0.1, 0.1)), ((0.7, 0.3), (0.9, 0.1))): arrow(cv, a, b, BLUE, 8)
    note(cv, 0.6, 0.05, 'thẻ phình full → cà phê vỉa hè', BLUE, 30)

def p17(cv):
    frame_wall(cv, (0.08, 0.18, 0.3, 0.42)); sofa(cv, (-0.02, 0.55, 0.35, 0.86)); rect(cv, (0.8, 0.15, 0.95, 0.86), GREY, 6, 0)
    ln(cv, [(0.0, 0.86), (1.0, 0.86)], LGREY, 4)
    stick(cv, 0.49, 0.95, 780, 'hold', prop='bottle', name='ANH HÀO'); ln(cv, [(0.45, 0.33), (0.53, 0.55)], RED, 12)
    scene_label(cv, 'LEVEL 3 · BRAND PRODUCTION', 'Dành cho: agency, brand, freelancer làm media thương hiệu')
    note(cv, 0.6, 0.06, 'bản gốc "thường" · đứng chính diện', BLUE, 30)

def p18(cv):
    cv.wash((0, 0, 1, 1), SKY, 170); pixels(cv, (0, 0, 1, 1), 120, 11, 150)
    rect(cv, (0.11, 0.34, 1.05, 0.64), (90, 110, 120), 6, 30, fill=(55, 75, 85))
    text(cv, 0.14, 0.4, 'Cùng cảnh này, 3 phiên bản: Ai Cập, Viking, Dracula|', 46, 'MEDIUM', WHITE)
    chips(cv, 0.14, 0.53, ['Seedance 2.5', '16:9', '1080p'], 9, 26)
    note(cv, 0.12, 0.74, 'chữ gõ từng ký tự · máy trượt ngang theo', BLUE, 32)

def p19(cv):
    cv.wash((0, 0, 1, 1), (60, 70, 80), 200); pixels(cv, (0, 0, 1, 0.25), 30, 2, 70); pixels(cv, (0, 0.75, 1, 1), 30, 4, 70)
    rect(cv, (0.38, 0.36, 0.64, 0.64), PEN, 6, 70, fill=MINT); text(cv, 0.51, 0.43, 'Generate', 72, col=PEN, anchor='ma')
    ripple(cv, 0.52, 0.53, (60, 110, 160, 210), WHITE); cursor(cv, 0.53, 0.54, 90)
    note(cv, 0.05, 0.06, 'cận nút · bấm → gợn → cả cảnh hoá kính → thành bản mới', BLUE, 32)

def p20(cv):
    viking_hall(cv); stick(cv, 0.49, 0.97, 860, 'hold', prop='bottle', costume='viking', name='HÀO VIKING')
    note(cv, 0.6, 0.86, 'y bố cục bản gốc (khớp hình)', BLUE, 30)

def p21(cv):
    cv.wash((0, 0, 1, 1), SKY, 150)
    for k in range(6): ln(cv, [(0.05 + k * 0.18, 0.1), (0.1 + k * 0.16, 0.9)], (170, 200, 220), 3, 1)
    for (x0, x1, nm, cs, bg) in ((0.12, 0.35, 'AI CẬP', 'egypt', GOLD), (0.39, 0.62, 'VIKING', 'viking', AMBER), (0.65, 0.88, 'DRACULA', 'dracula', (60, 30, 60))):
        rect(cv, (x0, 0.22, x1, 0.78), PEN, 7 if nm != 'VIKING' else 11, 26, fill=(245, 245, 245), shadow=True)
        cv.wash((x0 + 0.004, 0.23, x1 - 0.004, 0.77), bg, 90)
        stick(cv, (x0 + x1) / 2, 0.76, 430, 'hold', prop='bottle', costume=cs, w=7)
        text(cv, (x0 + x1) / 2, 0.81, nm, 40, 'EXTRABOLD', PEN, anchor='ma')
    arrow(cv, (0.42, 0.12), (0.22, 0.12), BLUE, 8); arrow(cv, (0.58, 0.12), (0.78, 0.12), BLUE, 8)
    note(cv, 0.3, 0.9, 'khung thu thành thẻ → 3 thẻ XOÈ RA → máy đẩy vào', BLUE, 30)

def p22(cv, lit=TEAL, col2=WHITE, wave=True):
    cv.wash((0, 0, 1, 1), lit, 150)
    bust(cv, 0.5, 0.26, 115, 'neutral', 'short', glasses=True, chain=True, name='VIỆT',
         arms=[[(-2.0, 2.0), (-2.6, 3.6), (-1.6, 3.0)], [(2.0, 2.0), (3.0, 3.2), (3.4, 2.2)]] if wave else None, shirt=(45, 45, 50))
    lvbox(cv, 0.07, 0.48, 'LEVEL 4 · HIGH LEVEL — AI FILMMAKER', 'Dành cho: người theo nghề AI Filmmaker · offline 4 ngày + mentor 1-1', 30)
    text(cv, 0.07, 0.6, 'LÀM CHỦ', 120, col=WHITE, stroke=5); text(cv, 0.07, 0.73, 'ÁNH SÁNG.', 120, col=col2, stroke=5)

def p23(cv):
    p22(cv, (150, 150, 150), MINT, False); note(cv, 0.62, 0.86, 'dòng 2 đổi màu đúng lúc đổi sáng', BLUE, 30)

def p24(cv):
    cv.wash((0, 0, 1, 1), AMBER, 170)
    for sg in (-1, 1): cv.d.rounded_rectangle((0.5 * cv.w + sg * 300 - 260, -60, 0.5 * cv.w + sg * 300 + 260, 330), 60, fill=(35, 35, 40), outline=PEN, width=10)
    lnp(cv, [(560, 40), (760, 240)], WHITE, 10); lnp(cv, [(1180, 40), (1380, 240)], WHITE, 10)
    arc(cv, 0.5 * cv.w, 0.62 * cv.h, 300, 140, 10, 170, PEN, 14); cv.d.rectangle((0.5 * cv.w - 220, 0.62 * cv.h + 40, 0.5 * cv.w + 220, 0.62 * cv.h + 90), fill=(225, 225, 230))
    hand(cv, 0.3 * cv.w, 0.82 * cv.h, 260, -40); note(cv, 0.68, 0.84, 'MACRO cực cận · nắng vàng', BLUE, 32)

def p25(cv, expr='worried', wheel=None):
    bus(cv); bust(cv, 0.64, 0.34, 125, expr, 'bob', ear=True, name='AYNI', shirt=(35, 35, 40))
    if wheel is None:
        lvbox(cv, 0.07, 0.5, 'LEVEL 4 · AI FILMMAKER', None, 30)
        text(cv, 0.06, 0.58, 'Đạo diễn', 150, col=WHITE, stroke=5); text(cv, 0.06, 0.73, 'cảm xúc.', 150, col=MINT, stroke=5)
    else:
        cx, cy, R = 0.26 * cv.w, 0.57 * cv.h, 250
        segs = ['Giận', 'Vui', 'Tin', 'Sợ', 'Buồn', 'Ghê']
        for i, s in enumerate(segs):
            a0 = -120 + i * 60; fill = RED if s == wheel and s != 'Vui' else (MINT if s == wheel else (40, 50, 70))
            cv.d.pieslice((cx - R, cy - R, cx + R, cy + R), a0, a0 + 60, fill=fill, outline=(220, 220, 230), width=5)
            am = math.radians(a0 + 30); text(cv, (cx + 0.68 * R * math.cos(am)) / cv.w, (cy + 0.68 * R * math.sin(am) - 18) / cv.h, s, 34, 'BOLD', WHITE, anchor='ma')
        circ(cv, cx, cy, 95, WHITE, 6, fill=(60, 60, 70)); face(cv, cx / cv.w, cy / cv.h, 55, expr, 'bob', w=5)
        i = segs.index(wheel); am = math.radians(-120 + i * 60 + 30); cursor(cv, (cx + 0.93 * R * math.cos(am) + 20) / cv.w, (cy + 0.93 * R * math.sin(am) - 10) / cv.h, 60)

def p26(cv): p25(cv, 'angry', 'Giận'); note(cv, 0.55, 0.86, 'chọn ô nào → mặt đổi theo', BLUE, 30)
def p27(cv): p25(cv, 'smile', 'Vui'); note(cv, 0.55, 0.86, 'Giận → Ghê → Vui', BLUE, 30)

def p28(cv):
    W2, H2 = int(0.63 * cv.w), int(0.94 * cv.h)
    sk = film_sketch(os.path.join(LV4, '_lv4_b.jpg'), W2, H2); cv.im.alpha_composite(sk, (int(0.01 * cv.w), int(0.03 * cv.h))); cv.d = ImageDraw.Draw(cv.im)
    rect(cv, (0.01, 0.03, 0.64, 0.97), PEN, 6); note(cv, 0.03, 0.07, 'CÓ SẴN: element_lv4.mp4 = cú đỉnh', MINTT, 32)
    rect(cv, (0.66, 0.03, 0.99, 0.48), PEN, 6, 0, fill=(225, 222, 214)); text(cv, 0.825, 0.16, 'TOÀN CẢNH', 52, anchor='ma'); text(cv, 0.825, 0.27, 'Việt gửi sau', 38, 'MEDIUM', RED, anchor='ma')
    rect(cv, (0.66, 0.52, 0.99, 0.97), PEN, 6, 0, fill=(225, 222, 214)); hand(cv, 0.76 * cv.w, 0.7 * cv.h, 120, -60); ln(cv, [(0.7, 0.9), (0.86, 0.6)], (150, 150, 160), 14)
    text(cv, 0.86, 0.66, 'MACRO', 52, anchor='ma'); text(cv, 0.86, 0.76, 'tay / đạo cụ', 38, 'MEDIUM', PEN, anchor='ma'); text(cv, 0.86, 0.85, 'Việt gửi sau', 38, 'MEDIUM', RED, anchor='ma')
def price(cv, big, bigcol, old, sub, badge, left, pill_fn, bcol=RED):
    cv.wash((0, 0, 1, 1), SKY, 110)
    text(cv, 0.05, 0.05, big, 230, col=bigcol); text(cv, 0.055, 0.32, sub, 28, 'MEDIUM', GREY)
    X0, Y0, X1, Y1 = 0.3 * cv.w, 0.38 * cv.h, 0.7 * cv.w, 0.7 * cv.h
    cv.d.rounded_rectangle((X0, Y0, X1, Y1), int((Y1 - Y0) / 2), fill=(225, 220, 205), outline=PEN, width=8); pill_fn(cv)
    f = F('EXTRABOLD', 40); w = cv.d.textlength(badge, font=f); bx, by = 0.66 * cv.w, 0.56 * cv.h
    cv.d.rounded_rectangle((bx, by, bx + w + 40, by + 70), 35, fill=bcol); cv.d.text((bx + 20, by + 10), badge, font=f, fill=WHITE)
    text(cv, 0.04, 0.8, left, 40, 'BOLD', MINTT)
    text(cv, 0.54, 0.76, old, 120, col=(150, 150, 150)); ow = cv.d.textlength(old, font=F('EXTRABOLD', 120))
    ln(cv, [(0.54, 0.84), (0.54 + ow / cv.w, 0.82)], RED, 12)

def p29(cv):
    price(cv, '999K', MINTT, '4.096K', 'LEVEL 1 · FOUNDATION · 2 buổi Zoom', 'L1', 'Level 1 · Foundation', lambda c: stick(c, 0.5, 0.68, 260, 'back', back=True, w=6))
    note(cv, 0.73, 0.06, 'lật theo phách:\n999K → 5.900K\n→ 14.900K → 29.900K\n(pill đổi clip level đó)', BLUE, 30)

def p30(cv):
    def pill(c):
        for x in (0.42, 0.58): ln(c, [(x, 0.39), (x, 0.69)], PEN, 5)
        stick(c, 0.36, 0.68, 220, 'back', back=True, w=5); seated(c, 0.5, 0.68, 240, prop='bottle'); stick(c, 0.64, 0.68, 220, 'hold', costume='viking', w=5)
    price(cv, '13.900K', RED, '21.799K', 'Level 1 + 2 + 3 · rẻ hơn mua riêng Level 3 (14.900K) · tặng Bộ Skill Prompt AI nâng cao', 'COMBO 3 LEVEL', 'Combo · tiết kiệm 7.899K', pill)
    text(cv, 0.54, 0.9, 'mua lẻ 3 level', 30, 'MEDIUM', GREY); note(cv, 0.74, 0.05, '3 thẻ giá L1–L3 trượt\ngộp vào pill → SỐ ĐẬP', RED, 30)

THUMBS = [(0.06, 0.02, 0.25, 0.22), (0.3, 0.06, 0.38, 0.15), (0.65, 0.1, 0.72, 0.18), (0.73, 0.0, 0.99, 0.22), (0.25, 0.3, 0.35, 0.42), (0.75, 0.33, 0.86, 0.5),
          (0.0, 0.66, 0.17, 0.95), (0.27, 0.62, 0.37, 0.78), (0.82, 0.58, 0.92, 0.72), (0.83, 0.75, 1.0, 1.0), (0.38, 0.83, 0.46, 0.92)]

def p31(cv):
    cv.wash((0, 0, 1, 1), SKY, 90)
    for i, b in enumerate(THUMBS): rect(cv, b, PEN, 5, 12, fill=[(225, 235, 225), (240, 215, 170), (210, 210, 225), (245, 240, 230)][i % 4], shadow=True)
    xlogo(cv, 0.33, 0.5, 130); logo(cv, 0.56, 0.5, 0.36)
    arrow(cv, (0.2, 0.35), (0.06, 0.28), BLUE, 7); arrow(cv, (0.8, 0.62), (0.95, 0.7), BLUE, 7)
    note(cv, 0.4, 0.68, 'thumbnail mọi cảnh + bài học viên\nbay trong chiều sâu rồi tan', BLUE, 30)

def p32(cv):
    cv.wash((0, 0, 1, 1), SKY, 150); cv.wash((0, 0, 1, 0.45), WHITE, 120)
    xlogo(cv, 0.3, 0.44, 120); logo(cv, 0.54, 0.44, 0.36)
    rect(cv, (0.31, 0.62, 0.69, 0.74), PEN, 6, 60, fill=MINT); text(cv, 0.5, 0.638, 'Combo 3 Level · 13.900K', 52, anchor='ma')
    text(cv, 0.5, 0.8, 'Nhắn Zalo tư vấn  ·  hieuacademy.magentx.ai', 34, 'MEDIUM', GREY, anchor='ma')
    note(cv, 0.03, 0.06, 'khoá logo · CTA thêm (ref chỉ có logo)', BLUE, 30)

# ---------------- 6 khung 9:16 ----------------
def v1(cv):
    converge(cv, (0.5, -0.1), 10); face(cv, 0.5, 0.45, 260, 'scream', 'bob')
    for sg, (hx, hy) in ((-1, (0.15, 0.24)), (1, (0.85, 0.22))): ln(cv, [(0.5 + sg * 0.15, 0.7), (hx, hy + 0.08)], PEN, 14); hand(cv, hx * cv.w, hy * cv.h, 200, -90 + sg * 25)
    note(cv, 0.06, 0.86, 'cắt dọc giữa khung', BLUE, 44)

def v2(cv):
    rect(cv, (0.1, 0.05, 0.9, 0.5), PEN, 6, 30, fill=(250, 252, 252), shadow=True); brackets(cv, (0.14, 0.08, 0.86, 0.47), 0.03)
    stick(cv, 0.5, 0.46, 700, 'back', back=True, prop='mint')
    text(cv, 0.08, 0.54, 'LEVEL 1 · FOUNDATION', 40, 'BOLD', GREY); text(cv, 0.075, 0.57, 'Đặt', 170); text(cv, 0.075, 0.66, 'góc máy.', 170)
    text(cv, 0.08, 0.78, 'Dành cho: người mới · 2 buổi Zoom', 38, 'MEDIUM', GREY); chips(cv, 0.08, 0.84, ['Góc máy', 'Ống kính', 'Ánh sáng'], 0, 38)

def v3(cv):
    rect(cv, (0.0, 0.0, 1.0, 0.52), PEN, 6, 0, fill=(238, 232, 220)); seated(cv, 0.55, 0.51, 860, 'ANH HIẾU')
    text(cv, 0.06, 0.3, 'MỘT', 90, stroke=4, col=WHITE); text(cv, 0.06, 0.36, 'SẢN PHẨM.', 90, stroke=4, col=WHITE)
    strip(cv, 0.05, 0.56, 0.95, 0.64, 4, 0, ['UGC', 'Unbox', 'Vấn đề', 'Proof'])
    text(cv, 0.06, 0.72, 'LEVEL 2 · CREATOR', 48, 'EXTRABOLD'); text(cv, 0.06, 0.76, '& COMMERCIAL', 48, 'EXTRABOLD'); text(cv, 0.06, 0.82, 'Dành cho: seller, creator', 38, 'MEDIUM', GREY)

def v4(cv):
    cv.wash((0, 0, 1, 1), SKY, 140); rect(cv, (0.05, 0.1, 0.95, 0.22), (90, 110, 120), 6, 30, fill=(55, 75, 85))
    text(cv, 0.09, 0.135, 'Cùng cảnh này, 3 phiên bản…', 44, 'MEDIUM', WHITE)
    for (x0, x1, cs, bg) in ((0.03, 0.33, 'egypt', GOLD), (0.35, 0.65, 'viking', AMBER), (0.67, 0.97, 'dracula', (60, 30, 60))):
        rect(cv, (x0, 0.3, x1, 0.6), PEN, 6, 22, fill=(245, 245, 245), shadow=True); cv.wash((x0 + 0.01, 0.305, x1 - 0.01, 0.595), bg, 90)
        stick(cv, (x0 + x1) / 2, 0.59, 480, 'hold', prop='bottle', costume=cs, w=6)
    text(cv, 0.06, 0.68, 'LEVEL 3 · BRAND', 56, 'EXTRABOLD'); text(cv, 0.06, 0.73, 'PRODUCTION', 56, 'EXTRABOLD'); text(cv, 0.06, 0.8, 'Dành cho: agency, brand', 38, 'MEDIUM', GREY)

def v5(cv):
    cv.wash((0, 0, 1, 1), TEAL, 150)
    bust(cv, 0.5, 0.2, 150, 'neutral', 'short', glasses=True, chain=True, shirt=(45, 45, 50), arms=[[(-2.0, 2.0), (-2.6, 3.6)], [(2.0, 2.0), (2.6, 3.6)]])
    cv.wash((0, 0.55, 1, 1), TEAL, 200)
    lvbox(cv, 0.07, 0.585, 'LEVEL 4 · AI FILMMAKER', None, 40); text(cv, 0.06, 0.64, 'LÀM CHỦ', 150, col=WHITE, stroke=5); text(cv, 0.06, 0.72, 'ÁNH SÁNG.', 150, col=WHITE, stroke=5)

def v6(cv):
    cv.wash((0, 0, 1, 1), SKY, 110); text(cv, 0.06, 0.07, '13.900K', 220, col=RED); text(cv, 0.07, 0.2, 'Combo Level 1 + 2 + 3', 44, 'BOLD', MINTT)
    cv.d.rounded_rectangle((0.08 * cv.w, 0.28 * cv.h, 0.92 * cv.w, 0.46 * cv.h), int(0.09 * cv.h), fill=(225, 220, 205), outline=PEN, width=8)
    f = F('EXTRABOLD', 44); cv.d.rounded_rectangle((0.55 * cv.w, 0.43 * cv.h, 0.95 * cv.w, 0.48 * cv.h), 40, fill=RED); cv.d.text((0.58 * cv.w, 0.438 * cv.h), 'COMBO 3 LEVEL', font=f, fill=WHITE)
    text(cv, 0.06, 0.53, '21.799K', 150, col=(150, 150, 150)); ln(cv, [(0.06, 0.58), (0.72, 0.56)], RED, 14)
    rect(cv, (0.1, 0.78, 0.9, 0.86), PEN, 6, 60, fill=MINT); text(cv, 0.5, 0.795, 'Nhắn Zalo tư vấn', 56, anchor='ma')

# ---------------- ref thumbnail ----------------
SHEETS = {0: ('sheet-00-14s.jpg', 210.5, 118), 14: ('sheet-14-28s.jpg', 210.5, 118), 28: ('sheet-28-43s.jpg', 205, 115)}
_c = {}
def reftile(t):
    t0 = 0 if t < 14 else (14 if t < 28 else 28); fn, tw, th = SHEETS[t0]
    if fn not in _c: _c[fn] = Image.open(os.path.join(REF, fn)).convert('RGB')
    i = round((t - t0) * 3); c, r = i % 6, i // 6
    return _c[fn].crop((round(c * tw) + 1, round(r * th) + 1, round(c * tw + tw) - 1, round(r * th + th) - 1))

# (id, giây, beat, hình, máy, chuyển, ref giây, hàm)
PANELS = [
 ('01', '0:00–0:01', 'HOOK', 'Phố trung tâm, đám đông ngước nhìn, chỉ tay lên', 'ngang tầm mắt, trung cảnh rộng, cầm tay rung nhẹ', 'cắt cứng theo phách', 0.33, p01),
 ('02', '0:01–0:02', 'HOOK', 'Ayni rơi nhỏ xíu giữa 2 toà kính', 'ngửa thẳng lên trời (worm\'s-eye), ống rộng', 'cắt cứng', 1.33, p02),
 ('03', '0:02–0:03', 'HOOK', 'Ayni lao về phía máy, 2 tay vươn chạm ống kính', 'ống 14–16 mm sát mặt, máy dưới nhìn lên', 'cắt cứng + 1 khung loé', 2.0, p03),
 ('04', '0:03–0:03,4', 'LỘ PHIM TRƯỜNG', 'Ayni treo cáp trước tường LED, X MagentX 3D lao vào góc phải', 'trung cảnh, bắt đầu lùi', 'cắt cứng', 3.0, p04),
 ('05', '0:03,4–0:04', 'LỘ PHIM TRƯỜNG', 'Toàn phim trường: LED cong, sàn xanh, cần cẩu, ê-kíp; X bay vào', 'MÁY LÙI nhanh (dolly out)', '→ vỡ kính', 3.67, p05),
 ('06', '0:04–0:05', 'DROP · LOGO', 'Cả khung vỡ ô kính mờ, khối kính hiện X + logo AIMM', 'đẩy nhẹ vào khối kính', 'kính mờ ô pixel (ref)', 4.33, p06),
 ('07', '0:05–0:06,7', 'TIÊU ĐỀ', 'Logo AIMM + "4 Level. / 1 lộ trình." (dòng 2 nghiêng serif); collage thẻ', 'đẩy chậm, thẻ trôi', 'slide (ref)', 5.67, p07),
 ('08', '0:06,7–0:08', 'LEVEL 1 · UI', 'Chữ trái, khung ngắm phải (Ayni quay lưng); con trỏ bấm chip "Góc máy"', 'đẩy chậm', 'khung ngắm phóng full', 7.33, p08),
 ('09', '0:08–0:08,6', 'LEVEL 1 · góc 1', 'Studio trắng, Ayni toàn thân quay lưng, món mint sau lưng', 'toàn thân, ngang tầm, sau lưng', 'cắt 0,5 s theo phách', 8.0, p09),
 ('10', '0:08,6–0:09,2', 'LEVEL 1 · góc 2', 'Cận mặt Ayni, 2 tay luồn tóc, món mint ở tay', 'cận, ống 85 mm', 'cắt cứng', 9.0, p10),
 ('11', '0:09,2–0:10', 'LEVEL 1 · góc 3', 'Ayni ngước lên, 1 tay vươn tới máy', 'trên đầu chúc xuống, mắt cá (fisheye)', 'cắt cứng', 9.67, p11),
 ('12', '0:10–0:11,8', 'LEVEL 1 · diorama', 'Ayni nhỏ trên khối sàn nổi; thanh Lens kéo 35 mm', 'MÁY XOAY QUANH khối', 'cắt sang L2', 11.0, p12),
 ('13', '0:12–0:13,2', 'LEVEL 2 · câu 1', 'Anh Hiếu ngồi chính diện, 2 tay cầm bình MagentX; phòng ngủ UGC', 'trung cảnh rộng chính diện, gần như tĩnh', 'cắt cứng', 12.33, p13),
 ('14', '0:13,2–0:14,6', 'LEVEL 2 · câu 2', 'Y dáng ngồi, bối cảnh đổi sang bàn mở hộp', 'giữ y khung', 'đổi cảnh khi bấm thumbnail', 13.67, p14),
 ('15', '0:14,6–0:15,8', 'LEVEL 2 · thẻ', 'Khung thu thành thẻ trên chữ nền PERFORMANCE ADS; cảnh trong thẻ đổi liên tục', 'lùi ra', 'khung → thẻ (ref)', 15.0, p15),
 ('16', '0:15,8–0:16,4', 'LEVEL 2 · bung', 'Thẻ phình full: cà phê vỉa hè', 'đẩy vào', 'thẻ → khung, cắt sang L3', 16.0, p16),
 ('17', '0:16,4–0:18', 'LEVEL 3 · bản gốc', 'Anh Hào đứng chính diện, phòng khách xám, cầm bình', 'toàn thân, ngang tầm, tĩnh', 'cắt cứng', 21.67, p17),
 ('18', '0:18–0:19,2', 'LEVEL 3 · prompt', 'Thanh prompt kính tối gõ "3 phiên bản: Ai Cập, Viking, Dracula"', 'trượt ngang theo chữ', 'cảnh → kính mờ', 23.33, p18),
 ('19', '0:19,2–0:20', 'LEVEL 3 · Generate', 'Cận nút Generate, con trỏ bấm, gợn', 'cận, đẩy vào', 'gợn → cảnh hoá kính', 24.0, p19),
 ('20', '0:20–0:21', 'LEVEL 3 · bản Viking', 'Hào Viking, y dáng + bố cục bản gốc', 'y khung bản gốc', 'kính → cảnh mới', 25.0, p20),
 ('21', '0:21–0:24', 'LEVEL 3 · 3 thẻ', 'Thu thành thẻ → xoè 3: Ai Cập · Viking · Dracula', 'lùi, rồi đẩy vào 2 thẻ', 'khung → thẻ (ref)', 26.67, p21),
 ('22', '0:24–0:25,5', 'LEVEL 4 · sáng TEAL', 'Việt trung cảnh nhún theo nhạc; "LÀM CHỦ / ÁNH SÁNG."', 'trung cảnh, tĩnh', 'cắt cứng', 17.33, p22),
 ('23', '0:25,5–0:27', 'LEVEL 4 · sáng XÁM', 'Việt trung cận nói về máy; dòng 2 đổi màu', 'trung cận', 'cắt cứng đúng phách', 18.67, p23),
 ('24', '0:27–0:28,4', 'LEVEL 4 · sáng VÀNG', 'Macro kính + miệng + tay Việt, nắng hổ phách', 'macro cực cận', 'cắt cứng', 20.33, p24),
 ('25', '0:28,4–0:29,6', 'LEVEL 4 · cảm xúc', 'Ayni trên xe buýt đêm, mặt lo; "Đạo diễn / cảm xúc."', 'trung cận 3/4, tĩnh', 'cắt cứng', 29.67, p25),
 ('26', '0:29,6–0:30,8', 'LEVEL 4 · bánh xe', 'Bánh xe kính bên trái, chọn "Giận" → mặt Ayni giận', 'giữ khung', 'bánh xe bung', 31.33, p26),
 ('27', '0:30,8–0:32', 'LEVEL 4 · bánh xe', 'Chọn "Ghê" → "Vui" → Ayni cười', 'giữ khung', 'cắt sang phim', 33.0, p27),
 ('28', '0:32–0:36', 'LEVEL 4 · phim anh Hiếu', '3 shot cắt theo phách: toàn cảnh · macro · cú đỉnh (đã có)', 'theo phim', 'cắt cứng theo phách', 36.67, p28),
 ('29', '0:36–0:39', 'GIÁ 4 LEVEL', 'Giá to trái trên, pill clip giữa, giá gạch phải dưới; lật 4 level', 'đẩy chậm', 'pill phình từ clip (ref)', 38.67, p29),
 ('30', '0:39–0:42,5', 'COMBO 3 LEVEL', '13.900K đỏ đập to, gạch 21.799K, huy hiệu COMBO', 'rung nhẹ khi số đập', 'thẻ gộp + số đập', 39.0, p30),
 ('31', '0:42,5–0:44,5', 'LOGO', 'X → logo AIMM, thumbnail bay quanh trong chiều sâu', 'lùi xuyên lớp thumbnail', 'X biến thành logo (ref)', 40.67, p31),
 ('32', '0:44,5–0:46', 'KẾT · CTA', 'Logo + nút "Combo 3 Level · 13.900K" + Zalo', 'đứng', 'khoá logo', 42.0, p32),
]
VERT = [('V1', 'hook', v1), ('V2', 'Level 1 UI', v2), ('V3', 'Level 2', v3), ('V4', 'Level 3 · 3 thẻ', v4), ('V5', 'Level 4 ánh sáng', v5), ('V6', 'combo', v6)]

def wrap(d, s, f, mw):
    out, line = [], ''
    for w in s.split(' '):
        t = (line + ' ' + w).strip()
        if d.textlength(t, font=f) <= mw: line = t
        else: out.append(line); line = w
    out.append(line); return out

def render(fn, w=1920, h=1080):
    cv = Cv(w, h); fn(cv); return cv.im.convert('RGB')

def page(items, n, title, vert=False):
    W, PW, PH, GX, top = 1920, 600, 338, 30, 118
    rows = (len(items) + 2) // 3; H = top + rows * (PH + 168) + (600 if vert else 0) + 10
    im = Image.new('RGB', (W, H), PAPER); d = ImageDraw.Draw(im)
    d.text((40, 16), title, font=F('EXTRABOLD', 36), fill=PEN)
    d.text((40, 66), 'người que · đúng bố cục, góc máy, vị trí chữ + thẻ của ref 120 (ô nhỏ "REF" = khung ref tương ứng) · XANH = máy / chuyển động · ĐỎ = người, cú bấm, giá', font=F('MEDIUM', 19), fill=GREY)
    for k, (pid, tc, beat, what, cam, tr, rt, fnc) in enumerate(items):
        c, r = k % 3, k // 3; x, y = 40 + c * (PW + GX), top + r * (PH + 168)
        im.paste(render(fnc).resize((PW, PH), Image.LANCZOS), (x, y)); d.rectangle((x - 2, y - 2, x + PW + 2, y + PH + 2), outline=PEN, width=3)
        th = reftile(rt).resize((150, 84), Image.LANCZOS); im.paste(th, (x + PW - 150, y + PH + 10)); d.rectangle((x + PW - 151, y + PH + 9, x + PW, y + PH + 95), outline=RED, width=2)
        d.rounded_rectangle((x + PW - 150, y + PH + 10, x + PW - 78, y + PH + 32), 8, fill=RED); d.text((x + PW - 145, y + PH + 11), f'REF {rt:.1f}', font=F('BOLD', 15), fill=WHITE)
        d.text((x, y + PH + 8), f'{pid} · {tc} · {beat}', font=F('BOLD', 20), fill=PEN)
        yy = y + PH + 36; mw = PW - 165
        for ln_ in wrap(d, what, F('MEDIUM', 17), mw)[:3]: d.text((x, yy), ln_, font=F('MEDIUM', 17), fill=(60, 60, 70)); yy += 21
        for ln_ in wrap(d, 'MÁY: ' + cam, F('MEDIUM', 17), mw)[:2]: d.text((x, yy), ln_, font=F('MEDIUM', 17), fill=BLUE); yy += 21
        d.text((x, yy), ('CHUYỂN: ' + tr)[:48], font=F('MEDIUM', 17), fill=RED)
    if vert:
        bx, by = 40 + 2 * (PW + GX), top
        d.rounded_rectangle((bx, by, bx + PW, by + PH + 120), 16, fill=(255, 252, 240), outline=PEN, width=3)
        d.text((bx + 20, by + 16), 'AI ĐÓNG CẢNH NÀO', font=F('EXTRABOLD', 26), fill=PEN); yy = by + 58
        for a, b in (('AYNI', 'hook rơi + Level 1 (khung 01–12) · Level 4 cảm xúc (25–27)'), ('ANH HIẾU', 'Level 2 · ngồi cầm bình MagentX, 5 bối cảnh (13–16)'),
                     ('ANH HÀO', 'Level 3 · bản gốc + Viking / Ai Cập / Dracula (17–21)'), ('VIỆT', 'Level 4 · 3 kiểu ánh sáng (22–24)'),
                     ('PHIM ANH HIẾU', 'Level 4 · 3 shot (28) + clip trong pill giá'), ('BÌNH GIỮ NHIỆT', 'prop gen riêng: Level 2 + Level 3 + pill combo')):
            fa = F('EXTRABOLD', 19); d.rounded_rectangle((bx + 20, yy, bx + 40 + d.textlength(a, font=fa), yy + 28), 8, fill=RED); d.text((bx + 30, yy + 3), a, font=fa, fill=WHITE)
            d.text((bx + 60 + d.textlength(a, font=fa), yy + 3), b, font=F('MEDIUM', 18), fill=(60, 60, 70)) if d.textlength(a, font=fa) + d.textlength(b, font=F('MEDIUM', 18)) < PW - 80 else d.text((bx + 20, yy + 33), b, font=F('MEDIUM', 18), fill=(60, 60, 70))
            yy += 40 if d.textlength(a, font=fa) + d.textlength(b, font=F('MEDIUM', 18)) < PW - 80 else 66
        y2 = top + rows * (PH + 168) + 4
        d.text((40, y2), 'BẢN 9:16 — hình trên (cắt từ bản 1080p, không phóng to), chữ + UI dưới; cùng nhịp với bản ngang', font=F('BOLD', 22), fill=PEN)
        for i, (vid, lab, fnc) in enumerate(VERT):
            vx = 40 + i * 310; im.paste(render(fnc, 1080, 1920).resize((270, 480), Image.LANCZOS), (vx, y2 + 40))
            d.rectangle((vx - 2, y2 + 38, vx + 272, y2 + 522), outline=PEN, width=3); d.text((vx, y2 + 530), f'{vid} · {lab}', font=F('BOLD', 20), fill=PEN)
    im.save(os.path.join(OUT, f'AIMM4LV_STORYBOARD-QUE_trang{n}.jpg'), quality=90)
    print('trang', n, im.size)

if len(sys.argv) > 2 and sys.argv[2] == 'khung':          # xuất từng khung 1920×1080 (cho animatic): aimm4lv_que.py <out> khung
    for p in PANELS: render(p[7]).save(os.path.join(OUT, f'K{p[0]}.jpg'), quality=90)
    for v in VERT: render(v[2], 1080, 1920).save(os.path.join(OUT, f'{v[0]}.jpg'), quality=90)
    print('xong khung'); sys.exit(0)

T = 'AIMM · 4 LEVEL — storyboard người que'
page(PANELS[0:6], 1, T + ' (1/6) · hook → lộ phim trường → logo')
page(PANELS[6:12], 2, T + ' (2/6) · tiêu đề → LEVEL 1 (Ayni)')
page(PANELS[12:18], 3, T + ' (3/6) · LEVEL 2 (anh Hiếu) → LEVEL 3 (anh Hào)')
page(PANELS[18:24], 4, T + ' (4/6) · LEVEL 3 phiên bản → LEVEL 4 ánh sáng (Việt)')
page(PANELS[24:30], 5, T + ' (5/6) · LEVEL 4 cảm xúc (Ayni) → phim anh Hiếu → giá')
page(PANELS[30:32], 6, T + ' (6/6) · logo + CTA · bản 9:16', vert=True)
