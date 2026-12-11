from PIL import Image, ImageDraw, ImageFont
import os
d = r"C:\Users\ceomg\viet-work\tram4\aimm"
L = ["1 · Nhẹ  (quầng 18/35 %, glow 30/0.45, blur viền 0.6)", "2 · Vừa  (quầng 28/55 %, glow 45/0.7, blur viền 1.0)", "3 · Đậm  (quầng 40/80 %, glow 65/1.0, blur viền 1.6)"]
W1, H1 = 540, 960; CW, CH = 540, 334
f = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-SEMIBOLD.TTF", 22)
ft = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-SEMIBOLD.TTF", 34)
s = Image.new("RGB", (3 * W1 + 4 * 20, 90 + H1 + 20 + CH + 50), (16, 18, 19)); dr = ImageDraw.Draw(s)
dr.text((20, 26), "TRAM 4 · MG5 · logo AI Media Mastery bản màu — chọn mức glow + blur viền (đã bỏ mảng trắng sau logo)", font=ft, fill=(240, 246, 244))
for i in range(3):
    im = Image.open(os.path.join(d, "muc%d.png" % (i + 1))).convert("RGB"); x = 20 + i * (W1 + 20)
    s.paste(im.resize((W1, H1)), (x, 90)); s.paste(im.crop((70, 140, 1010, 722)).resize((CW, CH)), (x, 90 + H1 + 20))
    dr.text((x, 90 + H1 + 20 + CH + 12), L[i], font=f, fill=(0, 247, 169))
s.save(os.path.join(d, "TRAM4_P3-lan6_MG5_logo-AIMM-mau_3-muc-glow.jpg"), quality=90); print(s.size)