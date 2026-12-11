import sys, os
from PIL import Image, ImageDraw, ImageFont
d, out = sys.argv[1], sys.argv[2]
caps = [("01 · bar 1–2 · hook", "trục 5 tool, đốm sáng chạy (hổ phách)"), ("02 · bar 3–4 · generate lần thứ 47", "kim nhảy theo click, credit tụt · TEST"), ("03 · bar 5 · bật đèn", "chớp hổ phách ↔ teal, kim quét đổi câu · TEST"),
        ("04 · bar 6 · khối kính xuất hiện", "khung hình kính 3D, cạnh khắc \"quy trình\" · TEST"), ("05 · bar 7 · cận cảnh", "cầu sáng nhập vào kính = bật đèn · TEST"), ("06 · bar 8 · tua lại", "khối tách thành 4 lớp quyết định · TEST"),
        ("07 · bar 9–12 · 4 bước", "mỗi bước 1 lớp kính + panel UI nghiêng"), ("08 · bar 13 · showcase", "bảng danh sách nghiêng, không hình người"), ("09 · bar 14–15 · câu của Hiếu", "chỉ chữ, câu chốt to, không ảnh"),
        ("10 · bar 16–17 · lộ trình", "4 level nối về 1 điểm"), ("11 · bar 18–20 · level 1 + giá", "số lớn có vòng chấm"), ("12 · bar 21–24 · CTA", "lockup + nút + con trỏ \"bạn\" click")]
TW, TH, CAP, PAD, cols = 400, 711, 74, 10, 6
f1 = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 19); f2 = ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", 16); f3 = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 30)
rows = 2; HEAD = 70
sh = Image.new("RGB", (cols * (TW + PAD) + PAD, HEAD + rows * (TH + CAP + PAD) + PAD), (8, 14, 16)); dr = ImageDraw.Draw(sh)
dr.text((PAD + 4, 18), "BẬT ĐÈN v03 · styleframe 12 cảnh · bám ref 2 (Secureframe) · không dùng hình Ayni / anh Hiếu · 13/11   (chữ xanh \"TEST\" = cảnh đã có chuyển động trong bản test 8 s)", font=f3, fill=(213, 245, 18))
for i in range(12):
    im = Image.open(os.path.join(d, "f%04d.png" % i)).convert("RGB").resize((TW, TH), Image.LANCZOS)
    x = PAD + (i % cols) * (TW + PAD); y = HEAD + (i // cols) * (TH + CAP + PAD); sh.paste(im, (x, y))
    dr.text((x + 2, y + TH + 8), caps[i][0], font=f1, fill=(255, 255, 255)); dr.text((x + 2, y + TH + 36), caps[i][1], font=f2, fill=(61, 245, 192) if "· TEST" in caps[i][1] else (160, 190, 185))
sh.save(out, quality=90); print(out, sh.size, round(os.path.getsize(out) / 1e6, 2), "MB")
