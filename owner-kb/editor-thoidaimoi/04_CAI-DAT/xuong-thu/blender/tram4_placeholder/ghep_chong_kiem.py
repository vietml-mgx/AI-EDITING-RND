# kiểm góc máy blocking so với ảnh tham chiếu: [ảnh ref | blocking | chồng 50 %] (ref cắt giữa theo tỉ lệ khung blocking)
# usage: python -I ghep_chong_kiem.py <out.jpg> <ref1> <blk1> [<ref2> <blk2> ...]
import sys
from PIL import Image, ImageDraw, ImageFont

out, args = sys.argv[1], sys.argv[2:]
FT = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 24)
rows = []
for i in range(0, len(args), 2):
    ref, blk = Image.open(args[i]).convert('RGB'), Image.open(args[i + 1]).convert('RGB')
    ar = blk.width / blk.height; H = 640; W = int(H * ar)
    rw = int(ref.height * ar)
    if rw <= ref.width: x0 = (ref.width - rw) // 2; ref = ref.crop((x0, 0, x0 + rw, ref.height))
    ref, blk = ref.resize((W, H), Image.LANCZOS), blk.resize((W, H), Image.LANCZOS)
    row = Image.new('RGB', (3 * W + 40, H + 40), (246, 249, 248)); d = ImageDraw.Draw(row)
    for k, (im, lab) in enumerate(((ref, 'ảnh tham chiếu'), (blk, 'blocking'), (Image.blend(ref, blk, 0.5), 'chồng 50 %'))):
        row.paste(im, (10 + k * (W + 10), 34)); d.text((12 + k * (W + 10), 4), lab, font=FT, fill=(7, 33, 31))
    rows.append(row)
sh = Image.new('RGB', (max(r.width for r in rows), sum(r.height for r in rows)), (246, 249, 248)); y = 0
for r in rows: sh.paste(r, (0, y)); y += r.height
sh.save(out, quality=90); print(out, sh.size)
