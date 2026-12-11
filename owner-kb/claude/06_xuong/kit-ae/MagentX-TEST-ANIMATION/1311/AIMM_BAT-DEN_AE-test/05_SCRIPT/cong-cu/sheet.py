# Ghép các frame PNG trong 1 thư mục thành tờ soát có nhãn frame + giây (ô cố định, ảnh khác tỉ lệ thì co vừa ô)
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
d, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
ch = int(sys.argv[4]) if len(sys.argv) > 4 else round(tw * 16 / 9)
fs = sorted(glob.glob(os.path.join(d, "f*.png")))
if not fs: print("khong co frame"); sys.exit(1)
F = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 17)
cells = []
for p in fs:
    im = Image.open(p).convert("RGBA")
    bg = Image.new("RGBA", im.size, (38, 38, 38, 255)); bg.alpha_composite(im); im = bg.convert("RGB")
    k = min(tw / im.width, ch / im.height); im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    cell = Image.new("RGB", (tw, ch), (0, 0, 0)); cell.paste(im, ((tw - im.width) // 2, (ch - im.height) // 2))
    n = int(os.path.basename(p)[1:5]); dr = ImageDraw.Draw(cell); lab = "%d · %.2fs" % (n, n / 24)
    dr.rectangle((0, 0, dr.textlength(lab, font=F) + 10, 24), fill=(0, 0, 0)); dr.text((5, 3), lab, font=F, fill=(255, 255, 0)); cells.append(cell)
rows = (len(cells) + cols - 1) // cols
sh = Image.new("RGB", (cols * tw + (cols - 1) * 4, rows * ch + (rows - 1) * 4), (60, 0, 60))
for i, im in enumerate(cells): sh.paste(im, ((i % cols) * (tw + 4), (i // cols) * (ch + 4)))
out = os.path.join(d, "_sheet.jpg"); sh.save(out, quality=86); print(out, sh.size)
