# 038 · Đơn sắc + scanline + glitch (ref đỏ → MagentX mint)

- **Nguồn:** https://www.pinterest.com/pin/882494489504750232/ · Việt gửi cho brief MV MagentX · xem 2026-11-10
- **Loại:** visual loop đơn sắc (không chữ) · **Khung gốc:** 2:3 (720×1080, 20.2 s)
- **Look:** L17 MV đơn sắc + giấy
- **Tag:** glitch, scanline, don-sac, duotone, chu-lap-nen, cat-theo-beat
- **Tờ frame:** `sheet-tong.png` (30 frame). Toàn khung đỏ #E00 trên đen, scanline ngang rất dày; footage cận cực gắt (mắt, môi, tay, tóc, dây, tia sáng) cắt nhanh ~0.5–0.7 s, xen frame gần đen với hạt đỏ li ti; KHÔNG có chữ.

## DNA
1. **Màu:** toàn khung một màu (ref đỏ). Ảnh về duotone hoặc posterize đúng màu đó.
2. **Scanline đậm** phủ toàn khung, và **glitch** theo dải ngang: lát ảnh trượt ngang, đổi vị trí mỗi nửa phách.
3. *(Bản MagentX thêm)* hàng chữ viền lặp kín khung, nháy xen kẽ theo phách (≤ 3 lần/giây) — bản gốc không có chữ.

## Bài học
- Duotone bằng `feColorMatrix` (độ sáng) + `feComponentTransfer table`; bản posterize dùng `discrete`.
- Glitch không cần random: dùng `seed(i, floor(beat*2))` để lát cắt đổi theo nửa phách và luôn ra cùng một kết quả.
- Phủ màu bằng `mix-blend-mode: color` lên cảnh 3D để đổi cả cảnh sang đơn sắc mint.

## Dùng khi nào
Pre-chorus / build-up, hook năng lượng cao, chuyển cảnh glitch.
