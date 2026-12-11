from PIL import Image, ImageDraw
import glob, re
fs = sorted(glob.glob(r"C:\Users\ceomg\viet-work\tram4\..\test_aehoc\qc\s*.png"))
TW, TH, C = 216, 384, 7
s = Image.new("RGB", (C * TW, ((len(fs) + C - 1) // C) * (TH + 22)), (20, 20, 20)); d = ImageDraw.Draw(s)
for i, f in enumerate(fs):
    im = Image.open(f).convert("RGB").resize((TW, TH)); x = (i % C) * TW; y = (i // C) * (TH + 22); s.paste(im, (x, y + 22)); d.text((x + 4, y + 4), re.search(r"_f(\d+)", f).group(1), fill=(0, 247, 169))
s.save(r"C:\Users\ceomg\viet-work\test_aehoc\_qc.jpg", quality=88)