# Gói W2-I (Zelios / Arsacre) — ghi chép vòng 2 (14/11/2026)
Ghi lại từ báo cáo của agent đọc gói này (agent đã đọc xong nhưng chưa tự ghi file). Chỉ 1/4 video có transcript.

## k0lqThij2Lg · Motion Dude — Saas Explainer kiểu Zelios (1:21:33) · đọc: không transcript
- Mô tả: plugin Text Exploder, Trim Pack, Keystone (Motion Tools hiện không tải được). Font SF Display Pro. Nhạc lo-fi. Không có chapter, không có thông số khác.

## 9Yo3GFsKN-E · Arsacre — Zelios Style from scratch, real-time (1:34:32) · đọc: không transcript
- Không có caption, không chapter; mô tả chỉ có link academy / patreon. Không trích được gì.

## kCuo_hyPJ-4 · SSB Otaru — Pro SaaS Parallax & UI Animation (kiểu Zelios, 7 s đầu) (27:27) · đọc: toàn văn (EN, 195 đoạn)
Chủ đề: type-on 2 animator có con trỏ bám chữ bằng expression, rồi UI parallax 3D + camera lùi + đổi nền bằng layer stacking.
- Type-on: chữ căn TRÁI (bắt buộc). Animator 1 = Scale 0, Range Selector Offset keyframe; Advanced > Smoothness 0 → ký tự hiện cứng từng chữ (Scale chỉ để "gắn" con trỏ vào điểm cuối chữ).
- Dừng gõ giữa chừng: copy / paste 1 key Offset sang thời điểm sau → khoảng giữ phẳng = chữ dừng rồi gõ tiếp (đúng kiểu Zelios).
- Animator 2 RIÊNG (bỏ chọn mọi property trước khi Add, kẻo bị lồng vào Animator 1): Opacity 20 %, Range Selector 0 → ~80 (không cần 100), Smoothness 80–90 → ký tự mờ dần vào. Nhân key cuối để opacity chậm hơn.
- Con trỏ bám cuối chữ: Null + Layer Control (nguồn = layer chữ) + Slider "width", expression slider `w = thisComp.layer(...).effect("Layer Control")("Layer"); [w.sourceRectAtTime(time).width, 0]`; Position null = Position chữ + width. Con trỏ (shape trắng) làm con của null; Opacity về 0 ngay trước khi gõ xong. Củng cố S8 (1 controller).
- Đóng gói: Ctrl+Shift+C pre-comp "type on 1", Ctrl+D comp trong Project rồi đổi chữ cho dòng 2. Null "text control" (anchor về tâm, căn giữa comp) làm cha các chữ → sửa cỡ / căn sau không lỗi.
- Parallax: mọi layer 3D, camera 50 mm, camera làm con của null "camera control" (3D). UI import thành comp riêng, bo góc bằng shape layer; rải ngẫu nhiên trên / dưới khung, vài cái mask + feather lớn để mờ rìa. Đẩy lệch Z (xem Top view): vài cái ra trước, vài cái ra sau.
- Camera: key Position null camera ở ~2 s, sau ~22 f kéo Z lùi tới khi không thấy UI nào; Easy Ease + chỉnh Speed Graph. Cùng lúc cho chữ và vài UI trôi riêng (Position, giữ Shift cho thẳng trục), lệch thời điểm từng cái → phức tạp hơn "chỉ lùi camera" (củng cố S1/S2, S10).
- Nền đổi bằng layer stacking: Ctrl+D lớp nền, bỏ Gradient Ramp, thêm 4-Color Gradient (lấy màu từ lớp dưới), Opacity 100 → 0 trùng lúc camera lùi → fade mượt, người xem không nhận ra.

## JMAJ1JSjatM · Arsacre — Ultimate SaaS MG Masterclass, AE + Blender (2:03:53) · đọc: không transcript
- Chỉ đọc được phần cuối chapter (2:00:50 3D flower bulb & hair, 2:02:13 lighting & texture). Có phần Blender (hoa 3D, material, ánh sáng). Không suy diễn thêm.

## TỔNG KẾT GÓI
1. Con trỏ bám chữ: Null + Layer Control + Slider width + `sourceRectAtTime`; con trỏ tắt khi gõ xong (kCuo_hyPJ-4).
2. Type-on 2 animator: Animator 1 Scale 0 + Smoothness 0; Animator 2 Opacity 20 % + Smoothness 80–90; chữ căn trái (kCuo_hyPJ-4).
3. Dừng gõ = nhân đôi key Offset, giữ phẳng (kCuo_hyPJ-4).
4. UI parallax: UI là comp bo góc, feather lớn ở rìa, 3D lệch Z, camera 50 mm qua null, lùi ~22 f; chữ / UI trôi riêng lệch thời điểm (kCuo_hyPJ-4).
5. Đổi nền "vô hình": nhân đôi nền + 4-Color Gradient, fade trùng cú camera (kCuo_hyPJ-4).
<!-- CUOI-FILE -->
