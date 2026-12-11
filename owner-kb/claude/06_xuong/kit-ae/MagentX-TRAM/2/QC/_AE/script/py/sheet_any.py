# Tờ xem nhanh nhiều file ảnh / video (lấy 1 frame ở giây t của video): python sheet_any.py <out.jpg> <cols> <tile_w> <tile_h> <file[@giây]> ...
import sys, os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

out, cols, tw, th = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
items = sys.argv[5:]
font = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 15)
rows = (len(items) + cols - 1) // cols
sheet = Image.new("RGB", (cols * tw, rows * th), (25, 25, 25))
d = ImageDraw.Draw(sheet)
for i, it in enumerate(items):
    p, _, t = it.partition("@")
    info = ""
    if p.lower().endswith((".mp4", ".mov")):
        cap = cv2.VideoCapture(p)
        fps = cap.get(cv2.CAP_PROP_FPS) or 30
        n = cap.get(cv2.CAP_PROP_FRAME_COUNT)
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(float(t or 0) * fps))
        ok, im = cap.read()
        if not ok:
            continue
        info = f" {int(cap.get(3))}x{int(cap.get(4))} {n / fps:.1f}s"
        im = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))
    else:
        im = Image.open(p).convert("RGBA")
        info = f" {im.width}x{im.height}"
        bg = Image.new("RGBA", im.size, (70, 70, 70, 255)); bg.alpha_composite(im); im = bg.convert("RGB")
    k = min(tw / im.width, (th - 22) / im.height)
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(im, (x + (tw - im.width) // 2, y + 22 + (th - 22 - im.height) // 2))
    d.text((x + 4, y + 3), (os.path.basename(p)[:26] + (f"@{t}" if t else "") + info)[:int(tw / 7.6)], font=font, fill=(255, 230, 0))
sheet.save(out, quality=88)
print(sheet.size)
