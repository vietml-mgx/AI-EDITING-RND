# TRAM 5 · Phase 2 · THẺ LAYOUT LẦN 4 → 3 trang jpg duyệt trên điện thoại
#   trang 1: các khung đã sửa (MG1b, MG1c, MG2 B a/b, MG5) · trang 2: MG3a+3b 4 phương án · trang 3: MG4 3 phương án
# chạy: venv python -I -X utf8 p2v4_the_layout.py <sf_p2v4> <sf_p2v3> <out_dir>
import sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
v4, v3, out = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True)
FD = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts"
FB = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-BOLD.TTF"), 30)
FT = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF"), 23)
MINT, BG, CARD = (0, 247, 169), (10, 18, 20), (20, 32, 34)
TW, TH = 405, 720
def img(src, k): return Image.open(os.path.join(src, k + ".png")).convert("RGB").resize((TW, TH), Image.LANCZOS)
def header(d, title, intro):
    d.text((16, 22), title, font=FB, fill=MINT)
    for j, ln in enumerate(textwrap.wrap(intro, 100)): d.text((16, 62 + j * 28), ln, font=FT, fill=(170, 190, 190))
def para(d, x, y, desc, w=33):
    for ln in textwrap.wrap(desc, w): d.text((x, y), ln, font=FT, fill=(205, 220, 216)); y += 29
# --- trang 1: khung đã sửa theo hướng Việt chốt ---
P1 = [
 (v4, "SF9_MG1b_higgsfield", "MG1b · 13,2–15,3", "UI full màn như lần 2, gradient mint MagentX mờ nằm ngay trên nền đen của UI (vệt màu trôi rất chậm)."),
 (v4, "SF9_MG1c_history", "MG1c · 15,3–17,5", "Cùng nền đen + gradient mint mờ. Video gốc ghim, 6 bản gen bật theo nhịp, tag \"không giống\", credit tụt 36 → 4."),
 (v4, "SF9_MG5_troi-Hieu", "MG5 · 44,27–47,07", "Nền trời mây full khung, anh Hiếu cắt nền. Khi animate: rig xương cho thân thở nhẹ, đầu + mắt đung đưa (wobble) tí; 14 thẻ tầng xoắn bay quanh đầu, tên làm mờ."),
 (v4, "SF9_MG2_B1_app-thuoc", "MG2 B · a · 18,4–20,5", "App thuốc kiểu iOS, ít chữ, chữ khớp lời: \"đơn thuốc\" → thẻ \"Prompt đi xin\" trượt lên → chip \"của người khác\" bật ra đúng lúc nói."),
 (v4, "SF9_MG2_B2_app-thuoc", "MG2 B · b · 20,5–23,2", "\"ảnh input khác\", \"nhân vật khác\" hiện từng dòng theo lời (tag đỏ \"khác\" bật). \"uống sao mà khỏi được?\" → sheet iOS trượt lên từ dưới, nút \"Tự kê đơn\" nối sang T2."),
]
CH = 300
im = Image.new("RGB", (3 * TW + 4 * 16, 160 + 2 * (TH + CH + 16)), BG); d = ImageDraw.Draw(im)
header(d, "TRAM 5 · PHASE 2 · LAYOUT LẦN 4 · 1/3 · các khung đã sửa", "Sửa theo góp ý: MG1b/1c gradient mờ ngay trên nền đen UI; MG2 theo phương án B, ít chữ, chữ khớp lời; MG5 nền trời full + anh Hiếu cử động. T1, T2, MG1a giữ như lần 3. MG3 và MG4 có nhiều phương án ở trang 2 và 3.")
for i, (src, k, t, desc) in enumerate(P1):
    x = 16 + (i % 3) * (TW + 16); y = 160 + (i // 3) * (TH + CH + 16)
    im.paste(img(src, k), (x, y)); d.rectangle([x, y + TH, x + TW, y + TH + CH], fill=CARD); d.text((x + 12, y + TH + 10), t, font=FB, fill=(255, 255, 255)); para(d, x + 12, y + TH + 52, desc)
p = os.path.join(out, "TRAM5_P2-lan4_1-khung-da-sua.jpg"); im.save(p, quality=90); print(p, im.size)
# --- trang 2: MG3a + 3b · 4 phương án (cột = phương án, trên = MG3a, dưới = MG3b) ---
P2 = [
 ("A · KHÔNG GIAN CHUNG", [(v3, "SF8_MG3-4_khong-gian_1-MG3a"), (v3, "SF8_MG3-4_khong-gian_2-MG3b")], "Clapper 3D ở trước, băng chuyền 3 tấm mờ phía sau (DOF); camera bay từ clapper sang băng chuyền. MG4 nằm sâu trong cùng không gian."),
 ("B · ỐNG NGẮM", [(v4, "SF9_MG3_B1_ong-ngam"), (v4, "SF9_MG3_B2_ong-ngam")], "Footage đẹp nhìn qua ống ngắm (REC, khung ngắm). Đúng lời: khung mặt mint \"diễn gì\", lưới 1/3 \"đặt máy ở đâu\", nguồn sáng + hướng \"đánh từ phía nào\" bật lần lượt."),
 ("C · SƠ ĐỒ → EKIP", [(v4, "SF9_MG3_C1_so-do"), (v4, "SF9_MG3_C2_so-do")], "Kiểu SaaS: 1 thẻ prompt 3 dòng có tag màu; khi nói tới vai nào, dây nối chạy xuống nút vai đó (diễn viên / quay phim / ánh sáng) và nút sáng lên."),
 ("D · PHIM TRƯỜNG 3D", [(v4, "SF9_MG3_D_phim-truong_1"), (v4, "SF9_MG3_D_phim-truong_2")], "Sàn diễn trắng, diễn viên giấy đứng trên dấu X MagentX, máy quay + đèn có chùm sáng; thẻ brief lơ lửng trên. Camera 3D lia từ toàn cảnh vào gần theo lời."),
]
CH2 = 260; W2 = 4 * TW + 5 * 16
im = Image.new("RGB", (W2, 160 + 60 + 2 * TH + 16 + CH2 + 16), BG); d = ImageDraw.Draw(im)
header(d, "TRAM 5 · PHASE 2 · MG3a + MG3b · 4 PHƯƠNG ÁN · 2/3", "Mỗi cột 1 phương án: khung trên = MG3a \"prompt viết như brief cho ekip quay\" (27,4–30,6), khung dưới = MG3b \"diễn viên / quay phim / ánh sáng\" (30,6–34,9). Việt chọn 1 (hoặc ghép ý).")
for c, (t, ks, desc) in enumerate(P2):
    x = 16 + c * (TW + 16); y = 160
    d.rectangle([x, y, x + TW, y + 52], fill=CARD); d.text((x + 12, y + 10), t, font=FB, fill=MINT)
    for r, (src, k) in enumerate(ks): im.paste(img(src, k), (x, y + 60 + r * (TH + 8)))
    yb = y + 60 + 2 * TH + 16; d.rectangle([x, yb, x + TW, yb + CH2], fill=CARD); para(d, x + 12, yb + 12, desc)
p = os.path.join(out, "TRAM5_P2-lan4_2-MG3-4-phuong-an.jpg"); im.save(p, quality=90); print(p, im.size)
# --- trang 3: MG4 · 3 phương án ---
P3 = [
 ("1 · THANH TRƯỢT", "SF9_MG4_1_thanh-truot", "Ảnh input ở trên. 1 khung video, thanh trượt quét qua lại: trái \"prompt đi xin\" (vỡ), phải \"prompt phân tầng\" (đẹp). Kiểu so sánh trước / sau của Apple."),
 ("2 · HAI ĐIỆN THOẠI", "SF9_MG4_2-dien-thoai", "Ảnh input chia 2 nhánh xuống 2 iPhone đặt cạnh nhau, mỗi máy phát 1 bản. Bản \"đi xin\" bật ở lời \"đi xin\", bản \"phân tầng\" sáng lên ở \"phân tầng\"."),
 ("3 · CHIA ĐÔI TRÊN / DƯỚI", "SF9_MG4_3_chia-doi", "Full khung: nửa trên bản \"đi xin\", nửa dưới bản \"phân tầng\", ảnh input nằm ngay đường chia làm điểm chung. Đường chia trượt vào từ 2 phía."),
]
CH3 = 230
im = Image.new("RGB", (3 * TW + 4 * 16, 160 + 60 + TH + CH3 + 16), BG); d = ImageDraw.Draw(im)
header(d, "TRAM 5 · PHASE 2 · MG4 · 3 PHƯƠNG ÁN MỚI · 3/3", "MG4 (38,8–43,0): \"đây là 2 output cùng ảnh input — một bản prompt đi xin, một bản prompt phân tầng\". Bản \"đi xin\" vẫn là placeholder (vỡ ô) chờ Việt thay.")
for c, (t, k, desc) in enumerate(P3):
    x = 16 + c * (TW + 16); y = 160
    d.rectangle([x, y, x + TW, y + 52], fill=CARD); d.text((x + 12, y + 10), t, font=FB, fill=MINT)
    im.paste(img(v4, k), (x, y + 60)); yb = y + 60 + TH + 8; d.rectangle([x, yb, x + TW, yb + CH3], fill=CARD); para(d, x + 12, yb + 12, desc)
p = os.path.join(out, "TRAM5_P2-lan4_3-MG4-3-phuong-an.jpg"); im.save(p, quality=90); print(p, im.size)
