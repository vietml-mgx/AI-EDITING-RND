# 030 · Heygrow — cắt theo nhịp + đổi màu nền (mức tối thiểu của DẠNG 2)

- **Nguồn:** https://www.pinterest.com/pin/333759022406985915/ · tiêu đề "SaaS product launch animation: Heygrow | 2D & 3D Motion design" · board Motion của Philipp · xem 2026-11-10
- **Loại:** product launch 42s · **Khung:** 16:9 · **Vết cắt:** 24 (đã tinh chỉnh 16 cái đầu, soát từng cái)
- **Look:** L08 Xanh hoàng gia + trắng corporate (xám nhạt #EDEEF2 ↔ than #1B1C22 ↔ xanh #4A5BDB; cảnh 3D xanh–trắng bóng)
- **Tag:** cat-theo-nhip, doi-nen-3-mau, chu-nho-giua-khung, canh-3d-xen, khoi-3d-bong, chong-giay-mau, the-tren-san-khau, laptop-phong-3d, ui-nghieng-dof
- **Tờ frame:** `sheet-tong.png` · `sheet-cat-1-8.png` · `sheet-cat-9-16.png` (mỗi hàng 1 vết cắt: 4 frame trước | vạch đỏ | 4 frame sau)

## Phát hiện khi soát 16 vết cắt
- **Đa số KHÔNG khớp chuyển động.** Cảnh trước gần như đứng yên, cắt, cảnh sau nền màu khác. Vẫn mượt vì 3 thứ:
  1. Nền **luôn đổi màu** qua vết cắt (xám nhạt → than → xanh → xám nhạt…).
  2. Cảnh sau **đã đang chuyển động ngay frame đầu** (vật đang trồi lên, chữ đang gõ, mây xanh đang trôi, thẻ đang xoay).
  3. Cắt đúng nhịp nhạc, cảnh ngắn 1–2.5s.
- Vài vết cắt có khớp thật:
  - 7.52s: chữ giữa khung → **chồng giấy màu trồi lên từ đáy** (hướng lên).
  - 10.82s: hình thoi vàng **thu lại thành một vạch** → chữ "Don't" (lật cạnh, giống ref 028).
  - 24.98s: panel UI nghiêng nhoè **trượt ngang** → nền xanh mây trôi cùng hướng.

## DNA khác
- **Chữ:** nhỏ, một câu ngắn giữa khung, 1 từ xanh ("smart **hiring**", "from **job** creation"). Chữ lớn hiếm.
- **Cảnh 3D xen kẽ** làm điểm nhấn: 3 khối hình xanh bóng (logo) trên nền trắng; chồng giấy màu uốn; thẻ sản phẩm đứng trên sân khấu tối có ánh xanh; laptop lơ lửng trong phòng kiến trúc xanh–trắng.
- **UI:** bảng đặt nghiêng phối cảnh, nửa xa mờ; nút "Generate Feedback" cực cận có nhoè; ô prompt đang gõ.

## Bài học
- Không phải vết cắt nào cũng cần vật bàn giao. **Công thức tối thiểu:** đổi màu nền + cảnh sau đã động từ frame 0 + cắt đúng nhịp.
- Dùng công thức tối thiểu cho các cắt "thường", để dành khớp chuyển động thật (ref 021) cho 3–5 cắt quan trọng.

## Dùng khi nào
Video dài 30–60s nhiều câu ngắn, promo SaaS, khi không đủ thời gian thiết kế vật bàn giao cho mọi cắt.
