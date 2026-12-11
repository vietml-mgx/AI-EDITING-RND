import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
SRC = sys.argv[1]; OUT = sys.argv[2]; TMP = os.path.join(os.path.dirname(OUT), '_sheetfr'); os.makedirs(TMP, exist_ok=True)
K = [(60, "A1 · hook mờ → nét"), (160, "A2 · chào"), (240, "M1 · fail"), (310, "M2 · sai đủ thứ"), (375, "M3 · seedance 2.5"), (445, "A3 · chất lượng thấp"), (540, "M4 · đúng cách"),
     (628, "M5 · bản 480p có tim"), (670, "M5 · chọn 1080p"), (712, "M5 · khác hẳn"), (780, "M6 · bản mình thích"), (890, "A4 · bản nháp"), (1090, "M7 · nháp → nét"), (1160, "A5 · chưa đủ"),
     (1259, "M8 · rẻ hơn ≠ ít đi"), (1312, "M9 · AI MEDIA MASTERY"), (1401, "M10 · anh Hiếu"), (1459, "M11 · lỗi nằm ở đâu"), (1555, "A6 · 3 pill"), (1637, "A7 · nhắn tin"), (1672, "M12 · logo")]
fp = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf"; F = ImageFont.truetype(fp, 24)
cw, ch, lab, cols = 300, 533, 40, 7; rows = (len(K) + cols - 1) // cols
S = Image.new('RGB', (cols * cw + (cols + 1) * 10, rows * (ch + lab) + (rows + 1) * 10), (10, 18, 20)); d = ImageDraw.Draw(S)
for i, (f, t) in enumerate(K):
    p = os.path.join(TMP, 'k%02d.png' % i)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf', 'select=eq(n\\,%d),scale=%d:%d' % (f, cw, ch), '-frames:v', '1', p], check=True)
    im = Image.open(p).convert('RGB'); x = 10 + (i % cols) * (cw + 10); y = 10 + (i // cols) * (ch + lab + 10)
    S.paste(im, (x, y + lab)); d.text((x + 2, y + 8), "%s  ·  %.1f s" % (t, f / 30), font=F, fill=(0, 247, 169) if t.startswith('M') else (244, 241, 234))
S.save(OUT, quality=90); print(OUT, S.size)
