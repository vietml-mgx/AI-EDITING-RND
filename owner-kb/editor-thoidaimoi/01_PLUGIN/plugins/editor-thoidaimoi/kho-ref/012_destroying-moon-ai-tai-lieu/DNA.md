# 012 · "Destroying the Moon" — phim tài liệu kể chuyện bằng ảnh AI + MG

- **Nguồn:** https://www.instagram.com/reel/DffBJweOo9e/ · xem ngày 2026-11-09
- **Loại:** storytelling lịch sử 40.7s (dự án Mỹ định phá Mặt Trăng thập niên 1950), toàn ảnh/video AI + MG, kết bằng bán project AE · **Khung:** 9:16
- **Tag:** toi, full-khung, anh-ai-dien-anh, halftone-phu (lưới chấm phủ toàn khung), chu-3d-do-chrome, nhan-do (pill đỏ "1950s"), bao-cu (báo giấy thật bay vào), vat-the-3d (tên lửa, máy tính cổ), sticker-cam-glitch, khong-gian-vu-tru, ke-chuyen, tai-lieu, giai-thich, cta
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (1.4 · 6.6 · 10.5 · 19.7 · 35.4 · 39.3s)

## DNA
1. **Hình:** ảnh/video **AI phong cách phim tài liệu** (phòng chỉ huy 1950s đèn treo, nhà khoa học áo blouse, tên lửa trên bệ đêm, Trái Đất–Mặt Trăng, bề mặt Mặt Trăng). Mỗi ý 1 hình, máy push/pan chậm.
2. **Lớp halftone chấm** phủ toàn bộ video (texture in báo) + grain + vignette → thống nhất ảnh AI thành 1 "chất" và che lỗi AI.
3. **Chữ tiêu đề:** chữ hoa đậm **3D đỏ có vát/chrome** ("DESTROYING THE MOON", "DESTROY") với dòng nhỏ trắng; có **glitch RGB tách kênh** khi vào. "1950s" trong **pill đỏ bo tròn** bóng nổi.
4. **Vật thể minh hoạ bay vào:** **tờ báo thật** (Washington Post, NYT) cong 3D bay vào giữa cảnh, có bóng; tên lửa nổi; **máy tính cổ beige** với màn hình xanh + thanh tiến độ xanh lá + logo AE (phần bán hàng).
5. **Chữ nghiêng nhỏ serif** trôi rời rạc trong không gian tối khi chuyển ý ("But … the …") — nhịp thở.
6. **Sticker nhãn cam/vàng** có chữ đỏ lỗi glitch ("INTO A NUCL*AR BILLBOARD") đè lên ảnh nhóm người.
7. **Nhịp:** đổi hình khoảng 1.3–2.5s theo voice-over; chuyển bằng zoom xuyên, flash trắng, pan vũ trụ.
8. **Màu:** tối xanh xám + **đỏ** (chữ, pill) + cam (sticker) + xanh lá (thanh tiến độ).

## Làm lại trong Remotion
- Ảnh AI: Việt gen (Higgsfield/Seedream) → `public/`; Remotion làm Ken Burns (push/pan, ≥1px/frame) + halftone (SVG pattern chấm, `mix-blend-mode: multiply/overlay`) + grain.
- Chữ 3D đỏ: nhiều lớp text-shadow lệch xuống (extrude) + gradient đỏ + highlight; glitch RGB = 3 bản chữ đỏ/xanh/lục lệch vài px trong 3–4 frame.
- Báo bay vào: ảnh PNG báo + CSS 3D `rotateX/rotateY` + bóng. **Không bịa tiêu đề báo thật** → dùng nội dung thật có nguồn hoặc báo giả rõ ràng là minh hoạ (hỏi Việt).
- Pill đỏ: div bo tròn gradient + bóng.

## Dùng khi nào
Video kể chuyện/fact lịch sử, giáo dục, "bạn có biết", khi không có footage thật và dùng ảnh AI; series nội dung kiến thức của MagentX.
