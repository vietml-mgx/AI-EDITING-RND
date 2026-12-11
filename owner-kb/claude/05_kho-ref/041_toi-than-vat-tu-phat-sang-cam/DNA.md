# 041 · Than tối + vật tự phát sáng cam đỏ — ánh sáng chạy trên vật, cắt nhịp 1.5s

- **Nguồn:** https://www.pinterest.com/pin/986921705832382220/ · đăng bởi /beyondmotion/ · tiêu đề "3D Motion Design" · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** showcase 3D trừu tượng, 4 shot, không chữ · **Thời lượng:** 5.7s · **Khung:** 9:16 (720×1280)
- **Look:** L18 Than + cam đỏ phát sáng (mới)
- **Tag:** toi, than, vat-tu-phat-sang, anh-sang-chay-tren-vat, light-falloff, glow, 3d, khoi-hinh-hoc, cau-toi, xoay-cham, cat-nhip, vat-noi-mach
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-cat.png` (từng 1/15s quanh 3 vết cắt)

## DNA
1. **Nền:** than xám #1E1A1A → #292525, sáng nhẹ sau vật rồi tối dần ra mép (như đèn studio đặt xa) — **không đen tuyệt đối**, nên vẫn đọc được khoảng cách.
2. **Vật là nguồn sáng:** ống trụ, vòng cung, khối lập phương, thanh dài **emissive** gradient đỏ máu #71000B → đỏ #C33727 → cam #DB4729 → lõi vàng nóng ~#FFB060. Mỗi vật có đầu tối – đầu sáng; **ánh sáng chạy dọc vật** (gradient trượt) chứ không bật/tắt.
3. **Ánh sáng là chuyển động chính:** shot khối lập phương (2.83–4.30s) vật gần như đứng yên nhưng mép trên sáng dần đỏ sẫm → cam vàng trong ~1.3s; cầu tối nhỏ phản chiếu vệt sáng. **Light falloff:** vật sáng hắt đỏ lên mặt cầu/sàn gần nó, mờ theo khoảng cách.
4. **Camera:** chậm, roll khẽ; vòng ống trụ quay ngược chiều kim đồng hồ ~25°/s; thanh rơi/xoay. Dời khung đo được 20–110 px/s, cú mạnh nhất (thanh rơi) 180–360 px/s.
5. **Cắt:** 3 cắt cứng 1.33 · 2.83 · 4.30s → shot dài đều **~1.4–1.5s** (cắt theo nhịp). Mỗi shot đã động sẵn từ frame đầu nên cắt không khựng (DẠNG 2 tối thiểu, như ref 030).
6. **Vật nối mạch:** một quả cầu tối nhỏ lơ lửng xuất hiện ở nhiều shot → mắt có điểm neo qua các cú cắt.
7. **Texture:** gần như không grain; bloom mềm quanh vật sáng (~20–40 px); không lens flare.
8. **Màu:** than #1E1A1A / #292525 · đỏ máu #9B0916 · đỏ #C33727 · cam #DB4729 / #E85737 · lõi vàng ~#FFB060.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.33 | vòng cung đỏ quét quanh mép cầu lớn, sáng chạy dọc vòng; cầu nhỏ lơ lửng |
| 1.33–2.83 | bông 8 ống trụ phát sáng xoay chậm, đầu ống sáng → đuôi tối |
| 2.83–4.30 | khối lập phương đỏ, mép trên sáng dần; cầu tối phía trên |
| 4.30–5.7 | thanh dài rơi/xoay, sáng dần từ một đầu |

## Làm lại trong Remotion
- three: `MeshStandardMaterial` emissive + `emissiveIntensity` theo frame; gradient emissive bằng texture 1D có `offset` trượt theo frame (ánh sáng chạy). Bloom: lớp DOM nhân bản blur 30 px `mix-blend-mode: screen` (EffectComposer không chạy với @remotion/three — xem ghi chú `Camera3D`).
- DOM: div `linear-gradient` đỏ → cam + lớp glow; falloff giả = `radial-gradient` màu vật trên nền, opacity 0.2–0.35, bán kính 1.5–2× vật.
- Cắt theo beat: 1.33s ≈ 2 phách ở 90 BPM.
- Bản MagentX: đổi cam đỏ → mint #00F7A9, nền than → teal #022A32 (cùng DNA "vật tự sáng trên tối").

## Dùng khi nào
Hook năng lượng/công nghệ, chuyển chương, intro AI, cảnh "ý tưởng bừng sáng", nền cho số liệu nóng.
