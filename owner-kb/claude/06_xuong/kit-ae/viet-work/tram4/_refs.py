import os
from PIL import Image, ImageDraw, ImageFont
R = r"G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\refs"
L = [("062", "062_trang-ios-footage-thu-the-chu-1-tu", "sheet-tong.png"), ("091", "091_apple-typo-motion-tu-tach-icon-giua-sang-toi", "sheet-tong.jpg"), ("093", "093_apple-ae-pill-dynamic-island-graph-keyframe", "sheet-tong.jpg"),
     ("095", "095_apple-liquid-glass-vien-thuoc-doi-chu", "sheet-tong.jpg"), ("096", "096_apple-fitness-plus-the-chu-xen-footage", "sheet-tong.jpg"), ("058", "058_chia-doi-ui-tren-nguoi-duoi-chu-1-tu", "sheet-tong.png"),
     ("094", "094_apple-ui-chat-bubble-sang-widget-toi", "sheet-tong.jpg"), ("008", "008_apple-style-ui-app", "sheet-tong.jpg")]
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 30)
cw, ch = 900, 640; S = Image.new("RGB", (2 * cw + 30, 4 * (ch + 50) + 10), (14, 14, 14)); d = ImageDraw.Draw(S)
for i, (n, f, s) in enumerate(L):
    im = Image.open(os.path.join(R, f, s)).convert("RGB"); im.thumbnail((cw, ch)); x = 10 + (i % 2) * (cw + 10); y = 10 + (i // 2) * (ch + 50)
    S.paste(im, (x, y + 44)); d.text((x, y + 6), f"{n} · {f[4:60]}", font=F, fill=(0, 247, 169))
S.save(r"C:\Users\ceomg\viet-work\tram4\_ref_ung_vien.jpg", quality=85); print(S.size)