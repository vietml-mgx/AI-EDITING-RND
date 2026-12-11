# Working notes — MOTION LAB, vòng R&D 01, keyframe taste

## Lần giao 1–2 (2026-12-11, ~02:30–03:11)
- DISCOVER/COLLECT trong kho owner (danh sách ở sources.md mục 1). web_search lỗi (provider duckduckgo). AE không dùng được.
- ANALYZE → recipes/01 (chuẩn motion nhà v0.1), recipes/02 + keyframe-taste-test_v1.jsx (bộ test, NOT RUN), recipes/03 + csv (sync SFX), notes/mock-dry-run (mô hình giả).
- Bị ngắt do gateway khởi động lại; file đã lưu.

## Lần giao 3 (2026-12-11, bắt đầu 03:13 theo đồng hồ máy)
- Đọc lại toàn bộ folder. Phát hiện README nhắc `sources.md`, `assets-manifest.md`, `notes/working-notes.md` nhưng 3 file này **chưa tồn tại** → đã tạo ở lần này.
- Owner directive §0: không AE → đổi nhãn REPLICATE thành "NOT PERFORMED (owner: no AE)".
- Bước 1 DISCOVER: 56 truy vấn web_search (provider parallel-free, chạy tốt), 398 URL khác nhau.
- Bước 2 COLLECT: ~60 trang đọc bằng web_fetch, lưu văn bản vào Vault `07_docs-refs\web\`. Browser: mở tab riêng "motion-lab-mixkit" để lấy link tải Mixkit + đọc License modal, đã đóng.
- Bước 3 ANALYZE: tính toán bezier/lò xo bằng JavaScript (bisection 60 vòng). Kết quả: recipes/04.
- Bước 4 REPLICATE: NOT PERFORMED (owner: no AE). Không có ffmpeg trên máy (Get-Command trả rỗng) → không trích frame preview Mixkit được.
- Bước 5 DOCUMENT: recipes/04, 05, 06; sources.md; assets-manifest.md; README viết lại.
- F: tải 8 template Mixkit (Invoke-WebRequest từ assets.mixkit.co, URL lấy từ modal download chính thức) + 3 bộ token GitHub raw. Tổng ~531.9 MB.
- Sự cố: lệnh tải chạy lâu (2 zip Premiere ~120–150 MB) làm exec trả về trước khi xong; kiểm lại thì cả 8 đã tải và giải nén đủ.
- Phát hiện phụ: folder `09_PRESETS\01_After-Effects\Flicker Text - Text Animation - Woodpunchs Graphics\` (không phải của MOTION LAB) chưa có dòng trong `_DANH-SACH-PRESET.md` lúc lab thêm dòng → báo Director.

## Ý tưởng cho vòng sau
- Thêm biến thể T2 pop 70 → 102,4 % (= 8 % quãng).
- Thêm T4 mật độ ~2 cú/giây; T5 smooth zoom 1,5–2× (đi 12–24 fr, tới trước click 8–15 fr).
- Khi có công cụ trích frame: đo preview Mixkit 131/209 và các video Linear/Apple trong recipes/05 mục 8.
