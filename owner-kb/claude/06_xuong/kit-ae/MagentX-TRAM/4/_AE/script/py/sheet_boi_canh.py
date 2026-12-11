# tờ duyệt bối cảnh cho các bản gen ĐẸP (Seedance 2.5) — TRAM 4 · thay placeholder
# usage: python -I sheet_boi_canh.py <dir_anh> <out.jpg>
import sys, os
from PIL import Image, ImageDraw, ImageFont

D, OUT = sys.argv[1], sys.argv[2]
FB = ImageFont.truetype(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-BOLD.TTF'), 40)
FT = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 26)
IT = [('A1', 'A1_san-thuong-may.png', 'Sân thượng trời mây · nắng chiều'), ('A2', 'A2_san-thuong-may-goc-thap.png', 'Sân thượng · góc thấp, gió'),
      ('B1', 'B1_studio-trang-nga.png', 'Studio trắng ngà · ngồi ghế gỗ'), ('B2', 'B2_studio-cua-so.png', 'Phòng trắng · cửa sổ, rèm bay'),
      ('C1', 'C1_pho-Ha-Noi-sang.png', 'Phố Hà Nội nắng sớm · quay lại'), ('C2', 'C2_pho-Ha-Noi-di-bo.png', 'Phố Hà Nội · đi bộ dọc tường vàng')]
W, H, P, TH = 600, 800, 20, 70
sh = Image.new('RGB', (3 * W + 4 * P, 150 + 2 * (H + TH + P)), (246, 249, 248)); dr = ImageDraw.Draw(sh)
dr.text((P, 24), 'TRAM 4 · chọn BỐI CẢNH cho bản gen đẹp (Seedance 2.5)', font=FB, fill=(7, 33, 31))
dr.text((P, 84), 'Ảnh Seedream 5.0 Pro, tham chiếu character sheet Trâm. Ảnh được chọn = ảnh input nét / khung đầu.', font=FT, fill=(90, 110, 106))
for k, (lab, f, cap) in enumerate(IT):
    x, y = P + (k % 3) * (W + P), 150 + (k // 3) * (H + TH + P)
    im = Image.open(os.path.join(D, f)).convert('RGB'); im = im.resize((W, H), Image.LANCZOS); sh.paste(im, (x, y))
    dr.rounded_rectangle([x + 14, y + 14, x + 104, y + 74], 14, fill=(255, 212, 0)); dr.text((x + 59, y + 44), lab, font=FB, fill=(0, 0, 0), anchor='mm')
    dr.text((x, y + H + 16), cap, font=FT, fill=(7, 33, 31))
sh.save(OUT, quality=90); print(OUT, sh.size)
