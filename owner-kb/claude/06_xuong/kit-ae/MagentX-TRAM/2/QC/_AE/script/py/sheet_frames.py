# Tờ soát: lấy các frame chỉ định từ 1 video (cv2), ghép lưới có nhãn.
# python sheet_frames.py <video> <out.jpg> <cols> <tile_w> <f1,f2,...> [nhãn1|nhãn2|...]
import sys
import cv2
from PIL import Image, ImageDraw, ImageFont

vid, out, cols, tw = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
frames = [int(x) for x in sys.argv[5].split(",")]
labels = sys.argv[6].split("|") if len(sys.argv) > 6 else []
cap = cv2.VideoCapture(vid)
W, H = cap.get(3), cap.get(4)
th = round(tw * H / W)
font = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", max(14, tw // 14))
rows = (len(frames) + cols - 1) // cols
sheet = Image.new("RGB", (cols * tw, rows * th), (0, 0, 0))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(frames):
    cap.set(cv2.CAP_PROP_POS_FRAMES, f)
    ok, im = cap.read()
    if not ok:
        continue
    im = cv2.cvtColor(cv2.resize(im, (tw, th), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2RGB)
    x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(Image.fromarray(im), (x, y))
    lab = f"{f}" + (f" · {labels[i]}" if i < len(labels) and labels[i] else "")
    d.rectangle([x, y, x + d.textlength(lab, font=font) + 10, y + font.size + 8], fill=(0, 0, 0))
    d.text((x + 5, y + 3), lab, font=font, fill=(255, 230, 0))
sheet.save(out, quality=88)
print(sheet.size)
