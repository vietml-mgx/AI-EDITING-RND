# DEMO SHEET cho vòng QC nháp: 1 khung / bước, có mốc giây (bản tổng quát của AIMM 05_SCRIPT\v3_demosheet.py, 15/11/2026)
# Bản nháp chỉ giao demo sheet + bản xem 540p; chốt sheet rồi mới render final + ProRes (luật QC của Việt).
# chạy (cần PIL → venv-depth hoặc venv-vision):  python -I -X utf8 demosheet.py <thư mục chuỗi ảnh> <out.jpg> "<tiêu đề>" [bước khung=6] [fps=24]
#   bước 6 @24 fps = 4 khung/giây (đủ dày để thấy nhịp punch / transform); 12 = 2 khung/giây cho clip dài
import sys, os
from PIL import Image, ImageDraw, ImageFont

src, out, title = sys.argv[1], sys.argv[2], sys.argv[3]
step = int(sys.argv[4]) if len(sys.argv) > 4 else 6
fps = float(sys.argv[5]) if len(sys.argv) > 5 else 24
fs = sorted(f for f in os.listdir(src) if f.lower().endswith(('.jpeg', '.jpg', '.png')))
pick = list(range(0, len(fs), step))
TW, TH, COLS, PAD, TOP = 300, 169, 8, 6, 64
rows = (len(pick) + COLS - 1) // COLS
sheet = Image.new('RGB', (COLS * (TW + PAD) + PAD, TOP + rows * (TH + PAD + 20) + PAD), (18, 22, 24))
d = ImageDraw.Draw(sheet)
FB = ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', 26); FR = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 15)
d.text((PAD + 4, 18), title, font=FB, fill=(240, 244, 242))
for n, i in enumerate(pick):
    im = Image.open(os.path.join(src, fs[i])); im.draft('RGB', (TW * 2, TH * 2)); im = im.convert('RGB')
    im.thumbnail((TW, TH)); cell = Image.new('RGB', (TW, TH), (0, 0, 0)); cell.paste(im, ((TW - im.width) // 2, (TH - im.height) // 2))
    x = PAD + (n % COLS) * (TW + PAD); y = TOP + (n // COLS) * (TH + PAD + 20)
    sheet.paste(cell, (x, y)); d.text((x + 2, y + TH + 2), f'{i / fps:.2f} s', font=FR, fill=(0, 247, 169))
sheet.save(out, quality=88)
print(len(pick), 'khung →', out, sheet.size)
