import os, glob
from PIL import Image, ImageDraw, ImageFont
D = r"C:\Users\ceomg\viet-work\tram4\sf3"; fs = sorted(glob.glob(os.path.join(D, "SF3_*.png")))
L = {"01": "MG1 · 4,3–8,1 s · model chỉ là phần nhỏ", "02": "Thẻ nhân vật · 8,1–10,5 s · mình là Trâm", "03": "MG2a · 15,4 s · ảnh input mờ → video kém", "04": "MG2b · 17,1 s · thiếu character sheet",
     "05": "MG2c · 19,5 s · cùng model, khác input", "06": "MG3 · 25,4–28,0 s · không có model xịn nhất", "07": "MG4a · 29,5 s · Seedance 2.5", "08": "MG4b · 33,1 s · Gemini Omni Flash 1.2", "09": "MG4c · 36,6 s · Kling 4.0", "10": "MG5 · 45,8–50,7 s · AIMM + anh Hiếu"}
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 22)
cw, ch, lab, cols = 360, 640, 40, 5; rows = (len(fs) + cols - 1) // cols
S = Image.new("RGB", (cols * cw + (cols + 1) * 12, rows * (ch + lab) + (rows + 1) * 12), (14, 18, 20)); d = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    k = os.path.basename(f)[4:6]; im = Image.open(f).convert("RGB").resize((cw, ch), Image.LANCZOS); x = 12 + (i % cols) * (cw + 12); y = 12 + (i // cols) * (ch + lab + 12)
    S.paste(im, (x, y + lab)); d.text((x + 2, y + 8), L.get(k, k), font=F, fill=(0, 247, 169))
S.save(os.path.join(D, "TRAM4_P3_styleframe-10-khung.jpg"), quality=90); print(S.size, len(fs))