# video duyệt blocking cho Việt: [ảnh bối cảnh | blocking 24 fps] + chú thích theo giây
# usage: python -I ghep_duyet_blocking.py <O9|O11> <dir_png_blocking> <anh_boi_canh> <out.mp4>
import sys, os, subprocess
from PIL import Image, ImageDraw, ImageFont

SCN, D, BG, OUT = sys.argv[1:5]
FB = ImageFont.truetype(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-BOLD.TTF'), 34)
FT = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 26)
if SCN == 'O9':
    TITLE = 'Ô 9 (+ ô 10 bản mờ) · studio trắng ngà B1 · 3:4 · 5 s · 1 cảnh liền'
    BEATS = [(0.0, 1.4, 'Khung đầu = ảnh B1 · nhìn máy, thở nhẹ — máy đẩy chậm vào'), (1.4, 2.1, 'Quay mặt về cửa sổ (phải khung)'),
             (2.1, 3.1, 'Giữ, nắng cửa sổ lên mặt, cười nhẹ'), (3.1, 3.9, 'Quay lại nhìn máy'), (3.9, 5.0, 'Nhìn ống kính cười — máy đẩy tới trung cận + vòng nhẹ sang phải')]
else:
    TITLE = 'Ô 11 · phố Hà Nội C · 9:16 · 6 s · 3 cảnh cắt cứng ở 2,0 / 4,0 s'
    BEATS = [(0.0, 2.0, 'CẢNH 1 = góc ảnh C2 · 50mm chéo từ phía lòng đường · Trâm đi sát tường vàng về phía máy, nhìn máy'),
             (2.0, 4.0, 'CẢNH 2 · trung 50mm ngang từ lòng đường, máy chạy song song · Trâm đi sang phải khung, 3,2 s liếc máy'),
             (4.0, 6.0, 'CẢNH 3 = góc ảnh C1 · 85mm · Trâm dừng, xoay người ra phía đường, ngoảnh lại qua vai nhìn máy cười')]
def wrap(dr, text, font, width):
    out, line = [], ''
    for w in text.split(' '):
        t = (line + ' ' + w).strip()
        if dr.textlength(t, font=font) <= width: line = t
        else: out.append(line); line = w
    if line: out.append(line)
    return out
fs = sorted(f for f in os.listdir(D) if f.startswith('f') and f.endswith('.png'))
b0 = Image.open(os.path.join(D, fs[0])); bw, bh = b0.size
H = 900; s = H / bh; BW = int(bw * s) // 2 * 2
bg = Image.open(BG).convert('RGB'); gw = int(bg.width * H / bg.height) // 2 * 2; bg = bg.resize((gw, H), Image.LANCZOS)
W = gw + BW + 60; HH = H + 230; W += W % 2
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{HH}', '-r', '24', '-i', '-',
                      '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for i, f in enumerate(fs):
    t = i / 24
    cv = Image.new('RGB', (W, HH), (246, 249, 248)); dr = ImageDraw.Draw(cv)
    dr.text((20, 16), TITLE, font=FB, fill=(7, 33, 31))
    cv.paste(bg, (20, 70)); cv.paste(Image.open(os.path.join(D, f)).convert('RGB').resize((BW, H), Image.LANCZOS), (gw + 40, 70))
    dr.text((24, 74 + H - 40), 'bối cảnh (look)', font=FT, fill=(255, 255, 255))
    dr.rounded_rectangle([gw + 48, 80, gw + 220, 124], 10, fill=(0, 0, 0)); dr.text((gw + 60, 86), f'{t:4.2f} s', font=FB, fill=(255, 212, 0))
    cap = next((c for a, b, c in BEATS if a <= t < b + 1e-6), BEATS[-1][2])
    y = 84 + H
    for ln in wrap(dr, cap, FB, W - 40): dr.text((20, y), ln, font=FB, fill=(216, 27, 67)); y += 42
    for ln in wrap(dr, 'Khối xám chỉ khoá máy quay + thời điểm + hướng nhìn. Đỏ = mặt / hướng nhìn · xanh = hai bên · đen = lưng / váy · ô sàn 1 m', FT, W - 40):
        dr.text((20, y + 4), ln, font=FT, fill=(90, 110, 106)); y += 32
    p.stdin.write(cv.tobytes())
p.stdin.close(); p.wait(); print(OUT, W, HH, len(fs))
