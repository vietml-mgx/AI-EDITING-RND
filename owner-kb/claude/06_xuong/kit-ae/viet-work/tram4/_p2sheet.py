import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
SRC, OUT = sys.argv[1], sys.argv[2]; TMP = os.path.join(os.path.dirname(OUT), "_k"); os.makedirs(TMP, exist_ok=True)
K = [(30, "A1 · học khoá AI Media Mastery"), (56, "A1 · rồi mới biết"), (112, "A1 · model xịn chưa chắc video đẹp"), (343, "A2 · video AI đẹp hay xấu"), (452, "A2 · phụ thuộc vào 3 pill"),
     (693, "A3 · input chuẩn rồi"), (755, "A3 · cứ chọn model xịn nhất?"), (878, "A4 · mỗi model thế mạnh riêng"), (1272, "A5 · tiết kiệm credit, thời gian"), (1312, "A5 · phải biết lỗi nằm ở đâu"),
     (1368, "A5 · input · prompt · model"), (1541, "A6 · comment Mastery"), (1600, "A6 · nhấn vào link bên dưới"), (1626, "A6 · để biết thêm thông tin")]
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 17)
cw, ch, lab, cols = 300, 533, 40, 7; rows = (len(K) + cols - 1) // cols
S = Image.new("RGB", (cols * cw + (cols + 1) * 10, rows * (ch + lab) + (rows + 1) * 10), (10, 18, 20)); d = ImageDraw.Draw(S)
for i, (f, t) in enumerate(K):
    p = os.path.join(TMP, "k%02d.png" % i)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "%.4f" % ((f + 0.25) / 30), "-i", SRC, "-frames:v", "1", "-vf", "scale=%d:%d" % (cw, ch), p], check=True)
    im = Image.open(p).convert("RGB"); x = 10 + (i % cols) * (cw + 10); y = 10 + (i // cols) * (ch + lab + 10)
    S.paste(im, (x, y + lab)); d.text((x + 2, y + 8), "%s · %.1f s" % (t, f / 30), font=F, fill=(0, 247, 169))
S.save(OUT, quality=90); print(S.size)