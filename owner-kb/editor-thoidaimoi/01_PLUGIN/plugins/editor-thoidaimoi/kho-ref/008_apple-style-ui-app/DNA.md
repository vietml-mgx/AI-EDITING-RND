# 008 · Apple-Style Motion Design (UI app sạch, tương lai)

- **Nguồn:** https://www.pinterest.com/pin/1084523154031575370/ · tiêu đề "Apple-Style Motion Design | Clean & Futuristic" · ký tên cuối "ahonad.exe" · xem ngày 2026-11-09
- **Loại:** showcase UI/app 22s, từng tính năng một · **Khung:** 9:16
- **Tag:** toi, full-khung, apple-style, ui-app, icon-tron-vong-tien-do, the-glass (card bo tròn xanh), gradient-xanh-tim, dien-thoai-3d, song-tron (ripple), ban-do-toi, nut-truot-goi, theo-ky-tu, toi-gian, giai-thich, gioi-thieu-tinh-nang
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (1.5 · 4.3 · 9.2 · 14.2 · 18.4s)

## DNA
1. **Nền:** đen sâu với **quầng gradient mờ** xanh dương → tím/magenta ở góc (như đèn nền Apple keynote), có khi xám than trơn. Rất sạch, không texture.
2. **Một yếu tố mỗi lúc, giữa khung:** câu hỏi ("Need a **Phone**?" — từ khoá xanh dương) → điện thoại nghiêng 3D bay vào, **sóng tròn đồng tâm** xanh lan sau lưng → icon tròn "Exercise" với **vòng tiến độ xanh lá chạy** → card "Tracking Progress" xanh bo góc lớn, thanh tiến độ vàng chạy 0→100% → thêm icon Hydration (giọt nước xanh), Gym (cơ tay đỏ) vào bố cục → nút tròn record → bản đồ tối, chấm vị trí xanh có nón hướng → thanh trượt nghe/từ chối cuộc gọi (đỏ → xanh lá trượt) → logo/ký tên.
3. **Chuyển động:** icon **scale từ chấm nhỏ** (mở ra như iOS), chữ nhãn gõ dần từng ký tự ("Ex…" → "Exersice"), card trượt lên từ dưới mềm, các phần tử **dời chỗ nhường nhau** khi phần tử mới vào (layout animation), camera pan nhẹ theo phần tử mới. Easing kiểu iOS: nhanh vào, hạ cánh dài.
4. **Chữ:** sans SF Pro/Inter, trắng, cỡ vừa; 1 từ khoá màu xanh dương sáng. Nhãn dưới icon nhỏ.
5. **Màu:** đen + xanh dương #2F7BFF + xanh lá vòng tiến độ + vàng cam thanh tiến độ + đỏ cho icon/nút từ chối. Mỗi màu gắn 1 chức năng.
6. **Nhịp:** mỗi tính năng khoảng 2–4s, chậm rãi, đọc được; chuyển mượt bằng chuyển động liên tục, ít cắt cứng.

## Làm lại trong Remotion
- Rất hợp Remotion: icon tròn + vòng SVG `strokeDashoffset`, card div `border-radius: 28px` gradient xanh + `backdrop-filter`, thanh tiến độ chạy (linear được phép), layout dời chỗ bằng `track()` + `GLIDE`/`LAND`.
- Điện thoại 3D: ảnh mockup PNG + CSS `perspective rotateX/rotateY`; ripple = 3 vòng tròn scale + fade lệch pha.
- Bản đồ: cần ảnh bản đồ tối (screenshot/asset) trong `public/`.
- Icon: SVG đơn giản (giọt nước, người chạy) hoặc emoji-free icon set có license.

## Dùng khi nào
Giới thiệu app/tính năng/dịch vụ, minh hoạ quy trình từng bước, video explainer sạch kiểu công nghệ, slide "3 lợi ích".
