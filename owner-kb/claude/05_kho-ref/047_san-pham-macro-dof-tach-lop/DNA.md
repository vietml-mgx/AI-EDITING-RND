# 047 · Sản phẩm macro DOF + tách lớp (exploded view) trên phông cam đỏ

- **Nguồn:** https://www.pinterest.com/pin/1115907613935429673/ · ghim bởi /killerokxxxx1/ · tiêu đề "Sony A7 III Exploded View — Cinematic 3D Motion Design" · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
  - Ref phụ cùng kỹ thuật: https://www.pinterest.com/pin/127578601938239948/ · MotionDesigners.Pro "Motion inspiration - Leica" · 5.6s · 4:5 (tách–ghép lặp, ánh sáng cửa sổ)
- **Loại:** product 3D, macro + exploded view · **Thời lượng:** 6.4s · **Khung:** 9:16 (720×1280)
- **Look:** L18 (phông cam đỏ nóng) · ref phụ Leica: L19
- **Tag:** san-pham-hero, macro, dof, tach-lop, no-tung, gom-lai, push-in-nhanh, pull-back, radial-gradient, vignette, rim-light, be-mat-that, loop
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-macro-va-no.png` (1.2–5.6s) · `sheet-phu-leica-tach-lop-loop.png` (ref phụ, 30 frame)

## DNA
1. **Phông:** radial gradient đỏ cam — tâm #E85812 → #AE2705 → mép #420602, vignette dày (~40% khung) = một spotlight trên phông màu; sản phẩm đen #201816 tách nền nhờ **rim light cam** #F16718.
2. **Camera 3 nhịp:**
   - 0–1.4s: vật trôi + xoay vào khung (~30°/s), chậm;
   - **dolly-in cực nhanh** 1.4 → 1.5s (~3 frame, như một cú cắt) vào macro núm xoay; DOF cực nông — chỉ một dải nét, phần còn lại nhoè 20–60 px@1080; trượt chậm qua chi tiết; cắt cứng 2.83s sang macro khe thẻ nhớ (thẻ trượt ra);
   - 3.4–3.6s lùi nhanh ra toàn cảnh rồi **nổ tách lớp**: hàng trăm linh kiện tách theo trục, giữ trật tự (ống kính thẳng hàng, bo mạch phía sau), lơ lửng trôi 3.6–5.2s; 5.2–5.4s **gom** về nguyên khối; 5.4–6.4s hero đứng giữa, máy lùi khẽ.
3. **Easing:** nổ = ease-out dài (bay nhanh rồi gần như lơ lửng); gom = ease-in mạnh (hút về) → một nhịp thở. Ref phụ Leica: tách–ghép lặp 2.8s, ống kính tách 5 lớp kính xếp dọc, ease-in-out đối xứng, camera đứng yên, bóng cửa sổ (gobo) trên nền be.
4. **Texture:** bề mặt thật (da nhám, kim loại xước, chữ in nổi); không grain thêm — chất liệu đến từ macro + DOF.
5. **Màu:** mép #420602 · #871704 · #AE2705 · tâm #E85812 · đen sản phẩm #201816 · rim #F16718. Leica: be ~#E4D2BC, bóng ~#C9B39A.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.4 | máy ảnh trôi xoay vào khung |
| 1.4–1.5 | dolly-in nhanh vào macro |
| 1.5–2.83 | macro núm xoay, DOF một dải, trượt chậm |
| 2.83–3.4 | cắt: macro khe thẻ, thẻ trượt ra |
| 3.4–3.6 | lùi nhanh |
| 3.6–5.2 | nổ tách lớp, linh kiện lơ lửng |
| 5.2–5.4 | gom về nguyên khối |
| 5.4–6.4 | hero giữa khung |

## Làm lại trong Remotion
- 2.5D: sản phẩm = nhiều lớp PNG (tách lớp bằng ảnh AI hoặc dựng khối), mỗi lớp dời theo vector riêng × `EXPO_OUT`, gom bằng `EXPO_IN`; macro = scale 3–5× + blur theo mặt nạ gradient (vùng nét là một dải chéo).
- three: GLTF thật + DOF tách lớp `cocBlur` như `Camera3D` v2.
- Dolly-in nhanh: 3–4 frame + motion blur theo trục sâu (blur đều).
- Bản MagentX: "mổ xẻ" khoá học / quy trình — thẻ module tách lớp như linh kiện; phông teal radial thay cam.

## Dùng khi nào
Giới thiệu sản phẩm/khoá học "bên trong gồm gì", reveal tính năng, B-roll công cụ, hook cận chi tiết.
