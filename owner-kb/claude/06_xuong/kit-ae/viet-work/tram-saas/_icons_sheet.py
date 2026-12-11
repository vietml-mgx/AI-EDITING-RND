import glob, os
from PIL import Image
W = os.path.join(os.environ['USERPROFILE'], 'viet-work', 'tram-saas', 'icons'); fs = sorted(glob.glob(os.path.join(W, 'icon_*.png')))
cell = 360; sheet = Image.new('RGB', (cell * 5, cell * 4), (2, 42, 50))
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGBA'); print(os.path.basename(f), im.size, 'alpha min', im.getchannel('A').getextrema())
    t = im.copy(); t.thumbnail((cell - 20, cell - 20))
    x, y = (i % 5) * cell, (i // 5) * cell * 2
    bg = Image.new('RGBA', (cell, cell), (2, 42, 50, 255)); bg.alpha_composite(t, ((cell - t.width) // 2, (cell - t.height) // 2)); sheet.paste(bg.convert('RGB'), (x, y))
    bg2 = Image.new('RGBA', (cell, cell), (226, 252, 243, 255)); bg2.alpha_composite(t, ((cell - t.width) // 2, (cell - t.height) // 2)); sheet.paste(bg2.convert('RGB'), (x, y + cell))
p = os.path.join(W, '_sheet_icons.jpg'); sheet.save(p, quality=88); print(p)