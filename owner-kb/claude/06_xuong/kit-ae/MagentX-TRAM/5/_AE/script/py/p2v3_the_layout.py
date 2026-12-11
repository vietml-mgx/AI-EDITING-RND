# TRAM 5 · Phase 2 · THẺ LAYOUT MG LẦN 3 → 2 trang jpg duyệt trên điện thoại
#   trang 1: 9 khung chính (SF8_*, MG1a giữ SF7 lần 2) · trang 2: MG2 đơn thuốc 3 phương án (A/B/C × khung a/b)
# chạy: venv python -I -X utf8 p2v3_the_layout.py <thư mục sf_p2v3> <thư mục sf_p2v2> <out_dir>
import sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
v3, v2, out = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True)
FD = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts"
FB = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-BOLD.TTF"), 30)
FT = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF"), 23)
MINT, BG, CARD = (0, 247, 169), (10, 18, 20), (20, 32, 34)
P1 = [
 (v3, "SF8_T1_poster", "T1 · 7,97–10,47 · DROP", "Chữ \"Trâm\" mint + glow pound lên, thẻ tròn nở ra đè chân chữ. Sticker \"hi!\", tim, lấp lánh dán bật lần lượt (nảy, xoay nhẹ). Pill chỉ còn \"MagentX\", chữ X xoay vào."),
 (v2, "SF7_MG1a_tiktok", "MG1a · 10,47–13,2 (giữ)", "Giữ như lần 2: UI TikTok, chạm icon bình luận → khung trượt lên, \"xin prompt ạ\" của Trâm gõ từng chữ."),
 (v3, "SF8_MG1b_higgsfield", "MG1b · 13,2–15,3", "Nền gradient mint MagentX kiểu fluid, mờ, vệt màu trôi chậm. UI Higgsfield thành cửa sổ nổi bo góc. Dán prompt → con trỏ bấm Generate (36 credit)."),
 (v3, "SF8_MG1c_history", "MG1c · 15,3–17,5", "Cùng nền fluid mint, cửa sổ History nổi: video gốc ghim, 6 bản gen bật theo nhịp, tag đỏ \"không giống\", credit tụt 36 → 4."),
 (v3, "SF8_T2_composer", "T2 · 23,2–25,03", "Thẻ tròn Trâm dính góc ô soạn prompt. \"viết sao cho đúng?\" gõ thẳng vào ô (typing từng chữ, con trỏ mint nháy), bỏ marker bên dưới."),
 (v3, "SF8_MG3-4_khong-gian_1-MG3a", "MG3a · 27,4–30,6", "CHUNG 1 KHÔNG GIAN 3D với MG3b + MG4. Clapper nét ở trước, băng chuyền MG3b đã thấy mờ phía sau (DOF). Thanh vỗ đập đúng phách, các ô của bảng hiện lần lượt."),
 (v3, "SF8_MG3-4_khong-gian_2-MG3b", "MG3b · 30,6–34,9", "Camera bay mượt từ clapper sang băng chuyền (clapper trôi ra khỏi khung, nhoè). Tấm đang nói nét, 2 tấm sau mờ; cụm MG4 lấp ló mờ góc trái."),
 (v3, "SF8_MG3-4_khong-gian_3-MG4", "MG4 · 38,8–43,0", "Sau A-roll, camera trở lại đúng không gian đó, bay sâu tới cụm MG4: ảnh input → 2 màn sách mở + phản chiếu; trái \"prompt đi xin\", phải \"prompt phân tầng\"."),
 (v3, "SF8_MG5_split-Hieu", "MG5 · 44,27–47,07", "Split screen: nửa dưới ảnh anh Hiếu nền studio, đầu trồi khỏi khung. 14 thẻ tầng xoắn ốc bay vòng quanh đầu (thẻ phía sau đi sau đầu), tên tầng làm mờ. Anh Hiếu cử động nhẹ bằng rig xương (đầu nghiêng, thở)."),
]
P2 = [
 ("A · VỈ THUỐC 3D", ["SF8_MG2_A1_vi-thuoc", "SF8_MG2_A2_vi-thuoc"], "a: vỉ thuốc in \"PROMPT ĐI XIN · kê cho người khác\" xoay 3D, camera trôi chậm. b: viên nang bật khỏi vỉ, rơi tung toé, con dấu đỏ \"KHÔNG KHỎI\" đập xuống."),
 ("B · APP THUỐC KIỂU iOS", ["SF8_MG2_B1_app-thuoc", "SF8_MG2_B2_app-thuoc"], "a: app Sức khoẻ › Thuốc: thẻ \"Prompt đi xin\", kê cho người khác, đã dùng 12 lần, khỏi bệnh: chưa (cùng ngôn ngữ UI với MG1). b: hộp cảnh báo iOS bật lên \"Không hợp với bạn\"."),
 ("C · HOÁ ĐƠN NHÀ THUỐC", ["SF8_MG2_C1_hoa-don", "SF8_MG2_C2_hoa-don"], "a: máy in nhả hoá đơn từng dòng theo lời: bệnh nhân người khác, ảnh input / nhân vật / bối cảnh của họ, hợp với bạn 0 %. b: con dấu đỏ \"KHÔNG KHỎI\" đập lên hoá đơn."),
]
TW, TH = 405, 720
def header(d, title, intro):
    d.text((16, 22), title, font=FB, fill=MINT)
    for j, ln in enumerate(textwrap.wrap(intro, 100)): d.text((16, 62 + j * 28), ln, font=FT, fill=(170, 190, 190))
# trang 1
CH = 330; rows = 3
im = Image.new("RGB", (3 * TW + 4 * 16, 160 + rows * (TH + CH + 16)), BG); d = ImageDraw.Draw(im)
header(d, "TRAM 5 · PHASE 2 · THẺ LAYOUT MG · LẦN 3 · 1/2", "Lần 3 theo góp ý Việt: T1 chữ mint + glow + sticker, pill chỉ MagentX; MG1b/1c nền fluid mint; T2 gõ chữ thẳng vào ô; MG3a + MG3b + MG4 chung 1 không gian 3D có DOF; MG5 split screen anh Hiếu, tên tầng làm mờ. MG2 đơn thuốc: xem trang 2 (3 phương án).")
for i, (src, k, t, desc) in enumerate(P1):
    x = 16 + (i % 3) * (TW + 16); y = 160 + (i // 3) * (TH + CH + 16)
    im.paste(Image.open(os.path.join(src, k + ".png")).convert("RGB").resize((TW, TH), Image.LANCZOS), (x, y))
    d.rectangle([x, y + TH, x + TW, y + TH + CH], fill=CARD); d.text((x + 12, y + TH + 10), t, font=FB, fill=(255, 255, 255))
    yy = y + TH + 52
    for ln in textwrap.wrap(desc, 33): d.text((x + 12, yy), ln, font=FT, fill=(205, 220, 216)); yy += 29
p = os.path.join(out, "TRAM5_P2-lan3_THE-LAYOUT-MG_1.jpg"); im.save(p, quality=90); print(p, im.size)
# trang 2: mỗi cột 1 phương án (khung a trên, khung b dưới) + mô tả
CH2 = 250
im = Image.new("RGB", (3 * TW + 4 * 16, 160 + 60 + 2 * TH + 16 + CH2 + 16), BG); d = ImageDraw.Draw(im)
header(d, "TRAM 5 · PHASE 2 · MG2 ĐƠN THUỐC · 3 PHƯƠNG ÁN · 2/2", "Mỗi cột 1 phương án: khung trên = \"mượn đơn thuốc của người khác\" (18,4–21,9), khung dưới = \"uống sao mà khỏi được?\" (21,9–23,2). Việt chọn 1 (hoặc ghép ý) rồi mình làm tiếp.")
for c, (t, ks, desc) in enumerate(P2):
    x = 16 + c * (TW + 16); y = 160
    d.rectangle([x, y, x + TW, y + 52], fill=CARD); d.text((x + 12, y + 10), t, font=FB, fill=MINT)
    for r, k in enumerate(ks):
        im.paste(Image.open(os.path.join(v3, k + ".png")).convert("RGB").resize((TW, TH), Image.LANCZOS), (x, y + 60 + r * (TH + 8)))
    yb = y + 60 + 2 * TH + 16
    d.rectangle([x, yb, x + TW, yb + CH2], fill=CARD); yy = yb + 12
    for ln in textwrap.wrap(desc, 33): d.text((x + 12, yy), ln, font=FT, fill=(205, 220, 216)); yy += 29
p = os.path.join(out, "TRAM5_P2-lan3_MG2-DON-THUOC-3-phuong-an_2.jpg"); im.save(p, quality=90); print(p, im.size)
