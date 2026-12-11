# tờ "thẻ nào đang dùng clip placeholder → cần thay footage gì" (TRAM 4 lần 9)
# usage: python -I sheet_placeholder.py <dir_frame> <out_dir>
import sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

D, OUT = sys.argv[1], sys.argv[2]
FB = ImageFont.truetype(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-BOLD.TTF'), 34)
FH = ImageFont.truetype(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-BOLD.TTF'), 27)
FT = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 23)
FN = ImageFont.truetype(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\Windows\Fonts\BRICOLAGEGROTESQUE_24PT-BOLD.TTF'), 30)
A, B = 'tram_ai_draft480_A.mp4', 'tram_ai_hd1080_B.mp4'
YEL, INK, GR, RD = (255, 212, 0), (7, 33, 31), (0, 122, 85), (216, 27, 67)

# (frame, tiêu đề đoạn, [(số, cx, cy, w, h, tiêu đề ô, đang dùng, cần thay, khung)])
ROWS = [
 (118, 'A-roll A1 · 2,2–4,3 s', [
  (1, 218, 300, 176, 176, 'Thẻ "Seedance 2.5 · chưa đẹp"', f'{A} (AE làm vỡ ô + mờ)',
   'clip gen bằng Seedance 2.5 mà kết quả XẤU (mặt méo, vỡ, sai tay…) → "model xịn chưa chắc video đẹp"', 'vuông 1:1')]),
 (368, 'A-roll A2 · 11,0–12,8 s', [
  (2, 350, 255, 324, 212, 'Thẻ "đẹp"', B, 'clip AI ĐẸP (nét, mặt chuẩn)', 'ngang ~3:2'),
  (3, 730, 255, 324, 212, 'Thẻ "xấu"', f'{A} (AE làm vỡ ô)', 'clip AI XẤU — cùng nhân vật / cảnh với ô 2 thì so sánh rõ nhất', 'ngang ~3:2')]),
 (505, 'MG2 cảnh 1 · 15,4–17,5 s · "ảnh input mờ → video kém"', [
  (4, 340, 912, 450, 470, 'Polaroid "ảnh input"', f'{B} (AE tự làm mờ dần)', 'ẢNH INPUT của nhân vật (ảnh nét, AE tự làm mờ) — hoặc đưa luôn ảnh mờ thật', '~1:1'),
  (5, 735, 1282, 450, 470, 'Polaroid "video"', f'{A} (AE làm vỡ ô)', 'VIDEO KÉM gen từ chính ảnh input mờ ở ô 4', '~1:1')]),
 (580, 'MG2 cảnh 2 · 18,3–19,9 s · "thiếu character sheet → mỗi cảnh 1 mặt"', [
  (6, 190, 1420, 300, 446, 'Thẻ cảnh 1', B, '3 cảnh cùng nhân vật gen KHÔNG có character sheet, mỗi cảnh ra 1 khuôn mặt khác', 'dọc ~2:3'),
  (7, 540, 1420, 300, 446, 'Thẻ cảnh 2', f'{A} (AE đổi màu)', '(cảnh 2 của bộ trên)', 'dọc ~2:3'),
  (8, 890, 1420, 300, 446, 'Thẻ cảnh 3', f'{A} (AE đổi màu)', '(cảnh 3 của bộ trên)', 'dọc ~2:3')]),
 (660, 'MG2 cảnh 3 · 19,5–22,4 s · "cùng 1 model, khác ảnh input"', [
  (9, 302, 1180, 446, 780, 'Ô "input nét" + ảnh nhỏ', B, 'video Seedance 2.5 gen từ ảnh input NÉT + chính ảnh input đó (ảnh nhỏ góc dưới)', 'ô 430×600 (~5:7)'),
  (10, 778, 1180, 446, 780, 'Ô "input mờ" + ảnh nhỏ', f'{A} (AE làm vỡ ô)', 'video Seedance 2.5 CÙNG PROMPT gen từ ảnh input MỜ + ảnh đó. Cặp 9–10: cùng model, cùng prompt, chỉ khác ảnh input', 'ô 430×600 (~5:7)')]),
 (970, 'MG4 Seedance · 29,5–33,1 s', [
  (11, 800, 1250, 356, 636, 'Clip mẫu Seedance 2.5', f'{B} (slow-mo 200 %)', 'clip Seedance 2.5 NHIỀU CẢNH mà mặt vẫn giữ ổn định ("giữ mặt tốt qua nhiều cảnh, gen tới 30 giây"), ≥ 3,6 s', 'dọc 9:16')]),
 (1060, 'MG4 Gemini Omni Flash 1.2 · 33,1–36,3 s', [
  (12, 280, 1250, 356, 636, 'Clip mẫu Omni Flash 1.2', f'{A} (cận mặt, slow-mo 160 %)', 'clip Omni Flash 1.2 nhân vật NÓI THOẠI TIẾNG VIỆT, thấy rõ khẩu hình, ≥ 3,2 s', 'dọc 9:16')]),
 (1170, 'MG4 Kling 4.0 · 36,3–40,5 s', [
  (13, 280, 1250, 356, 636, 'Clip mẫu Kling 4.0', f'{A} (slow-mo 200 %)', 'clip Kling 4.0 CHUYỂN ĐỘNG MẠNH (chạy, xoay người, camera bay), ≥ 4,2 s', 'dọc 9:16')]),
]

FW, FHH, PW, PAD = 450, 800, 720, 24
S = FW / 1080

def wrap(dr, text, font, width):
    out, line = [], ''
    for w in text.split(' '):
        t = (line + ' ' + w).strip()
        if dr.textlength(t, font=font) <= width: line = t
        else: out.append(line); line = w
    if line: out.append(line)
    return out

def row_img(fr, title, slots):
    im = cv2.imread(os.path.join(D, f'f{fr}.png'), cv2.IMREAD_UNCHANGED)
    im = (im.astype(np.float32) / (65535 if im.dtype == np.uint16 else 255) * 255).clip(0, 255).astype(np.uint8)[..., :3][..., ::-1]
    fimg = Image.fromarray(im).resize((FW, FHH), Image.LANCZOS)
    dr = ImageDraw.Draw(fimg)
    for n, cx, cy, w, h, *_ in slots:
        x0, y0, x1, y1 = (cx - w / 2) * S, (cy - h / 2) * S, (cx + w / 2) * S, (cy + h / 2) * S
        dr.rectangle([x0 - 1, y0 - 1, x1 + 1, y1 + 1], outline=(0, 0, 0), width=6)
        dr.rectangle([x0, y0, x1, y1], outline=YEL, width=4)
        r = 19; bx, by = x0 + 4, y0 + 4
        dr.ellipse([bx - r, by - r, bx + r, by + r], fill=YEL, outline=(0, 0, 0), width=2)
        dr.text((bx, by), str(n), font=FN, fill=(0, 0, 0), anchor='mm')
    panel = Image.new('RGB', (PW, FHH), (246, 249, 248)); dp = ImageDraw.Draw(panel)
    y = 18
    for ln in wrap(dp, title, FB, PW - 40): dp.text((20, y), ln, font=FB, fill=INK); y += 42
    y += 10
    for n, cx, cy, w, h, ten, dung, can, khung in slots:
        dp.ellipse([20, y, 58, y + 38], fill=YEL, outline=(0, 0, 0), width=2); dp.text((39, y + 19), str(n), font=FN, fill=(0, 0, 0), anchor='mm')
        dp.text((72, y + 4), ten, font=FH, fill=INK); y += 46
        for lab, val, col in (('Đang dùng:', dung, RD), ('Cần thay:', can, GR), ('Khung hiển thị:', khung, (90, 110, 106))):
            lw = dp.textlength(lab + ' ', font=FT); dp.text((72, y), lab, font=FT, fill=col)
            ls = wrap(dp, val, FT, PW - 92 - lw)
            for k, ln in enumerate(ls): dp.text((72 + lw, y), ln, font=FT, fill=INK); y += 29
        y += 16
    if y > FHH: print('CANH BAO panel tran', fr, y)
    row = Image.new('RGB', (FW + PW + PAD * 3, FHH + PAD), (255, 255, 255))
    row.paste(fimg, (PAD, PAD // 2)); row.paste(panel, (FW + PAD * 2, PAD // 2))
    return row

def sheet(rows, name, head):
    imgs = [row_img(*r) for r in rows]
    W = imgs[0].width; Hh = 110
    sh = Image.new('RGB', (W, Hh + sum(i.height for i in imgs) + PAD), (255, 255, 255)); ds = ImageDraw.Draw(sh)
    ds.text((PAD, 22), head, font=FB, fill=INK)
    ds.text((PAD, 66), 'Khung vàng = ô đang dùng clip placeholder. Việt gửi footage theo SỐ, mình thay vào AE rồi render lại.', font=FT, fill=(90, 110, 106))
    y = Hh
    for i in imgs: sh.paste(i, (0, y)); y += i.height
    p = os.path.join(OUT, name); sh.save(p, quality=90); print(p, sh.size)

os.makedirs(OUT, exist_ok=True)
sheet(ROWS[:5], 'TRAM4_lan9_PLACEHOLDER_1-10_A-roll-MG2.jpg', 'TRAM 4 · lần 9 · ô placeholder cần thay (1/2): A-roll + MG2')
sheet(ROWS[5:], 'TRAM4_lan9_PLACEHOLDER_11-13_MG4.jpg', 'TRAM 4 · lần 9 · ô placeholder cần thay (2/2): MG4 clip mẫu model')
