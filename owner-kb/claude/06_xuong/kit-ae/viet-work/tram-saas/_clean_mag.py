import os
from PIL import Image
W = os.path.join(os.environ['USERPROFILE'], 'viet-work', 'tram-saas', 'icons'); f = os.path.join(W, 'icon_07_magnifier.png')
im = Image.open(f).convert('RGBA'); a = im.getchannel('A')
lut = [0 if v < 60 else min(255, int((v - 60) * 255 / (235 - 60))) for v in range(256)]
im.putalpha(a.point(lut)); o = os.path.join(W, 'icon_07_magnifier.png'); im.save(o); print('ok', im.getchannel('A').getextrema())