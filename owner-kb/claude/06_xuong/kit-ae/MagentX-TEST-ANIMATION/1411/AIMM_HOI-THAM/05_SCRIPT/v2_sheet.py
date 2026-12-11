# V2 · tờ STYLEFRAME 6 khung có chú thích (venv có PIL)
# chạy: python -I -X utf8 v2_sheet.py <dir chứa sf1..sf6\f0000.jpg> <out.jpg> <lần>
import sys, os
from PIL import Image, ImageDraw, ImageFont

src, out, lan = sys.argv[1], sys.argv[2], sys.argv[3]
FB = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", s)
FR = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", s)
BG, MINT, RED, W_, GREY = (7, 33, 31), (0, 247, 169), (238, 37, 79), (240, 240, 240), (150, 170, 172)
CAP = [
    ('SF1 · 1,9 s · CHAT', 'nền trắng ngà web #F6F9F8 · thẻ chat nổi 3D vừa · bóng MagentX mint · sticker "MagentX"'),
    ('SF2 · 10,5 s · CÂU CHỐT', 'album 3 video · câu chốt bong bóng ĐỎ #EE254F · sticker "Result" đỏ'),
    ('SF3 · 13,5 s · DROP → BẦU TRỜI', 'trời thật (Pexels) tone web · carousel 14 thẻ viền trắng, pill = TÊN DỰ ÁN THẬT · Bricolage + Playfair nghiêng + chấm đỏ'),
    ('SF4 · 25 s · DỰ ÁN THẬT → THÀNH PHẨM', 'DNA ref "Ref video / Result" nhưng đúng sự thật: phiếu dự án thật (TVC Nhóm 3) → thành phẩm của nhóm · sticker mint / đỏ'),
    ('SF5 · 35 s · SỐ LIỆU', 'tường thẻ mờ + quầng đỏ · thẻ số liệu 600+ học viên / 11+ thương hiệu (số trên web) · đường tăng trưởng đỏ'),
    ('SF6 · 43 s · END CARD', 'trời xanh + logo 58 · thẻ vé kiểu web: COMMENT "MASTERY" + nút mint + con trỏ bấm đúng cú đánh cuối'),
]
TW, TH = 940, 529
sh = Image.new('RGB', (TW * 2 + 30, 96 + 3 * (TH + 78)), BG); d = ImageDraw.Draw(sh)
d.text((10, 14), f'HƯỚNG MỚI v2 · STYLEFRAME lần {lan} — style + màu 90 % ref Higgsfield · nền + UI theo web magentx.ai', font=FB(25), fill=W_)
d.text((10, 52), 'MagentX = mint #00F7A9 · học viên / kết quả = đỏ #EE254F · Bricolage Grotesque + Playfair nghiêng · trời thật Pexels · khung tĩnh, bản animate có camera 3D + chuyển cảnh', font=FR(17), fill=GREY)
for i in range(6):
    x = 10 + (i % 2) * (TW + 10); y = 96 + (i // 2) * (TH + 78)
    sh.paste(Image.open(os.path.join(src, f'sf{i+1}', 'f0000.jpg')).resize((TW, TH), Image.LANCZOS), (x, y))
    d.text((x, y + TH + 8), CAP[i][0], font=FB(22), fill=MINT if i not in (1,) else RED)
    d.text((x, y + TH + 40), CAP[i][1], font=FR(17), fill=W_)
sh.save(out, quality=92); print('ok')
