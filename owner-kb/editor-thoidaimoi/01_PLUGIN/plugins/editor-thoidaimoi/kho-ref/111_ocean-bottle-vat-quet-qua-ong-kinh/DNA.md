# 111 · Ocean Bottle (3D @fedyzz_3d) — chuyển cảnh bằng chính sản phẩm: đẩy vào thân chai, chai khác quét qua ống kính, đổi màu cùng tư thế

- **Nguồn:** https://www.pinterest.com/pin/127578601938386389/ · MotionDesigners.Pro "Motion inspiration - Unlimited" · tác giả 3D @fedyzz_3d · xem 2026-11-13 (Pinterest, tìm "seamless transition 3d motion design dark")
- **Loại:** phim sản phẩm 3D CGI 22,7 s, không chữ (chỉ logo cuối) · **Khung:** 4:5 (700×880)
- **Tag:** san-pham-3d, chuyen-canh-bang-vat, vat-quet-qua-ong-kinh, day-vao-than-vat, doi-mau-cung-tu-the, silhouette-vien-sang, nen-pattern-lap, logo-cuoi-trang, sach-cao-cap
- **Tờ frame:** `sheet-tong.jpg` (32 frame) · `sheet-chuyen-canh.jpg` (30 frame quanh 5 cú chuyển)

## DNA
1. **Mở tối, sang:** 0–2 s chai chỉ là **silhouette đen**, viền sáng xanh lam (rim light) trên nền navy gradient → xoay, đèn mở dần lộ chai xanh navy. Đây là đoạn gần MagentX nhất (tối, viền sáng).
2. **Show chi tiết:** chai nghiêng, nắp bật, tách lớp (exploded), xoay 3/4. Máy luôn trôi chậm, vật luôn xoay: không lúc nào đứng chết.
3. **5 kiểu chuyển cảnh liền mạch** (đo ở `sheet-chuyen-canh.jpg`):
   - **Đẩy vào thân vật tới tối đen** (9,1→9,2 s): thân chai phủ kín khung thành mảng tối, cắt trong mảng tối, sang cảnh mới với chai nhoè chuyển động **cùng vị trí** (9,27 s). Cắt cứng duy nhất của cả clip, giấu trong vật.
   - **Đổi màu cùng tư thế** (11,1–11,7 s): giữ nguyên bố cục + tư thế chai, cắt cứng chỉ đổi màu chai và nền pattern (hồng → cam → kem), mỗi màu khoảng 0,3–0,4 s, theo nhịp.
   - **Lùi nét / tan** (14,3–14,9 s): chai mờ dần, lùi nét vào nền trống, rồi chai mới **rơi vào** khung (15,1 s).
   - **Vật quét qua ống kính** (16,2–20 s): chai mới trượt ngang hoặc rơi từ trên xuống **sát ống kính**, che khung rồi lộ chai kế tiếp (wipe bằng vật, không cần hiệu ứng).
   - **Chai to tiền cảnh** (20,0 s) phủ trắng → logo đen trên nền trắng → đảo nền đen.
4. **Nền:** nhịp đôi giữa **gradient trơn** (cho cảnh chi tiết) và **pattern lặp của chính sản phẩm** (cho cảnh đổi màu).
5. **Ánh sáng:** softbox lớn, bóng mềm, specular dài trên thân; DOF nông vừa phải; hạt rất mịn.

## Vì sao đáng học
Đúng yêu cầu "clean, premium, seamless transition" của Việt: **mọi cú chuyển đều do chính vật thể làm** (che, quét, đẩy vào, đổi màu tại chỗ), không dùng transition preset.

## Làm lại
- **CapCut (footage thật / AI):**
  - đẩy vào vật tối → cắt → mở bằng cùng vật nhoè (khớp vị trí);
  - wipe bằng vật: vật thật quét sát ống kính, cắt ở frame vật che kín nhất.
- **Remotion / 3D (xưởng có `Camera3D`, three):** keyframe camera dolly-in vào mặt vật tới khi phủ khung, đổi scene trong frame tối; đổi màu cùng tư thế = cùng scene, đổi material theo frame nhịp beat.
- **Seedance:** cảnh "vật quét qua ống kính": `a second bottle slides across the frame very close to the lens, briefly filling the frame, revealing...`. Nhớ bài học Artlist: vật nhỏ dễ bị bỏ qua → cho vật to, sát máy.

## Áp dụng cho Việt
- B-roll sản phẩm MagentX / khoá học: mở bằng silhouette viền teal (#00F7A9 thay xanh lam), chuyển cảnh bằng vật (máy ảnh, điện thoại) quét qua ống kính.
- Talking-head: cú cắt A-roll → B-roll bằng **tay / vật quét sát ống** (đã thấy ở ref 110) = cùng họ kỹ thuật.

## Dùng khi nào
Phim sản phẩm, MG giới thiệu tính năng, chuỗi B-roll cần mượt mà không lộ transition.
