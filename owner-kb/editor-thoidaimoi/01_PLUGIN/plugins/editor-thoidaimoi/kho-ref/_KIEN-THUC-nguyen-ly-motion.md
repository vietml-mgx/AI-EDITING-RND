# Kiến thức: nguyên lý motion học từ 2 repo (2026-11-09)

Nguồn (MIT, đọc ngày 2026-11-09, không cài plugin):
- **A.** `dylantarre/animation-principles` — 144 skill áp 12 nguyên lý Disney theo 12 góc nhìn. Phần A ở dưới.
- **B.** `kylezantos/design-motion-principles` — 1 skill, tổng hợp gu motion của Emil Kowalski (Linear), Jakub Krehel, Jhey Tompkins. Viết cho UI web, phần chuyển được sang video ghi ở đây.

Luật nhà (CLAUDE.md của xưởng) vẫn đứng trên; chỗ repo khác luật nhà ghi ở mục "Mâu thuẫn".

---

## A. animation-principles (12 nguyên lý Disney) — phần mới so với luật nhà
Repo ~80% là UI web; không có luật thời gian đọc, chữ theo từ, safe zone 9:16 (xưởng đã chặt hơn ở các mục đó). Số frame quy đổi @30fps.

### A1. Anticipation (lấy đà) — luật nhà có curve nhưng chưa có cỡ
- Tỉ lệ **Lấy đà : Hành động : Follow-through = 20 : 50 : 30**. Cổ điển 1:2 (1 nhịp đà / 2 nhịp động).
- Mọi chuyển động >200ms nên có đà = **30–50%** hành động, **ngược chiều** hành động. Motion graphics: **2–4 frame chuyển động ngược** (vd thu nhỏ nhẹ trước khi phóng to).
- Theo độ dài cú chuyển: 300–500ms → đà 3–4f · 500–800ms → 5–6f · 800–1200ms → 6–9f · 1200–2000ms → 9–12f · >2000ms → 12–18f. Dưới ~100ms (3f): không đà, không cung.
- **Camera lùi nhẹ trước khi đẩy vào**; đẩy chậm vào mặt rồi lùi chậm để lộ cảnh.
- Gây bất ngờ: đà dài + hành động nhỏ, hoặc không đà + hành động lớn. Đà càng to thì hành động sau càng được phép nhanh.

### A2. Follow-through, lệch tầng, settle
- Phần phụ **chạy tiếp 4–8 frame** sau khi phần chính dừng.
- Lệch theo tầng (≈2.5–5f mỗi tầng): gốc f0 → chính f2–3 → phụ f4–6 → tầng 3 f6–10. Vd: từ khoá → gạch chân → chip → HUD. (Stagger 2–4f của nhà là 1 tầng.)
- Thời gian settle: sau cú 500–800ms → 3–6f · 800–1200ms → 6–9f · 1200–2000ms → 9–15f.
- **Tagline xuất hiện sau khi logo đã đậu.**

### A3. Stagger và dàn trận
- Stagger tối ưu = **10–20% thời lượng mỗi phần tử**; các bước **chồng 30–50%** lên bước trước (không có khoảng trống, không bắt đầu cùng lúc).
- Tổng một chuỗi stagger tối đa **500–800ms**.
- Kiểu stagger: tăng tốc 0/2/4/5f · giảm tốc 0/1/3/5f.
- "Một gia đình": cùng curve, khác thời lượng — chính 400 / phụ 350 / tầng 3 300ms.
- Phần quan trọng nhất động **đầu tiên hoặc cuối cùng**.

### A4. Hold (giữ hình)
- Logo: đà 200–400ms · reveal 400–800ms · settle 200–400ms · **giữ 1–2s**. Theo nền tảng: social video **1.5–2s**, Stories 1–1.5s, bumper 6s 1s.
- Thấy vội → **giữ tư thế chính thêm 2–4 frame**. Phản ứng cảm xúc: 8–12f + giữ. Va chạm nặng: 2f chạm + ≥12f settle.
- Explainer: **làm mờ nội dung đã xong xuống 30–50%** (khớp cảnh `ExplainerGiong` dự kiến).

### A5. Thời lượng
- Bảng MG: chữ reveal 15–25f · lower third vào 12–18f / ra 8–12f · chuyển cảnh 10–20f · logo 30–60f.
- Theo quãng đường: `min(600ms, 300ms·√(quãng/100px))` (trần 600ms = MAX_MOVE_MS của nhà); vật lớn đi chậm hơn; đường cong cần lâu hơn đường thẳng.
- Thứ bậc thời lượng: base ×0.5 / ×1.5 / ×2. Dưới 150ms chỉ ease-out; từ 400ms mới dùng in-out trọn.

### A6. Cung (arc) và biên độ
- Độ cong mặc định **10–20% quãng đường** (tinh tế), 30–50% (kịch tính); điểm điều khiển vuông góc đường đi, lệch về đầu để có cảm giác ease-out. Chuyển động nhanh cần cung rõ hơn mới đọc được.
- Mức phóng đại: corporate 1.1–1.2× · consumer 1.3–1.5× · bold 1.6–2×. Cách chỉnh: đẩy tới khi rõ là quá, rồi lùi 20%.
- Biên độ hành động phụ so với chính: chuyên nghiệp 10–20% · consumer 30–40% · biểu cảm 50–60%.
- Pha 2 cảm xúc: chính 70% / phụ 30%. Cùng hành động = cùng animation; lệch thời lượng tối đa ±50ms.

### A7. Chiều sâu và camera
- **Looming:** vật tiến về camera lớn rất nhanh ở cuối. Vì kích thước màn hình `s = zoom/z`, **ease kích thước chiếu (s), không ease z thô**, nếu không sẽ thấy giật tăng tốc cuối.
- 24fps cần motion blur; blur chuyển động cho lớp phụ để dồn tiêu điểm.
- Tránh "tangent" (mép các lớp trùng nhau làm dẹt chiều sâu).
- Quá nhiều tầng sâu → rối không gian: ít tầng, tiền/hậu cảnh rõ, dựng không gian trước.

### A8. Vòng lặp nền
- Chu kỳ các lớp là **số nguyên tố** (3/5/7s, 5/7/11s) để không bao giờ trùng nhịp; nhiều phần trong 1 vòng lệch pha 120°.
- Thở 2–4s (êm: 4–6s/chu kỳ) · trôi 3–8s · ambient 5–15s; biên độ scale 0.98–1.02.
- Lặp chậm thường **<1px/frame → vi phạm `driftOk`**: lặp bằng opacity/blur/ánh sáng thay vì vị trí, hoặc tăng biên độ.
- Thử: xem 30 giây vẫn dễ chịu không; người xem để ý thấy rõ = quá mạnh.

### A9. Gây chú ý, an toàn
- Tối đa **1–2 chuyển động cùng lúc**, chỉ 1 thứ "gọi mắt" mỗi lúc. Chính nhanh, nền rất chậm.
- Pulse CTA 1.0→1.1→1.0, chu kỳ 2–3s (gấp: 1–1.5s), **dừng sau 3–5 lần hoặc 10s**.
- **Không nhấp nháy quá 3 lần/giây** (WCAG 2.3.1) — áp cho flash, glitch, light leak.
- Rủi ro say: vùng chuyển động >1/4 khung, zoom vào–ra nhanh liên tiếp, nhiều tầng parallax, đổi hướng đột ngột → dùng có kiểm soát, không cấm.

### A10. Nhạc, thương hiệu, dữ liệu
- Beat chính = reveal; ô nhịp = chuyển đoạn; **im lặng trước cú reveal** rất mạnh.
- Thời lượng theo thương hiệu: luxury 500–800ms không nảy · tech 200–400ms · playful 300–500ms có overshoot.
- Biểu đồ: đường vẽ 600ms, cột stagger 50ms, pie quét theo chiều kim đồng hồ từ 12h; lưới trước dữ liệu, nhãn sau; counter dừng một nhịp trước khi đếm nhanh.

### A11. Công thức cảm xúc → chuyển động
| Cảm xúc | Thời lượng | Đà | Curve | Biên độ | Settle | Tránh |
|---|---|---|---|---|---|---|
| Sang trọng (MagentX) | 300–500ms, reveal 500–700ms | 100–150ms "dồn trọng lượng nhẹ, không lấy đà" | ease-out kéo dài (0,0,0.2,1) | 0–5% / phóng đại 0–10% | "như lụa rơi", không nảy, không rung | trang trí, biến dạng |
| Mạnh mẽ | 150–300ms, va 100–150ms | 100–200ms gom lực | ease-out mạnh dừng gắt (= `LAND`) | squash 10–15% chỉ lúc va; "phóng đại cú va, không phóng đại quãng đi" | ngắn, không nảy | kéo giãn, đường lan man |
| Hứng khởi | 100–300ms, bước 50–100ms | 100–150ms | out gắt (0.22,1,0.36,1) | 20–40% | bật lại | bố cục tĩnh; nhớ chừa nhịp nghỉ |
| Chuyên nghiệp | 150–250ms | 50–100ms | ease-out | 0–5% | tối thiểu | chuyển động trang trí |
| Tin cậy | 250–400ms | 50–100ms | in-out đối xứng | 5–10% | nhanh | thời lượng thất thường (±50ms) |
| Êm | 400–800ms+, fade 400–600ms | 200–400ms | nặng 2 đầu (0.4,0,0.6,1) | 2–5% | ≥500ms trôi về nghỉ | cú nhanh, góc gắt |
| Gấp/CTA | 100–200ms, nhịp 1–2s | 0–50ms | khởi nhanh, dừng gắt | 15–40% | dừng gọn | đường cong thong thả, khan hiếm giả |
| Vui/Thân thiện | 150–350ms | 100–150ms | ease-out mềm / overshoot | 10–30% | nảy nhẹ 1–2 lần | linear, tăng tốc gắt |

### A12. Chẩn đoán animation yếu (sửa từng lỗi một)
| Triệu chứng | Nguyên nhân | Sửa |
|---|---|---|
| Lơ lửng, không trọng lượng | khoảng cách đều, không ease-in đầu, phần phụ không trễ | ease-in đầu, ease-out dài ở điểm dừng, thêm 2–4f settle |
| Cứng, máy móc | đường thẳng, mọi thứ động cùng lúc, đối xứng | cung 10–20%, lệch 1–3f, phá đối xứng |
| Khó hiểu | nhiều tiêu điểm, quá nhanh, không đà | 1 thứ động mỗi lúc, kéo dài đà, giữ thêm 2–4f, nền đứng yên ở beat chính |
| Nhàm | không tương phản tốc độ | nhanh thì nhanh hơn, chậm thì chậm hơn; thêm nhịp đà; giữ trước cú chốt |
| Cú chốt yếu | đà quá ngắn/nhỏ | đà dài/lớn hơn, thêm tín hiệu phụ |
| Lộ bài trước | đà quá dài | rút ngắn đà |
| Vội | không có nhịp nghỉ | chèn nghỉ, giữ lâu hơn, bớt mật độ |
| Lê thê | quá nhiều frame | **cắt 30% thời lượng** — đa số animation quá chậm |
| Hoạt hình quá đà | squash/follow-through quá | kéo về ~120% thay 200%, thêm settle |
| Dẹt, không sâu | thiếu dấu hiệu Z | chồng lớp, chuyển động Z, parallax tốc độ nhất quán |
| Sai tông | chưa gọi tên cảm xúc | gọi tên cảm xúc + 3 từ chuyển động; che nội dung đi, motion có đúng cảm xúc không? |
- Thử tốc độ: bản ngắn 50% và dài 50%, xem 2× và 0.5×.

### A13. Mâu thuẫn với luật nhà → mặc định theo luật nhà, trừ khi DNA ref đòi
1. Repo cho overshoot 120–150%, damped-oscillation, spring/back curves → nhà chỉ có POP-IN 108%, còn lại dùng curve đuôi dài (`LAND`, `ALIGHT`, `GLIDE`).
2. "Moving hold, đứng yên là chết" → được, nhưng hold chuyển động phải qua `driftOk` hoặc chỉ đổi opacity/blur/ánh sáng.
3. Linear cho đường thẳng/đếm ngược → đường thẳng được, timing linear chỉ cho thứ cơ khí.
4. Squash/stretch nặng (80→120%) → không hợp gu Apple-minimal của Việt.
5. "Bỏ parallax, tránh zoom" (luật UI tiếp cận) → với video là **tiết chế**: zoom có ease, không zoom vào–ra liên tiếp.
6. Exit nhanh hơn 20–30% → nhà nhanh hơn 50%, giữ luật nhà.
- **Không cài plugin repo A**: 144 mô tả skill gây nhiễu, nhiều cái đẩy spring/elastic trái luật nhà; đã chắt vào file này.

---

## B. design-motion-principles (Emil · Jakub · Jhey)

### 3 câu hỏi trước mỗi chuyển động
- **Emil — "Có nên động không?"** Không nêu được mục đích (dẫn mắt, phản hồi, nối mạch) thì bỏ.
- **Jakub — "Đã đủ tinh tế chưa?"** Chuyển động tốt là chuyển động người xem *không để ý* — họ chỉ thấy "mượt", không thốt "animation đẹp ghê". Ngoại lệ: cú chốt/hook, nơi cái nhìn thấy chính là mục đích.
- **Jhey — "Nó còn có thể thành gì?"** Dùng khi tìm ý tưởng/đề xuất cho Việt; khi ship cho khách thì về Jakub.
- Gán trọng số theo loại video: ads/sản phẩm cao cấp, explainer → **Jakub chính, Emil phụ**; hook/intro/showreel → **Jakub + Jhey**; video kiến thức lặp series → **Emil** (nhẹ, nhanh, không lặp trò).

### Dấu hiệu "AI slop" trong motion (soát mỗi bản dựng)
Không sai nếu dùng 1 lần có chủ ý; thành slop khi **lặp đều khắp nơi**.
| Mẫu | Ngưỡng gắn cờ | Sửa |
|---|---|---|
| Vật phát sáng nhấp nháy / thở lặp (pulse, glow loop) | gắn cờ mọi lần | dùng trạng thái tĩnh; muốn nhấn thì 1 cú duy nhất |
| Mọi thứ vào bằng blur giống nhau | ≥3 thành phần cùng giá trị blur trong 1 cảnh | blur chỉ cho chữ chốt/hero; còn lại opacity + dời ngắn |
| Mọi thứ vào bằng cùng 1 công thức fade + trượt lên | ≥4 thành phần giống hệt (cùng thời lượng, cùng curve, cùng quãng) | phân cấp: hero có chuyển động riêng, phụ nhỏ và nhanh hơn |
| Stagger cho mọi danh sách | ≥2 cụm stagger trong 1 cảnh | stagger chỉ cho 1 khoảnh khắc đáng nhớ |
| Nảy/spring có bounce cho thứ "nghiêm túc" | mọi lần | bounce chỉ cho khoảnh khắc vui/nhí nhảnh |
| Chữ/khối tĩnh cũng "fade in" chỉ để fade | khi chuyển động không phục vụ gì | xuất hiện thẳng hoặc cắt |

### Quy tắc cụ thể
- **Exit nhẹ hơn enter về quãng đường**, không chỉ nhanh hơn: vào trượt 12px thì ra chỉ ~−8px + fade (người xem đã nhìn sang thứ mới).
- **Không bao giờ scale từ 0.** Bắt đầu từ ≥0.9 (Emil). Riêng POP-IN VIỆT POP bắt đầu 70% là DNA đã chốt của Việt — giữ, nhưng chỉ cho chữ POP.
- **Vật nhỏ động nhanh hơn vật lớn.** Không dùng 1 thời lượng cho mọi thứ.
- **Chuyển động xuất phát từ nguồn logic của nó** (transform-origin): menu từ nút, iris từ con trỏ, thẻ nở từ chỗ nó đứng — đúng như iris ở `MotChu`.
- **Blur là tín hiệu:** mờ → nét = đi vào tiêu điểm; nét → mờ = hết vai trò. Blur ngắn **làm cầu nối** che cú chuyển chưa mượt (đã dùng ở zoom xuyên thẻ).
- **Vật xuất hiện trễ không được "loé" trước khi tới lượt** (tương đương `fill-mode: backwards`): trong Remotion luôn trả `null`/opacity 0 trước frame bắt đầu.
- **Easing có tính cách:** ease-out = tới nơi; ease-in = rời đi; ease-in-out = đổi trạng thái khi đang trong khung; linear = vòng lặp/tiến độ. Thương hiệu nghiêm túc → không elastic.
- **Curve iOS** (Vaul, sheet iOS): `cubic-bezier(0.32, 0.72, 0, 1)`, ~500ms — hợp cảm giác "Apple" (thẻ nở, panel trượt lên). Có thể thêm vào `easing.ts` với tên `IOS_SHEET` khi cần.
- **Đường cong tự nhiên (arc):** tách x và y, cho mỗi trục 1 curve khác nhau (vd x `FOLLOW`, y `LAND`) → vật bay theo cung thay vì đường thẳng.
- **Vòng lặp "đang chạy dở":** lệch pha theo index (tương đương negative delay) để các vật lặp không đồng bộ máy móc.
- **Reveal bằng clip-path** (`inset()`, `circle()`, `polygon()`) thay vì đổi width/height: sạch, không méo nội dung.
- **Gradient nội suy `oklch`** (`linear-gradient(in oklch, …)`) để tránh vùng giữa bị xám bùn — dùng cho gradient teal → mint của MagentX.
- **Bóng nhiều lớp thay viền** khi nền thay đổi (footage, gradient): `0 0 0 1px rgba(...,0.06), 0 1px 2px -1px …, 0 2px 4px …`. Trên nền tối đặc thì viền mảnh vẫn ổn.
- **Căn quang học:** hình bất đối xứng (tam giác play, mũi tên) phải dịch cho *nhìn* cân, không phải đo cân.
- **Hạn chế gây say** (vestibular): zoom lớn, xoay, parallax mạnh dùng có chủ đích; không chồng nhiều cú zoom liên tiếp.
