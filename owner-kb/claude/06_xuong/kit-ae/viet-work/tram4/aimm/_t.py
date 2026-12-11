from PIL import Image, ImageDraw
import os
d = r"G:\Duc Viet\MagentX\Typo"
fs = ["Typo-07.png", "Typo-08.png", "Lv1.png", "Lv1_1.png", "Lv2.png", "Lv3.png", "Lv3_1.png", "LV4.png", "Typo decor.png", "Typo decor 2.png"]
TW, TH = 380, 260
s = Image.new("RGB", (TW * 5, TH * 2 * 2), (40, 40, 40)); dr = ImageDraw.Draw(s)
for i, f in enumerate(fs):
    im = Image.open(os.path.join(d, f)).convert("RGBA"); print(f, im.size, im.getchannel("A").getextrema())
    for k, bg in enumerate([(245, 245, 245), (2, 42, 50)]):
        c = Image.new("RGBA", im.size, bg + (255,)); c.alpha_composite(im); t = c.convert("RGB"); t.thumbnail((TW - 10, TH - 30))
        x = (i % 5) * TW; y = (i // 5) * TH * 2 + k * TH; s.paste(t, (x + 5, y + 25)); dr.text((x + 5, y + 5), f, fill=(0, 247, 169))
s.save(r"C:\Users\ceomg\viet-work\tram4\aimm\_typo.jpg", quality=90)