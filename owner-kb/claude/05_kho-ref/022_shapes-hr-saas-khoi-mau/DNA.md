# 022 · "shapes" HR SaaS promo — khối hình màu kẹo, chuyển cảnh bằng hình

- **Nguồn:** https://www.pinterest.com/pin/333759022407321577/ · board "Motion" (cùng board với ref 021) · xem ngày 2026-11-09
- **Loại:** promo SaaS nhân sự 67s · **Khung:** 16:9 (736×414 bản pin). Việt yêu cầu làm lại khoảng 80% DNA ở **khung 4:3**.
- **Tag:** kinetic-chu-khong-lo, pan-ngang-motion-blur, collage-anh-khoi, squircle-long-nhau, duong-ham-hinh (tunnel), khoi-mau-keo, thac-the (cascade), banh-xe-chu (word wheel), dock-icon, ui-dashboard, nen-kem-xanh-hoang-gia, match-cut-mau
- **Tờ frame:** `sheet-tong.jpg` (40 frame cả clip) · `sheet-day-0-12.5s.png`, `sheet-day-12.5-25s.png` (mỗi 0.25s) · `sheet-chinh.png` (0.85 · 5.35 · 8.35 · 14.1 · 20.6 · 23.6s)

## Vết cắt
- Dò tự động 0–25s: chỉ **1 vết cắt cứng rõ** (12.29s). Các đỉnh khác đi thành **cụm** (4.9–5.2s, 6.6s, 11.1–12.5s), tức là chuyển cảnh bằng **chuyển động liên tục**: khối hình quét qua, đường hầm hình, hình co về chấm, đổi màu giữ nguyên chuyển động.
- Khác ref 021: ref 021 thiên về cắt cứng có khớp chuyển động; ref 022 thiên về **hình làm cầu nối**.

## DNA
1. **Bảng màu:**
   - Nền **kem** #FBF8F2 ↔ **xanh hoàng gia** #3D5AFE.
   - Khối màu kẹo: xanh nhạt #6A8DFF/#C7D3FF · đỏ #E8514A · hồng #F2A9A2/#F7CFCB · tím hồng #F3C9F0 · xanh lá #2E6B3D/#4FC266/#CFF6CF · vàng #FFC845/#FFF0A6.
   - Chữ than #26262B.
2. **Hình học:** squircle bo tròn lớn (khoảng 30%) **lồng nhau nhiều vòng** khác sắc độ, tròn, bát giác trắng ở tâm. Không viền, không bóng gắt, phẳng nhưng có lớp.
3. **Chữ:** grotesk medium, chữ thường, chữ than. Từ khoá đơn đặt giữa cảnh, **hơi xoay** (−8…+8°) như được dán. Mở đầu bằng **chữ khổng lồ chạy ngang** (camera lia theo câu, nhoè ngang), có ảnh sticker chèn giữa các từ, từ nhấn đổi màu (xanh/đỏ), rồi **lùi ra** thấy cả câu nhỏ.
4. **Cảnh từ khoá, mỗi cảnh 1–2.5s, mỗi cảnh một "trò" hình:**
   - collage ảnh + khối nhỏ quanh một chữ;
   - **đường hầm squircle vàng** lồng nhau phình ra;
   - **khối màu lớn quét vào** từ mép, xoay chậm;
   - cột hồng **trồi lên** rồi thành **thác thẻ** trượt chéo;
   - thác thẻ đổi sang màu xanh **giữ nguyên chuyển động** (match cut bằng màu);
   - ảnh rải rác **co về một chấm**.
5. **Logo trong vòng squircle:** chấm phình thành squircle → đường hầm đổi màu (vàng → đỏ → xanh) → logo nằm trong bát giác trắng giữa các vòng **xoay ngược chiều, thở**.
6. **Ảnh qua mặt nạ hình:** bát giác ở tâm thành cửa sổ lộ ảnh người → ảnh phủ khung → nền xanh khép thành vòng tròn quanh ảnh (iris).
7. **Bánh xe chữ:** danh sách tính năng xếp trên **cung tròn lớn** xoay lên; từ ở vị trí chọn sáng trắng, các từ khác màu đậm; con trỏ bấm.
8. **Dock icon:** hàng icon bo tròn nền tối hiện dần trên nền xanh, quầng sáng từ đáy. Sau đó vào dashboard UI.
9. **Nhịp:** nhanh, đều; chuyển cảnh gần như luôn là **một hình đi xuyên qua hai cảnh**.

## Làm lại trong Remotion
- Toàn 2D (DOM/SVG): squircle = div `borderRadius 30%` lồng nhau; đường hầm = các vòng có `scale = min·exp(u·ln(max/min))`, `u = frac(t·v + i/n)`; bánh xe chữ = vị trí trên cung (cos, sin) + xoay chữ theo góc.
- Nhoè ngang khi lia nhanh: SVG `feGaussianBlur stdDeviation="x 0"`.
- Camera lia/zoom câu chữ dùng `monotone()` (camera3d.ts) cho vận tốc liền.

## Dùng khi nào
Promo khoá học/app/SaaS vui tươi, giới thiệu nhiều tính năng hoặc module, brand trẻ nhiều màu.
