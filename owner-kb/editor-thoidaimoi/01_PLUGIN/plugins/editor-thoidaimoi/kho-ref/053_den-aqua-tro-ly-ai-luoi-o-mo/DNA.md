# 053 · Đen + aqua phát sáng — trợ lý AI, lưới ô mờ thở, vật vào thay cắt

- **Nguồn:** https://www.pinterest.com/pin/992762311624499031/ · /flau4real_agency/ · "Salyq.AI — Smart Assistant Motion Design" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** promo app AI (vấn đề → giải pháp → kết quả → logo), **0 cắt cứng** · **Thời lượng:** 13.9s · **Khung:** 9:16 (720×1280)
- **Look:** **L01** (biến thể đen + aqua; đổi aqua → mint là ra MagentX)
- **Tag:** toi, aqua, glow, luoi-o-mo, icon-3d-phat-sang, lat-3d, chu-go, tu-khoa-mau, dien-thoai-3d, dof-tien-canh, vat-vao-tu-duoi, motion-blur, logo-ket, gioi-thieu-tinh-nang
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-chuyen-canh.png` (0–0.85 · 3.5–3.95 · 6.6–7.6 · 10.9–11.5s)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** đen #030404 + **lưới ô vuông teal tối** nhiều cỡ (#041A16 / #052926 / #043935 / #054945 / #045855), nhoè ~6–10 px, ô **sáng / tắt chậm lệch pha** như pixel thở; dày và sáng hơn ở đáy, tối dần lên trên → chiều sâu bằng độ sáng.
2. **Vật:** bóng đèn icon 3D aqua **phát sáng đặc** #2CFCF3 (glow 30–60 px) — vào bằng scale 0 → 100% trong ~0.3s rồi **lật quanh trục Y** (0.7s còn một vệt mỏng); giấy tờ trắng bay vào từ trên; dấu "?" 3D aqua lớn nhỏ ở nhiều độ sâu (cái gần to + nhoè); điện thoại 3D viền teal phát sáng, màn hình giấy tờ, **dấu tích** xanh ngọc #03E8CB bật lên.
3. **Chữ:** sans đậm trắng (~3.5–4% chiều cao) ở 1/3 dưới, **gõ từng ký tự**, từ khoá aqua; logo "Salyq.AI" serif nhỏ ở đỉnh, cố định cả clip (lớp neo).
4. **Chuyển cảnh không cắt:** vật cũ thu nhỏ / bay lên; vật mới **vào từ dưới cực lớn + nhoè** (điện thoại 7.0–7.4s: chiếm cả khung, blur ~20–30 px, rồi lùi về cỡ thật và nét trong ~0.4s) → "dolly ngược" bằng vật. Vật vào 158–225 px/s; giữa các cú vào khung gần đứng (0–45 px/s) nhưng **lưới ô vẫn thở**.
5. **Kết:** điện thoại rơi xuống có nhoè chuyển động (11.0–11.4s), còn logo giữa khung, lưới ô đáy sáng dần.
6. **Nhịp:** 4 beat ~3.5s: đèn (0–3.6) · giấy + "?" (3.7–7.0) · điện thoại + tích (7.0–11.0) · logo (11.3–13.9).
7. **Texture:** glow aqua + hạt sáng li ti quanh vật + lưới ô nhoè; không grain thấy được.
8. **Màu:** đen #030404 · teal tối #041A16 / #052926 / #043935 / #054945 · aqua #2CFCF3 · xanh ngọc #03E8CB · trắng #EAFCFC.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–0.55 | logo trên đỉnh; bóng đèn aqua nở ra; chữ gõ "Умный помощник Salyq.AI" |
| 0.7 | bóng đèn lật quanh trục Y |
| 1.0–3.6 | giữ, chữ đổi "Подскажет", lưới ô thở |
| 3.65–3.95 | đèn thu nhỏ; giấy tờ bay vào từ trên |
| 4.3–6.8 | cụm giấy + dấu "?" 3D aqua nhiều độ sâu; "Какую форму заполнить?" |
| 7.0–7.6 | điện thoại vào từ dưới cực lớn nhoè → lùi về; "Проверит ошибки" |
| 8.6–10.9 | dấu tích xanh bật trên màn hình |
| 11.0–11.5 | điện thoại rơi ra (nhoè) → logo |
| 11.5–13.9 | logo giữa, lưới ô đáy sáng dần |

## Làm lại trong Remotion
- Hợp xưởng (2.5D DOM): lưới ô = 60–90 div vuông màu poline teal, `opacity = 0.3 + 0.3·sin(2πt/T_i + φ_i)` với T_i 2–5s, blur 6 px, gradient che từ trên xuống.
- Icon = SVG + `drop-shadow(0 0 12px mint) drop-shadow(0 0 36px mint/.5)`; lật Y = `rotateY` 0 → 360° bằng `IN_OUT` 12 frame.
- Vật vào từ dưới lớn + nhoè: scale 2.2 → 1, blur 28 → 0, `EXPO_OUT` 14 frame, rồi cộng drift 15–30 px/s.
- Chữ gõ ký tự 2 frame/ký tự, từ khoá mint.
- Bản MagentX: aqua → mint #00F7A9, nền giữ đen hoặc #03161A; logo MagentX (`BrandXSvg`) thay logo; 3 beat = vấn đề học viên → công cụ AI → kết quả.

## Dùng khi nào
Promo tính năng AI ("trợ lý làm hộ…"), explainer 3 bước vấn đề → giải pháp → kết quả, ads khoá học AI, end card logo.
