# TRAM 5 · Phase 2 · ghép THẺ LAYOUT MG (11 khung, theo thứ tự thời gian) + chú thích animation dự kiến → 2 trang jpg duyệt trên điện thoại
# chạy: venv-vision python -I -X utf8 p2_the_layout.py <thư mục SF png> <out_dir>
import sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
FD = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts"
FB = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-BOLD.TTF"), 30)
FT = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF"), 23)
ORDER = [
 ("T1_hello-tram", "T1 · 7,97–10,47 · DROP", "Drop nhạc 7,97: thẻ tròn Trâm nở ra từ tâm trên trời mây trôi; sticker \"Trâm\" đóng dấu xoay, chip MagentX trượt vào, sao lấp lánh xoay; \"Trâm · MagentX\" marker quét."),
 ("MG1a_xin-prompt", "MG1a · 10,47–13,2", "Feed video đẹp trồi lên, tim nảy; khung bình luận trượt lên từ dưới, dòng \"xin prompt ạ\" của Trâm gõ từng chữ + nền mint; comment khác bật lần lượt."),
 ("MG1b_paste-gen", "MG1b · 13,2–15,3", "Cảnh THẬT của Trâm (TikTok ep9) zoom vào màn prompt; toast \"đã dán prompt\" thả xuống ở \"paste vào\"; con trỏ bấm Generate (nảy) ở \"bấm gen\" + vòng loading."),
 ("MG1c_gen-hoai", "MG1c · 15,3–17,5", "Video gốc + dấu tích trượt vào; 4 bản \"mình gen\" bật lần lượt, mỗi cái hỏng một kiểu (vỡ ô, mờ, sai khung) + dấu X đóng dấu; bong bóng Trâm ôm đầu (cảnh thật ep15) bật lên; marker đỏ slam."),
 ("MG2a_don-thuoc", "MG2a · 18,4–21,9", "Tờ đơn thuốc rơi xuống xoay nhẹ; từng dòng hiện theo lời: \"người khác\" → \"ảnh input khác\" → \"nhân vật khác\", mỗi dòng đóng dấu X đỏ."),
 ("MG2b_khong-khoi", "MG2b · 21,9–23,2", "Tờ đơn lùi lại + nghiêng; dấu đỏ \"KHÔNG KHỎI\" đập xuống (to → nhỏ + rung); marker đỏ \"khỏi được?\" pound."),
 ("T2_tu-viet", "T2 · 23,2–25,03", "Thẻ tròn Trâm nở lại trên trời mây; ô prompt trống trượt lên, con trỏ nháy, cây bút vẽ 1 nét; marker \"viết sao cho đúng?\" quét."),
 ("MG3a_brief", "MG3a · 27,4–30,6", "Chip AI Media Mastery rơi xuống; thẻ \"PROMPT = brief\" mở như tài liệu (header đen trượt xuống, các hàng DIỄN VIÊN / QUAY PHIM / ÁNH SÁNG… hiện lần lượt, chi tiết mờ); clapper đập."),
 ("MG3b_ekip", "MG3b · 30,6–34,9", "3 thẻ vai trồi lên đúng lời: diễn viên (30,6) → quay phim (32,0) → ánh sáng (33,5); thẻ đang nói chuyển tối + mint, chip tầng ACTING / CAMERA / LIGHTING bật + dấu tích."),
 ("MG4_2-output", "MG4 · 38,8–43,0", "Ảnh input + bối cảnh rơi xuống, chip \"cùng 1 ảnh input\"; 2 nhánh tự vẽ xuống 2 video: trái \"prompt đi xin\" (placeholder) ở \"đi xin\", phải \"prompt phân tầng\" (OUTPUT ĐẸP) ở \"phân tầng\"."),
 ("MG5_14-tang", "MG5 · 44,27–47,07", "Xấp 14 tầng (02–15 của tài liệu, chi tiết mờ) đổ xuống xếp chồng thật nhanh; số đếm 1 → 14 rồi slam; avatar anh Hiếu + chip bật; marker \"14 tầng\" đúng lúc nói (46,1)."),
]
TW, TH, CH, COLS = 405, 720, 270, 3
pages = [ORDER[:6], ORDER[6:]]
for pi, sub in enumerate(pages):
    rows = (len(sub) + COLS - 1) // COLS
    im = Image.new("RGB", (COLS * TW + (COLS + 1) * 16, 150 + rows * (TH + CH + 16)), (10, 18, 20)); d = ImageDraw.Draw(im)
    d.text((16, 22), f"TRAM 5 · PHASE 2 · THẺ LAYOUT MG {pi + 1}/2", font=FB, fill=(0, 247, 169))
    for j, ln in enumerate(textwrap.wrap("Nền xen kẽ trắng ngà / trời mây (DNA TRAM 4), chữ Bricolage + marker, UI vẽ lại theo tài liệu 14 tầng (chi tiết mờ). Vào/ra MG lớn bằng chữ X MagentX (mask như Phase 1); trong 1 MG nối bằng match cut / thẻ biến hình.", 100)):
        d.text((16, 62 + j * 28), ln, font=FT, fill=(170, 190, 190))
    for i, (k, t, desc) in enumerate(sub):
        x = 16 + (i % COLS) * (TW + 16); y = 150 + (i // COLS) * (TH + CH + 16)
        fr = Image.open(os.path.join(src, f"SF6_{k}.png")).convert("RGB").resize((TW, TH), Image.LANCZOS); im.paste(fr, (x, y))
        d.rectangle([x, y + TH, x + TW, y + TH + CH], fill=(20, 32, 34)); d.text((x + 12, y + TH + 10), t, font=FB, fill=(255, 255, 255))
        yy = y + TH + 52
        for ln in textwrap.wrap(desc, 33): d.text((x + 12, yy), ln, font=FT, fill=(205, 220, 216)); yy += 29
    p = os.path.join(out, f"TRAM5_P2-lan1_THE-LAYOUT-MG_{pi + 1}.jpg"); im.save(p, quality=90); print(p, im.size)
