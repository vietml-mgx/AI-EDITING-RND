# 093 · "Apple style animation" — hậu trường After Effects: pill kiểu Dynamic Island + đường keyframe

- **Nguồn:** https://www.pinterest.com/pin/1073264154961795832/ · tự học 2026-11-12
- **Khung:** 9:16 (720×1280) · 15,6 s · **Tờ frame:** `sheet-tong.jpg` (24 frame) · `sheet-chinh.jpg` (6 frame to)
- **Thể loại:** micro-animation pill (Dynamic Island) — kèm màn hình làm việc AE
- **Tag:** apple-style, dynamic-island, pill-morph, cham-thanh-pill, nut-cuoc-goi, pin-sac, ghim-ban-do, hai-cham-cam-dinh-nhau, khoi-mau-goc-man, keyframe-easing, motion-path, hau-truong-ae

## DNA
1. **Ba tầng trong khung:** trên là motion path và tay nắm bezier; giữa là animation thật trên nền xanh nhạt bo góc; dưới là **timeline AE dày keyframe** (thanh keyframe ngắn, ease đều).
2. **Các pill đen / trắng kiểu Dynamic Island:**
   - **chấm → kéo dài thành pill** có icon và chữ ("New Style");
   - pill cuộc gọi "WhatsApp Audio · Deysh" có nút đỏ / xanh dương;
   - pill "Charging" có pin xanh;
   - **ghim bản đồ** xanh có chùm sáng.
   - Mỗi pill vào bằng giãn ngang ease-out, chữ trong pill hiện sau 2–3 frame.
3. **Khối màu ở góc màn** (xanh teal, cam, đỏ, xanh dương) trượt vào làm nhịp.
4. **Hai chấm cam** dính nhau rồi tách (blob).
5. **Bài học keyframe (khớp yêu cầu Việt 12/11):**
   - mỗi thuộc tính (width, x, opacity, scale) là cặp keyframe ngắn 4–10 frame, easing "easy ease" hoặc ease-out mạnh;
   - nhiều thuộc tính lệch nhau 2–3 frame tạo cảm giác "liquid";
   - không có chuyển động tuyến tính.

## Dùng khi nào
Nhãn / thông báo / CTA dạng pill, chú thích UI trong MG, lower-third kiểu iOS. Tham khảo cách đặt keyframe cho `kf.ts`.
