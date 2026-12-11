# Parallax 2.5D — nhiều lớp phẳng, camera thật (học 08/12/2026)

- **Nguồn:** bài "Cách tạo hiệu ứng cuộn nền parallax 2D với các lớp chạy vô tận" (Kan Kan, group Nghiên AI, Facebook — Việt gửi 08/12). Video 16 s: bên trái là các lớp tách ra trong không gian 3D, bên phải là hình camera thấy. Tờ frame: `sheet-video-16s.jpg`.
- Bài viết cho game (Godot, Unity, Phaser…). Việt dặn: "chỉ hiểu kỹ thuật, không áp dụng cứng, chắt lọc" → dưới đây chỉ là phần dùng cho MG trong AE / Remotion.
- Việt chốt cùng ngày: **"3D = không gian 3D, 3D camera, không phải vật thể 3D. Kiểu 2.5D giả chiều sâu."**

## Lõi kỹ thuật
1. **Mỗi lớp là một tấm phẳng.** Chiều sâu sinh ra chỉ nhờ các lớp trôi với tốc độ khác nhau khi camera dời. Không cần vật thể khối, không xoay lớp (RX/RY) cho "ra 3D".
2. **Tốc độ lớp:** camera dời 100 px thì lớp tốc độ s dời s × 100 px trên màn.
   - Bầu trời / xa nhất: 0–0,05.
   - Núi xa: 0,08–0,2.
   - Trung cảnh: 0,27–0,6.
   - Chủ thể: 1.
   - Tiền cảnh: **1,3–1,6** (chạy nhanh hơn camera, lướt qua → cảm giác đang bay/chạy).
   - **Khoảng cách tốc độ dãn dần về phía camera**: lớp xa gần nhau, lớp gần cách nhau xa.
3. **Zoom có parallax:** khi camera tiến (dolly) Z lần, mỗi lớp phóng **1 + (Z − 1) × tốc độ**. Ví dụ zoom 1,75: lớp 0 → 1,00; lớp 0,27 → 1,20; lớp 1 → 1,75; lớp 1,45 → 2,09. Zoom ống kính (đổi focal) thì mọi lớp phóng như nhau, **mất chiều sâu** → trong AE luôn **dời camera theo trục z**, không chỉnh Zoom của camera.
4. **Phối cảnh khí quyển:** lớp càng xa càng nhạt dần về màu nền (ít tương phản, sáng hơn, mờ hơn). Lớp gần đậm và nét.
5. **Không để hở mép:** lớp tiền cảnh (tốc độ > 1) trôi nhanh nhất nên cần phủ dư nhiều nhất dọc đường camera bay (game thì lặp hình hoặc sinh từng đoạn).
6. **Chọn vật tiền cảnh có lý:** vật ở tiền cảnh phải "có chỗ đứng" (thân cây, tán lá), không lơ lửng vô nghĩa.

## Đổi sang AE (camera 1 nút, zoom Z0 = 2800)
- Lớp ở độ sâu z có tốc độ **s = Z0 / (Z0 + z)** → muốn tốc độ s thì đặt **z = Z0 × (1/s − 1)**.
  - Tốc độ 0,2 → z ≈ 11 200.
  - Tốc độ 0,32 → z ≈ 6 000.
  - Tốc độ 0,5 → z = 2 800.
  - Tốc độ 1,5 → z ≈ −930.
  - Tốc độ 1,6 → z ≈ −1 050.
- **Lớp đẩy ra xa thì bù cỡ** để nhìn như cũ lúc đứng yên. Hệ số k = (Z0 + z) / Z0, nhân k cho cả 5 thứ:
  - vị trí lệch tâm;
  - đường kính;
  - độ dày nét;
  - blur;
  - biên độ trôi.
  Khi camera dời, lớp chỉ còn trôi 1/k → parallax đúng tốc độ.
- **Camera bám chữ:** null "CAM DICH" (điểm ngắm x, y, z) + slider s (zoom).
  - Rig = điểm ngắm + [0, 0, Z0 − Z0/s].
  - Focus = Z0/s → lớp đang ngắm luôn nét, lớp khác tự nhoè theo DOF.
  - Code: `cam25()` / `camKeys()` trong `5_12\_AE\script\jsx\sf512e.jsx`.
- **Nền 2D (vBg)** = tốc độ 0, đứng yên như bầu trời.

## Đã áp dụng
- 5_12 bản 5 (`sf512e.jsx`, 08/12): mọi lớp đều phẳng, đặt ở nhiều độ sâu:
  - vòng sáng ở tốc độ 0,2–0,5;
  - chữ khổng lồ mờ ở 0,24;
  - keyword ở 1;
  - đốm bokeh tiền cảnh ở 1,5–1,6, rải dọc đường whip.
- MG4 "từ A đến Z": hành lang chữ cái phẳng xoắn quanh đường bay, camera bay xuyên qua.
