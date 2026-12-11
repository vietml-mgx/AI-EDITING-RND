# 004 · "1 Million / Shine" (giấy sáng, vật thể 3D thật)

- **Nguồn:** https://www.pinterest.com/pin/734509020524379280/ · tiêu đề pin "Money Typography Animation - After Effects Template" · xem ngày 2026-11-09
- **Loại:** typography quote 5s, 2 cảnh, full khung · **Khung:** 9:16
- **Tag:** sang, paper/kem, full-khung, luoi, vat-the-that (cọc tiền, đèn bão), bong-do-mem, la-cay-silhouette, chu-xam-dam, theo-tu, sans-dam, toi-gian, quote, cat-cung
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (1.3 · 2.5 · 3.3s)

## DNA
1. **Nền:** giấy xám-kem rất sáng (#E6E6E0), **lưới vuông mờ** như giấy kẻ ô, vài đường thẳng mảnh xám chéo khung (như dây/tia).
2. **Vật thể:** ảnh vật thật cắt nền, **bóng đổ mềm thật** trên nền giấy: cọc tiền đô (2 cọc góc trên phải + dưới trái, trôi rất chậm), cảnh 2 là đèn bão xanh vàng cạnh trái + cành lá silhouette đen góc trên/dưới (bóng mờ, chiều sâu). Vật thể cắt mép khung, không đặt trọn.
3. **Camera:** gần như đứng, vật thể trôi rất nhẹ. Cảnh 2 có 1 dải ruy băng/đường cong xám quét vào dưới chữ.
4. **Chữ:** sans hiện đại (kiểu Inter/SF), **xám than** (#3A3A3A), không có màu nhấn. Thứ bậc 3 tầng: dòng nhỏ Medium ("You're Making" / "True Value Always") → từ khoá **Bold hoa to** ("1 MILLION" / "SHINE") → từ nhỏ Light lệch phải dưới ("dollar"). Căn trái theo khối hoặc lệch phải để tránh vật thể.
5. **Chữ vào:** **từng từ**, fade + nhích nhẹ, mỗi từ khoảng 0.15–0.25s. Từ khoá to vào bằng fade từ mờ nhạt → đậm (SHINE hiện xám nhạt rồi mới đậm).
6. **Bố cục:** khối chữ ở giữa, lệch về phía trống (cảnh 2 dồn sang phải vì đèn bên trái). Nhiều khoảng trống.
7. **Nhịp:** cảnh 1: 0.2–1.2 chữ vào theo từ, giữ tới 2.0 · **cắt cứng** sang cảnh 2 (2.1) · 2.4–3.3 chữ vào, giữ tới 5.0.
8. **Màu:** gần đơn sắc: giấy kem, chữ xám than, vật thể giữ màu thật (xanh tiền, vàng đèn) là điểm màu duy nhất.

## Làm lại trong Remotion
- Dễ làm: nền `#E6E6E0` + lưới SVG mờ (opacity 0.08) + đường mảnh. Chữ Be Vietnam Pro 500/800/300, màu #3A3A3A.
- Cần ảnh vật thể PNG cắt nền có bóng (tự chụp/AI gen/stock) trong `public/`. Bóng mềm: `drop-shadow(0 30px 40px rgba(0,0,0,0.25))`.
- Từng từ: dùng `PopWords` kiểu `len` (mờ + nhích 8px) nhưng chữ xám, cảnh sáng.

## Dùng khi nào
Quote tối giản sang trọng, nội dung tài chính/giá trị, bài đăng "aesthetic" nền sáng, cảnh nghỉ mắt giữa các đoạn tối.
