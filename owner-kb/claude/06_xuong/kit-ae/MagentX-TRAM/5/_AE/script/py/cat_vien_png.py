# cắt viền trong suốt của PNG (alpha > 8) + chừa lề pad px → <out_dir>/<tên>_trim.png
# chạy: venv-vision python -I -X utf8 cat_vien_png.py <out_dir> <pad> <png...>
import sys, os
from PIL import Image
out, pad = sys.argv[1], int(sys.argv[2]); os.makedirs(out, exist_ok=True)
for p in sys.argv[3:]:
    im = Image.open(p).convert("RGBA"); a = im.split()[3].point(lambda v: 255 if v > 8 else 0); bb = a.getbbox()
    if not bb: print("rong", p); continue
    x0, y0, x1, y1 = max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad)
    c = im.crop((x0, y0, x1, y1)); n = os.path.splitext(os.path.basename(p))[0] + "_trim.png"; c.save(os.path.join(out, n)); print(n, c.size)
