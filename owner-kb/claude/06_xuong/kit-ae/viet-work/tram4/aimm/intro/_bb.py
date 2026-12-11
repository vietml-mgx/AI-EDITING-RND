from PIL import Image
import glob
fs = sorted(glob.glob(r"C:\Users\ceomg\viet-work\tram4\aimm\intro\a*.png"))
first = None
for i, f in enumerate(fs):
    bb = Image.open(f).getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if bb and first is None: first = i
    if i % 5 == 0 or i == len(fs) - 1: print("t=%.1f" % (i / 10.0), bb)
print("first visible t=%.1f" % (first / 10.0), "frames", len(fs))
im = Image.open(fs[-1]); print("mode", im.mode, "corner", im.getpixel((5, 5)))