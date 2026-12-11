# V3 · demo sheet: 1 khung / bước (mặc định 12 khung = 0,5 s), có mốc giây (venv có PIL)
# chạy: python -I -X utf8 v2_demosheet.py <dir chuỗi jpeg element-0000.jpeg> <out.jpg> "<tiêu đề>" [bước khung]
import sys, os
from PIL import Image, ImageDraw, ImageFont

src, out, title = sys.argv[1], sys.argv[2], sys.argv[3]
fs = sorted(f for f in os.listdir(src) if f.endswith('.jpeg'))
pick = list(range(0, len(fs), int(sys.argv[4]) if len(sys.argv) > 4 else 12))
TW, TH, COLS, PAD, TOP = 300, 169, 8, 6, 64
rows = (len(pick) + COLS - 1) // COLS
sheet = Image.new('RGB', (COLS * (TW + PAD) + PAD, TOP + rows * (TH + PAD + 20) + PAD), (18, 22, 24))
d = ImageDraw.Draw(sheet)
FB = ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', 26); FR = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 15)
d.text((PAD + 4, 18), title, font=FB, fill=(240, 244, 242))
for n, i in enumerate(pick):
    im = Image.open(os.path.join(src, fs[i])); im.draft('RGB', (TW * 2, TH * 2)); im = im.convert('RGB').resize((TW, TH))
    x = PAD + (n % COLS) * (TW + PAD); y = TOP + (n // COLS) * (TH + PAD + 20)
    sheet.paste(im, (x, y)); d.text((x + 2, y + TH + 2), f'{i / 24:.1f} s', font=FR, fill=(0, 247, 169))
sheet.save(out, quality=88)
print(len(pick), 'khung →', out, sheet.size)
