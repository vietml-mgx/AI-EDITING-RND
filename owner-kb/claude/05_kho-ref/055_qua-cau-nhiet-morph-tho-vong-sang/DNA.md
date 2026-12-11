# 055 · Quả cầu nhiệt morph — thở, phủ khung, vòng sáng tự vẽ (30s, 0 cắt)

- **Nguồn:** https://www.pinterest.com/pin/1133288693748930875/ · /mercedeschiressi/ · không tiêu đề (chữ trong video: "YOUR ENERGY TRANSFORMS" / "BE YOUR ENERGY") · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** brand mood / intro · **Thời lượng:** 30.0s, **0 cắt** · **Khung:** 9:16 (720×1280)
- **Look:** **L24** Cầu nhiệt phát sáng trên đen (mới)
- **Tag:** toi, nhiet-mau, glow, morph, tho, sao-4-canh, cau-sang, phu-khung-blur, chu-hoa-nho-gian, vong-sang-tu-ve, cham-lien-tuc, khong-cat, intro
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-morph-va-ket.png` (0.1–2.8s mỗi 0.3s · 14–23.4s)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** đen #010101 suốt clip (trừ đoạn phủ khung). Không grain.
2. **Vật phát sáng đổi màu kiểu ảnh nhiệt:** xanh đêm #0B0A27 → tím → đỏ #FD1B02 / #FE2707 → cam #FF3707 → vàng → lõi trắng #FFFEFB → về xanh — **một vòng ~2.8s**; quầng ngoài xanh tím (glow 40–80 px), viền đỏ mảnh.
3. **Morph liên tục:** sao 4 cánh (0–3s) → squircle → tròn → blob gợn (3–14s), không điểm dừng.
4. **Thở (đo):** đường kính tương đương **540 → 900 px @1080** — dao động **±20–25% quanh trung bình, chu kỳ ~3.0s** (đỉnh 2.6 · 5.6 · 8.6 · 11.6s), lớn dần nhẹ theo thời gian; tâm lắc **±50 px** dọc quanh y ≈ 52% khung, x giữa.
5. **Phủ khung:** 14.6s cầu lùi / nhoè tan; 16.6–19.6s cả khung thành **trường màu nhiệt nhoè khổng lồ** (blur ≥150 px, xám xanh #596782 / #4C5783, đỏ, cam) — như camera chui vào trong cầu; rồi tối lại.
6. **Chữ:** sans hoa nhỏ đậm vừa, **tracking rộng** (~+15%), trắng, giữa, cỡ ~2.5% chiều rộng; vào bằng xám → trắng (~0.6s), không dời.
7. **Vòng sáng tự vẽ:** 21–24s một cung sáng mảnh (lõi trắng, viền hồng–xanh) **vẽ quanh chữ** thành vòng tròn, có quầng màu nhiệt; giữ tới hết, thở nhẹ.
8. **Màu:** đen #010101 · xanh đêm #0B0A27 · đỏ #FD1B02 / #FE2707 · cam #FF3707 · lõi #FFFEFB · trường nhoè #596782 / #4C5783 / #687074 · đỏ tối #280706 / #470B08.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–3 | sao 4 cánh phát sáng, đổi màu nhiệt một vòng, bắt đầu tròn dần |
| 3–14 | squircle → tròn → blob gợn, thở chu kỳ ~3s, lớn dần |
| 14–15.2 | cầu lùi, nhoè tan vào đen |
| 15.2–16.6 | "YOUR ENERGY TRANSFORMS" xám → trắng |
| 16.6–19.6 | phủ khung: trường màu nhiệt nhoè khổng lồ, chữ mờ trong đó |
| 20.4–21.8 | đen, "BE YOUR ENERGY" |
| 21.8–24 | cung sáng tự vẽ quanh chữ thành vòng |
| 24–30 | vòng sáng thở, tắt dần |

## Làm lại trong Remotion
- Hình phát sáng: SVG path morph (nội suy điểm giữa sao → squircle → tròn → blob, hoặc `@remotion/paths` `interpolatePath`), fill `radial-gradient` lấy màu từ `colorAt()` poline theo pha; 3 lớp `screen`: lõi (blur 4), thân (blur 14), quầng (blur 60, opacity .5, màu lạnh).
- Thở: `r = r0·(1 + 0.22·sin(2πt/3.0)) + nhiễu sin 7s nhỏ`, lớn dần +15% cả đoạn; tâm `y += 50·sin(2πt/5)`.
- Phủ khung: scale cầu ×8 + blur 150 bằng `IN_OUT` 1.5s, rồi tối bằng opacity.
- Vòng tự vẽ: SVG `<circle>` `strokeDasharray` chạy bằng `WRITE` 1.5s, stroke 2 px trắng + `drop-shadow` hồng / xanh.
- Bản MagentX: thang nhiệt → teal #022A32 → #0B7668 → mint #00F7A9 → lõi trắng (giữ "đổi màu theo pha"); hoặc chữ X MagentX làm hình phát sáng đầu tiên rồi morph thành cầu.

## Dùng khi nào
Intro / outro brand, hook mood "chuyển hoá · năng lượng · đột phá", nền chờ cho một câu quote ngắn, chuyển chương trong video dài.
