import os
from PIL import Image, ImageDraw, ImageFont
W = r"C:\Users\ceomg\viet-work\tram4\render\v1"; R = r"G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\refs"
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 24); FS = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 20)
fr = [112, 343, 755, 1600]; cw, ch = 360, 640
S = Image.new("RGB", (40 + 8 * (cw + 10), 60 + 2 * (ch + 50) + 520), (14, 18, 20)); d = ImageDraw.Draw(S)
d.text((20, 14), "TRAM 4 · Phase 2 · tự QC so với ref IG trong kho: lần 1 (trên) → lần 2 (dưới)", font=F, fill=(0, 247, 169))
for r, tag in enumerate(["v1", "v2"]):
    y = 60 + r * (ch + 50); d.text((20, y), "LẦN 1 — chữ y 69–76 %, 2 dòng xa nhau, UI chip nhỏ rải 2 bên mặt" if tag == "v1" else "LẦN 2 — chữ ở ngực y 57–64 %, 2 dòng sát (leading âm), UI = 1 khối kính iOS ở dải trên đầu, rơi xuống như thông báo", font=FS, fill=(244, 241, 234))
    for i, f in enumerate(fr):
        im = Image.open(os.path.join(W, f"{tag}_{f}.png")).convert("RGB"); S.paste(im, (20 + i * (cw + 10), y + 34))
y = 60 + 2 * (ch + 50); d.text((20, y), "REF IG trong kho: 118 @ant.lon (chữ ở ngực, dòng nhỏ đặt sát trên từ to) · 060 (icon / pill / thẻ UI ở dải trên đầu, phụ đề nhỏ ở ngực)", font=FS, fill=(244, 241, 234))
a = Image.open(os.path.join(R, "118_antlon-he-chu-talking-head-kien-thuc-editor", "sheet-chu-chi-tiet-level-up.jpg")).convert("RGB").crop((0, 0, 1345, 190)); a.thumbnail((1600, 230))
b = Image.open(os.path.join(R, "060_icon-3d-noi-canh-nguoi-noi-cong-cu-ai", "sheet-tong.png")).convert("RGB").crop((240, 0, 1200, 380)); b.thumbnail((1400, 250))
S.paste(a, (20, y + 34)); S.paste(b, (20, y + 34 + a.size[1] + 10))
S.save(r"C:\Users\ceomg\viet-work\tram4\render\TRAM4_P2v2_so-sanh-lan1-lan2-voi-ref.jpg", quality=88); print(S.size)