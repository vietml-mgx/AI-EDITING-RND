# Ghép styleframe Phase 3 thành 1 tờ (2 hàng × 5) có nhãn dưới mỗi khung.
# python p3_sheet.py <thư mục png> <file jpg ra> <tiêu đề>
import sys, os
from PIL import Image, ImageDraw, ImageFont

src, out, title = sys.argv[1], sys.argv[2], sys.argv[3]
files = sorted(f for f in os.listdir(src) if f.lower().endswith(".png"))
TW, TH, COLS, PAD, LAB = 432, 768, 5, 24, 64
rows = (len(files) + COLS - 1) // COLS
W = COLS * TW + (COLS + 1) * PAD
H = 110 + rows * (TH + LAB + PAD) + PAD
sheet = Image.new("RGB", (W, H), (18, 22, 23))
d = ImageDraw.Draw(sheet)
def font(sz, bold=False):
    for p in [r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-SEMIBOLD.TTF" if bold else r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF", r"C:\Windows\Fonts\arial.ttf"]:
        if os.path.exists(p):
            return ImageFont.truetype(p, sz)
    return ImageFont.load_default()
d.text((PAD, 34), title, fill=(240, 246, 244), font=font(44, True))
for i, f in enumerate(files):
    im = Image.open(os.path.join(src, f)).convert("RGB").resize((TW, TH), Image.LANCZOS)
    r, c = divmod(i, COLS)
    x = PAD + c * (TW + PAD); y = 110 + r * (TH + LAB + PAD)
    sheet.paste(im, (x, y))
    name = os.path.splitext(f)[0]
    parts = name.split("_", 2)
    lab = (parts[1] + " · " + parts[2].replace("_", " ").replace("-", " ")) if len(parts) == 3 else name
    d.text((x + 4, y + TH + 14), lab, fill=(0, 247, 169), font=font(26, True))
sheet.save(out, quality=90)
print(out, sheet.size)
