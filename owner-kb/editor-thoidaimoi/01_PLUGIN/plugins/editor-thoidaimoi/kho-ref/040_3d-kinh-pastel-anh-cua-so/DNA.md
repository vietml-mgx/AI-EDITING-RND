# 040 · 3D kính pastel — ánh sáng cửa sổ, DOF nông, cắt trên nhoè

- **Nguồn:** https://www.pinterest.com/pin/605382374943725046/ · đăng bởi /grogery00/ · tiêu đề "3D Composition/Lighting Practice" · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** bài dựng cảnh + ánh sáng 3D, 3 shot, không chữ · **Thời lượng:** 9.3s · **Khung:** 9:16 (720×1280)
- **Look:** L19 Pastel studio 3D (mới)
- **Tag:** sang, pastel, 3d, kinh-mo, gradient-trong-vat, anh-sang-cua-so, bong-rem-cua (gobo lá), chieu-sau, dof-tien-canh, bong-do-mem, haze, vat-the-noi, xoay-cham, cat-tren-nhoe, loop
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-chuyen-canh.png` (0.1–2.75s và 6.2–9.25s, 2 cú chuyển)

## DNA
1. **Không gian:** studio trắng xanh lạnh #EBF8FE / #E0E9F9, sàn bóng phản chiếu mờ; hậu cảnh là **cửa sổ cháy sáng** = nguồn sáng duy nhất, mềm, từ trên-trái. Shot 2–3: **bóng lá / khung cửa (gobo)** in mờ lên vách lilac #B9C5E9 / xám lạnh #B8BBC4.
2. **Vật:** tấm kính/acrylic dày có **gradient bên trong** (xanh dương ~#2F5BE8 → xanh lá ~#2BD67B; hồng tím #D297F9 → magenta #BC58D7; xanh băng #7CA7DA). Mặt kính **mờ có hạt** (frosted) chứ không bóng gương. Shot 2: chồng đĩa magenta + ống teal + đĩa lilac + bi trắng nhỏ lăn. Shot 3: 8 tấm kính xoè thành bông hoa, 1 tấm rắc bụi sáng lấp lánh.
3. **Camera:** shot 1 mở cận 1 tấm, **truck ngang nhanh** (≥250–360 px/s trong ~0.3s, 0.5→0.9s) lộ hàng tấm xếp lùi sâu, rồi chậm lại 20–45 px/s; tấm phía sau **trồi lên** từ dưới (tấm hồng 1.7→2.5s) như nổi trên nước. Shot 2: trôi 25–90 px/s + vật xoay quanh trục đứng. Shot 3: camera gần như đứng, vật tự xoay (~10°/s).
4. **Độ sâu:** DOF nông kiểu ống 85mm — tiền cảnh sát camera nhoè ~30–50 px@1080, tấm thứ 3–6 nhoè tăng dần; **haze trắng** từ cửa sổ làm lớp xa nhạt dần về màu nền (phối cảnh khí quyển); phản chiếu mờ trên sàn nối vật với mặt đất.
5. **Chuyển cảnh:** cuối shot 1 tấm kính nghiêng + camera lia mạnh (2.55 → 2.73s) → **cắt khi đang nhoè**, shot 2 vào cũng đang nhoè rồi chậm dần. 6.3 → 6.4s: xấp thẻ xếp chồng **xoè ra** thành bông hoa (vật làm cầu). Cuối clip quay nhanh nhoè → nối vòng lặp.
6. **Easing:** mọi thứ ease-in-out dài, không dừng gắt; tấm trồi lên chậm dần; quạt xoè ease-out ~0.6s rồi chuyển sang quay đều rất chậm.
7. **Texture:** hạt mờ trong kính, bụi sáng, bloom quanh cửa sổ; không grain phủ khung.
8. **Màu:** trắng xanh #EBF8FE · lilac #B9C5E9 · xám lạnh #B8BBC4 · xanh dương → xanh lá trong kính · hồng tím #D297F9 · magenta #BC58D7 · xanh băng #7CA7DA.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–0.5 | cận 1 tấm kính xanh → lá đứng nghiêng trên sàn bóng |
| 0.5–0.9 | truck ngang nhanh, lộ hàng tấm lùi sâu |
| 0.9–2.55 | trôi chậm, tấm hồng trồi lên |
| 2.55–2.73 | tấm nghiêng + lia nhoè → cắt |
| 2.73–6.3 | chồng đĩa xoay chậm, bi lăn, bóng lá trên vách lilac |
| 6.4–7.0 | xấp thẻ xoè thành hoa |
| 7.0–8.9 | hoa kính quay chậm, bụi sáng |
| 9.0–9.3 | quay nhanh nhoè, về đầu vòng lặp |

## Làm lại trong Remotion
- 3D thật theo mẫu `Camera3D` v2: `MeshPhysicalMaterial` {transmission 0.6–0.9, roughness 0.35–0.5 (kính mờ), thickness 1–2}; gradient trong kính bằng texture canvas lấy màu từ `palette.ts`.
- Ánh sáng: một nguồn mạnh từ "cửa sổ" (Directional/RectArea) + gobo (`blobTexture` trong `three-kit.tsx`) chiếu lên vách; DOF tách lớp theo `cocBlur`; bloom = lớp DOM blur 60 px `screen`.
- Bản 2.5D DOM: div bo góc 24 px nền gradient + noise SVG, mỗi tấm 1 z, blur theo z.
- Cắt trên nhoè: 2–3 frame cuối/đầu blur theo trục chuyển động (SVG `feGaussianBlur stdDeviation="x 0"`), tốc độ hai bên vết cắt bằng nhau (luật ref 021).

## Dùng khi nào
Nền sản phẩm số/app sạch sang, intro brand pastel, B-roll "ý tưởng / sáng tạo", end card mềm, cảnh "thở" giữa hai đoạn nặng chữ.
