# AIMM 4 LEVEL · ghép tờ STORYBOARD (3 trang) + tờ SO MÀU từ ảnh tĩnh Remotion (viet-work\aimm4lv\sb\<A|B|C|VA|VB|VC>\f0000.jpg…)
# chạy (cần PIL → venv-depth): python -I -X utf8 aimm4lv_sheets.py <sb_dir> <out_dir> [bảng màu cho storyboard = A]
import sys, os
from PIL import Image, ImageDraw, ImageFont

SB, OUT = sys.argv[1], sys.argv[2]
PAL = sys.argv[3] if len(sys.argv) > 3 else 'A'
os.makedirs(OUT, exist_ok=True)
FD = r'C:\Users\ceomg\viet-work\aimm4lv\pub\fonts'
def F(name, size): return ImageFont.truetype(os.path.join(FD, name), size)
BOLD = lambda s: F('BRICOLAGEGROTESQUE_24PT-EXTRABOLD.TTF', s)
MED = lambda s: F('BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF', s)
AR = lambda s: ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', s)
ARB = lambda s: ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', s)
BG, INK, MUTE, HI = (16, 19, 23), (238, 242, 245), (150, 160, 170), (255, 228, 92)

# (số, giây, tên beat, hình + chuyển động, chữ trên hình, chuyển cảnh VÀO, nguồn)
B = [
 ('01', '0:00–0:03', 'HOOK điện ảnh', 'Ayni giữa phố đêm: đám đông ngước nhìn → góc thấp nhà cao tầng → Ayni lao về phía máy. Cắt mỗi 1 s theo phách.', '(không chữ)', 'Cắt cứng theo phách + 1 khung loé trắng ở cú cắt cuối (one-framer)', 'GEN Seedance 2.5 · 3 shot'),
 ('02', '0:03–0:04', 'LỘ "100% AI"', 'Máy lùi: cảnh hook nằm trong cửa sổ dựng + timeline; chữ X MagentX 3D bay vào (thay linh vật của ref).', '100% AI', 'Lùi máy lộ khung (y ref 3,0 s) + motion blur', 'cảnh 01 + UI dựng trong AE'),
 ('03', '0:04–0:05', 'DROP · logo', 'Cả khung tan thành kính mờ ô pixel → khối kính giữa hiện logo AI Media Mastery.', 'logo AIMM', 'Kính mờ vỡ ô (y ref 4,0 s) — đúng drop nhạc', 'AE (Mosaic + blur + kính)'),
 ('04', '0:05–0:08', 'Tiêu đề editorial', 'Tiêu đề to + collage bài học viên rải 2 bên, chữ nền "MASTERY" khổng lồ mờ, 4 chip tên level.', 'AI Media Mastery · 4 Level. 1 lộ trình.', 'Slide whip (bài YouTube #1: Motion Tile mirror edges + speed graph + motion blur)', 'thumbnail bài học viên thật'),
 ('05', '0:08–0:10', 'LEVEL 1 · hero', 'Chữ trái, khung ngắm 4 góc + Ayni phải; con trỏ bấm chip "Giữ nhân vật".', 'LEVEL 1 · FOUNDATION · Video AI đầu tiên của chính bạn. · Dành cho: người mới…', 'Thẻ trong collage bay thành khung ngắm (match vị trí)', 'ảnh Ayni (có sẵn) + AE'),
 ('06', '0:10–0:14', 'LEVEL 1 · chứng minh', '4 góc máy của Ayni cắt 0,5 s (sau lưng / cận / fisheye / toàn) → diorama Ayni trên khối sàn nổi, máy xoay + thanh Lens.', 'Lens 35 mm', 'Mask transition xuyên khung ngắm (bài #7: camera 3D xuyên lỗ) + one-framer', 'GEN Seedance · 4 góc Ayni'),
 ('07', '0:14–0:17', 'LEVEL 2 · 1 sản phẩm', 'Cùng 1 sản phẩm, dải thumbnail chọn tuyến content: UGC → Unbox → Problem–Solution → Proof → Lifestyle, cảnh đổi theo (giữ bố cục).', 'MỘT SẢN PHẨM. → MỌI TUYẾN CONTENT.', 'Spin / xoay nối chuyển động xoay của diorama (bài #3)', 'GEN · sản phẩm + 5 cảnh'),
 ('08', '0:17–0:20', 'LEVEL 2 · hero', 'Khung co thành thẻ giữa nền chữ "PERFORMANCE ADS"; chữ + "Dành cho"; chip AI Hook Ads; số Feaer.', 'Mọi tuyến content. Ra đơn mỗi ngày. · Case Feaer 88 đơn / 9,9 tr', 'Khung thu thành thẻ (y ref 14,7 s)', 'GEN + số liệu trên web'),
 ('09', '0:20–0:23', 'LEVEL 3 · brief', 'Nền kính mờ; thanh prompt gõ từng chữ; con trỏ bấm Generate (gợn).', '1 brief. Trọn bộ media đúng nhận diện. · Seedance 2.5 · 16:9 · 1080p', 'Light leak (bài #4, blend Lighten) qua chỗ sáng nhất', 'AE UI'),
 ('10', '0:23–0:28', 'LEVEL 3 · 3 bản', 'Bấm Generate → cảnh hoá kính → 3 thẻ xoè ra: Catalog / Product film / TVC, video trong thẻ cắt theo phách.', '10 skill AI for Branding', 'Generate → kính mờ → thẻ xoè (y ref 24–28 s)', 'BÀI LV3 THẬT của học viên'),
 ('11', '0:28–0:31', 'LEVEL 4 · ánh sáng', 'Cùng 1 cảnh, ánh sáng đổi 3 lần (teal → trung tính → vàng ấm cận); dòng 2 đổi màu theo ánh sáng.', 'LÀM CHỦ ÁNH SÁNG. · LEVEL 4 · HIGH LEVEL — AI FILMMAKER', 'Screen shatter kính vỡ (bài #8: Shatter Glass + Force Motion Blur)', 'GEN Seedance · 3 ánh sáng'),
 ('12', '0:31–0:35', 'LEVEL 4 · 5 skill', 'Bánh xe kính quanh mặt Ayni: chọn Art Direction → Storytelling → VFX → Cinematic AI Film → Premium AI TVC, mỗi lần chọn cảnh đổi.', 'Đạo diễn bằng AI. · Dành cho: người theo nghề AI Filmmaker…', 'Zoom in vào mặt (bài #2)', 'GEN Ayni + showcase'),
 ('13', '0:35–0:38', 'Giá 4 level', '4 thẻ giá bật lần lượt theo phách, giá gốc gạch nhỏ.', 'Bốn level. Một đường đi. · 999K · 5.900K · 14.900K · 29.900K', 'Suck-in fisheye warp (bài #10 — kiểu yêu thích của tác giả)', 'AE · giá theo web'),
 ('14', '0:38–0:42', 'CHỐT COMBO 3', 'Thẻ L1 + L2 + L3 trượt gộp → tổng lẻ 21.799K bị gạch → 13.900K đập to + huy hiệu tiết kiệm.', 'COMBO LEVEL 1+2+3 · 13.900K · Mua lẻ 21.799K · Rẻ hơn mua riêng Level 3', 'Thẻ gộp lại (khớp hình) + đập số', 'AE'),
 ('15', '0:42–0:46', 'Logo + CTA', 'Logo AIMM giữa, thumbnail mọi cảnh bay quanh trong chiều sâu rồi tan; nút CTA combo.', 'Combo 3 Level · 13.900K · Nhắn Zalo tư vấn · hieuacademy.magentx.ai', 'Thumbnail bay 3D (y ref 40 s) → shake end (bài #9)', 'AE'),
]

def wrap(d, text, font, w):
    out, line = [], ''
    for word in text.split(' '):
        t = (line + ' ' + word).strip()
        if d.textlength(t, font=font) <= w: line = t
        else: out.append(line); line = word
    if line: out.append(line)
    return out

def page(items, n, title, vert=None):
    W, H = 1920, 1250
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    d.text((40, 24), title, font=BOLD(40), fill=INK)
    d.text((40, 76), f'Bảng màu đang xem: {PAL} · khung mockup tĩnh để duyệt bố cục — chưa phải hình thật (ô có nhãn vàng = cảnh sẽ gen / lấy nguồn)', font=AR(20), fill=MUTE)
    PW, PH, GX, top = 600, 338, 30, 120
    for k, b in enumerate(items):
        col, row = k % 3, k // 3
        x, y = 40 + col * (PW + GX), top + row * (PH + 220)
        p = Image.open(os.path.join(SB, PAL, f'f{int(b[0]) - 1:04d}.jpg')).convert('RGB').resize((PW, PH), Image.LANCZOS)
        im.paste(p, (x, y))
        d.text((x, y + PH + 8), f'{b[0]}  {b[1]}  ·  {b[2]}', font=ARB(22), fill=HI)
        yy = y + PH + 40
        for lab, txt in (('Hình', b[3]), ('Chữ', b[4]), ('Chuyển', b[5]), ('Nguồn', b[6])):
            ls = wrap(d, txt, AR(17), PW - 70)
            d.text((x, yy), lab, font=ARB(17), fill=MUTE)
            for i, l in enumerate(ls[:3]): d.text((x + 66, yy + i * 21), l, font=AR(17), fill=INK)
            yy += 21 * min(3, len(ls)) + 4
    if vert:
        y2 = top + PH + 220
        d.text((40, y2 - 6), 'BẢN 9:16 — cùng nội dung, xếp lại dọc: tiêu đề · hero level (hình trên, chữ dưới) · combo', font=ARB(22), fill=HI)
        for i, f in enumerate(vert):
            v = Image.open(os.path.join(SB, 'V' + PAL, f'f{i:04d}.jpg')).convert('RGB').resize((280, 498), Image.LANCZOS)
            im.paste(v, (40 + i * 300, y2 + 28))
        d.text((980, y2 + 40), 'Cách làm 9:16: footage gen 16:9 với nhân vật giữa khung', font=AR(20), fill=INK)
        d.text((980, y2 + 70), '→ cắt dọc; chữ + UI dựng lại theo bố cục dọc trong AE', font=AR(20), fill=INK)
        d.text((980, y2 + 100), '(không kéo giãn bản ngang). Cảnh nào cắt dọc hỏng thì gen thêm.', font=AR(20), fill=INK)
    im.save(os.path.join(OUT, f'AIMM4LV_STORYBOARD_trang{n}.jpg'), quality=90)

page(B[0:6], 1, 'AIMM · 4 LEVEL — STORYBOARD (1/3) · 0:00–0:14 · hook → tiêu đề → LEVEL 1')
page(B[6:12], 2, 'AIMM · 4 LEVEL — STORYBOARD (2/3) · 0:14–0:35 · LEVEL 2 → LEVEL 3 → LEVEL 4')
page(B[12:15], 3, 'AIMM · 4 LEVEL — STORYBOARD (3/3) · 0:35–0:46 · giá → combo → logo + CTA', vert=[0, 1, 2])

# ── tờ SO MÀU: 3 hàng (A/B/C) × 4 khung 16:9 + 1 khung 9:16
PALS = {'A': ('A · Nền băng của ref + nhấn chanh / hồng AIMM', ['#F2F7FB', '#D6E9F8', '#0B1116', '#E8306F', '#D2F53A']),
        'B': ('B · Y ref: trắng băng + xanh dương (cam chỉ cho huy hiệu)', ['#F3F8FC', '#D2EAFB', '#0A0E13', '#1AA3F5', '#FF7A1A']),
        'C': ('C · MagentX: trắng ngà ↔ trời thật, mint + đỏ', ['#F6F9F8', '#CFE3F3', '#07211F', '#007A55', '#00F7A9', '#EE254F'])}
COLS = [3, 4, 8, 13]
TW, TH = 420, 236
W = 40 + 4 * (TW + 16) + 133 + 40
H = 110 + 3 * (TH + 96)
im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
d.text((40, 24), 'AIMM · 4 LEVEL — TỜ SO MÀU (Việt chọn 1)', font=BOLD(40), fill=INK)
d.text((40, 76), 'Cùng 4 khung (tiêu đề · hero Level 1 · Level 3 prompt · chốt combo) + 1 khung 9:16, chỉ đổi bộ màu. Cảnh phim AI giữ màu điện ảnh riêng ở cả 3 bản.', font=AR(20), fill=MUTE)
for r, k in enumerate('ABC'):
    y = 110 + r * (TH + 96)
    name, sw = PALS[k]
    d.text((40, y + 6), name, font=ARB(26), fill=HI)
    sx = W - 40 - len(sw) * 120
    for i, h in enumerate(sw):
        c = tuple(int(h[j:j + 2], 16) for j in (1, 3, 5))
        d.rounded_rectangle((sx + i * 120, y + 4, sx + i * 120 + 34, y + 34), 6, fill=c, outline=(80, 80, 80))
        d.text((sx + i * 120 + 40, y + 10), h, font=AR(16), fill=INK)
    for i, c in enumerate(COLS):
        p = Image.open(os.path.join(SB, k, f'f{c:04d}.jpg')).convert('RGB').resize((TW, TH), Image.LANCZOS)
        im.paste(p, (40 + i * (TW + 16), y + 46))
    v = Image.open(os.path.join(SB, 'V' + k, 'f0001.jpg')).convert('RGB').resize((133, TH), Image.LANCZOS)
    im.paste(v, (40 + 4 * (TW + 16), y + 46))
im.save(os.path.join(OUT, 'AIMM4LV_TO-SO-MAU_A-B-C.jpg'), quality=90)
print('xong →', OUT)
