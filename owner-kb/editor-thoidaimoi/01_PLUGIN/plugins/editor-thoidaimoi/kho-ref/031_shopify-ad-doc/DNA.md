# 031 · Shopify Ad — khung viền gradient + chữ hoa rộng + vật 3D (9:16)

- **Nguồn:** https://www.pinterest.com/pin/333759022407019301/ · tiêu đề "Shopify Ad" · board Motion của Philipp · xem 2026-11-10
- **Loại:** ads mùa lễ 15.4s · **Khung:** **9:16** (360×640 bản pin) · **Vết cắt:** 1 cắt + 2 cụm → gần như liền mạch (**DẠNG 1 trong khung dọc**)
- **Look:** L11 Neon pop trên đen (đen, khung viền sọc dọc gradient hồng–cam–tím–xanh, chữ trắng, vật 3D đỏ/tím bóng)
- **Tag:** doc, lien-mach, khung-vien-dong, chu-hoa-rong, counter-lan-so, vat-3d-giua, dien-thoai-troi-len, dong-ho, thong-bao-xep-chong, ky-hieu-3d-bay, cta-nut, ads
- **Tờ frame:** `sheet-tong.png` · `sheet-day.png` (mỗi 0.25s) · `sheet-chinh.png` (6 frame to)

## DNA
1. **Khung viền là nhịp tim.** Mở đầu, sọc gradient dọc phủ kín khung; nó co lại thành **viền mỏng quanh khung đen** (0–1.6s), giữ suốt video, rồi phình trở lại ở CTA (12.3s). Viền nhấp theo nhạc.
2. **Bố cục dọc 3 tầng:** logo nhỏ trên cùng · **chữ hoa rộng đậm trắng** ở 25–35% chiều cao · **vật 3D ở giữa**.
3. **Đếm ngược lăn số** (1.1–2.9s): "56 DAYS" → "34 DAYS", từng chữ số cuộn dọc như máy đánh bạc, số cũ mờ đi phía trên và dưới.
4. **Vật 3D ở giữa đổi vai, không cắt:**
   - bình gốm đỏ bóng xoay + nút "Add product" + con trỏ tay bấm (4.1–5.6s);
   - **điện thoại trồi lên từ dưới**, bình thành ảnh sản phẩm trong trang shop (5.85–7.6s);
   - điện thoại trượt lên khỏi khung, **đồng hồ kim loại** xoay vào (7.85–9.1s);
   - **thông báo đơn hàng xếp chồng** 3 thẻ, ký hiệu **$ tím 3D** bay lên (10.1–12.1s).
5. **Chữ đổi theo vật:** "UNTIL THE HOLIDAY SEASON" · "START SELLING" · "IN TIME FOR" · "EPIC FIRST SALES" · "WHAT ARE YOU WAITING FOR?" (chữ 2 dòng lệch bậc thang).
6. **CTA:** logo + nút viền "Start for free", con trỏ tay bấm.

## Bài học
- Mẫu **ads dọc 15s liền mạch**: 1 khung trang trí sống + 1 cột chữ + 1 vật ở giữa đổi vai. Rất dễ đổi nội dung.
- Khung viền gradient là cách cho video đen có màu mà không phá bố cục.
- Bản ngang: đặt chữ trái, vật phải, khung viền giữ nguyên.

## Làm lại trong Remotion
Khung viền = lớp sọc `repeating-linear-gradient` màu poline + mặt nạ hình chữ nhật đen bo góc co/giãn theo frame; lăn số = cột chữ số `translateY` (curve `STAMP`); vật 3D = `@remotion/three` hoặc ảnh PNG render sẵn xoay 2.5D.

## Dùng khi nào
Ads Reels/TikTok 10–20s có ưu đãi, đếm ngược, ra mắt khoá học, CTA bấm nút.
