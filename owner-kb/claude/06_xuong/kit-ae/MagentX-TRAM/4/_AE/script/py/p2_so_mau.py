# TRAM 4 · tờ so phối màu (trước Phase 2): 3 kiểu nền MG + chữ trên A-roll, chữ Bricolage Grotesque khít, nhấn xanh / đỏ MagentX
# chạy: venv-depth python -I -X utf8 p2_so_mau.py <dir ảnh nguồn> <out.jpg>
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D, OUT = sys.argv[1], sys.argv[2]
FD = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts"
def F(w, s): return ImageFont.truetype(os.path.join(FD, f"BRICOLAGEGROTESQUE_{w}.TTF"), s)
INK, IVORY, MINT, MINTD, RED, REDW, WHITE = (7, 33, 31), (246, 249, 248), (0, 247, 169), (0, 122, 85), (238, 37, 79), (216, 27, 67), (255, 255, 255)
def txt(d, x, y, s, f, col, tr=-0.035, anchor="l"):   # chữ khít: tracking âm theo cỡ chữ
    w = sum(f.getlength(c) for c in s) + tr * f.size * (len(s) - 1)
    if anchor == "c": x -= w / 2
    for c in s: d.text((x, y), c, font=f, fill=col); x += f.getlength(c) + tr * f.size
    return w
def card(im, box, r, fill, alpha=255, shadow=True):
    x0, y0, x1, y1 = box
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + 18, x1, y1 + 18), r, fill=(4, 30, 40, 70)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(40)))
    ly = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(ly).rounded_rectangle(box, r, fill=fill + (alpha,), outline=(255, 255, 255, 230), width=3); im.alpha_composite(ly)
def pill(d, cx, cy, s, f, bg, fg):
    w = sum(f.getlength(c) for c in s) - 0.03 * f.size * (len(s) - 1); h = f.size * 1.6
    d.rounded_rectangle((cx - w / 2 - h * 0.45, cy - h / 2, cx + w / 2 + h * 0.45, cy + h / 2), h / 2, fill=bg); txt(d, cx, cy - f.size * 0.62, s, f, fg, -0.03, "c")
def toggle(d, x, y, on, col):
    d.rounded_rectangle((x, y, x + 120, y + 68), 34, fill=col if on else (205, 214, 212)); d.ellipse((x + (56 if on else 6), y + 6, x + (56 if on else 6) + 56, y + 62), fill=WHITE)
troi, troi2, aroll = [Image.open(os.path.join(D, n)).convert("RGBA") for n in ("troi_T2.png", "troi_T4.png", "aroll.png")]
nv = Image.open(os.path.join(D, "the_nv.png")).convert("RGBA")
P = []
# ---- A · trời mây full khung + thẻ trắng đặc ----
a = troi.copy(); d = ImageDraw.Draw(a)
txt(d, 540, 330, "video đẹp phụ thuộc", F("24PT-SEMIBOLD", 64), WHITE, anchor="c"); txt(d, 540, 410, "ảnh input", F("36PT-BOLD", 120), WHITE, anchor="c")
card(a, (110, 700, 970, 1330), 56, WHITE); d = ImageDraw.Draw(a)
pill(d, 300, 790, "character sheet", F("24PT-MEDIUM", 38), INK, WHITE); toggle(d, 790, 756, False, MINTD)
txt(d, 170, 900, "thiếu là", F("24PT-SEMIBOLD", 64), INK); txt(d, 170, 980, "mỗi cảnh", F("36PT-BOLD", 104), INK); txt(d, 170, 1100, "một khuôn mặt", F("36PT-BOLD", 104), RED)
P.append(("A · trời mây full khung + thẻ trắng đặc", a))
# ---- B · trắng ngà + cửa sổ trời ----
b = Image.new("RGBA", (1080, 1920), IVORY + (255,)); d = ImageDraw.Draw(b)
win = troi2.crop((80, 300, 1000, 1180)); m = Image.new("L", win.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, win.size[0], win.size[1]), 60, fill=255)
sh = Image.new("RGBA", b.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((80, 520, 1000, 1400), 60, fill=(4, 30, 40, 50)); b.alpha_composite(sh.filter(ImageFilter.GaussianBlur(40)))
b.paste(win, (80, 500), m); nvc = nv.crop((300, 560, 780, 1150)).resize((400, 492)); mm = Image.new("L", nvc.size, 0); ImageDraw.Draw(mm).rounded_rectangle((0, 0, 400, 492), 40, fill=255)
card(b, (336, 690, 744, 1190), 44, WHITE); b.paste(nvc, (340, 694), mm); d = ImageDraw.Draw(b)
pill(d, 540, 1250, "trâm · magentx", F("24PT-SEMIBOLD", 40), MINT, INK)
txt(d, 540, 250, "video đẹp hay xấu", F("24PT-SEMIBOLD", 66), INK, anchor="c"); txt(d, 540, 330, "phụ thuộc", F("36PT-BOLD", 118), MINTD, anchor="c")
txt(d, 540, 1520, "ảnh input  ·  prompt  ·  model", F("24PT-MEDIUM", 54), INK, anchor="c")
P.append(("B · trắng ngà #F6F9F8 + cửa sổ trời (web magentx.ai)", b))
# ---- C · trời mờ + kính trắng ----
c = troi.filter(ImageFilter.GaussianBlur(26)); wash = Image.new("RGBA", c.size, (255, 255, 255, 70)); c.alpha_composite(wash)
for i, (t, col) in enumerate([("Seedance 2.5", MINTD), ("Omni Flash 1.2", INK), ("Kling", RED)]):
    y0 = 520 + i * 300; card(c, (130, y0, 950, y0 + 240), 48, WHITE, 170); d = ImageDraw.Draw(c)
    d.ellipse((180, y0 + 70, 280, y0 + 170), fill=col); txt(d, 320, y0 + 50, t, F("36PT-BOLD", 72), INK); txt(d, 320, y0 + 140, ["giữ mặt · gen tới 30 giây", "thoại tiếng Việt rất thật", "chuyển động mạnh · giá mềm"][i], F("24PT-MEDIUM", 42), (60, 80, 78))
d = ImageDraw.Draw(c); txt(d, 540, 280, "mỗi model", F("24PT-SEMIBOLD", 66), INK, anchor="c"); txt(d, 540, 360, "một thế mạnh", F("36PT-BOLD", 112), MINTD, anchor="c")
P.append(("C · trời mờ (blur) + thẻ kính trắng trong", c))
# ---- D / E · A-roll: chữ trắng 2 tầng dưới cằm, nhấn xanh / nhấn đỏ ----
for nm, col in (("D · A-roll · 2 tầng dưới cằm · nhấn xanh #00F7A9", MINT), ("E · A-roll · 2 tầng dưới cằm · nhấn đỏ #EE254F", RED)):
    e = aroll.copy(); g = Image.new("RGBA", e.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
    for yy in range(1100, 1920): gd.line((0, yy, 1080, yy), fill=(0, 10, 12, int(150 * min(1, (yy - 1100) / 520) ** 1.4)))
    e.alpha_composite(g); d = ImageDraw.Draw(e)
    txt(d, 540, 1300, "model xịn chưa chắc", F("24PT-SEMIBOLD", 66), WHITE, anchor="c"); txt(d, 540, 1382, "video đẹp", F("36PT-BOLD", 132), col, anchor="c")
    P.append((nm, e))
# ---- ghép tờ ----
cw, ch, lab = 540, 960, 70; S = Image.new("RGB", (len(P) * (cw + 16) + 16, ch + lab + 300), (16, 18, 20)); d = ImageDraw.Draw(S); FL = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 24)
for i, (nm, im) in enumerate(P):
    x = 16 + i * (cw + 16); S.paste(im.convert("RGB").resize((cw, ch), Image.LANCZOS), (x, lab)); d.text((x, 22), nm, font=FL, fill=(0, 247, 169))
SW = [("#00F7A9 mint MagentX", MINT), ("#007A55 mint đậm (chữ trên nền sáng)", MINTD), ("#EE254F đỏ MagentX", RED), ("#D81B43 đỏ web", REDW), ("#07211F mực", INK), ("#F6F9F8 trắng ngà", IVORY)]
for i, (nm, col) in enumerate(SW):
    x = 16 + i * 470; y = ch + lab + 40; d.rounded_rectangle((x, y, x + 90, y + 90), 20, fill=col, outline=(80, 80, 80)); d.text((x + 110, y + 30), nm, font=FL, fill=(230, 235, 235))
d.text((16, ch + lab + 170), "chữ: Bricolage Grotesque (dòng nhỏ SemiBold, dòng to Bold), tracking −3,5 % · trời = video Pexels thật đã tải cho dự án Hỏi thăm (T2, T4) · A-roll = frame thật 1,6 s", font=FL, fill=(170, 180, 180))
S.save(OUT, quality=88); print(S.size)
