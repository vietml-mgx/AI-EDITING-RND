# 045 · Logo macro — nét chữ phát sáng trên navy–đào, ghép logo thật chậm

- **Nguồn:** https://www.pinterest.com/pin/1102678290014487299/ · đăng bởi /Crushon_agency/ · tiêu đề "Animation logo Stranger Thing effect Motion Design" · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** logo reveal / brand loop · **Thời lượng:** 28.0s · **Khung:** 9:16 (720×1280)
- **Look:** L09 (bản tối: navy + aurora đào)
- **Tag:** toi, navy, dao, logo-reveal, macro-chu, chu-phat-sang, glow, gradient-long, muc-loang, vignette, cat-macro, ghep-chu-cham, kerning-co, tho, loop
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-ghep-logo.png` (12.6–17.35s, mỗi 0.25s)

## DNA
1. **Nền:** navy sâu #050B27 → #0A1856, các đốm gradient lỏng đào/hồng #F6B9A7 và tím xám #51466A trôi chậm như **mực loang dưới nước** (blur ~80–150 px@1080); mép khung tối gần đen #04050A (vignette nặng ~40%).
2. **4 shot macro (0–14s):** camera cực cận nét chữ của logo (nét cong, chân chữ, hai nét đứng). Nét chữ là **ống ánh sáng**: lõi trắng nóng #FEFAF8, viền đào, glow lan 20–40 px; phần xa nhoè DOF. Mỗi shot trượt chậm 2.5–3.5s rồi cắt cứng (5.05 · 7.83 · 10.34 · 13.96s).
3. **Ghép logo 14.1 → 17.1s (3s):** chữ đã ở cỡ cuối, lệch dọc (R cao, ω thấp, H cao) và giãn ngang; trượt về đường chuẩn + **khít kerning** bằng ease-out rất dài: ~70% quãng trong 1.2s đầu, 1s cuối chỉ nhích vài px (tốc độ ~30–60 px/s → gần 0).
4. **Tagline nhỏ hiện sau khi logo đã đậu** (17.1s, fade ~0.3s).
5. **17–28s giữ logo mà vẫn sống:** đốm đào nền thở/trôi (opacity ~0.6 ↔ 1, chu kỳ ~4s), glow chữ thở ±10%.
6. **Chữ:** wordmark serif display trắng phát sáng, một chữ thay bằng nét script ("ω" cho "u").
7. **Texture:** không grain rõ; chất liệu đến từ glow + gradient mực loang + vignette.
8. **Màu:** navy #050B27 / #0A1856 / #19235C · đào #F6B9A7 / #F7C5B6 · tím xám #51466A · trắng nóng #FEFAF8 · đen mép #04050A.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–5.05 | macro nét cong lớn trên nền mực loang |
| 5.05–7.83 | macro chân chữ, đốm đào lan rộng |
| 7.83–10.34 | nét đào cận trên vùng sáng nhất (khung gần trắng) |
| 10.34–13.96 | hai nét đứng phát sáng trượt chậm |
| 14.1–17.1 | các chữ lệch dọc trượt về, kerning khít dần |
| 17.1 | tagline hiện |
| 17.1–28 | giữ, nền và glow thở |

## Làm lại trong Remotion
- Logo = SVG path stroke trắng + `drop-shadow` nhiều lớp (0 0 6px trắng, 0 0 24px đào .6, 0 0 60px đào .3).
- Macro = scale 8–20× vào một vùng path, blur tăng theo khoảng cách tới "tiêu điểm" (mặt nạ gradient); trượt chậm 20–40 px/s.
- Nền mực loang = 4–6 `radial-gradient` màu poline, tâm trôi theo sin chu kỳ 7 / 11 / 13s.
- Ghép: `run()` với `LAND` / `ALIGHT` ~90 frame, mỗi chữ trễ 2–3 frame; tagline vào sau khi chữ cuối đậu.
- Bản MagentX: chữ X 3 mảnh (`BrandXSvg`) phát sáng mint trên teal; macro vào 3 mảnh rồi ghép.

## Dùng khi nào
Logo reveal / outro chậm sang trọng, intro series, end card, nền brand loop sau CTA.
