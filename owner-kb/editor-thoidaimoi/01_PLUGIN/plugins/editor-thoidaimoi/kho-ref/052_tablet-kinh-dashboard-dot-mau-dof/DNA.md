# 052 · Tablet kính — dashboard trên đốm màu bokeh, một cú truck dài

- **Nguồn:** https://www.pinterest.com/pin/1090434128566270311/ · /freelancerfactory/ · "Sleek Industrial IoT & Dashboard Interface" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** showcase UI / dashboard 3 shot · **Thời lượng:** 10.0s · **Khung:** 9:16 (720×1280)
- **Look:** **L23** (biến thể tím-navy + đốm bokeh nhiều màu)
- **Tag:** toi, the-kinh, ui-nghieng, dashboard, dot-mau-bokeh, dof-tien-canh, parallax, counter, bieu-do-glow, truck-lien-tuc, glint-vien-kinh, push-in, pull-back
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-2.7-7.5s.png` (mỗi 0.25s: 2 cú cắt + cú truck)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** tối tím-navy #0C0B13 / #171723 / #161B28 / #182436, vệt sáng phòng rất mờ ở xa. Trước và sau tấm kính là **đốm màu khổng lồ nhoè** (bokeh blob) như đèn màu sát ống kính: magenta #BA65A6, cam ~#F39A4A, tím ~#7A4FD8, cyan ~#3CC9F0.
2. **Vật:** một tablet **kính trong** viền sáng mảnh, bo góc lớn; UI dashboard mảnh (vòng %, biểu đồ đường cyan #46C3F0 có glow, cột sóng, bảng, mô hình 3D wireframe) **vẽ dần lên kính** 0.4–2.8s. Khi xoay, mép kính bắt **glint sao 4 cánh** (6.7 · 7.2s).
3. **Camera:** shot 1 nghiêng nhìn tablet, trôi 22–34 px/s rồi tăng tốc 157 → 202 px/s ngang tới cắt; shot 2 macro vòng % (**counter 15 → 20 → 25 → 35 → 32%** — vượt ~10% rồi lùi, chỉ ở số); shot 3 **một cú truck dài 4.43 → 9.9s**: lướt ngang 140–225 px/s qua biểu đồ → mô hình 3D, rồi kéo lùi + xoay thấy cả tablet, **đuôi 13 px/s**.
4. **Parallax đo theo vùng (6.9–7.8s):** đốm màu tiền cảnh **~300 px/s** so với panel UI **40–170 px/s** → lớp trước nhanh **2–3×** và lệch hướng (camera vừa trượt vừa xoay). Lướt nhanh mà vẫn mềm vì **lớp nhanh nhất đang nhoè nhất**.
5. **DOF / blur @1080:** tablet nét; đốm màu trước kính 80–120 px; đốm sau kính 60–80 px; phần UI mép xa hơi mờ 2–4 px.
6. **Nhịp:** cắt cứng 3.13 · 4.43 (vào macro rồi ra) — cả hai cắt khi camera đang chạy; còn lại liền.
7. **Chữ:** chỉ chữ UI nhỏ, không tiêu đề (để trống cho Việt đặt chữ).
8. **Màu:** nền #0C0B13 · #171723 · #161B28 · #182436 · panel #2A3C53 · bạc #6C7987 · cyan UI #46C3F0 · magenta #BA65A6 · cam ~#F39A4A · tím ~#7A4FD8.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–0.4 | tablet kính trống nghiêng, đốm hồng–cam sau kính |
| 0.4–2.8 | UI vẽ dần lên kính; camera trôi chậm rồi tăng tốc ngang |
| 3.13 | cắt: macro vòng %, counter 15 → 35 → 32% |
| 4.43 | cắt: cận biểu đồ đường cyan, bắt đầu truck dài |
| 6.2–7.5 | mô hình 3D wireframe; đốm cam/cyan quét qua tiền cảnh; glint mép kính |
| 7.5–9.9 | kéo lùi + xoay thấy cả tablet, đuôi chậm 13 px/s |

## Làm lại trong Remotion
- DOM 2.5D: tablet = div trong `perspective`, `rotateY(−18°) rotateX(8°)` đổi theo spline; nền `rgba(255,255,255,.04)` + `backdrop-filter: blur(6px)` + viền 1px gradient; UI = SVG vẽ bằng `WRITE`.
- Đốm bokeh: 3–5 div tròn `radial-gradient` màu poline, `filter: blur(80px)`, 2 lớp: **sau** kính (dời 0.5×) và **trước** kính (dời 2.5–3×, blur 100–120 px, opacity .6–.8).
- Glint: sao 4 cánh nhỏ `mix-blend-mode: screen` chạy theo mép khi góc `rotateY` qua ngưỡng, sống 6–8 frame.
- Counter: `interpolate` vượt 5–10% rồi về (chỉ cho số) — nếu Việt muốn đúng luật "không overshoot" thì bỏ.
- Bản MagentX: đốm màu → teal #0B7668 + mint #00F7A9 + 1 đốm hổ phách #E0A21A; nền #022A32 → #03161A; UI = dashboard học viên / công cụ AI.

## Dùng khi nào
Giới thiệu tính năng / công cụ AI, dashboard số liệu (kết quả học viên, tăng trưởng), B-roll "hệ thống" chèn giữa talking-head, hook công nghệ.
