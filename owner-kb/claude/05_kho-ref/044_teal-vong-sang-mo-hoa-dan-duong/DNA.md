# 044 · Teal + vòng sáng mờ + bông hoa dẫn đường (studio UI/UX, chậm, hữu cơ)

- **Nguồn:** https://www.pinterest.com/pin/333759022406800725/ · board "Motion" của /baikovphilipp/ (đã lướt ở `_LUOT-board-motion-philipp.md` #32, nay học sâu) · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** quảng cáo studio thiết kế UI/UX ("Everything starts with an idea" → "Ready to grow?") · **Thời lượng:** 47.3s · **Khung:** 16:9 (736×414 bản pin)
- **Look:** L01 (biến thể xanh lá + lime)
- **Tag:** toi, teal, gradient-anh-sang, vong-sang-mo, vat-dan, chu-go, theo-tu, chu-tren-duong-cong, the-kinh, footage-mo-nen, ui-nghieng, motion-blur, dao-sang-toi, chu-lap-nen, lien-mach, cham-lien-tuc
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip) · `sheet-day-0-10s.png` (mỗi 0.5s, 0.2–9.7s)

## DNA
1. **Nền teal nhiều lớp:** #07241D → #0A362A → #0B4738 → #0D5847, có **vòng sáng mờ khổng lồ** (donut defocus như bokeh của một vòng đèn) màu teal #0B7668 và lime #C8E64B, trôi / phình chậm phía sau → chiều sâu bằng ánh sáng, không cần vật.
2. **Vật dẫn:** một bông hoa nhỏ vàng chanh (lõi cam) có mặt ở mọi cảnh: chạy theo dòng chữ, chui vào vòng tròn, nằm trong thẻ kính, **lao vào camera (nhoè) để chuyển cảnh** (9.2s), rơi ra làm dấu chấm câu.
3. **Chữ:** sans gọn chữ thường (kiểu Inter / General Sans), trắng ngà; từ khoá đổi lime/vàng ("Sketch", "grow", "Ideas"); **hiện từng từ như gõ**; từ **bám đường cong** ("Sketch" chạy theo cung tròn); cỡ vừa (~8–10% chiều cao khung), nhiều khoảng thở.
4. **Đường mảnh:** cung tròn hairline teal sáng #0E967A cắt khung, chấm nhỏ chạy dọc cung; 3 vòng hairline giao nhau quanh chữ "Idea".
5. **Nhịp:** gần như liền mạch — chỉ **3 cắt cứng** (14.2 · 23.85 · 42.16s), cả 3 đều là **đảo tối ↔ sáng** (kem-lime #EBFBD7 / #F8FCE6). Vật/thẻ vào nhanh (≥135 px/s, có motion blur) rồi dừng mềm; vòng sáng nền trôi 20–60 px/s; đoạn footage (11–13s) mờ hẳn + chữ đè, pan 23–34 px/s.
6. **Thẻ kính:** ô vuông bo góc viền phát sáng lime, bên trong có hoa; dashboard UI nghiêng 3D xếp tầng, lướt ngang có nhoè chuyển động (29–36s).
7. **Pha sáng:** nền kem-lime cực nhạt + vòng tròn xanh nhạt + chữ khổng lồ lặp mờ "GROWTH / CLARITY" làm nền (giống chữ lặp nền ref 019); ảnh người trong khung chữ nhật + cung lime ôm khung.
8. **Màu:** teal #07241D · #0A362A · #0B4738 · #0D5847 · teal sáng #0E967A · lime #C8E64B / #90B637 · vàng hoa ~#E8F04A · kem-lime #EBFBD7 / #F8FCE6 · chữ trắng ngà.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–2.6 | "Everything starts with a" gõ theo từ; viên thuốc lime phóng ngang; vòng sáng lime mờ ở đáy |
| 2.7–3.7 | vòng tròn nở từ hoa → "Idea" giữa 3 vòng hairline |
| 4.2–5.7 | "Sketch" chạy theo cung tròn lớn |
| 6.2–6.7 | "Question", hoa sáng làm chấm |
| 7.2–9.2 | thẻ kính + hoa, "What if this could grow?" |
| 9.2–9.8 | hoa phóng to lao vào camera, nhoè → cảnh sau |
| 11–13 | footage người làm việc mờ + "Turning Ideas into exe…" |
| 14.2 | cắt sang sáng: "GROWTH", "CLARITY" lặp mờ, cung xanh |
| 21–23 | ảnh người trong khung + cung lime |
| 23.85 | cắt về tối: dashboard UI nghiêng |
| 29–37 | hoa trong vòng sáng, thẻ thanh toán, "Clear actions", "All crafted to move" |
| 40.7 | "Because great design isn't just" |
| 42.16–47 | cắt sáng: "It's how" → "Ready to grow?" |

## Làm lại trong Remotion
- Rất hợp xưởng: nền như `HookChieuSau` / `MotChu`; **vòng sáng** = div tròn `border: 60–120px solid` màu poline + `blur(40–80px)`, scale/translate theo sin chu kỳ 7 / 11 / 13s (lệch pha) — không bao giờ đứng.
- Hoa = SVG 8 cánh xoay chậm; khi chuyển cảnh: scale lên 6–10× bằng `EXPO_IN` + blur tăng → cắt.
- Chữ theo cung: SVG `<textPath>` với `startOffset` chạy theo frame (curve `GLIDE`).
- Gõ theo từ: `PopWords` kiểu `len`, opacity nhanh, không pop.
- Màu: `MAGENTX` poline gần trùng (teal + mint). Thay lime bằng mint #00F7A9, hoặc giữ lime làm accent phụ nếu Việt chọn.

## Dùng khi nào
Ads/brand MagentX, giới thiệu dịch vụ/quy trình (ý tưởng → phác → tăng trưởng), explainer chậm sang, CTA "Ready to…".
