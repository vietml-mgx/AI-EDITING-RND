import sys, glob, os
from PIL import Image
d = sys.argv[1]; out = sys.argv[2]; cols = int(sys.argv[3]); tw = int(sys.argv[4])
fs = sorted(glob.glob(os.path.join(d, "*.png")))
ims = []
for f in fs:
    im = Image.open(f).convert("RGBA")
    bg = Image.new("RGBA", im.size, (3, 22, 26, 255))
    # nền aurora giả để xem kính trên nền gần giống AE
    g = Image.radial_gradient("L").resize(im.size)
    au = Image.new("RGBA", im.size, (15, 165, 143, 255)); au.putalpha(Image.eval(g, lambda v: int((255 - v) * 0.35)))
    bg = Image.alpha_composite(bg, au); bg = Image.alpha_composite(bg, im)
    th = int(tw * im.size[1] / im.size[0]); ims.append((os.path.basename(f), bg.convert("RGB").resize((tw, th), Image.LANCZOS)))
rows = (len(ims) + cols - 1) // cols; th = ims[0][1].size[1]
sh = Image.new("RGB", (cols * tw, rows * th), (0, 0, 0))
from PIL import ImageDraw
dr = ImageDraw.Draw(sh)
for i, (n, im) in enumerate(ims):
    x, y = (i % cols) * tw, (i // cols) * th; sh.paste(im, (x, y)); dr.text((x + 6, y + 6), n.replace(".png", ""), fill=(255, 255, 0))
sh.save(out, quality=90); print(out, sh.size)
