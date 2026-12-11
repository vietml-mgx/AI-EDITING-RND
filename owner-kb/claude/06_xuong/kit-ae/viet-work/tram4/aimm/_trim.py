from PIL import Image
im = Image.open(r"G:\Duc Viet\MagentX\Typo\Typo decor 2.png").convert("RGBA"); bb = im.getchannel("A").getbbox(); c = im.crop(bb)
pad = 24; o = Image.new("RGBA", (c.width + 2 * pad, c.height + 2 * pad), (0, 0, 0, 0)); o.paste(c, (pad, pad))
o.save(r"G:\Duc Viet\MagentX\TRAM\4\_AE\logo\AIMM_decor2_trim.png"); print(bb, o.size)