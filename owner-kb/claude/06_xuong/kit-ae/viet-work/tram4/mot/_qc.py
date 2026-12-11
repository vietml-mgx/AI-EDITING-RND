from PIL import Image, ImageDraw
import glob, os, re
fs = sorted(glob.glob(r"C:\Users\ceomg\viet-work\tram4\mot\s*.png"))
TW, TH, COLS = 216, 384, 9
rows = (len(fs) + COLS - 1) // COLS
s = Image.new("RGB", (COLS * TW, rows * (TH + 24)), (20, 20, 20)); d = ImageDraw.Draw(s)
for i, f in enumerate(fs):
    im = Image.open(f).convert("RGB").resize((TW, TH)); x = (i % COLS) * TW; y = (i // COLS) * (TH + 24)
    s.paste(im, (x, y + 24)); fr = int(re.search(r"_f(\d+)", f).group(1)); d.text((x + 4, y + 4), "%d  %.2fs" % (fr, fr / 30.0), fill=(0, 247, 169))
s.save(r"C:\Users\ceomg\viet-work\tram4\mot\_qc1.jpg", quality=88); print(s.size)