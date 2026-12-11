import json
d = json.load(open(r"C:\Users\ceomg\viet-work\hoitham\p1\P1v1_shortlist.json", encoding="utf-8"))
L = []
L.append("# PHASE 1 · CHỌN SHOT · lần 1 (14/11/2026)\n")
L.append("Nguồn: `G:\\Duc Viet\\MagentX\\BÀI HỌC VIÊN\\WATERMARK` — 12 clip ≈ 10 phút ≈ 300 shot (dò vết cắt tự động) → **44 shot đề xuất + 20 dự bị**.\n")
L.append("## Cách QC\n")
L.append("1. Xem `P1v1_tong.jpg` (1 khung / shot) → **gạch mã nào thì bỏ mã đó** (vd: \"bỏ S07, S19, S31\").")
L.append("2. Muốn xem kỹ đoạn sẽ lấy: `P1v1_chitiet_1/2/3.jpg` (3 khung = vào / giữa / ra).")
L.append("3. Muốn kéo shot dự bị lên: `P1v1_dubi.jpg` → ghi mã R.. (vd: \"lấy R03, R06\").")
L.append("4. Đích: còn ~25–30 shot. Thứ tự + nhịp cắt chưa xếp ở phase này (làm ở Phase 2–4 theo phách nhạc).\n")
L.append("## Tiêu chí \"đẹp + đắt\" đã dùng\n")
L.append("Quy mô (flycam, set lớn, sinh vật khổng lồ, đám đông) · ánh sáng điện ảnh (ngược sáng, giờ vàng, neon, tương phản sáng tối) · VFX (vệt sáng, nổ, hạt) · macro sản phẩm · chân dung có biểu cảm. "
         "Bỏ: thẻ packshot / logo to / slogan (theo brief), cảnh có chữ phụ đề cháy hình, cảnh nhoè chuyển động thuần, lỗi AI (tay, mặt méo).\n")
L.append("## 44 shot đề xuất\n")
L.append("| Mã | Shot | File · đoạn (s) | Cảnh | Tông | Ghi chú |")
L.append("|---|---|---|---|---|---|")
for p in d["pick"]:
    code, shot, clip, a, b, note, tone, flag = p
    L.append(f"| **{code}** | {shot} | {clip}.mp4 · {a:.2f}–{b:.2f} ({b-a:.1f}) | {note} | {tone} | {flag} |")
t = d["trip"]
L.append(f"| **{t[0]}** | 12A.03 + 12A.08 + 12A.13 | 12A.mp4 · 7,1–8,3 / 14,0–14,35 / 39,4–40,4 | {t[3]} | cam | clip dọc → chia 3 ô |")
L.append("\n## 20 dự bị\n")
L.append("| Mã | Shot | File · đoạn (s) | Cảnh |")
L.append("|---|---|---|---|")
for r in d["reserve"]:
    code, shot, clip, a, b, note = r
    L.append(f"| {code} | {shot} | {clip}.mp4 · {a:.2f}–{b:.2f} | {note} |")
L.append("\n## Đã loại (không đưa vào tờ)\n")
L.append("- Thẻ packshot cuối mỗi bài: KitKat (5, 6, 7, 8), Vietnam Airlines (4, 11), UNIQLO (2, 12), AirPods \"Find your focus\" / \"Play your song\" (3, 9).")
L.append("- Cảnh có chữ slogan cháy hình: \"YOUR WORLD / YOUR MIX\" (1, 12A), phụ đề tiếng Việt clip 12A, chữ thông số clip 2 (H₂O).")
L.append("- Clip 12 (UNIQLO app, dọc): gần hết là giao diện app có logo → chỉ giữ R20 ở dự bị.")
L.append("\n## Cần Việt xác nhận\n")
L.append("1. **S27–S30 (KitKat phố gạch) có logo KitKat nhỏ ở góc phải trên** suốt clip. Phase 4 có thể punch-in ~110 % lệch về góc trái dưới để đẩy logo ra khỏi khung — hoặc giữ nguyên. Việt chọn.")
L.append("2. **S41 (lối đi máy bay) có túi hoạ tiết Louis Vuitton** — không phải packshot nhưng là hoạ tiết thương hiệu thật. Giữ hay bỏ?")
L.append("3. **S44 = 3 clip dọc thang máy cam ghép 3 ô** trong 1 khung 16:9 (1 phách). Thích kiểu chia ô này không, hay bỏ hẳn clip dọc?")
L.append("4. Clip WATERMARK có watermark MagentX + badge LEVEL3 → **giữ nguyên** như brief. (Thư mục cha `BÀI HỌC VIÊN` có bản không watermark của một số bài nếu Việt muốn đổi.)")
L.append("5. Có bài / học viên nào **bắt buộc phải có mặt** không? Hiện mỗi bài có 2–8 shot; 4 bài KitKat gộp lại còn 9 shot để không lấn các bài khác.")
L.append("\n## Bước sau (Phase 2 · nhạc + bảng nhịp)\n")
L.append("Sau khi Việt chốt danh sách: viết prompt Suno (dance-pop/disco như ref, intro thưa cho đoạn chat, drop ≈ 11–12 s đúng câu chốt) → **hỏi Việt trước khi tạo** → Việt nghe chọn → đo phách → bảng mốc giây từng tin nhắn + từng shot.")
open(r"C:\Users\ceomg\viet-work\hoitham\p1\P1v1_DANH-SACH.md", "w", encoding="utf-8").write("\n".join(L) + "\n")
print("ok")
