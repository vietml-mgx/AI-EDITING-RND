# 056 · Danh sách từ cuộn trong pill kính trên ảnh vật thể đổi theo từ

- **Nguồn:** https://www.pinterest.com/pin/993536367819623447/ · /andreiinozemtsev/ · ghim trong board "Motion design" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** loop danh sách giá trị / brand · **Thời lượng:** 12.2s, 0 cắt cứng (10 crossfade) · **Khung:** 4:5 (720×864)
- **Look:** **L25** Editorial ảnh vật thể tối + pill kính (mới)
- **Tag:** danh-sach-pill, cuon-tu, crossfade-anh, anh-vat-the, pill-kinh, opacity-theo-khoang-cach, chu-neo-qua-cat, loop, editorial, gia-tri-thuong-hieu
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-0-2.4s.png` (mỗi 0.125s: 2 bước cuộn + 2 crossfade)

## DNA (giữ ≥80% khi làm lại)
1. **Nền = ảnh vật thể studio full khung**, mỗi từ một ảnh: ghế xanh rêu, lon bẹp đen trên nền navy, ghế đá trắng, bọt dầu vàng, ly cocktail, người áo phông trên nền cam, cây lăn da, chân dung đen, bóng da đỏ, bình gốm be. Mỗi ảnh **phủ lớp tối ~35–45%**; tông trầm: rêu #142416 / #244C39, navy #0C1317 / #1A2934, đỏ trầm #170305 / #3A0D0D.
2. **Chữ = cột danh sách giữa khung**, ~9 từ thấy được (The Launch · Sophistication · Elegance · Excellence · Structure · Harmony · Infinity · Acceptance · Control · The Black Hole Coll.01), sans mảnh, nhỏ (~3% chiều cao). **Từ ở giữa** trắng đầy, không khung; các từ khác nằm trong **pill kính** (viền trắng ~15–20%, nền mờ), **opacity giảm theo khoảng cách** tới tâm: ±1 ~45% · ±2 ~25% · ±3 ~12%, hơi nhoè ở xa.
3. **Chuyển động:** mỗi ~1.2s danh sách **cuộn một bước lên** (~0.25s, ease in-out) **đồng thời** ảnh nền **crossfade 0.25s** → từ ở giữa luôn khớp ảnh. Giữa hai bước: chữ đứng, ảnh gần đứng.
4. **Chiều sâu:** lớp chữ trước (pill kính mờ) — lớp ảnh sau; opacity + blur theo khoảng cách cho cảm giác **trống quay 3D (rolodex)** dù chữ phẳng.
5. **Nhịp:** 10 bước / 12.2s (≈1.2s/bước), loop khép kín (khung cuối = khung đầu).
6. **Camera:** không; cảnh "sống" nhờ crossfade + cuộn chữ.
7. **Texture:** chất liệu đến từ ảnh (da, gốm, kim loại bẹp, bọt dầu) + kính của pill.
8. **Màu:** theo ảnh; chữ trắng #FFFFFF; viền pill rgba(255,255,255,.18).

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–0.4 | ghế rêu — "Elegance" |
| 0.5–1.75 | lon bẹp đen nền navy — "Excellence" |
| 1.9–3.0 | ghế đá trắng — "Structure" |
| 3.1–4.3 | bọt dầu vàng — "Harmony" |
| 4.4–5.4 | ly cocktail — "Infinity" |
| 5.5–6.8 | người nền cam — "Acceptance" |
| 6.9–8.0 | cây lăn da — "Control" |
| 8.1–9.2 | chân dung đen — "The Black Hole Coll.01" |
| 9.3–10.5 | bóng da đỏ — "The Launch" |
| 10.6–12.2 | bình gốm be — "Sophistication" → loop về "Elegance" |

## Làm lại trong Remotion
- 2D, rất dễ: mảng `items[{tu, anh}]`; `k(t)` = bậc thang làm mềm (`IN_OUT` 8 frame mỗi 36 frame @30fps); `pos = i − k(t)`; `y = pos·lineH`; `opacity = max(0, 1 − |pos|·0.3)^1.4`; `blur = |pos|·0.8 px`; pill = viền 1 px + `backdrop-filter: blur(8px)` + nền rgba(255,255,255,.06), ẩn pill khi `|pos| < 0.5`.
- Ảnh: `<Img>` crossfade theo cùng `k(t)`; **thêm Ken Burns rất nhẹ** (scale 1.00 → 1.03 mỗi bước) để ảnh không đứng chết — chỗ nên **hơn ref** theo gu Việt.
- Chữ tiếng Việt có dấu: lineH ≥ 1.5× cỡ chữ (dùng `leading()` của `viet-text.ts`).
- Bản MagentX: danh sách giá trị / dịch vụ / module khoá học / công cụ AI; ảnh = still học viên, ảnh AI, sản phẩm; lớp tối teal #022A32 ~40%.

## Dùng khi nào
Liệt kê giá trị thương hiệu, "khoá học gồm…", danh sách công cụ AI, mở đầu brand film, B-roll chèn khi talking-head liệt kê nhiều thứ.
