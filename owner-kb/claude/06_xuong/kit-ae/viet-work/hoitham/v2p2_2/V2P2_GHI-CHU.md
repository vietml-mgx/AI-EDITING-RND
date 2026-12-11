# V2 · PHASE 2 · NGUYÊN CLIP · lần 2 — 14/11/2026

**Việt QC lần 1:** "giây 13 bị lỗi giật giật fps và bị như thế khá nhiều trong clip. fix đi"

## Nguyên nhân (đo từng khung)
1. **Tua video lệch:** Smart App Control chặn bộ giải mã video của Remotion → lần 1 phải để trình duyệt tự tua video, trình duyệt tua lệch → lặp / nhảy khung thất thường (giây 13: chênh lệch khung 0,6 → 3,3 → 1,1 → 6,5).
2. **Clip học viên là video AI 24 fps đã xuất ra 30 fps** (lặp 1 khung / 5 — clip 8 chỉ có 81 % khung khác nhau) → khi đẩy máy / phóng to mượt lên trên thì cái khựng lộ ra.
3. 5 shot (S02, S06, S32, S39, S40) gốc chỉ ~16–18 khung thật / giây (đã bị làm chậm khi dựng).

## Đã sửa
- Mọi shot + nền trời → **chuỗi ảnh**, mỗi khung video = đúng 1 ảnh (không tua video nữa).
- **Cả clip chuyển sang 24 fps** (chuẩn phim, đúng nhịp gốc của video AI); bỏ khung lặp trong từng shot (lọc decimate).
- 5 shot gốc ~16–18 fps: **nội suy thêm khung bằng optical flow** (đã soi, không méo hình).
- SFX tính lại theo 24 fps (gõ MASTERY, sticker…), âm thanh vẫn −14 LUFS.
- Kết quả đo: số khung nghi giật 102 → 20; 20 chỗ còn lại là **chỗ đứng hình có chủ ý** (X mở màn, giữ khung chat, khoảnh khắc đóng băng lúc khung khỉ đột co thành thẻ, khoảng giữa 2 phiếu dự án, sương mù đầu shot máy bay). Vùng giây 13: chênh lệch khung đều 1,4–1,8.
- Nội dung, nhịp cắt, chuyển cảnh: giữ nguyên như lần 1.

## File
- `V2P2_xem-540p.mp4` (24 fps, có tiếng) · `V2P2_1080p.mp4` · `V2P2_DEMO-SHEET.jpg`.

## Cần Việt QC
1. Còn chỗ nào giật / khựng không (ghi giây)?
2. Các câu hỏi lần 1 vẫn mở: chuyển cảnh đủ "bắt mắt" chưa · chat · shot muốn đổi · end card.
