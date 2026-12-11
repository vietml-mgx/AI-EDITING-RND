# ghép ảnh trong 1 thư mục thành tờ soát (nhãn = tên file) · python -I -X utf8 v3_tile.py <dir> <out.jpg> [cột=6] [rộng ô=480]
import sys, os
from PIL import Image, ImageDraw, ImageFont

d, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
tw = int(sys.argv[4]) if len(sys.argv) > 4 else 480
fs = sorted(f for f in os.listdir(d) if f.lower().endswith(('.jpg', '.jpeg', '.png')))
th = round(tw * 9 / 16)
rows = (len(fs) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * th), (0, 0, 0))
dr = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype('arialbd.ttf', 20)
except OSError: font = ImageFont.load_default()
for i, f in enumerate(fs):
    im = Image.open(os.path.join(d, f)).convert('RGB').resize((tw, th))
    x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(im, (x, y))
    lab = os.path.splitext(f)[0]
    dr.rectangle([x, y, x + 12 * len(lab) + 10, y + 26], fill=(0, 0, 0))
    dr.text((x + 5, y + 3), lab, fill=(255, 230, 0), font=font)
sheet.save(out, quality=88)
print(out, sheet.size)
