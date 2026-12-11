# 005 · Motion inspiration – Life (biểu tượng + ánh sáng gradient)

- **Nguồn:** https://www.pinterest.com/pin/933230354048370225/ · MotionDesigners.Pro · xem ngày 2026-11-09
- **Loại:** chuỗi minh hoạ biểu tượng 9.4s, **không chữ**, kể chuyện bằng hình (nhà → cháy → mắt → kiếm → vương miện) · **Khung:** 9:16
- **Tag:** toi, full-khung, minh-hoa-bieu-tuong, gradient-anh-sang, volumetric, sao-4-canh, flare-chuyen-canh, zoom-xuyen, 2.5d, do-xanh, khong-chu, ke-chuyen, giai-thich
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (1.5 · 2.4 · 3.3 · 6.6 · 8.4s)

## DNA
1. **Hình:** biểu tượng phẳng–2.5D đơn giản (ngôi nhà, con mắt, thanh kiếm, bàn tay, vương miện), **tô bằng ánh sáng gradient** (rim light, khối sáng chạy trên bề mặt), không viền, không chi tiết thừa. Mỗi cảnh 1 biểu tượng giữa khung.
2. **Ánh sáng là nhân vật:** glow lớn, quầng sáng mềm, hạt nhiễu nhẹ trong gradient. Bảng màu đổi theo cảm xúc: xanh teal ban đêm (bình yên) → **đỏ cam bùng cháy** (biến cố) → đỏ đen (mắt chảy máu) → tím xanh + cam (kiếm, quyết tâm) → xanh rêu tối + hồng san hô (vương miện).
3. **Chuyển cảnh:** **ngôi sao 4 cánh lấp lánh** bay vòng quanh rồi phóng to phủ kín khung (star wipe) → lộ cảnh sau. Có flash nhấp nháy xanh ↔ đỏ (nhà cháy). Cuối: zoom xuyên qua lòng vương miện.
4. **Chuyển động:** ngôi sao bay theo cung tròn có đuôi; kiếm hạ từ trên xuống + rung, đất nứt khi cắm; tay vươn vào nắm kiếm; vương miện xoay 3D, nhân bản ra nhiều cái trôi xung quanh.
5. **Nhịp:** đổi cảnh khoảng 1.5–2.5s, mỗi cảnh có 1 hành động chính. Cảm giác ẩn dụ, như MV/intro phim.
6. **Màu:** mỗi cảnh 1–2 màu chủ + trắng sáng ở điểm nóng nhất.

## Làm lại trong Remotion
- Biểu tượng: SVG đơn giản (tự vẽ path) + tô `radialGradient`/`linearGradient` động + `filter: blur` cho quầng sáng + grain.
- Sao 4 cánh: SVG path 4 cánh cong, bay theo cung (`Math.cos/sin` theo frame), rồi scale 1→40 (EXPO_IN) làm wipe.
- Hình phức tạp (tay, vương miện 3D): ảnh/video gen AI hoặc vẽ sẵn → đưa vào `public/`. Cần hỏi Việt nguồn hình.
- Không có chữ: hợp đặt dưới voice-over; nếu thêm chữ thì dùng chữ trắng nhỏ, không phá hình.

## Dùng khi nào
Minh hoạ ẩn dụ cho câu chuyện (mất mát → vực dậy → chiến thắng), intro kể chuyện, B-roll minh hoạ thay footage.
