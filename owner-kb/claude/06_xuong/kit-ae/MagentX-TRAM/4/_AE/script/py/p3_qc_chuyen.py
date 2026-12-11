# Tờ soát chuyển cảnh Phase 3: mỗi hàng 1 điểm cắt, 8 khung quanh mốc (−8 … +14 frame) — trích từ mp4 đã render
# python p3_qc_chuyen.py <video.mp4> <thư mục ra>
import subprocess, sys, os
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
CUTS = [(129, "A1→MG1 (drop)"), (244, "MG1→thẻ Trâm"), (316, "thẻ→A2"), (461, "A2→polaroid"), (514, "iris→sheet"), (584, "thẻ mặt→app"),
        (671, "app→A3"), (761, "A3→cửa sổ 3D"), (839, "camera→A4"), (884, "A4→Seedance"), (993, "dòng model→Omni"), (1096, "vuốt→Kling"),
        (1215, "Kling→A5"), (1375, "A5→ảnh Hiếu"), (1520, "hồ sơ→A6")]
OFF = [-8, -5, -2, 0, 2, 5, 9, 14]
TW, TH = 180, 320
def grab(f, path):
    t = "%.4f" % (f / 30.0)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", t, "-i", src, "-frames:v", "1", "-vf", "scale=%d:%d" % (TW, TH), path], check=True)
for part, cuts in enumerate([CUTS[:8], CUTS[8:]]):
    sheet = Image.new("RGB", (len(OFF) * TW + 150, len(cuts) * (TH + 6)), (16, 18, 19)); d = ImageDraw.Draw(sheet)
    for r, (c, name) in enumerate(cuts):
        y = r * (TH + 6); d.text((6, y + 8), "%d\n%.2fs\n%s" % (c, c / 30.0, name), fill=(0, 247, 169))
        for k, o in enumerate(OFF):
            p = os.path.join(out, "c%d_%d.png" % (c, o)); grab(c + o, p)
            im = Image.open(p).convert("RGB"); sheet.paste(im, (150 + k * TW, y))
            d.text((150 + k * TW + 4, y + 4), "%+d" % o, fill=(255, 230, 0) if o == 0 else (230, 230, 230))
    sheet.save(os.path.join(out, "_chuyen_%d.jpg" % (part + 1)), quality=88)
    print(os.path.join(out, "_chuyen_%d.jpg" % (part + 1)), sheet.size)
