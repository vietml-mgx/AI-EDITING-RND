import os
from PIL import Image, ImageDraw, ImageFont
D = r"C:\Users\ceomg\AppData\Local\Temp\viet-tram-work\ae\qc\sf"; OUT = os.path.join(os.environ['USERPROFILE'], 'viet-work', 'tram-saas', 'TRAM-SAAS_styleframe.jpg')
L = ["A1 · 0,0–3,6 hook mờ → nét", "A2 · 3,6–6,0 chào", "M1 · 6,0–8,4 fail", "M2 · 8,4–10,7 sai đủ thứ", "M3 · 10,8–13,1 seedance 2.5", "M4 · 15,4–18,7 đúng cách", "M5 · 18,7–24,4 gen lại (OBS)",
     "M7 · 30,6–36,9 y nguyên", "M8 · 39,0–42,1 rẻ hơn ≠ ít đi", "M9 · 42,1–44,2 AI MEDIA MASTERY", "M10 · 44,2–46,7 anh Hiếu", "M11 · 46,7–48,9 lỗi ở đâu", "A6 · 48,9–52,4 3 pill", "A7 · 52,4–54,9 CTA", "M12 · 54,9–55,8 logo"]
fp = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf"; F = ImageFont.truetype(fp, 30)
cw, ch, lab = 432, 768, 52; cols = 5; rows = 3
S = Image.new('RGB', (cols * cw + (cols + 1) * 12, rows * (ch + lab) + (rows + 1) * 12), (10, 18, 20))
for i in range(15):
    im = Image.open(os.path.join(D, 'f%04d.png' % i)).convert('RGB').resize((cw, ch), Image.LANCZOS)
    x = 12 + (i % cols) * (cw + 12); y = 12 + (i // cols) * (ch + lab + 12)
    S.paste(im, (x, y + lab)); d = ImageDraw.Draw(S); d.text((x + 4, y + 10), L[i], font=F, fill=(0, 247, 169) if L[i].startswith('M') else (244, 241, 234))
S.save(OUT, quality=90); print(OUT, S.size)