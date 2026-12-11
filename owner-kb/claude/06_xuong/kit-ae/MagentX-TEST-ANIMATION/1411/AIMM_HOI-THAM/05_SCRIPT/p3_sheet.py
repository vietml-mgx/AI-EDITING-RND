# Phase 3 · tờ STYLEFRAME (6 khung to + chú thích) + tờ ĐƯỜNG MÁY (khung dày)
# chạy (venv có PIL): python -I -X utf8 p3_sheet.py <dir styleframe> <dir dày> <out_dir> <lần>
import sys, os
from PIL import Image, ImageDraw, ImageFont

sf, day, out, lan = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
FB = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", s)
FR = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", s)
BG, MINT, W_, GREY = (8, 24, 28), (0, 247, 169), (240, 240, 240), (150, 170, 172)
CAP = {
    52: ('SF1 · 1,73 s', 'MagentX gửi tin 1–2 (pop đúng phách) · máy sát, nghiêng vừa, chạy theo tin mới'),
    96: ('SF2 · 3,20 s', 'đủ 3 tin MagentX · 2 dấu tích mint (đã xem) · máy bắt đầu lùi'),
    160: ('SF3 · 5,33 s', 'lùi toàn cảnh: lộ thanh tiêu đề "Học viên Level 3" · học viên đang gõ …'),
    240: ('SF4 · 8,00 s', 'học viên gửi 3 video: ô sáng lên + nảy đúng từng phách (7,65 · 8,11 · 8,59)'),
    305: ('SF5 · 10,17 s', 'câu chốt (vào ở 9,54 s) · chữ trắng đậm phát sáng, máy đẩy vào'),
    341: ('SF6 · 11,37 s', 'dive xuyên vào video giữa → phủ kín khung → cắt sang showcase S35 đúng drop 11,42 s'),
}
fs = sorted(f for f in os.listdir(sf) if f.startswith('f'))
TW, TH = 940, 529
sheet = Image.new('RGB', (TW * 2 + 30, 90 + 3 * (TH + 70)), BG); d = ImageDraw.Draw(sheet)
d.text((10, 14), f'PHASE 3 · CHAT · STYLEFRAME lần {lan} — bóng teal + glow mint · tiêu đề lộ khi lùi máy · camera 3D (lần 2: giảm nghiêng ~25 %, roll ~35 %) · doodle', font=FB(24), fill=W_)
d.text((10, 50), 'Khung thật lấy từ chính đoạn animation (đúng mốc giây Phase 2). Ô video giữa chạy S35 khi máy lao vào (10,94 s) → nối liền khung đầu showcase.', font=FR(17), fill=GREY)
for i, f in enumerate(fs):
    n = int(f[1:5]); x = 10 + (i % 2) * (TW + 10); y = 90 + (i // 2) * (TH + 70)
    sheet.paste(Image.open(os.path.join(sf, f)).resize((TW, TH), Image.LANCZOS), (x, y))
    a, b = CAP.get(n, (f, ''))
    d.text((x, y + TH + 8), a, font=FB(22), fill=MINT)
    d.text((x, y + TH + 38), b, font=FR(17), fill=W_)
sheet.save(os.path.join(out, f'P3v{lan}_STYLEFRAME.jpg'), quality=92)

ds = sorted(f for f in os.listdir(day) if f.startswith('f'))
w, h, C = 480, 270, 6
R = (len(ds) + C - 1) // C
dm = Image.new('RGB', (C * (w + 4), 50 + R * (h + 4)), BG); d2 = ImageDraw.Draw(dm)
d2.text((8, 12), f'PHASE 3 · đường máy lần {lan} — mỗi khung cách 0,3 s (0 → 11,37 s)', font=FB(22), fill=W_)
for i, f in enumerate(ds):
    n = int(f[1:5]); x = (i % C) * (w + 4); y = 50 + (i // C) * (h + 4)
    dm.paste(Image.open(os.path.join(day, f)).resize((w, h)), (x, y))
    d2.text((x + 6, y + 4), f'{n / 30:.2f}s'.replace('.', ','), font=FB(18), fill=(255, 230, 0))
dm.save(os.path.join(out, f'P3v{lan}_DUONG-MAY.jpg'), quality=85)
print('ok')
