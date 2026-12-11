# Cắt viền trong suốt của logo MagentX (file gốc 2905x3010 nhiều khoảng trống) → _AE\logo\<tên>_trim.png
from PIL import Image
import os
src = r"G:\Duc Viet\MagentX\MAGENTX LOGO"
dst = r"G:\Duc Viet\MagentX\TRAM\4\_AE\logo"
os.makedirs(dst, exist_ok=True)
for n in ["Logo-56", "Logo-57", "Logo-61", "Logo-62", "Logo-63", "Logo-64", "Logo-65"]:
    im = Image.open(os.path.join(src, n + ".png")).convert("RGBA")
    bb = im.getchannel("A").getbbox()
    c = im.crop(bb)
    pad = 8
    out = Image.new("RGBA", (c.width + 2 * pad, c.height + 2 * pad), (0, 0, 0, 0))
    out.paste(c, (pad, pad))
    out.save(os.path.join(dst, n + "_trim.png"))
    print(n, bb, out.size)
