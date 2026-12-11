# TRAM 5 · Phase 2 · THẺ LAYOUT MG LẦN 2 (11 khung SF7_, theo thứ tự thời gian) + chú thích animation dự kiến → 2 trang jpg duyệt trên điện thoại
# chạy: venv python -I -X utf8 p2v2_the_layout.py <thư mục SF png> <out_dir>
import sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
FD = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts"
FB = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-BOLD.TTF"), 30)
FT = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF"), 23)
ORDER = [
 ("T1_poster", "T1 · 7,97–10,47 · DROP", "Kiểu poster danh bạ iOS: chữ \"Trâm\" khổng lồ pound lên từ dưới (motion blur), thẻ tròn Trâm nở ra đè lên chân chữ. Mask đo lại theo tâm thật của vòng tròn → hết viền đen. Pill \"đến từ MagentX\" trượt lên, chữ X xoay vào."),
 ("MG1a_tiktok", "MG1a · 10,47–13,2", "UI TikTok thật: video đẹp đang phát → ngón tay chạm icon bình luận (gợn) → khung bình luận trượt lên ~70 % màn có đà. Dòng \"xin prompt ạ\" của Trâm gõ từng chữ trên nền mint, các comment xin prompt khác bật lần lượt."),
 ("MG1b_higgsfield", "MG1b · 13,2–15,3", "UI Higgsfield Create Video (vẽ lại): con trỏ dán → 5 dòng prompt xin được (toàn từ khoá) đổ vào ô Prompt + toast \"đã dán prompt\". Con trỏ trượt xuống bấm Generate (36 credit) (nút nhún + gợn)."),
 ("MG1c_history", "MG1c · 15,3–17,5", "Trang History, bỏ mặt Trâm: video gốc ghim trên cùng; 6 bản gen bật theo nhịp, bản nào cũng gắn tag đỏ \"không giống\" (vỡ ô, mờ, sai khung, bạc màu). Credit đếm tụt 36 → 4, bản cuối vẫn đang quay vòng."),
 ("MG2a_lo-thuoc", "MG2a · 18,4–21,9", "Lọ thuốc nhãn tối giản (ref Pinterest nhãn Rx): lọ trượt lên giữa khung, nhãn in từng dòng theo lời: bệnh nhân \"người khác\" (đỏ) → thành phần của họ: ảnh input / nhân vật / bối cảnh → cách dùng \"copy y chang\"; tag đỏ đóng dấu."),
 ("MG2b_do-tran", "MG2b · 21,9–23,2", "Nối từ MG2a: lọ nghiêng rồi ngã nằm ngang, viên nang mang từ khoá prompt đi xin (cinematic, 8k, masterpiece…) đổ tràn ra sàn, nảy rồi nằm yên. Marker đỏ \"khỏi được?\" pound."),
 ("T2_composer", "T2 · 23,2–25,03", "Thẻ tròn Trâm (đặt chỗ khác T1) bay vào, dính vào góc ô soạn prompt như avatar, nảy nhẹ. Ô soạn trắng trượt lên, con trỏ nháy sau \"tự viết prompt…\". Marker \"viết sao cho đúng?\" quét."),
 ("MG3a_clapper", "MG3a · 27,4–30,6", "Camera 3D quay chậm quanh bảng clapper nghiêng: chip AI Media Mastery rơi xuống, thanh vỗ đập đúng phách, các ô của bảng hiện lần lượt: PROMPT = brief cho ekip quay → DIỄN VIÊN / MÁY QUAY / ÁNH SÁNG."),
 ("MG3b_3-tam", "MG3b · 30,6–34,9", "Băng chuyền 3D kiểu Apple: DIỄN VIÊN (khung mặt) → QUAY PHIM (lưới 1/3 + máy) → ÁNH SÁNG (nguồn sáng + hướng). Trâm nói tới vai nào, băng chuyền xoay 1 nấc đưa tấm đó ra trước, tấm cũ lùi sâu + mờ."),
 ("MG4_2-man", "MG4 · 38,8–43,0", "Camera 3D: ảnh input rơi xuống + chip \"cùng 1 ảnh input\", 2 nhánh tự vẽ xuống 2 màn nghiêng như sách mở, có bóng phản chiếu sàn. Trái \"prompt đi xin\" (placeholder vỡ) ở \"đi xin\", phải \"prompt phân tầng\" sáng lên ở \"phân tầng\"."),
 ("MG5_14-tam", "MG5 · 44,27–47,07", "14 tấm kính rơi xếp chồng rất nhanh (camera 3D nhìn chéo), số đếm 1 → 14 chạy theo. Cột tên 14 tầng điểm lần lượt (chỉ tên tầng trong tài liệu anh Hiếu, không lộ nội dung). Avatar anh Hiếu + chip bật cuối."),
]
TW, TH, CH, COLS = 405, 720, 340, 3
pages = [ORDER[:6], ORDER[6:]]
INTRO = "Lần 2 theo góp ý Việt: UI TikTok / Higgsfield vẽ lại theo app thật; thẻ tròn đo lại tâm (hết viền đen) và mỗi thẻ một bố cục; MG2 nhãn thuốc theo ref Pinterest; MG3–5 dựng camera 3D thật trong AE, mỗi khung 1 ý chính, kiểu Apple clean. Nền xen kẽ trắng ngà / trời mây, chữ Bricolage + marker."
for pi, sub in enumerate(pages):
    rows = (len(sub) + COLS - 1) // COLS
    im = Image.new("RGB", (COLS * TW + (COLS + 1) * 16, 170 + rows * (TH + CH + 16)), (10, 18, 20)); d = ImageDraw.Draw(im)
    d.text((16, 22), f"TRAM 5 · PHASE 2 · THẺ LAYOUT MG · LẦN 2 · {pi + 1}/2", font=FB, fill=(0, 247, 169))
    for j, ln in enumerate(textwrap.wrap(INTRO, 100)):
        d.text((16, 62 + j * 28), ln, font=FT, fill=(170, 190, 190))
    for i, (k, t, desc) in enumerate(sub):
        x = 16 + (i % COLS) * (TW + 16); y = 170 + (i // COLS) * (TH + CH + 16)
        fr = Image.open(os.path.join(src, f"SF7_{k}.png")).convert("RGB").resize((TW, TH), Image.LANCZOS); im.paste(fr, (x, y))
        d.rectangle([x, y + TH, x + TW, y + TH + CH], fill=(20, 32, 34)); d.text((x + 12, y + TH + 10), t, font=FB, fill=(255, 255, 255))
        yy = y + TH + 52
        for ln in textwrap.wrap(desc, 33): d.text((x + 12, yy), ln, font=FT, fill=(205, 220, 216)); yy += 29
    p = os.path.join(out, f"TRAM5_P2-lan2_THE-LAYOUT-MG_{pi + 1}.jpg"); im.save(p, quality=90); print(p, im.size)
