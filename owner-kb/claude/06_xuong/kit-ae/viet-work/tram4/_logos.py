import os
from PIL import Image, ImageDraw, ImageFont
D = r"G:\Duc Viet\MagentX\MAGENTX LOGO"; fs = ["Logo-56.png","Logo-57.png","Logo-58.png","Logo-59.png","Logo-60.png","Logo-61.png","Logo-62.png","Logo-63.png","Logo-64.png","Logo-65.png","logo.png","logo alt1.png"]
F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 18)
cw, ch = 300, 170; S = Image.new("RGB", (4 * cw, 3 * ch * 2), (40, 40, 40)); d = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    im = Image.open(os.path.join(D, f)).convert("RGBA"); bb = im.getbbox(); im = im.crop(bb) if bb else im; im.thumbnail((cw - 20, ch - 40))
    x = (i % 4) * cw; y = (i // 4) * ch * 2
    for k, bg in enumerate([(245, 248, 247), (2, 42, 50)]):
        t = Image.new("RGB", (cw, ch), bg); t.paste(im, ((cw - im.size[0]) // 2, (ch - im.size[1]) // 2 + 8), im); S.paste(t, (x, y + k * ch))
    d.text((x + 4, y + 2), f + " %dx%d" % Image.open(os.path.join(D, f)).size, font=F, fill=(255, 80, 80))
S.save(r"C:\Users\ceomg\viet-work\tram4\_logos.jpg", quality=85); print(S.size)