# Hướng mới (ref 2 Higgsfield Ad Multiplier) · tờ so 3 cách phân vai màu MagentX #00F7A9 + #EE254F trên nền sáng kiểu ref
# chạy (venv có PIL): python -I -X utf8 v2_mau.py <thumb_dir> <logo59.png> <out.jpg>
import sys, os, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

thumbs, logo_p, out = sys.argv[1], sys.argv[2], sys.argv[3]
FD = os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\Windows\Fonts")
SF = lambda w, s: ImageFont.truetype(os.path.join(FD, f"SF-Pro-Display-{w}.otf"), s)
MINT, RED, INK = (0, 247, 169), (238, 37, 79), (2, 42, 50)

def haze(w, h, col, a, cx, cy, r):
    l = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(l)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col + (a,))
    return l.filter(ImageFilter.GaussianBlur(r * 0.55))

def rounded(im, r):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], r, fill=255)
    o = im.convert('RGBA'); o.putalpha(m); return o

def card(path, w, h, rot):
    im = Image.open(path).convert('RGB'); s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s), int(im.height * s))); x = (im.width - w) // 2; y = (im.height - h) // 2
    im = rounded(im.crop((x, y, x + w, y + h)), 22)
    sh = Image.new('RGBA', (w + 80, h + 80), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle([40, 52, 40 + w, 52 + h], 22, fill=(60, 30, 40, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(16)); sh.alpha_composite(im, (40, 40))
    return sh.rotate(rot, resample=Image.BICUBIC, expand=True)

def sticker(text, fill, fg, size, rot):
    f = SF('Heavy', size); tw = f.getbbox(text)[2]; w, h = tw + size * 0.9, size * 1.45
    im = Image.new('RGBA', (int(w) + 20, int(h) + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([10, 10, 10 + w, 10 + h], int(h * 0.28), fill=fill + (255,))
    t = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(t).text((10 + size * 0.45, 10 + h * 0.5), text, font=f, fill=fg + (255,), anchor='lm')
    t = t.transform(t.size, Image.AFFINE, (1, 0.2, -h * 0.1, 0, 1, 0), resample=Image.BICUBIC)  # nghiêng kiểu italic
    im.alpha_composite(t)
    return im.rotate(rot, resample=Image.BICUBIC, expand=True)

def bubble(d, x, y, text, fill, fg, f, right):
    tw = f.getbbox(text)[2]; w, h = tw + 56, 74
    x0 = x - w if right else x
    d.rounded_rectangle([x0, y, x0 + w, y + h], 26, fill=fill)
    d.text((x0 + 28, y + h / 2 + 2), text, font=f, fill=fg, anchor='lm')
    return h

def panel(opt):
    W, H = 1200, 675
    bg = Image.new('RGBA', (W, H), opt['bg'] + (255,))
    for (col, a, cx, cy, r) in opt['haze']: bg.alpha_composite(haze(W, H, col, a, cx, cy, r))
    d = ImageDraw.Draw(bg)
    # tiêu đề + nhãn
    d.text((50, 42), opt['name'], font=SF('Heavy', 30), fill=INK)
    d.text((50, 84), opt['desc'], font=SF('Medium', 19), fill=(80, 90, 95))
    # bóng chat
    f = SF('Semibold', 27)
    y = 150
    y += bubble(d, 560, y, 'chào bạn 👋'.replace('👋', ''), opt['mx_bub'], opt['mx_fg'], f, True) + 12
    y += bubble(d, 560, y, 'khoá level 3 xong rồi', opt['mx_bub'], opt['mx_fg'], f, True) + 26
    bubble(d, 60, y, 'cũng tạm thôi...', (255, 255, 255), INK, f, False)
    bg.alpha_composite(sticker('MagentX', opt['tagA'][0], opt['tagA'][1], 24, 6), (380, 108))
    # cặp thẻ kiểu Ref video / Result
    c1 = card(os.path.join(thumbs, 'S21.jpg'), 250, 330, 7); c2 = card(os.path.join(thumbs, 'S06.jpg'), 250, 330, -6)
    bg.alpha_composite(c1, (610, 150)); bg.alpha_composite(c2, (860, 175))
    bg.alpha_composite(sticker('Prompt', opt['tagA'][0], opt['tagA'][1], 30, 8), (600, 430))
    bg.alpha_composite(sticker('Result', opt['tagB'][0], opt['tagB'][1], 30, 10), (980, 445))
    # pill nút + con trỏ
    pf = SF('Heavy', 24); d = ImageDraw.Draw(bg)
    d.rounded_rectangle([60, 470, 330, 526], 28, fill=opt['pill'][0]); d.text((195, 499), 'comment MASTERY', font=pf, fill=opt['pill'][1], anchor='mm')
    d.polygon([(300, 505), (300, 545), (311, 534), (320, 552), (327, 549), (318, 531), (333, 531)], fill=(255, 255, 255), outline=INK)
    # biểu đồ nhỏ
    pts = [(60 + i * 16, 640 - 70 * (1 - math.exp(-i / 9)) - 8 * math.sin(i * 0.9)) for i in range(32)]
    d.line(pts, fill=opt['line'], width=5, joint='curve'); d.text((60, 560), 'học viên LV3 · job nhận được', font=SF('Medium', 17), fill=(90, 100, 105))
    # badge số liệu
    d.rounded_rectangle([640, 560, 1140, 640], 18, fill=(255, 255, 255)); d.text((664, 600), '$4.8K', font=SF('Heavy', 36), fill=INK, anchor='lm')
    d.rounded_rectangle([800, 582, 900, 618], 12, fill=opt['badge'][0]); d.text((850, 600), '+62%', font=SF('Heavy', 20), fill=opt['badge'][1], anchor='mm')
    d.text((930, 600), 'logo:', font=SF('Medium', 17), fill=(90, 100, 105), anchor='lm')
    lg = Image.open(logo_p).convert('RGBA'); lg = lg.crop(lg.getbbox()); lg.thumbnail((150, 60)); bg.alpha_composite(lg, (980, 584))
    return bg.convert('RGB')

OPTS = [
    dict(name='A · mint = màu chính (vai chanh của ref), đỏ = màu phụ (vai hồng)', desc='nền trắng ngà ấm + quầng đỏ hồng nhạt · bóng MagentX mint chữ teal đậm · nút / badge mint · "Result", đường biểu đồ đỏ',
         bg=(248, 242, 240), haze=[((238, 37, 79), 46, 1050, 120, 320), ((0, 247, 169), 22, 120, 640, 260)], mx_bub=MINT, mx_fg=INK,
         tagA=(MINT, INK), tagB=(RED, (255, 255, 255)), pill=(MINT, INK), line=RED, badge=(MINT, INK)),
    dict(name='B · đỏ = màu chính, mint = màu phụ', desc='nền trắng ngà trung tính + quầng mint nhạt · bóng MagentX đỏ chữ trắng · nút / badge đỏ · "Prompt", đường biểu đồ mint',
         bg=(245, 245, 243), haze=[((0, 247, 169), 44, 1050, 120, 320), ((238, 37, 79), 18, 120, 640, 260)], mx_bub=RED, mx_fg=(255, 255, 255),
         tagA=(MINT, INK), tagB=(RED, (255, 255, 255)), pill=(RED, (255, 255, 255)), line=MINT, badge=(RED, (255, 255, 255))),
    dict(name='C · chia vai theo nhân vật: MagentX = mint, học viên / kết quả = đỏ', desc='nền trắng ngà ấm + 2 quầng mint & đỏ · bóng MagentX mint · sticker "Result", nút CTA, badge đỏ (đỏ = cảm xúc / kết quả)',
         bg=(248, 243, 241), haze=[((238, 37, 79), 36, 1050, 120, 320), ((0, 247, 169), 30, 120, 640, 280)], mx_bub=MINT, mx_fg=INK,
         tagA=(MINT, INK), tagB=(RED, (255, 255, 255)), pill=(RED, (255, 255, 255)), line=RED, badge=(RED, (255, 255, 255))),
]
panels = [panel(o) for o in OPTS]
sheet = Image.new('RGB', (1200, 675 * 3 + 20), (20, 20, 20))
for i, p in enumerate(panels): sheet.paste(p, (0, i * 685))
sheet.save(out, quality=92); print('ok')
