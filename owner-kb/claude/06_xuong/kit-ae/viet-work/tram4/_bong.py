import os
from PIL import Image, ImageDraw, ImageFont
D = r"C:\Users\ceomg\viet-work\tram4\bong"; OUT = r"C:\Users\ceomg\viet-work\tram4\bong\TRAM4_P2_so-bong-4-muc.jpg"
V = [("0_dang-dung", "0 · ĐANG DÙNG (lần 3) — chữ: đậm 62 %, lệch 3, mờ 30 · UI: 22 %, lệch 0, mờ 150"),
     ("1_rat-nhe", "1 · RẤT NHẸ — chữ: 28 %, lệch 3, mờ 34 · UI: 12 %, lệch 10, mờ 60"),
     ("2_nhe", "2 · NHẸ — chữ: 38 %, lệch 5, mờ 44 · UI: 18 %, lệch 16, mờ 80"),
     ("3_vua", "3 · VỪA — chữ: 48 %, lệch 7, mờ 54 · UI: 25 %, lệch 22, mờ 100")]
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 26)
cw, ch, zw = 300, 533, 640; rowh = ch + 50
S = Image.new("RGB", (20 + 3 * (cw + 10) + zw + 20, 70 + len(V) * (rowh + 16)), (14, 18, 20)); d = ImageDraw.Draw(S)
d.text((20, 20), "TRAM 4 · thử đổ bóng chữ + UI (chọn 1 mức) — cột phải: phóng to 1:1 vùng thẻ UI và vùng chữ", font=F, fill=(0, 247, 169))
for r, (k, lab) in enumerate(V):
    y = 70 + r * (rowh + 16); d.text((20, y), lab, font=F, fill=(244, 241, 234))
    for i, f in enumerate([112, 343, 1368]):
        im = Image.open(os.path.join(D, f"{k}_f{f}.png")).convert("RGB").resize((cw, ch), Image.LANCZOS); S.paste(im, (20 + i * (cw + 10), y + 40))
    a = Image.open(os.path.join(D, f"{k}_f112.png")).convert("RGB")
    ui = a.crop((100, 170, 980, 440)).resize((zw, int(270 * zw / 880)), Image.LANCZOS); tx = a.crop((90, 1000, 990, 1300)).resize((zw, int(300 * zw / 900)), Image.LANCZOS)
    x0 = 20 + 3 * (cw + 10); S.paste(ui, (x0, y + 40)); S.paste(tx, (x0, y + 40 + ui.size[1] + 10))
    b = Image.open(os.path.join(D, f"{k}_f343.png")).convert("RGB").crop((160, 130, 920, 440)).resize((zw, int(310 * zw / 760)), Image.LANCZOS)
    if y + 40 + ui.size[1] + tx.size[1] + 20 + b.size[1] <= y + rowh + 10: S.paste(b, (x0, y + 40 + ui.size[1] + tx.size[1] + 20))
S.save(OUT, quality=90); print(S.size)