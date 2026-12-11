import os, sys
from PIL import Image, ImageDraw, ImageFont
R = r"G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\refs"; OUT = sys.argv[1]
L = [("A · 062 Trắng iOS — người nói ↔ thẻ trắng, 1 từ to giữa ngực, toggle / bong bóng iOS (9:16)", "062_trang-ios-footage-thu-the-chu-1-tu", "sheet-tong.png"),
     ("B · 091 Apple typo keynote — câu nhỏ giữa khung, icon chen giữa 2 từ, ease-out không nảy", "091_apple-typo-motion-tu-tach-icon-giua-sang-toi", "sheet-tong.jpg"),
     ("C · 095 Apple Liquid Glass — viên thuốc kính đổi chữ tại chỗ, trượt ease-in-out rất mượt", "095_apple-liquid-glass-vien-thuoc-doi-chu", "sheet-tong.jpg"),
     ("D · 096 Apple Fitness+ — thẻ chữ 1 từ xen cận mặt, từ khổng lồ, cắt theo nhạc", "096_apple-fitness-plus-the-chu-xen-footage", "sheet-tong.jpg"),
     ("E · 058 UI trên · người dưới — chữ 1 dòng tích luỹ, nhãn serif, UI minh hoạ 3–6 s", "058_chia-doi-ui-tren-nguoi-duoi-chu-1-tu", "sheet-tong.png")]
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 28)
cw, ch = 1200, 640; S = Image.new("RGB", (cw + 20, len(L) * (ch + 56) + 10), (14, 14, 14)); d = ImageDraw.Draw(S)
for i, (t, f, s) in enumerate(L):
    im = Image.open(os.path.join(R, f, s)).convert("RGB"); bb = im.getbbox(); im = im.crop(bb) if bb else im; im.thumbnail((cw, ch)); y = 10 + i * (ch + 56)
    S.paste(im, (10, y + 48)); d.text((10, y + 8), t, font=F, fill=(0, 247, 169))
S.save(OUT, quality=85); print(S.size)