# AIMM 4 LEVEL — tờ "cảnh từng người" (ref 120 ↔ cảnh của mình) để Việt chọn quần áo + bảng credit.
# Chạy: venv-depth\Scripts\python.exe -I -X utf8 aimm4lv_casting.py <out_dir>
import os, sys
from PIL import Image, ImageDraw, ImageFont

REF = r'G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\refs\120_bohdan-launch-video-sume-director-studio'
FD = r'C:\Users\ceomg\viet-work\aimm4lv\pub\fonts'
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

PAPER, INK, MINT_T, MINT, RED, GREY, WHITE = (246, 249, 248), (7, 33, 31), (0, 122, 85), (0, 247, 169), (238, 37, 79), (95, 108, 106), (255, 255, 255)
F = lambda w, s: ImageFont.truetype(os.path.join(FD, f'BRICOLAGEGROTESQUE_24PT-{w}.TTF'), s)

SHEETS = {0: ('sheet-00-14s.jpg', 210.5, 118), 14: ('sheet-14-28s.jpg', 210.5, 118), 28: ('sheet-28-43s.jpg', 205, 115)}
_cache = {}
def tile(t0, t):
    fn, tw, th = SHEETS[t0]
    if fn not in _cache: _cache[fn] = Image.open(os.path.join(REF, fn)).convert('RGB')
    i = round((t - t0) * 3); c, r = i % 6, i // 6
    x, y = c * tw, r * th
    return _cache[fn].crop((round(x) + 1, round(y) + 1, round(x + tw) - 1, round(y + th) - 1))

def wrap(d, text, font, maxw):
    out = []
    for para in text.split('\n'):
        line = ''
        for w in para.split(' '):
            tst = (line + ' ' + w).strip()
            if d.textlength(tst, font=font) <= maxw: line = tst
            else:
                if line: out.append(line)
                line = w
        out.append(line)
    return out

def para(d, x, y, text, font, fill, maxw, lh):
    for ln in wrap(d, text, font, maxw):
        d.text((x, y), ln, font=font, fill=fill); y += lh
    return y

def pill(d, x, y, txt, bg, fg, font):
    w = d.textlength(txt, font=font)
    d.rounded_rectangle((x, y, x + w + 20, y + 30), 15, fill=bg)
    d.text((x + 10, y + 3), txt, font=font, fill=fg)

L, W = 84, 1752

def header(d, title, sub, tag=None):
    d.text((L, 34), title, font=F('EXTRABOLD', 50), fill=INK)
    if tag:
        tw = d.textlength(title, font=F('EXTRABOLD', 50))
        pill(d, L + tw + 24, 50, tag, MINT, INK, F('BOLD', 20))
    d.text((L, 100), sub, font=F('MEDIUM', 25), fill=GREY)

def person_page(fn, title, sub, tiles, boxes, tag=None):
    im = Image.new('RGB', (1920, 1080), PAPER); d = ImageDraw.Draw(im)
    header(d, title, sub, tag)
    n = len(tiles); cols = n if n <= 5 else 4
    TW = min(560, int((W - (cols - 1) * 24) / cols)); TH = int(TW * 9 / 16)
    y = 158; rows = (n + cols - 1) // cols
    big = rows == 1
    cf = F('MEDIUM', 21 if big else 19); clh = 27 if big else 24
    rowh = []
    for r in range(rows):
        ml = max(len(wrap(d, tl[3], cf, TW)) for tl in tiles[r * cols:(r + 1) * cols])
        rowh.append(TH + 40 + clh * ml + 14)
    for i, (t0, t, sid, desc) in enumerate(tiles):
        c, r = i % cols, i // cols
        x, yy = L + c * (TW + 24), y + sum(rowh[:r])
        im.paste(tile(t0, t).resize((TW, TH), Image.LANCZOS), (x, yy))
        d.rectangle((x, yy, x + TW, yy + TH), outline=INK, width=2)
        pill(d, x + 8, yy + 8, f'REF {t:.1f}s', RED, WHITE, F('BOLD', 18))
        d.text((x, yy + TH + 8), sid, font=F('BOLD', 22), fill=MINT_T)
        para(d, x, yy + TH + 36, desc, cf, INK, TW, clh)
    y = y + sum(rowh) + 4
    # hộp chữ: tối đa 3 cột / hàng
    bf, hf = F('MEDIUM', 24 if big else 21), F('BOLD', 25 if big else 22)
    blh = 31 if big else 27
    i = 0
    while i < len(boxes):
        row = boxes[i:i + 3]; k = len(row)
        bw = (W - (k - 1) * 24) / k
        hs = [40 + blh * len(wrap(d, b[1], bf, bw - 32)) + 16 for b in row]
        h = max(hs)
        for j, (hd, body, col) in enumerate(row):
            x = L + j * (bw + 24)
            d.rounded_rectangle((x, y, x + bw, y + h), 14, fill=WHITE, outline=col, width=3)
            d.text((x + 16, y + 10), hd, font=hf, fill=col)
            para(d, x + 16, y + 44, body, bf, INK, bw - 32, blh)
        y += h + 16; i += 3
    if y > 1080: print('!! tràn trang', fn, y)
    im.save(os.path.join(OUT, fn), quality=92)

# ---------------- TRANG 0: tổng ----------------
def overview():
    im = Image.new('RGB', (1920, 1080), PAPER); d = ImageDraw.Draw(im)
    header(d, 'AIMM · 4 LEVEL — 5 người, mỗi người 1 tính năng (y ref 120)',
           'ref dùng 5 diễn viên khác nhau, mỗi tính năng 1 người → mình giữ y công thức đó, mỗi level 1 gương mặt')
    C = {'N1': (11, 79, 74), 'N2': (0, 168, 120), 'N3': RED, 'N4': (214, 150, 40), 'N5': (108, 99, 217), 'PH': (60, 60, 60), 'UI': (200, 214, 211)}
    segs = [(0, 3.7, 'N1', 'HOOK', 'ref 0–3,7'), (3.7, 6.7, 'UI', 'logo/tựa', 'ref 4–6,5'), (6.7, 11.7, 'N1', 'LEVEL 1', 'ref 6,7–11,7'),
            (12, 16.3, 'N2', 'LEVEL 2', 'ref 12–16,3'), (16.5, 24, 'N3', 'LEVEL 3', 'ref 21,3–29'), (24, 28.5, 'N4', 'L4 · ánh sáng', 'ref 16,5–21'),
            (28.5, 32, 'N5', 'L4 · cảm xúc', 'ref 29,3–33'), (32, 36, 'PH', 'L4 · phim', 'ref 33,4–37,7'), (36, 43, 'UI', 'giá 4 level · combo', 'ref 38–39,7'), (43, 46, 'UI', 'logo', 'ref 40–43')]
    px = W / 46; y0 = 150
    d.text((L, y0), 'TIMELINE ~46 s (mốc tạm, đo lại theo nhạc Suno)', font=F('BOLD', 22), fill=INK)
    yb = y0 + 66
    for a, b, k, lab, rl in segs:
        x0, x1 = L + a * px, L + b * px - 3
        d.rounded_rectangle((x0, yb, x1, yb + 64), 8, fill=C[k])
        fg = INK if k == 'UI' else WHITE
        d.text((x0 + 8, yb + 6), k if k not in ('UI', 'PH') else ('AE' if k == 'UI' else 'PHIM'), font=F('EXTRABOLD', 20), fill=fg)
        d.text((x0 + 8, yb + 34), lab, font=F('MEDIUM', 17), fill=fg)
        d.text((x0 + 2, yb + 70), rl, font=F('MEDIUM', 15), fill=GREY)
    for s in range(0, 47, 5):
        d.text((L + s * px - 6, yb - 22), f'{s}s', font=F('MEDIUM', 15), fill=GREY)
    # bảng người
    y = yb + 112
    d.text((L, y), 'AI ĐÓNG GÌ', font=F('BOLD', 22), fill=INK); y += 34
    people = [('N1', 'Nhân vật chính', 'hook rơi + LEVEL 1 góc máy + diorama', '~8 s', '1 bộ đồ', 'ref: cô gái áo đen'),
              ('N2', 'Creator / seller', 'LEVEL 2 · 1 sản phẩm × 5 tuyến content', '~4 s', '1 bộ đồ', 'ref: anh áo khoác xanh'),
              ('N3', 'Brand', 'LEVEL 3 · 1 brief → 3 phiên bản', '~5 s', '1 gốc + 3 bộ', 'ref: anh bomber → hiệp sĩ'),
              ('N4', 'Ánh sáng', 'LEVEL 4 · Làm chủ ánh sáng (3 kiểu sáng)', '~4,5 s', '1 bộ đồ', 'ref: anh kính đen'),
              ('N5', 'Cảm xúc', 'LEVEL 4 · Đạo diễn cảm xúc (bánh xe)', '~3,5 s', '1 bộ đồ', 'ref: cô gái xe buýt')]
    for k, role, what, st, outfit, rf in people:
        d.rounded_rectangle((L, y, L + 54, y + 38), 8, fill=C[k]); d.text((L + 9, y + 6), k, font=F('EXTRABOLD', 21), fill=WHITE)
        d.text((L + 70, y + 6), role, font=F('BOLD', 22), fill=INK)
        d.text((L + 290, y + 7), what, font=F('MEDIUM', 21), fill=INK)
        d.text((L + 800, y + 7), st, font=F('BOLD', 21), fill=MINT_T)
        d.text((L + 900, y + 7), outfit, font=F('MEDIUM', 21), fill=INK)
        d.text((L + 1060, y + 7), rf, font=F('MEDIUM', 21), fill=GREY)
        y += 48
    d.text((L, y + 4), 'Gộp được N4 + N5 thành 1 người (cả 2 đều Level 4) → tối thiểu 4 người. Phim L4 = phim thật của anh Hiếu (0 credit).', font=F('MEDIUM', 20), fill=GREY)
    # credit
    y += 52
    d.text((L, y), 'CREDIT CẦN (character sheet Việt lo · UI, X 3D, giá, logo làm bằng AE = 0)', font=F('BOLD', 22), fill=INK); y += 36
    rows = [('Ảnh khung đầu = bối cảnh + nhân vật (Seedream 5.0 Pro, ~36 ảnh kể cả làm lại)', '90'),
            ('Video draft 480p — 21 shot × 4–6 s = 87 s × 3', '261'),
            ('Draft làm lại (~50 % số shot)', '130'),
            ('Final 1080p — 14 shot full khung = 58 s × 16', '928'),
            ('Final 720p — 7 shot nhỏ / trong thẻ / lướt nhanh = 29 s × 7', '203'),
            ('Dự phòng (bản 9:16 cắt hỏng, gen lại)', '88')]
    for lab, v in rows:
        d.text((L, y), lab, font=F('MEDIUM', 21), fill=INK)
        d.text((L + 980 - d.textlength(v, font=F('BOLD', 21)), y), v, font=F('BOLD', 21), fill=INK); y += 30
    d.line((L, y + 2, L + 980, y + 2), fill=INK, width=2)
    d.text((L, y + 8), 'TỔNG', font=F('EXTRABOLD', 24), fill=INK)
    d.text((L + 980 - d.textlength('1.700', font=F('EXTRABOLD', 24)), y + 8), '1.700', font=F('EXTRABOLD', 24), fill=RED)
    d.text((L + 1040, y - 150), 'Mỗi đợt gen: báo prompt + ảnh ref + credit,\nViệt duyệt rồi mới bấm.\nSau mỗi đợt báo số đã tiêu;\nchạm 1.700 thì dừng hỏi.', font=F('MEDIUM', 21), fill=GREY, spacing=8)
    im.save(os.path.join(OUT, 'AIMM4LV_P0-lan3_0_TONG.jpg'), quality=92)

overview()

person_page('AIMM4LV_P0-lan3_1_NGUOI-1.jpg', 'NGƯỜI 1 · nhân vật chính', 'HOOK + LEVEL 1 · ~8 s trên hình · y cô gái áo đen của ref (0:00–0:11,7) · mặc NGUYÊN 1 BỘ cho mọi cảnh', [
    (0, 0.33, 'H1 · không có N1', 'phố trung tâm trời âm u, đám đông ngước nhìn, chỉ tay lên'),
    (0, 1.33, 'H2 · N1 nhỏ xíu', 'máy ngửa thẳng giữa các toà kính, chấm người rơi trên nền trời trắng'),
    (0, 2.0, 'H3 · rơi về phía máy', 'ống góc rộng sát mặt, 2 tay vươn chạm ống kính, tóc bay, mặt phấn khích'),
    (0, 3.0, 'H4 · lộ phim trường', 'máy lùi: N1 treo cáp trước tường LED, cần cẩu, ê-kíp; X MagentX 3D bay vào'),
    (0, 7.67, 'L1a · khung ngắm', 'studio trắng vô cực, toàn thân QUAY LƯNG, tay cầm phụ kiện mint sau lưng'),
    (0, 9.0, 'L1b · cận', 'cận mặt chính diện, 2 tay luồn trong tóc, phụ kiện mint lộ ở tay'),
    (0, 9.67, 'L1c · fisheye', 'máy trên cao chúc xuống, ống mắt cá, N1 ngước nhìn, 1 tay vươn lên máy'),
    (0, 11.0, 'L1d · diorama', 'N1 nhỏ đứng trên khối sàn nổi (mặt cắt đất) giữa nền trắng, máy xoay quanh'),
], [
    ('REF MẶC', 'Áo croptop đen khoét dây, quần cargo đen ống rộng, băng tay đen, vòng cổ bạc. Con rắn XANH DƯƠNG (màu thương hiệu Sume) quấn tay ở các cảnh studio.', RED),
    ('VIỆT CHỌN (gợi ý)', 'Cả bộ ĐEN dáng rõ: áo ôm + quần ống rộng / cargo, giày đen. Thêm 1 món MÀU MINT #00F7A9 cầm / quấn tay thay con rắn (khăn lụa, găng, tai nghe…). Tóc để bay được.', MINT_T),
    ('TRÁNH', 'Trắng / kem (chìm vào studio trắng). Váy (cảnh rơi + treo cáp). Hoạ tiết nhỏ, kẻ sọc, chữ / logo trên áo (AI làm nhoè, nháy).', INK),
], tag='nhiều cảnh nhất')

person_page('AIMM4LV_P0-lan3_2_NGUOI-2.jpg', 'NGƯỜI 2 · creator / seller', 'LEVEL 2 · ~4 s · y anh áo xanh "ONE ACTOR. / ANY SCENE." của ref (0:12–0:16,3) · CÙNG 1 dáng ngồi, CÙNG sản phẩm, đổi 5 bối cảnh', [
    (0, 12.33, 'L2a · "MỘT SẢN PHẨM."', 'UGC: phòng ngủ / bàn trang điểm, nắng cửa sổ; ngồi chính diện, 2 tay cầm sản phẩm trước ngực'),
    (0, 13.67, 'L2b · "MỌI TUYẾN CONTENT."', 'Unbox: bàn có hộp sản phẩm đang mở, cùng dáng ngồi y hệt'),
    (14, 15.0, 'L2c · trong thẻ', 'Problem–Solution: vd trước gương phòng tắm; thẻ nằm trên chữ nền PERFORMANCE'),
    (14, 15.67, 'L2d · trong thẻ', 'Product proof: bàn studio sáng sạch, sản phẩm nổi'),
    (14, 16.0, 'L2e · bung khung', 'Daily lifestyle: quán cà phê vỉa hè nắng chiều → chuyển sang Level 3'),
], [
    ('REF MẶC', 'Áo khoác MÀU XANH DƯƠNG đặc (đúng màu thương hiệu Sume), quần jeans, giày thể thao. Một khối màu nhận ra ngay ở mọi bối cảnh, kể cả khi thu nhỏ trong thẻ.', RED),
    ('VIỆT CHỌN (gợi ý)', 'Áo khoác / sơ mi khoác ngoài 1 MÀU ĐẶC NỔI: xanh teal đậm (MagentX) hoặc đỏ #EE254F. Quần jeans / kaki trơn. Giữ nguyên ở cả 5 cảnh.', MINT_T),
    ('TRÁNH', 'Đen / xám (lẫn vào bối cảnh). Trùng màu với sản phẩm. Hoạ tiết, chữ, logo trên áo.', INK),
    ('SẢN PHẨM', 'Gen 1 sản phẩm nhãn MagentX (tượng trưng), dùng chung cho Level 2 + Level 3. Đề xuất: chai serum thuỷ tinh nhãn mint. Việt đổi được.', MINT_T),
])

person_page('AIMM4LV_P0-lan3_3_NGUOI-3.jpg', 'NGƯỜI 3 · brand', 'LEVEL 3 · ~5 s · y anh áo bomber "Same scene in 3 versions" của ref (0:21,3–0:29) · đứng y 1 dáng, chỉ đổi đồ + bối cảnh + ánh sáng', [
    (14, 21.67, 'L3a · bản gốc', 'phòng khách xám hiện đại, đứng toàn thân chính diện, tay cầm sản phẩm MagentX'),
    (14, 23.33, 'UI · thanh prompt', '"Cùng cảnh này · 3 phiên bản đúng nhận diện: Catalog · Product film · TVC" (AE)'),
    (14, 24.33, 'UI · bấm Generate', 'nút gợn → cảnh hoá kính (AE)'),
    (14, 25.0, 'L3b · bản 1 full khung', 'ref: hoá hiệp sĩ trung cổ. Mình: bản TVC đổi đồ + bối cảnh, cùng dáng'),
    (14, 27.0, 'L3c + L3d · 3 thẻ', '3 phiên bản xoè ra trên nền trời: Catalog · Product film · TVC'),
], [
    ('REF MẶC', 'Gốc: bomber xanh rêu tối, jeans sáng, dây đeo chéo ĐỎ, giày. 3 phiên bản đổi hẳn đồ: áo giáp hiệp sĩ · bộ đồ vàng · áo khoác tối trong cảnh đêm.', RED),
    ('VIỆT CHỌN — 4 bộ', 'Gốc: đồ thường ngày tối màu + 1 chi tiết đỏ nhỏ.\n1. Catalog: studio trắng / mint, đồ sáng màu chỉn chu.\n2. Product film: đêm mưa neon, áo khoác da / dạ đen.\n3. TVC: bối cảnh Tết đỏ vàng, áo dài / đồ lễ hội.', MINT_T),
    ('TRÁNH', 'Bộ gốc quá đẹp (phải "thường" để bản AI bật lên). 3 phiên bản cùng tông màu (thẻ nhỏ phải nhìn ra 3 thế giới khác nhau).', INK),
    ('SHEET', 'Sheet mặt + bộ gốc là đủ. 3 phiên bản: chỉ cần 3 ảnh trang phục (không cần sheet đủ 3 panel).', MINT_T),
])

person_page('AIMM4LV_P0-lan3_4_NGUOI-4.jpg', 'NGƯỜI 4 · ánh sáng', 'LEVEL 4 · ~4,5 s · y anh kính đen "SHAPE THE LIGHT" của ref (0:16,5–0:21) · cùng người, 3 kiểu sáng; dòng chữ 2 đổi màu theo sáng', [
    (14, 17.33, 'L4a · sáng TEAL', '"LÀM CHỦ / ÁNH SÁNG." · nền tối trơn, trung cảnh, nhún theo nhạc'),
    (14, 18.67, 'L4b · sáng TRUNG TÍNH', 'nền xám, trung cận, nói / ra dấu về máy'),
    (14, 20.33, 'L4c · sáng VÀNG ẤM', 'macro cận môi / kính / tay chạm mặt, nắng hổ phách'),
], [
    ('REF MẶC', 'Áo thun đen in chữ + áo dài tay trắng bên trong, kính râm tráng gương ôm mặt, dây chuyền bạc, khuyên tai, răng grillz. Toàn đồ BẮT SÁNG: đổi màu sáng là thấy ngay trên kính + kim loại.', RED),
    ('VIỆT CHỌN (gợi ý)', 'Áo tối trơn (đen / than), 2–3 món kim loại / tráng gương: kính tráng gương, dây chuyền, đồng hồ, nhẫn, khuyên bạc. Lớp tay áo sáng bên trong cũng được (bắt màu teal / vàng đẹp).', MINT_T),
    ('TRÁNH', 'Đồ lì từ đầu tới chân (đổi sáng không thấy khác). Trắng toàn thân (cháy sáng). Hoạ tiết nhỏ.', INK),
])

person_page('AIMM4LV_P0-lan3_5_NGUOI-5.jpg', 'NGƯỜI 5 · cảm xúc', 'LEVEL 4 · ~3,5 s · y cô gái xe buýt "Direct the emotion" của ref (0:29,3–0:33) · 1 shot liền, bánh xe chọn ô nào mặt đổi theo', [
    (28, 29.67, 'L4d · "Đạo diễn / cảm xúc."', 'xe buýt đêm, ghế cạnh cửa kính, đèn phố nhoè; trung cận 3/4, mặt lo lắng'),
    (28, 31.33, 'chọn "Giận"', 'bánh xe kính quanh mặt, ô đỏ sáng → mặt giận'),
    (28, 32.33, 'chọn "Khó chịu"', 'nhăn mặt, nhìn sang'),
    (28, 33.0, 'chọn "Vui"', 'ô xanh → cười'),
], [
    ('REF MẶC', 'Áo đen ôm có chi tiết đỏ nhỏ, tai nghe dây trắng, tóc gọn ra sau. Mặt lộ hoàn toàn để diễn.', RED),
    ('VIỆT CHỌN (gợi ý)', 'Áo tối trơn (có thể 1 chi tiết đỏ nhỏ), tai nghe dây, tóc buộc / vén gọn, trang điểm nhẹ.', MINT_T),
    ('TRÁNH', 'Kính, mũ, mái che mắt (cần thấy rõ mắt + miệng). Khuyên / vòng to. Đồ sáng màu (cảnh đêm).', INK),
    ('DIỄN', '1 shot liền ~6 s: lo lắng → giận → khó chịu → cười. Gộp với Người 4 được: cùng 1 người đóng cả 2 cảnh Level 4.', MINT_T),
])

person_page('AIMM4LV_P0-lan3_6_PHIM-ANH-HIEU.jpg', 'PHIM ANH HIẾU · Cinematic AI Film', 'LEVEL 4 · ~4 s · thay cảnh võ đường của ref (0:33,4–0:39,7) · 0 credit · clip này còn nằm trong viên pill cạnh giá', [
    (28, 33.67, 'P1 · toàn cảnh', 'bối cảnh đẹp nhất, người nhỏ trong khung, máy đang chạy'),
    (28, 34.33, 'P2 · macro', 'cận tay / đạo cụ đang làm 1 động tác (ref: rút kiếm)'),
    (28, 36.67, 'P3 · cú đỉnh', 'khoảnh khắc hành động / cảm xúc mạnh nhất (ref: chém cột)'),
    (28, 38.67, 'giá · pill', 'P1 hoặc P3 chạy trong pill cạnh giá Level 4 (AE)'),
], [
    ('CẦN TỪ PHIM', '3 đoạn, mỗi đoạn ≥ 3 s: toàn cảnh · macro tay / đạo cụ · cú hành động. 16:9, ≥ 1080p, bản xuất gốc, không phụ đề / watermark, chủ thể gần giữa khung (để cắt 9:16). Kèm tên phim + năm.', MINT_T),
    ('NẾU PHIM KHÔNG HỢP', 'Gen như ref với Người 1 (cùng bộ đồ đen): 3 shot × 4 s, draft + 1080p ≈ 230 credit, NGOÀI khoán 1.700 → phải bớt chỗ khác hoặc Việt duyệt thêm.', RED),
    ('ĐÃ BỎ', 'Bánh xe 5 skill ở storyboard lần 2 → đổi thành bánh xe cảm xúc như ref. 5 skill (Art Direction · Storytelling · VFX · Cinematic AI Film · Premium AI TVC) thành chip nhỏ trong chữ Level 4.', INK),
])
print('xong →', OUT)
