# TRAM 5 · Phase 1 lần 2 · ghép THẺ LAYOUT (16 khung styleframe) + chú thích animation dự kiến → 2 trang jpg để Việt duyệt trên điện thoại
# chạy: venv-vision python -I -X utf8 p1v2_the_layout.py <thư mục SF png> <out_dir>
import sys, os, glob, textwrap
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
FD = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts"
FB = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-BOLD.TTF"), 30)
FT = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF"), 23)
FH = ImageFont.truetype(os.path.join(FD, "BRICOLAGEGROTESQUE_24PT-EXTRABOLD.TTF"), 44)
CAP = {
 "01": ("0,00–1,87 · HOOK", "f0 flash trắng + punch-in nảy. 6 comment \"xin prompt\" bật tung từ sau đầu ra 2 bên (cách nhau 2 frame, có cái nấp sau tóc). PROMPT khổng lồ đập vào SAU đầu đúng chữ \"prompt\" + rung. \"khắp nơi\" marker quét trái sang phải."),
 "02": ("1,93–3,90", "Bỏ UI trên đầu. Logo AI Media Mastery bản ĐỘNG (file intro) chạy ở chỗ chữ khi nói \"AI Media Mastery\", glow nhẹ. 3 polaroid lớp học (TikTok Trâm ep13/ep20) rơi xoay vào 2 bên, trôi nổi."),
 "03": ("3,93–5,13", "Thoáng, chỉ chữ: \"vì sao?\" marker trắng bật từng từ, dấu ? nảy."),
 "04": ("5,20–6,20", "Thẻ prompt (vẽ lại theo tài liệu) bị copy-paste 5 lần theo nhịp (3 frame/thẻ, xếp chéo), chip \"copy × 5\" nhảy số. \"y chang\" marker xanh quét."),
 "05": ("6,23–7,97", "2 thẻ video lật vào. Ở \"không giống\": thẻ \"của mình\" giật + lệch RGB + dấu X đỏ đóng dấu, marker đỏ đập vào. Riser lên drop 7,97."),
 "06": ("17,53–18,40", "\"mình mới biết\" marker xanh mở rộng từ giữa (đoạn 0,9 s)."),
 "07": ("25,03–26,57", "2 thẻ prompt dài / ngắn trượt vào, dấu X đỏ đóng dấu từng thẻ. Gạch đỏ tự vẽ ngang \"dài hay ngắn\"."),
 "08": ("26,67–27,47", "3 thẻ tầng 01 OUTPUT · 02 SCENE · 03 REFERENCES xoè ra như bài. \"cấu trúc\" marker xanh pop."),
 "09": ("34,90–36,93", "Bảng \"PROMPT phân tầng\" (vẽ lại từ tài liệu, phần chi tiết mờ) trượt xuống. Vệt sáng chạy từng tầng theo \"mỗi tầng một việc\", dấu tích xanh ở \"không phải đoán\"."),
 "10": ("37,00–38,80", "Hàng LIGHTING chuyển đỏ + rung ở \"sai\" rồi về xanh + dấu tích + chip \"chỉ sửa tầng này\" ở \"sửa đúng\"."),
 "11": ("43,00–44,27 · VFX", "Flash nhẹ + punch-in lò xo ~104 %. Nền sau Trâm tách đôi trượt ra 2 bên: trái \"prompt đi xin\" (placeholder vỡ ô) | phải \"prompt phân tầng\" (OUTPUT ĐẸP). Panel bo góc + bóng mềm, sạch kiểu Apple, không glitch."),
 "12": ("47,07–48,50", "Thẻ \"PROMPT 14 tầng\" (số 14 viền, chi tiết mờ) mở như hộp quà, chip đỏ \"tặng kèm\" đóng dấu. Marker \"tặng kèm\" pop."),
 "13": ("48,53–50,97", "3 pill level bật đúng lúc nói 1 · 2 · 3. 2 polaroid lớp học trượt vào."),
 "14": ("51,07–51,80", "Ô comment gõ từng chữ \"combo\" + bấm gửi. Marker \"combo\" pop."),
 "15": ("51,87–54,00", "Nút \"AI Media Mastery\" (mũi tên chéo) + con trỏ bấm ở \"link\", mũi tên nhún xuống."),
 "16": ("54,07–56,30", "Chip đỏ \"ưu đãi\" bật trên nút, marker \"ưu đãi\" giữ tới hết."),
}
files = sorted(glob.glob(os.path.join(src, "SF5_*.png")))
TW, TH, CH, COLS = 405, 720, 250, 4
for page in range(2):
    sub = files[page * 8:(page + 1) * 8]; rows = (len(sub) + COLS - 1) // COLS
    im = Image.new("RGB", (COLS * TW + (COLS + 1) * 16, 110 + rows * (TH + CH + 16)), (10, 18, 20)); d = ImageDraw.Draw(im)
    d.text((16, 26), f"TRAM 5 · PHASE 1 · LẦN 2 · THẺ LAYOUT {page + 1}/2 — chữ Bricolage + marker, UI vẽ lại theo tài liệu 14 tầng (chi tiết mờ)", font=FB, fill=(0, 247, 169))
    d.text((16, 66), "Đây là khung tĩnh để duyệt bố cục; mô tả dưới mỗi khung là animation sẽ làm sau khi Việt duyệt.", font=FT, fill=(170, 190, 190))
    for i, f in enumerate(sub):
        k = os.path.basename(f)[4:6]; x = 16 + (i % COLS) * (TW + 16); y = 110 + (i // COLS) * (TH + CH + 16)
        fr = Image.open(f).convert("RGB").resize((TW, TH), Image.LANCZOS); im.paste(fr, (x, y))
        d.rectangle([x, y + TH, x + TW, y + TH + CH], fill=(20, 32, 34))
        t, desc = CAP.get(k, ("", ""))
        d.text((x + 12, y + TH + 10), f"{k} · {t}", font=FB, fill=(255, 255, 255))
        yy = y + TH + 52
        for ln in textwrap.wrap(desc, 33):
            d.text((x + 12, yy), ln, font=FT, fill=(205, 220, 216)); yy += 29
    p = os.path.join(out, f"TRAM5_P1-lan2_THE-LAYOUT_{page + 1}.jpg"); im.save(p, quality=90); print(p, im.size)
