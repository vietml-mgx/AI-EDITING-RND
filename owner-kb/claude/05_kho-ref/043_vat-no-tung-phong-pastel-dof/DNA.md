# 043 · Vật nổ tung trong phòng pastel — DOF phòng, gom lại thành hero mới, đổi màu theo chương

- **Nguồn:** https://www.pinterest.com/pin/127578601938453265/ · đăng bởi MotionDesigners.Pro (/motiondesignerspro/) · tiêu đề "Motion inspiration - Xiaomi" · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** promo sản phẩm 3 chương (đồng hồ → đám mây vật lifestyle → đồng hồ mới) · **Thời lượng:** 12.1s · **Khung:** 9:16 (720×1280)
- **Look:** L19 Pastel studio 3D (mới)
- **Tag:** sang, pastel, 3d, san-pham-hero, vat-the-noi, no-tung, gom-lai, khong-trong-luc, dof-phong, dof-tien-canh, doi-mau-chuong, anh-sang-cua-so, bong-do-mem, vat-dan
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-no-va-ghep.png` (1.6–3.4s bung, 3.9–5.6s gom + đổi màu)

## DNA
1. **Không gian:** một căn phòng 3D bị **DOF làm mờ hẳn** (hậu cảnh nhoè ~30–60 px@1080): kệ, bàn, chai lọ, khung tranh chỉ còn là mảng màu; nắng cửa sổ từ trái. Mỗi chương một tông: **đào/kem** #E4D9C7 – #CA9B79 → **lavender** #C1C9E4 – #7989C5 → **hồng** #E9E6E8 – #E98AA3.
2. **Hero:** đồng hồ xoay chậm vào khung (3/4 → chính diện, ~1.7s), nét căng, rộng ~45% khung.
3. **Bung:** đồng hồ quay nghiêng mép rồi bung thành **đám mây 20–30 vật** đúng chủ đề chương (thể thao: tạ ấm, chuối, dây nhảy, thảm · công việc: laptop, xe đẩy, tai nghe · thời trang: kính hồng, nơ), cùng tông màu chương. Vật gần camera to + nhoè (DOF tiền cảnh), vật xa nhỏ + nét → đám mây có chiều sâu thật. Vật lơ lửng, xoay 10–30°/s, trôi 20–45 px/s — không rơi, không dừng.
4. **Gom:** đám mây xoáy ngược về tâm thành dây đeo của đồng hồ mới (3.9 → 4.2s), viền/mặt kính bay vào lắp (4.2 → 4.6s) → hero chương sau.
5. **Đổi màu phòng bằng cắt cứng khi hero đã đứng** (4.83 · 8.83s) — không cắt giữa cú bung/gom, nên cú cắt nhẹ như "chớp mắt".
6. **Easing:** bung = ease-out mạnh (bay nhanh rồi gần như lơ lửng); gom = ease-in (hút về); hero xoay ease-in-out; không nảy.
7. **Bóng / ánh sáng:** bóng khuếch tán mềm trên kệ, không bóng cứng; highlight mềm trên kim loại.
8. **Màu:** đào #CA9B79 / #D1A684 · kem #E4D9C7 · lavender #C1C9E4 · xanh chàm #5668A9 / #455599 · hồng #E98AA3 · cam vật #B25904.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.9 | đồng hồ dây cam xoay vào, phòng đào mờ |
| 1.9–2.2 | quay nghiêng mép → bung |
| 2.2–3.8 | đám mây vật thể thao trôi, xoay |
| 3.9–4.6 | xoáy gom thành dây xanh, viền bay vào lắp |
| 4.83 | cắt sang phòng lavender, hero xanh |
| 6.2–7.9 | mây vật công việc |
| 8.3–8.83 | gom → cắt sang phòng hồng |
| 9.1–12.1 | hero hồng → mây vật thời trang |

## Làm lại trong Remotion
- 2.5D: mỗi vật là ảnh PNG cắt nền trên 1 lớp z riêng, blur theo `cocBlur`; quỹ đạo bung = tâm + hướng `seed(i)` × khoảng cách·`EXPO_OUT`, sau đó drift 20–45 px/s + xoay ω_i 10–30°/s (không dừng); gom = cùng đường nhưng `EXPO_IN`.
- three: mesh đơn giản (`three-kit.tsx`: card, pill, sphere) + phòng nền là ảnh blur 40 px trên plane.
- Đổi tông chương: `colorAt(MAGENTX, t)` hoặc 3 màu neo do Việt chọn; cắt khi hero đứng.
- Bản MagentX: hero = chữ X / điện thoại / thẻ khoá học; mây vật = icon công cụ AI, thẻ footage, chip prompt.

## Dùng khi nào
Giới thiệu sản phẩm/khoá học nhiều module ("một thứ chứa nhiều thứ"), promo app, chuyển chương có đổi màu.
